import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeader } from "@/components/SectionHeader";
import { createUpdate, deleteUpdate, listAdminUpdates } from "@/lib/api/endpoints";
import type { NewsUpdate } from "@/lib/types";

const AdminUpdates = () => {
  const [updates, setUpdates] = useState<NewsUpdate[]>([]);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [activeStatus, setActiveStatus] = useState(true);
  const [loading, setLoading] = useState(false);

  const load = () => {
    listAdminUpdates()
      .then((res) => setUpdates(res.content || []))
      .catch((e) => toast.error(e.message));
  };

  useEffect(() => { load(); }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !summary.trim()) {
      toast.error("Title and brief description are required");
      return;
    }

    setLoading(true);
    try {
      await createUpdate({
        title: title.trim(),
        summary: summary.trim(),
        content: content.trim(),
        activeStatus,
      });
      toast.success("Update published");
      setTitle("");
      setSummary("");
      setContent("");
      setActiveStatus(true);
      load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string | number) => {
    if (!confirm("Delete this update?")) return;
    try {
      await deleteUpdate(id);
      toast.success("Update deleted");
      load();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <section className="container py-10 space-y-8">
      <Button asChild variant="ghost" size="sm">
        <Link to="/admin/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link>
      </Button>

      <SectionHeader eyebrow="Admin" title="Manage New Updates" description="Publish short expandable updates for the family archive." />

      <Card className="p-6 md:p-8 shadow-soft">
        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label>Title *</Label>
              <Input className="mt-1.5" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border px-4 py-2.5">
              <div>
                <p className="text-sm font-medium">Visible</p>
                <p className="text-xs text-muted-foreground">Show this update publicly</p>
              </div>
              <Switch checked={activeStatus} onCheckedChange={setActiveStatus} />
            </div>
          </div>
          <div>
            <Label>Brief Description *</Label>
            <Input className="mt-1.5" value={summary} onChange={(e) => setSummary(e.target.value)} />
          </div>
          <div>
            <Label>Full Details</Label>
            <Textarea className="mt-1.5" rows={5} value={content} onChange={(e) => setContent(e.target.value)} />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
              Publish Update
            </Button>
          </div>
        </form>
      </Card>

      <div className="space-y-3">
        <h3 className="font-display text-2xl font-semibold">Published Updates</h3>
        {updates.map((update) => (
          <Card key={String(update.id)} className="p-5 flex flex-wrap items-start gap-4">
            <div className="flex-1 min-w-0">
              <h4 className="font-medium">{update.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{update.summary}</p>
            </div>
            <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => remove(update.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default AdminUpdates;
