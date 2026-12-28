import { Result, ResultCode } from "@/lib/types";
import KeyValue from "@/components/tag";
import type { DefinedUseQueryResult } from "@tanstack/react-query";

export default function ResultData({
  state,
  onChangeQuery = () => { },
  onSubmit = () => { },
}: {
  state: DefinedUseQueryResult<Result | undefined, Error>;
  onChangeQuery: (q: string) => void;
  onSubmit: () => void;
}) {
  if (state.isFetching) {
    return <div>Loading...</div>;
  }

  if (state.data?.code === ResultCode.UnknownError) {
    return (
      <div role="alert">
        <p>An error occurred, please try again.</p>
      </div>
    );
  }

  if (state.data?.code === ResultCode.MinLengthError) {
    return (
      <div role="alert">
        <p>
          Please enter at least 2 characters to start searching for movies.
        </p>
      </div>
    );
  }

  if (state.data?.code === ResultCode.Empty) {
    return (
      <ol className="grid gap-4">
        <li>
          <p className="text-neutral-600 dark:text-neutral-400">
            Search movies by title, genre, or description...
          </p>
          <button
            className="cursor-pointer text-left underline underline-offset-4"
            onClick={() => {
              onChangeQuery("an epic space adventure");
              setTimeout(() => onSubmit(), 100);
            }}
          >
            an epic space adventure
          </button>
        </li>

        <li>
          <p className="text-neutral-600 dark:text-neutral-400">
            Find movies by plot, characters, or themes...
          </p>
          <button
            className="cursor-pointer text-left underline underline-offset-4"
            onClick={() => {
              onChangeQuery("a crime saga about a powerful mafia family");
              setTimeout(() => onSubmit(), 100);
            }}
          >
            a crime saga about a powerful mafia family
          </button>
        </li>

        <li>
          <p className="text-neutral-600 dark:text-neutral-400">
            Type a movie’s storyline, genre, or cast...
          </p>
          <button
            className="cursor-pointer text-left underline underline-offset-4"
            onClick={() => {
              onChangeQuery("a sci-fi film where reality is questioned by a computer hacker");
              setTimeout(() => onSubmit(), 100);
            }}
          >
            a sci-fi film where reality is questioned by a computer hacker
          </button>
        </li>
      </ol>
    );
  }

  if (state.data?.movies.length === 0) {
    return <p>No movies found. Did you run the upsert script?</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {state.data?.movies.map((movie) => (
        <a
          key={movie.metadata?.movie_id}
          className="overflow-hidden rounded-md border border-neutral-200 bg-white hover:border-neutral-500 dark:border-neutral-800 dark:bg-neutral-900"
          href={movie.metadata?.imdb_link || ""}
          target="_blank"
        >
          <img
            src={movie.metadata?.poster_link || ""}
            alt={movie.metadata?.name || ""}
            width={180}
            height={270}
            className="w-full object-cover object-top"
          />

          <div className="p-3">
            <h3 className="font-medium">{movie.metadata?.name}</h3>

            <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
              <KeyValue label="Release" value={movie.metadata?.release_year!} />
              <KeyValue label="Rating" value={movie.metadata?.vote_average!} />
              <KeyValue
                label="Popularity"
                value={movie.metadata?.popularity!}
              />
              <KeyValue label="Relevance" value={movie.score.toFixed(2)} />
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
