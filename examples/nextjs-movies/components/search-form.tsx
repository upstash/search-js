import { cn } from "@/lib/utils";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { Result } from "@/lib/types";

export default function SearchForm({
  state,
  query,
  onChangeQuery = () => {},
  onSubmit = () => {},
}: {
  state: DefinedUseQueryResult<Result | undefined, Error>;
  query: string;
  onChangeQuery: (q: string) => void;
  onSubmit: () => void;
}) {
  return (
    <form
      className="flex max-w-[640px] gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        return onSubmit();
      }}
    >
      <input
        type="search"
        name="query"
        value={query}
        onChange={(e) => onChangeQuery(e.target.value)}
        placeholder="Search for a movie..."
        aria-label="Search for a movie"
        className="min-w-0 grow rounded-md border border-neutral-300 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900"
        disabled={state.isFetching}
      />
      <button
        type="submit"
        className={cn(
          "cursor-pointer rounded-md bg-[#00C98D] px-4 py-2 font-medium text-neutral-950 hover:bg-[#00b880] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
          state.isFetching && "opacity-50",
        )}
        disabled={state.isFetching}
      >
        Search
      </button>
    </form>
  );
}
