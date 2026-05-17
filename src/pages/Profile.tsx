import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Briefcase, Calendar, Layers, GitBranch } from "lucide-react";
import { getMember } from "@/lib/api/endpoints";
import type { Member } from "@/lib/types";
import { MemberAvatar } from "@/components/MemberAvatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

const Row = ({ icon: Icon, label, value }: any) =>
  value ? (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-secondary text-muted-foreground shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  ) : null;

const Profile = () => {
  const { id } = useParams();
  const [m, setM] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getMember(id)
      .then(setM)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <section className="container py-12">
        <Skeleton className="h-64 w-full rounded-2xl" />
      </section>
    );
  }

  if (error || !m) {
    return (
      <section className="container py-20 text-center">
        <h2 className="font-display text-3xl">Member not found</h2>
        <p className="mt-2 text-muted-foreground">{error || "We couldn't load this profile."}</p>
        <Button asChild className="mt-6"><Link to="/search">Back to search</Link></Button>
      </section>
    );
  }

  return (
    <section className="container py-10">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/search"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link>
      </Button>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="overflow-hidden border-border shadow-elegant">
          <div className="bg-hero h-32 md:h-40" />
          <div className="px-6 md:px-10 pb-8 -mt-16">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <MemberAvatar member={m} className="h-32 w-32 ring-4 ring-card shadow-elegant" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="uppercase tracking-wider text-[10px]">{m.gender}</Badge>
                  {m.aliveStatus === false && <Badge variant="outline">In memoriam</Badge>}
                  {m.generationNumber != null && (
                    <Badge className="bg-accent/20 text-accent border-accent/30 hover:bg-accent/20">Gen {m.generationNumber}</Badge>
                  )}
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-semibold mt-2">{m.fullName}</h1>
                {m.profession && <p className="text-muted-foreground mt-1">{m.profession}</p>}
              </div>
              <div className="flex gap-2">
                <Button asChild>
                  <Link to={`/tree/${m.id}`}><GitBranch className="h-4 w-4 mr-2" /> View in Tree</Link>
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <Card className="md:col-span-2 p-6 md:p-8">
          <h3 className="font-display text-2xl font-semibold">Biography</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed whitespace-pre-line">
            {m.bio || "No biography recorded yet."}
          </p>
        </Card>

        <Card className="p-6 md:p-8 space-y-5">
          <h3 className="font-display text-2xl font-semibold">Details</h3>
          <Row icon={Calendar} label="Born" value={m.dateOfBirth} />
          <Row icon={Calendar} label="Passed" value={m.dateOfDeath} />
          <Row icon={MapPin} label="Village" value={m.village} />
          <Row icon={Briefcase} label="Profession" value={m.profession} />
          <Row icon={Layers} label="Generation" value={m.generationNumber} />
        </Card>
      </div>

      {(m.fatherId || m.motherId) && (
        <Card className="p-6 md:p-8 mt-6">
          <h3 className="font-display text-2xl font-semibold">Relationships</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {m.fatherId && (
              <Button asChild variant="outline"><Link to={`/profile/${m.fatherId}`}>Father →</Link></Button>
            )}
            {m.motherId && (
              <Button asChild variant="outline"><Link to={`/profile/${m.motherId}`}>Mother →</Link></Button>
            )}
          </div>
        </Card>
      )}
    </section>
  );
};

export default Profile;
