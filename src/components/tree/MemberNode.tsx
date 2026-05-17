import { memo } from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { ChevronDown, ChevronRight, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { MemberAvatar } from "@/components/MemberAvatar";
import type { Member } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface MemberNodeData {
  member: Member;
  spouse?: Member;
  hasChildren: boolean;
  expanded: boolean;
  isLoadingChildren?: boolean;
  onToggle: (id: string | number) => void;
  isRoot?: boolean;
}

const CirclePerson = ({ member, isRoot = false }: { member: Member; isRoot?: boolean }) => (
  <Link
    to={`/profile/${member.id}`}
    className="group flex flex-col items-center gap-1.5 min-w-[88px] max-w-[110px]"
  >
    <MemberAvatar
      member={member}
      className={cn(
        "h-16 w-16 ring-2 transition-all duration-300 group-hover:scale-105",
        isRoot ? "ring-accent shadow-glow" : "ring-card shadow-soft"
      )}
    />
    <div className="text-center leading-tight">
      <p className="font-medium text-xs truncate">{member.fullName}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground truncate">
        {member.generationNumber != null ? `Gen ${member.generationNumber}` : member.gender}
      </p>
    </div>
  </Link>
);

const MemberNode = ({ data }: NodeProps<MemberNodeData>) => {
  const { member, spouse, hasChildren, expanded, isLoadingChildren, onToggle, isRoot } = data;
  const lineageHandleLeft = spouse ? "26%" : "50%";
  return (
    <div className="relative min-w-[128px]">
      <Handle
        type="target"
        position={Position.Top}
        style={{ left: lineageHandleLeft, top: 2, transform: "translateX(-50%)" }}
        className="!bg-accent !w-2 !h-2 !border-0"
      />
      <div className="px-1 py-1">
        <div className="relative flex items-start justify-center gap-8">
          {spouse ? (
            <span className="absolute left-[4.5rem] right-[4.5rem] top-8 h-0.5 bg-accent/80" />
          ) : null}
          <span
            className="absolute top-0 h-3 w-0.5 bg-accent/80"
            style={{ left: lineageHandleLeft, transform: "translateX(-50%)" }}
          />
          <CirclePerson member={member} isRoot={isRoot} />
          {spouse ? <CirclePerson member={spouse} /> : null}
        </div>
      </div>
      {hasChildren && (
        <Button
          size="icon"
          variant="secondary"
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full shadow-soft border border-border z-10"
          disabled={isLoadingChildren}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(member.id);
          }}
        >
          {isLoadingChildren ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : expanded ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
        </Button>
      )}
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ left: lineageHandleLeft, top: 72, transform: "translateX(-50%)" }}
        className="!bg-accent !w-2 !h-2 !border-0"
      />
    </div>
  );
};

export default memo(MemberNode);
