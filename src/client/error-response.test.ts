import { afterAll, describe, expect, test } from "bun:test";
import { serve } from "bun";
import { UpstashError } from "./error";
import { HttpClient } from "./search-client";

describe("error responses", () => {
  const responses: Record<string, () => Response> = {
    "/null-body": () => new Response("null", { status: 503 }),
    "/html-body": () => new Response("<html>Bad Gateway</html>", { status: 502 }),
    "/empty-body": () => new Response("", { status: 500 }),
    "/empty-object": () => Response.json({}, { status: 400 }),
    "/empty-error": () => Response.json({ error: "" }, { status: 400 }),
    "/non-string-error": () => Response.json({ error: { code: "E_BAD" } }, { status: 400 }),
    "/array-error": () => Response.json(["bad"], { status: 502 }),
    "/long-body": () => new Response("x".repeat(1000), { status: 502 }),
    "/ok-not-json": () => new Response("not json", { status: 200 }),
    "/ok-null": () => new Response("null", { status: 200 }),
    "/ok-array": () => Response.json(["unexpected"], { status: 200 }),
  };

  const server = serve({
    port: 0,
    fetch: (request) => {
      const handler = responses[new URL(request.url).pathname];
      return handler ? handler() : new Response("Not Found", { status: 404 });
    },
  });

  const client = new HttpClient({ baseUrl: `http://localhost:${server.port}`, retry: false });

  afterAll(() => {
    server.stop(true);
  });

  const failure = async (path: string) => {
    try {
      await client.request({ path: [path] });
    } catch (error) {
      return error as Error;
    }
    throw new Error("request did not fail");
  };

  test("reports the status when the error body is null", async () => {
    const error = await failure("null-body");
    expect(error).toBeInstanceOf(UpstashError);
    expect(error.message).toContain("503");
  });

  test("reports the status and body when the error body is not JSON", async () => {
    const error = await failure("html-body");
    expect(error).toBeInstanceOf(UpstashError);
    expect(error.message).toContain("502");
    expect(error.message).toContain("Bad Gateway");
  });

  test("reports the status when the error body is empty", async () => {
    const error = await failure("empty-body");
    expect(error).toBeInstanceOf(UpstashError);
    expect(error.message).toContain("500");
  });

  test("reports the status when a JSON error object lacks a usable error message", async () => {
    for (const path of ["empty-object", "empty-error", "non-string-error"]) {
      const error = await failure(path);
      expect(error).toBeInstanceOf(UpstashError);
      expect(error.message).toContain("400");
      expect(error.message).not.toBe("undefined");
      expect(error.message).not.toBe("[object Object]");
    }
  });

  test("reports the status when the error body is a JSON array", async () => {
    const error = await failure("array-error");
    expect(error).toBeInstanceOf(UpstashError);
    expect(error.message).toContain("502");
    expect(error.message).toContain('["bad"]');
  });

  test("truncates oversized non-JSON error bodies to 500 characters", async () => {
    const error = await failure("long-body");
    expect(error).toBeInstanceOf(UpstashError);
    expect(error.message).toContain("502");
    expect(error.message).toContain("x".repeat(500));
    expect(error.message).not.toContain("x".repeat(501));
  });

  test("fails with UpstashError when a successful response is not JSON", async () => {
    const error = await failure("ok-not-json");
    expect(error).toBeInstanceOf(UpstashError);
    expect(error.message).toContain("200");
    expect(error.message).toContain("not json");
  });

  test("fails with UpstashError when a successful response is not a JSON object", async () => {
    for (const path of ["ok-null", "ok-array"]) {
      const error = await failure(path);
      expect(error).toBeInstanceOf(UpstashError);
      expect(error.message).toContain("200");
    }
  });
});
