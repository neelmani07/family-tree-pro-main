import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Layers } from "lucide-react";
import { MemberAvatar } from "./MemberAvatar";
import type { Member } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const MemberCard = ({ member, index = 0 }: { member: Member; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
  >
    <Link to={`/profile/${member.id}`}>
      <Card className="group p-5 hover:shadow-elegant hover:border-accent/40 transition-all duration-300 cursor-pointer">
        <div className="flex items-center gap-4">
          <MemberAvatar member={member} className="h-14 w-14" />
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-xl font-semibold truncate group-hover:text-primary transition-colors">
              {member.fullName}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-muted-foreground">
              {member.village && (
                <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {member.village}</span>
              )}
              {member.generationNumber != null && (
                <span className="inline-flex items-center gap-1"><Layers className="h-3 w-3" /> Gen {member.generationNumber}</span>
              )}
            </div>
          </div>
          {member.gender && (
            <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
              {member.gender}
            </Badge>
          )}
        </div>
        {member.profession && (
          <p className="mt-3 text-sm text-muted-foreground line-clamp-1">{member.profession}</p>
        )}
      </Card>
    </Link>
  </motion.div>
);
