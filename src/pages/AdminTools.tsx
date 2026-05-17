import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, HeartHandshake, Baby, GitMerge, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { addMarriage, addChildRelation, mergeMembers } from "@/lib/api/endpoints";
import { toast } from "sonner";

const useTwoIdForm = (label1: string, label2: string, onSubmit: (a: string, b: string) => Promise<unknown>) => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!a.trim() || !b.trim()) return toast.error("Both IDs required");
    setLoading(true);
    try { await onSubmit(a.trim(), b.trim()); toast.success("Done"); setA(""); setB(""); }
    catch (err: any) { toast.error(err.message); }
    finally { setLoading(false); }
  };
  return { a, setA, b, setB, loading, submit, label1, label2 };
};

const ToolForm = ({
  icon: Icon, title, description, form,
}: any) => (
  <Card className="p-6 md:p-8 shadow-soft">
    <div className="flex items-center gap-3 mb-1">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-primary-foreground"><Icon className="h-5 w-5" /></div>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
    </div>
    <p className="text-sm text-muted-foreground mb-5">{description}</p>
    <form onSubmit={form.submit} className="grid sm:grid-cols-2 gap-4">
      <div>
        <Label>{form.label1}</Label>
        <Input value={form.a} onChange={(e) => form.setA(e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <Label>{form.label2}</Label>
        <Input value={form.b} onChange={(e) => form.setB(e.target.value)} className="mt-1.5" />
      </div>
      <div className="sm:col-span-2 flex justify-end">
        <Button type="submit" disabled={form.loading}>
          {form.loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />} Submit
        </Button>
      </div>
    </form>
  </Card>
);

export const AddMarriagePage = () => {
  const form = useTwoIdForm("Member 1 ID", "Member 2 ID", (h, w) => addMarriage(h, w));
  return (
    <section className="container py-10 max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/admin/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link></Button>
      <ToolForm icon={HeartHandshake} title="Add Marriage" description="Link two members as spouses." form={form} />
    </section>
  );
};

export const AddRelationPage = () => {
  const form = useTwoIdForm("Parent ID", "Child ID", (p, c) => addChildRelation(p, c));
  return (
    <section className="container py-10 max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/admin/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link></Button>
      <ToolForm icon={Baby} title="Add Parent–Child Relation" description="Connect a parent to their child." form={form} />
    </section>
  );
};

export const MergePage = () => {
  const form = useTwoIdForm("Source ID (will be merged)", "Target ID (kept)", (s, t) => mergeMembers(s, t));
  return (
    <section className="container py-10 max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-4"><Link to="/admin/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link></Button>
      <ToolForm icon={GitMerge} title="Merge Duplicate Members" description="Combine two profiles. Source is removed; target retains all relations." form={form} />
    </section>
  );
};
