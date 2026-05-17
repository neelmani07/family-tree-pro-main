import { cn } from "@/lib/utils";

export const SectionHeader = ({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) => (
  <div className={cn("space-y-3", align === "center" && "text-center mx-auto max-w-2xl", className)}>
    {eyebrow && (
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
    )}
    <h2 className="font-display text-3xl md:text-4xl font-semibold text-balance">{title}</h2>
    {description && <p className="text-muted-foreground text-balance">{description}</p>}
  </div>
);
