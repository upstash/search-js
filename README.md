# Upstash AI Search

![npm (scoped)](https://img.shields.io/npm/v/@upstash/search)
![npm bundle size](https://img.shields.io/bundlejs/size/@upstash/search)
![npm weekly download](https://img.shields.io/npm/dw/%40upstash%2Fsearch)
[![skills.sh](https://skills.sh/b/upstash/skills)](https://skills.sh/upstash/skills/upstash-search-js)

> [!NOTE]  
> **This project is in GA Stage.**
>
> The Upstash Professional Support fully covers this project. It receives regular updates, and bug fixes.
> The Upstash team is committed to maintaining and improving its functionality.

It is a connectionless (HTTP based) AI Search client and designed for:

- Serverless functions (AWS Lambda ...)
- Cloudflare Workers
- Next.js, Jamstack ...
- Client side web/mobile applications
- WebAssembly
- and other environments where HTTP is preferred over TCP.

> [!WARNING]  
> This page is about **Upstash Search**, a standalone, fully managed AI search product with built-in semantic search, full-text search, and reranking.
>
> It is **not** the same as **Upstash Redis Search** — a search extension built on [Tantivy](https://github.com/quickwit-oss/tantivy), available only on Upstash Redis and separate from the Redis Search API. For that, see the [Upstash Redis Search docs](https://upstash.com/docs/redis/search/introduction).

## Docs

The npm package includes TypeScript source in `node_modules/@upstash/search/src/` and documentation in `node_modules/@upstash/search/docs/`. Start with `src/platforms/nodejs.ts` to explore the source.

## Quick Start

### Install

#### Node.js

```bash
npm install @upstash/search
```

### Create Database

> **Using an AI agent?** Give it this prompt: "Read https://upstash.com/get-started.md and set up Upstash, then create a Search database and add its credentials to my .env". This connects the [Upstash MCP server](https://upstash.com/docs/agent-resources/mcp) and installs the Upstash skills. To do it by hand, follow the steps below.

Create a database in the [Upstash Console](https://console.upstash.com/search). See [Create a Database](https://upstash.com/docs/search/overall/getstarted#create-a-database) in the docs for the steps.

## Basic Usage:

```ts
import { Search } from "@upstash/search";

type Content = {
  title: string;
  genre: "sci-fi" | "fantasy" | "horror" | "action";
  category: "classic" | "modern";
};

type Metadata = {
  director: string;
};

// Initialize Search client
const client = new Search({
  url: "<UPSTASH_SEARCH_REST_URL>",
  token: "<UPSTASH_SEARCH_REST_TOKEN>",
});

// Create or access a index
const index = client.index<Content, Metadata>("movies");

// Upsert data into the index
await index.upsert([
  {
    id: "star-wars",
    content: { title: "Star Wars", genre: "sci-fi", category: "classic" },
    metadata: { director: "George Lucas" },
  },
  {
    id: "inception",
    content: { title: "Inception", genre: "action", category: "modern" },
    metadata: { director: "Christopher Nolan" },
  },
]);

// Fetch documents by IDs
const documents = await index.fetch({
  ids: ["star-wars", "inception"],
});
console.log(documents);

// AI search with reranking:
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
  reranking: true,
});
console.log(searchResults);

// AI search without reranking:
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
});
console.log(searchResults);

// AI search with only semantic search
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
  semanticWeight: 1,
});

// AI search with only full-text search
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
  semanticWeight: 0,
});

// AI search with full-text search and sematic search
// combined with equal weights
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
  semanticWeight: 0.5,
});

// AI search without input enrichment
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
  inputEnrichment: false,
});

// AI search without reranking:
const searchResults = await index.search({
  query: "space opera",
  limit: 2,
});
console.log(searchResults);

// AI search with filter:
const searchResults = await index.search({
  query: "space",
  limit: 2,
  filter: "category = 'classic'",
});

// Delete a document by ID
await index.delete({
  ids: ["star-wars"],
});

// Search within a document range
const { nextCursor, documents: rangeDocuments } = await index.range({
  cursor: 0,
  limit: 1,
  prefix: "in",
});
console.log(rangeDocuments);

// Reset the index (delete all documents)
await index.reset();

// Get index and namespace info
const info = await search.info();
console.log(info);
```

## Agent Skills

The [`upstash-search-js`](https://skills.sh/upstash/skills/upstash-search-js) skill teaches coding agents how to use this SDK. Install it with:

```bash
npx skills add upstash/skills --skill upstash-search-js
```

Leave out `--skill` to choose from all Upstash skills. See the [docs](https://upstash.com/docs/agent-resources/skills) for other ways to install them.
