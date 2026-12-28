import React from "react";
import { cn } from "@/lib/utils";

export const Info = ({ className }: React.ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "grid max-w-[640px] gap-2 border-t border-neutral-200 pt-4 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400",
        className,
      )}
    >
      <p>
        This project is an experiment to demonstrate the search quality of
        Upstash Search using a movie dataset. With this app, you can upsert
        a dataset to your search database and search for movies across
        multiple dimensions.
      </p>

      <p>
        <a
          className="underline underline-offset-4"
          target="_blank"
          href="https://github.com/upstash/search-js/tree/main/examples/nextjs-movies"
        >
          Source on GitHub
        </a>
      </p>
    </div>
  );
};
