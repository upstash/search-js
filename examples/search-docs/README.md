[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fupstash%2Fsearch-js%2Ftree%2Fmain%2Fexamples%2Fsearch-docs&env=NEXT_PUBLIC_UPSTASH_SEARCH_URL,NEXT_PUBLIC_UPSTASH_SEARCH_READONLY_TOKEN,UPSTASH_SEARCH_REST_TOKEN,CRAWL_SECRET&envDescription=Credentials%20needed%20for%20Upstash%20Search%20Component%20use&envLink=https%3A%2F%2Fconsole.upstash.com%2Fsearch&project-name=search-docs&repository-name=search-docs&demo-title=Documentation%20Library&demo-description=Search%20across%20all%20your%20documentation%20sources%20and%20discover%20the%20latest%20updates&demo-url=https%3A%2F%2Fsearch-docs.vercel.app%2F)

# Documentation Library

> [!NOTE]
> Creating new Upstash Search databases is no longer supported. This example works with an existing database. For new projects, use [Redis Search](https://upstash.com/docs/redis/search/introduction).

## Description

A modern documentation library to search and track the docs.

## How it Works
- Search: Uses Upstash Search UI to query multiple indexes in parallel, sorts and groups results, and displays them with section headers.
- Recent Updates: The page fetches all documents from multiple indexes in batches and filters for those crawled in the last week.


## Setup

Follow these steps to get the application running:

1.  **Get Your Upstash Search Credentials:**
    - Go to the [Upstash Console](https://console.upstash.com/search), open your Search database and copy `UPSTASH_SEARCH_REST_URL`, `UPSTASH_SEARCH_REST_TOKEN` and `UPSTASH_SEARCH_READONLY_TOKEN`.

2.  **Deploy Crawler Script:**
    Click on the vercel deploy button above and provide the requested Upstash Search credentials. `CRAWL_SECRET` is a long random string of your choice that protects the crawler.

    ```env
    NEXT_PUBLIC_UPSTASH_SEARCH_URL="YOUR_UPSTASH_SEARCH_REST_URL"
    NEXT_PUBLIC_UPSTASH_SEARCH_READONLY_TOKEN="YOUR_UPSTASH_SEARCH_READONLY_TOKEN"
    UPSTASH_SEARCH_REST_TOKEN="YOUR_UPSTASH_SEARCH_REST_TOKEN"
    CRAWL_SECRET="A_LONG_RANDOM_STRING"
    ```
    
3.  **Populate the Database:**
    Now that we deployed the project, our crawler resides at `/api/crawl`.

    - Upstash QStash can call the `/api/crawl` endpoint with a schedule to crawl the relevant data and upsert it to the specified Search Database
    - By providing the URL and the index name in the body, you can manage the crawler from [Upstash Console](https://console.upstash.com/qstash/request-builder),
    e.g.

    ```
    {
        "docsUrl": "https://upstash.com/docs",
        "index": "upstash"
    }
    ```
    - Add the header `Upstash-Forward-Authorization: Bearer YOUR_CRAWL_SECRET` to the QStash message or schedule. QStash forwards it to the endpoint as `Authorization`. Requests without the secret are rejected.

4.  **Search for Docs:**
    The UI also resides in the same deployment, so now using the UI, you can track your docs and do search across all the docs you have added as scheduled.

## Local Development

Copy `.env.example` to `.env`, fill in the credentials and run:

```bash
npm install
npm run dev
```

## Final Remarks

The crawler operates incrementally, automatically discarding outdated content and keeping your Search database synchronized with the latest website updates each time it runs on schedule.
