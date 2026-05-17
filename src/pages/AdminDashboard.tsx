import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Layers, MapPin, Plus, GitMerge, HeartHandshake, Baby, Pencil, Trash2, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { listMembers, deleteMember } from "@/lib/api/endpoints";
import type { Member } from "@/lib/types";
import { MemberAvatar } from "@/components/MemberAvatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionHeader } from "@/components/SectionHeader";
import { toast } from "sonner";

const Stat = ({ icon: Icon, label, value }: any) => (
  <Card className="p-6 flex items-center gap-4 hover:shadow-elegant transition-shadow">
    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold shadow-soft">
      <Icon className="h-6 w-6 text-primary-foreground" />
    </div>
    <div>
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-display text-3xl font-semibold leading-none mt-1">{value}</p>
    </div>
  </Card>
);

const Quick = ({ icon: Icon, title, to }: any) => (
  <Link to={to}>
    <Card className="p-5 h-full hover:border-accent/40 hover:shadow-elegant transition-all">
      <Icon className="h-5 w-5 text-accent" />
      <p className="mt-3 font-medium">{title}</p>
    </Card>
  </Link>
);

const AdminDashboard = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = (p = 0) => {
    setLoading(true);
    listMembers(p, 10)
      .then((r) => {
        setMembers(r.content || []);
        setTotalPages(r.totalPages || 1);
        setTotalElements(r.totalElements || 0);
        setPage(r.page ?? p);
      })
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(0); }, []);

  const onDelete = async (id: string | number) => {
    if (!confirm("Delete this member? This cannot be undone.")) return;
    try {
      await deleteMember(id);
      toast.success("Member deleted");
      load(page);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const generations = new Set(members.map((m) => m.generationNumber).filter((g) => g != null)).size;
  const villages = new Set(members.map((m) => m.village).filter(Boolean)).size;

  return (
    <section className="container py-10 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader eyebrow="Admin" title="Dashboard" description="Manage members, lineage and relationships." />
        <Button asChild><Link to="/admin/member-form"><Plus className="h-4 w-4 mr-2" /> New Member</Link></Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <Stat icon={Users} label="Total Members" value={totalElements} />
        <Stat icon={Layers} label="Generations (page)" value={generations} />
        <Stat icon={MapPin} label="Villages (page)" value={villages} />
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold mb-4">Quick actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Quick icon={Plus} title="Create Member" to="/admin/member-form" />
          <Quick icon={HeartHandshake} title="Add Marriage" to="/admin/marriage" />
          <Quick icon={Baby} title="Add Parent–Child" to="/admin/relation" />
          <Quick icon={GitMerge} title="Merge Duplicates" to="/admin/merge" />
          <Quick icon={Bell} title="New Updates" to="/admin/updates" />
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold mb-4">Members</h3>
        <Card className="overflow-hidden">
          <div className="divide-y divide-border">
            {loading && Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-4 flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
            {!loading && members.length === 0 && (
              <div className="p-10 text-center text-muted-foreground">No members yet. Create the first one.</div>
            )}
            {!loading && members.map((m) => (
              <div key={String(m.id)} className="p-4 flex flex-wrap items-center gap-4 hover:bg-secondary/40 transition-colors">
                <MemberAvatar member={m} className="h-10 w-10" />
                <div className="flex-1 min-w-0">
                  <Link to={`/profile/${m.id}`} className="font-medium hover:text-primary truncate block">{m.fullName}</Link>
                  <p className="text-xs text-muted-foreground truncate">
                    {[m.village, m.profession].filter(Boolean).join(" · ")}
                  </p>
                </div>
                {m.generationNumber != null && <Badge variant="secondary">Gen {m.generationNumber}</Badge>}
                <Button asChild size="sm" variant="ghost"><Link to={`/admin/member-form?id=${m.id}`}><Pencil className="h-4 w-4" /></Link></Button>
                <Button size="sm" variant="ghost" onClick={() => onDelete(m.id)} className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-between p-4 border-t border-border">
              <Button size="sm" variant="outline" disabled={page === 0} onClick={() => load(page - 1)}>Previous</Button>
              <span className="text-sm text-muted-foreground">Page {page + 1} of {totalPages}</span>
              <Button size="sm" variant="outline" disabled={page + 1 >= totalPages} onClick={() => load(page + 1)}>Next</Button>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default AdminDashboard;
