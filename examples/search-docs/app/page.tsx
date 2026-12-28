import SearchComponent from "../components/SearchComponent"
import RecentUpdates from "../components/RecentUpdates"

export default function Page() {
  return (
    <main className="mx-auto flex max-w-[640px] flex-col gap-8 px-4 py-16">
      <header>
        <h1 className="text-2xl font-semibold">Documentation Library</h1>
        <p className="mt-2 text-neutral-600">
          Search across all your documentation sources and discover the latest updates
        </p>
      </header>

      <SearchComponent />
      <RecentUpdates />
    </main>
  )
}
