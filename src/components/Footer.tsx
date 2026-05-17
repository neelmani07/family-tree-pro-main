import { TreePine } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border/60 bg-card/50 mt-24">
    <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <TreePine className="h-4 w-4" />
        <span className="font-display text-base text-foreground">Jamsi's Lineage Tree</span>
        <span>· Preserving Jamsi ancestry, honoring family legacy.</span>
      </div>
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Jamsi Family Archive.</p>
    </div>
  </footer>
);
