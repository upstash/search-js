"use client";

import { ResultCode } from "@/lib/types";
import SearchForm from "@/components/search-form";
import ResultData from "@/components/result-data";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchSimilarMovies } from "@/app/actions";
import { Info } from "@/components/info";

export default function Page() {
  const [query, setQuery] = useState<string>("");

  const state = useQuery({
    queryKey: ["movies", query],
    queryFn: async () => await fetchSimilarMovies({query, limit: 10}),
    initialData: {
      movies: [],
      code: ResultCode.Empty,
    },
    enabled: false,
  });

  const onChangeQuery = (q: string) => {
    setQuery(q);
  };

  const onSubmit = () => {
    return state.refetch();
  };

  return (
    <div className="mx-auto max-w-[960px] px-4 py-12">
      <header>
        <h1 className="text-2xl font-semibold">Movies AI Search</h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Describe a movie in your own words and Upstash Search finds the closest matches.
        </p>
      </header>

      <div className="mt-8">
        <SearchForm
          state={state}
          query={query}
          onChangeQuery={onChangeQuery}
          onSubmit={onSubmit}
        />
      </div>

      <div className="mt-8">
        <ResultData
          state={state}
          onChangeQuery={onChangeQuery}
          onSubmit={onSubmit}
        />
      </div>

      <Info className="mt-12" />
    </div>
  );
}
