import { useEffect, useState } from "react";
import { Bell, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SectionHeader } from "@/components/SectionHeader";
import { listUpdates } from "@/lib/api/endpoints";
import type { NewsUpdate } from "@/lib/types";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(value));

const Updates = () => {
  const [updates, setUpdates] = useState<NewsUpdate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listUpdates()
      .then((res) => setUpdates(res.content || []))
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="container py-12 md:py-16">
      <SectionHeader
        eyebrow="Announcements"
        title="New Updates"
        description="Recent family archive notes, announcements, and important information."
      />

      <div className="mt-10">
        {loading && <Skeleton className="h-72 w-full rounded-2xl" />}

        {!loading && updates.length === 0 && (
          <Card className="p-10 text-center">
            <Bell className="mx-auto h-10 w-10 text-accent" />
            <h3 className="mt-4 font-display text-2xl font-semibold">No updates yet</h3>
            <p className="mt-2 text-muted-foreground">New announcements will appear here.</p>
          </Card>
        )}

        {!loading && updates.length > 0 && (
          <Card className="p-4 md:p-6 shadow-soft">
            <Accordion type="single" collapsible className="w-full">
              {updates.map((update) => (
                <AccordionItem key={String(update.id)} value={String(update.id)} className="border-border">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="pr-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(update.publishedAt)}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold">{update.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{update.summary}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-7">
                    {update.content || update.summary}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        )}
      </div>
    </section>
  );
};

export default Updates;
