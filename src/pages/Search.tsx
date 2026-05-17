import { useEffect, useState } from "react";
import { Search as SearchIcon, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { searchMembers, listMembers } from "@/lib/api/endpoints";
import type { Member } from "@/lib/types";
import { MemberCard } from "@/components/MemberCard";
import { MemberCardSkeleton, EmptyState } from "@/components/States";
import { SectionHeader } from "@/components/SectionHeader";

const Search = () => {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial: load all members
  useEffect(() => {
    setLoading(true);
    listMembers(0, 30)
      .then((res) => setResults(res.content || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // Debounced search
  useEffect(() => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    const t = setTimeout(() => {
      searchMembers(q.trim())
        .then((r) => setResults(r))
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }, 350);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <section className="container py-12 md:py-16">
      <SectionHeader
        eyebrow="Discover"
        title="Search the lineage"
        description="Find ancestors and relatives by name, village or generation."
      />

      <div className="mt-8 relative max-w-2xl">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a name…"
          className="pl-11 h-12 text-base bg-card border-border shadow-soft"
          autoFocus
        />
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading &&
          Array.from({ length: 6 }).map((_, i) => <MemberCardSkeleton key={i} />)}

        {!loading && error && (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState icon={Users} title="Couldn't load results" description={error} />
          </div>
        )}

        {!loading && !error && results.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState
              icon={Users}
              title="No members found"
              description={q ? `Nothing matched "${q}".` : "Try searching for a name."}
            />
          </div>
        )}

        {!loading && !error &&
          results.map((m, i) => <MemberCard key={String(m.id)} member={m} index={i} />)}
      </div>
    </section>
  );
};

export default Search;
