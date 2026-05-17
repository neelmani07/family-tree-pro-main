import { FormEvent, useEffect, useState } from "react";
import { Camera, ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionHeader } from "@/components/SectionHeader";
import { listGalleryImages, uploadGalleryImage } from "@/lib/api/endpoints";
import { resolveAsset } from "@/lib/api/client";
import type { GalleryImage } from "@/lib/types";

const Gallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [uploadedBy, setUploadedBy] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const load = () => {
    setLoading(true);
    listGalleryImages()
      .then((res) => setImages(res.content || []))
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !file) {
      toast.error("Title and image are required");
      return;
    }

    setSubmitting(true);
    try {
      await uploadGalleryImage({
        title: title.trim(),
        description: description.trim(),
        uploadedBy: uploadedBy.trim(),
        file,
      });
      toast.success("Image added to repository");
      setTitle("");
      setDescription("");
      setUploadedBy("");
      setFile(null);
      load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container py-12 md:py-16 space-y-10">
      <SectionHeader
        eyebrow="Photographs"
        title="Pictures and Image Repository"
        description="Add old, new, and important family images with enough context for future generations."
      />

      <Card className="p-6 md:p-8 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold">
            <ImagePlus className="h-5 w-5 text-primary-foreground" />
          </div>
          <h2 className="font-display text-2xl font-semibold">Add an Image</h2>
        </div>
        <form onSubmit={submit} className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <Label>Title *</Label>
            <Input className="mt-1.5" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <Label>Uploaded By</Label>
            <Input className="mt-1.5" value={uploadedBy} onChange={(e) => setUploadedBy(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <Label>Description</Label>
            <Textarea className="mt-1.5" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div>
            <Label>Image *</Label>
            <Input className="mt-1.5" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </div>
          <div className="flex items-end justify-end">
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Upload Image
            </Button>
          </div>
        </form>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {loading && Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="p-5 space-y-3">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </div>
          </Card>
        ))}

        {!loading && images.length === 0 && (
          <Card className="p-10 text-center sm:col-span-2 lg:col-span-3">
            <Camera className="mx-auto h-10 w-10 text-accent" />
            <h3 className="mt-4 font-display text-2xl font-semibold">No images yet</h3>
            <p className="mt-2 text-muted-foreground">Be the first to add a photograph to the family repository.</p>
          </Card>
        )}

        {!loading && images.map((image) => (
          <Card key={String(image.id)} className="overflow-hidden shadow-soft">
            <img
              src={resolveAsset(image.imageUrl)}
              alt={image.title}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-display text-2xl font-semibold">{image.title}</h3>
              {image.description && <p className="mt-2 text-sm text-muted-foreground">{image.description}</p>}
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {image.uploadedBy ? `By ${image.uploadedBy}` : "Family archive"}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
