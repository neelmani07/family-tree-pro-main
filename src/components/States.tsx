import { Skeleton } from "@/components/ui/skeleton";

export const MemberCardSkeleton = () => (
  <div className="p-5 rounded-xl border border-border bg-card">
    <div className="flex items-center gap-4">
      <Skeleton className="h-14 w-14 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  </div>
);

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) => (
  <div className="text-center py-16 px-6 rounded-2xl border border-dashed border-border bg-card/50">
    {Icon && (
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-secondary">
        <Icon className="h-6 w-6 text-muted-foreground" />
      </div>
    )}
    <h3 className="font-display text-xl font-semibold">{title}</h3>
    {description && <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);
