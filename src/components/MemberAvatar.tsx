import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { resolveAsset } from "@/lib/api/client";
import type { Member } from "@/lib/types";
import { cn } from "@/lib/utils";

const initials = (name: string) =>
  name.split(" ").map((p) => p[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();

export const MemberAvatar = ({
  member,
  className,
}: {
  member: Pick<Member, "fullName" | "photoUrl" | "gender">;
  className?: string;
}) => (
  <Avatar className={cn("ring-2 ring-border bg-secondary", className)}>
    {member.photoUrl && <AvatarImage src={resolveAsset(member.photoUrl)} alt={member.fullName} />}
    <AvatarFallback className="bg-gold text-primary-foreground font-medium">
      {initials(member.fullName || "?")}
    </AvatarFallback>
  </Avatar>
);
