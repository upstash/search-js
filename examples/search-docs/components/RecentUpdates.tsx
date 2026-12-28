"use client"

import { getIndexColor } from "@/utils/colors"
import { Search } from "@upstash/search"
import { useState, useEffect } from "react"

// Initialize Upstash Search client
const client = new Search({
  url: process.env.NEXT_PUBLIC_UPSTASH_SEARCH_URL || "",
  token: process.env.NEXT_PUBLIC_UPSTASH_SEARCH_READONLY_TOKEN || "",
})

interface SearchResult {
  id: string
  content: {
    title: string
    fullContent: string
  }
  metadata: {
    url: string
    path: string
    contentLength: number
    crawledAt: string
  }
  score: number
  indexName?: string
}

async function getLatestDocs(): Promise<SearchResult[]> {
  try {
    const indexes = await client.listIndexes()

    const currentDate = new Date()
    currentDate.setDate(currentDate.getDate() - 7)
    const oneWeekAgo = currentDate.getTime()

    const rangePromises = indexes.map(async (indexName) => {
      try {
        const index = client.index(indexName)
        let recentDocuments: SearchResult[] = []
        let cursor = ""

        while (true) {
          const results = await index.range({
            cursor: cursor,
            limit: 100
          })
          //TODO: use metadata filter instead as param
          const recentBatch = results.documents
            .filter(result => {
              if (!result.metadata?.crawledAt) return false
              const crawledTime = new Date(result.metadata.crawledAt as string).getTime()
              return crawledTime >= oneWeekAgo
            })
            .map((result) => ({
              ...result,
              id: `${indexName}-${result.id}`,
              indexName
            })) as SearchResult[]

          recentDocuments = recentDocuments.concat(recentBatch)

          if (!results.nextCursor || results.nextCursor === cursor || recentDocuments.length >= 10) {
            break
          }
          cursor = results.nextCursor
        }

        return recentDocuments.slice(0, 10)
      } catch (error) {
        console.error(`Error getting documents from ${indexName}:`, error)
        return []
      }
    })

    const allResultArrays = await Promise.all(rangePromises)

    const allResults = allResultArrays.flat() as SearchResult[]

    return allResults

  } catch (error) {
    console.error('Error getting latest docs:', error)
    return []
  }
}

export default function RecentUpdates() {
  const [latestDocs, setLatestDocs] = useState<SearchResult[]>([])
  const [loadingLatest, setLoadingLatest] = useState(true)

  useEffect(() => {
    getLatestDocs().then((latest) => {
      setLatestDocs(latest)
      setLoadingLatest(false)
    })
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <section>
      <h2 className="text-lg font-medium">Recent Updates</h2>

      {loadingLatest && <p className="mt-4">Loading...</p>}

      {!loadingLatest && latestDocs.length === 0 && (
        <p className="mt-4">No recent updates in the last week</p>
      )}

      {latestDocs.length > 0 && (
        <ul className="mt-4 divide-y divide-neutral-200 rounded-md border border-neutral-200 bg-white">
          {latestDocs.map((doc) => (
            <li key={doc.id} className="p-4">
              <div className="flex items-center gap-2">
                <a
                  href={doc.metadata.url}
                  target="_blank"
                  className="truncate font-medium hover:underline"
                >
                  {doc.content?.title || "Documentation"}
                </a>
                <span className={`rounded px-2 py-0.5 text-xs ${getIndexColor(doc.indexName || "")}`}>
                  {doc.indexName}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
                {doc.content?.fullContent}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                {formatDate(doc.metadata.crawledAt)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
