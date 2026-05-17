import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { createMember, getMember, updateMember, uploadPhoto } from "@/lib/api/endpoints";
import { MemberAvatar } from "@/components/MemberAvatar";
import { toast } from "sonner";

const schema = z.object({
  fullName: z.string().trim().min(1, "Required").max(120),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  dateOfBirth: z.string().max(20).optional().or(z.literal("")),
  dateOfDeath: z.string().max(20).optional().or(z.literal("")),
  village: z.string().max(120).optional().or(z.literal("")),
  profession: z.string().max(160).optional().or(z.literal("")),
  bio: z.string().max(2000).optional().or(z.literal("")),
  aliveStatus: z.boolean().optional(),
  generationNumber: z.string().optional().or(z.literal("")),
  fatherId: z.string().max(40).optional().or(z.literal("")),
  motherId: z.string().max(40).optional().or(z.literal("")),
});
type Form = z.infer<typeof schema>;

const Field = ({ label, error, children }: any) => (
  <div>
    <Label>{label}</Label>
    <div className="mt-1.5">{children}</div>
    {error && <p className="text-xs text-destructive mt-1">{error}</p>}
  </div>
);

const MemberForm = () => {
  const [params] = useSearchParams();
  const editId = params.get("id");
  const navigate = useNavigate();
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [existing, setExisting] = useState<any>(null);
  const [loading, setLoading] = useState(!!editId);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } =
    useForm<Form>({
      resolver: zodResolver(schema),
      defaultValues: { gender: "MALE", aliveStatus: true },
    });

  useEffect(() => {
    if (!editId) return;
    getMember(editId)
      .then((m) => {
        setExisting(m);
        reset({
          fullName: m.fullName,
          gender: (m.gender || "MALE") as any,
          dateOfBirth: m.dateOfBirth || "",
          dateOfDeath: m.dateOfDeath || "",
          village: m.village || "",
          profession: m.profession || "",
          bio: m.bio || "",
          aliveStatus: m.aliveStatus ?? true,
          generationNumber: m.generationNumber != null ? String(m.generationNumber) : "",
          fatherId: m.fatherId ? String(m.fatherId) : "",
          motherId: m.motherId ? String(m.motherId) : "",
        });
      })
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  }, [editId, reset]);

  const onSubmit = async (v: Form) => {
    try {
      const payload: any = {
        ...v,
        generationNumber: v.generationNumber ? Number(v.generationNumber) : null,
        dateOfBirth: v.dateOfBirth || null,
        dateOfDeath: v.dateOfDeath || null,
        village: v.village || null,
        profession: v.profession || null,
        bio: v.bio || null,
        fatherId: v.fatherId || null,
        motherId: v.motherId || null,
      };
      const result = editId ? await updateMember(editId, payload) : await createMember(payload);
      if (photoFile && result?.id) {
        await uploadPhoto(result.id, photoFile);
      }
      toast.success(editId ? "Member updated" : "Member created");
      navigate("/admin/dashboard");
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  if (loading) return <div className="container py-20 text-center text-muted-foreground">Loading…</div>;

  return (
    <section className="container py-10 max-w-3xl">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/admin/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link>
      </Button>
      <Card className="p-6 md:p-8 shadow-soft">
        <h1 className="font-display text-3xl font-semibold">{editId ? "Edit Member" : "New Member"}</h1>
        <p className="text-muted-foreground mt-1 text-sm">Fill in the details below. Fields marked optional can be added later.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
          <div className="flex items-center gap-5">
            <MemberAvatar
              member={{ fullName: watch("fullName") || "?", photoUrl: existing?.photoUrl, gender: watch("gender") }}
              className="h-20 w-20"
            />
            <div>
              <Label htmlFor="photo" className="cursor-pointer inline-flex items-center gap-2 text-sm bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-lg transition-colors">
                <Upload className="h-4 w-4" /> {photoFile ? photoFile.name : "Upload photo"}
              </Label>
              <input
                id="photo" type="file" accept="image/*" className="hidden"
                onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
              />
              <p className="text-xs text-muted-foreground mt-2">Uploaded after save.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Full Name *" error={errors.fullName?.message}>
              <Input {...register("fullName")} />
            </Field>
            <Field label="Gender *" error={errors.gender?.message}>
              <Select value={watch("gender")} onValueChange={(v) => setValue("gender", v as any)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Date of Birth"><Input type="date" {...register("dateOfBirth")} /></Field>
            <Field label="Date of Death"><Input type="date" {...register("dateOfDeath")} /></Field>
            <Field label="Village"><Input {...register("village")} /></Field>
            <Field label="Profession"><Input {...register("profession")} /></Field>
            <Field label="Generation Number"><Input type="number" {...register("generationNumber")} /></Field>
            <div className="flex items-center justify-between rounded-lg border border-border px-4 py-2.5">
              <div>
                <p className="text-sm font-medium">Alive</p>
                <p className="text-xs text-muted-foreground">Toggle if living</p>
              </div>
              <Switch checked={!!watch("aliveStatus")} onCheckedChange={(v) => setValue("aliveStatus", v)} />
            </div>
            <Field label="Father ID"><Input {...register("fatherId")} placeholder="optional" /></Field>
            <Field label="Mother ID"><Input {...register("motherId")} placeholder="optional" /></Field>
          </div>

          <Field label="Biography"><Textarea rows={5} {...register("bio")} /></Field>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {editId ? "Save changes" : "Create member"}
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
};

export default MemberForm;
