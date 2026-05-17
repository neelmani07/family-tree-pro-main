import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactFlow, {
  Background, BackgroundVariant, Controls, MiniMap, Node, Edge,
  ReactFlowProvider, useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";
import { ArrowLeft, ChevronsDown, Info, Minimize2, RefreshCcw } from "lucide-react";
import { getRootTree, getChildrenTree } from "@/lib/api/endpoints";
import type { TreeNode } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import MemberNode, { MemberNodeData } from "@/components/tree/MemberNode";
import LineageBusEdge from "@/components/tree/LineageBusEdge";
import { toast } from "sonner";

const nodeTypes = { member: MemberNode };
const edgeTypes = { lineageBus: LineageBusEdge };

const NODE_W_SINGLE = 130;
const NODE_W_COUPLE = 220;
const NODE_H = 120;
const H_GAP = 26;
const V_GAP = 110;

interface InternalNode {
  id: string;
  member: TreeNode["member"];
  spouse?: TreeNode["member"];
  children: InternalNode[];
  expanded: boolean;
  loadedChildren: boolean;
}

const fromTree = (n: TreeNode, depth = 0): InternalNode => ({
  id: String(n.member.id),
  member: n.member,
  spouse: n.spouses?.[0],
  children: (n.children || []).map((c) => fromTree(c, depth + 1)),
  expanded: false,
  loadedChildren: (n.children || []).length > 0,
});

const nodeWidth = (n: InternalNode): number => (n.spouse ? NODE_W_COUPLE : NODE_W_SINGLE);

// Compute subtree width recursively
const subtreeWidth = (n: InternalNode): number => {
  const currentWidth = nodeWidth(n);
  if (!n.expanded || n.children.length === 0) return currentWidth;
  const childrenW = n.children.reduce((s, c) => s + subtreeWidth(c), 0) + (n.children.length - 1) * H_GAP;
  return Math.max(currentWidth, childrenW);
};

const layout = (
  root: InternalNode,
  onToggle: (id: string | number) => void,
  loadingIds: Set<string>
): { nodes: Node<MemberNodeData>[]; edges: Edge[] } => {
  const nodes: Node<MemberNodeData>[] = [];
  const edges: Edge[] = [];

  const place = (n: InternalNode, x: number, y: number, isRoot = false) => {
    const w = subtreeWidth(n);
    const width = nodeWidth(n);
    const cx = x + w / 2;
    nodes.push({
      id: n.id,
      position: { x: cx - width / 2, y },
      type: "member",
      data: {
        member: n.member,
        spouse: n.spouse,
        hasChildren: n.children.length > 0 || !n.loadedChildren,
        expanded: n.expanded,
        isLoadingChildren: loadingIds.has(String(n.id)),
        onToggle,
        isRoot,
      },
      draggable: false,
    });

    if (n.expanded && n.children.length) {
      let cursor = x;
      for (const child of n.children) {
        const cw = subtreeWidth(child);
        place(child, cursor, y + V_GAP);
        edges.push({
          id: `${n.id}-${child.id}`,
          source: n.id,
          target: child.id,
          type: "lineageBus",
        });
        cursor += cw + H_GAP;
      }
    }
  };

  place(root, 0, 0, true);
  return { nodes, edges };
};

const TreeView = ({ rootId }: { rootId: string }) => {
  const [root, setRoot] = useState<InternalNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());
  const { fitView } = useReactFlow();

  useEffect(() => {
    setLoading(true);
    getRootTree(rootId, 0)
      .then((t) => {
        const initial = fromTree(t);
        initial.expanded = false;
        initial.children = [];
        initial.loadedChildren = false;
        setRoot(initial);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [rootId]);

  const updateNode = useCallback(
    (id: string | number, updater: (n: InternalNode) => InternalNode) => {
      setRoot((prev) => {
        if (!prev) return prev;
        const walk = (n: InternalNode): InternalNode => {
          if (String(n.id) === String(id)) return updater(n);
          return { ...n, children: n.children.map(walk) };
        };
        return walk(prev);
      });
    },
    []
  );

  const onToggle = useCallback(
    async (id: string | number): Promise<void> => {
      const nodeId = String(id);
      if (loadingIds.has(nodeId)) return;
      let needsLoad = false;
      updateNode(id, (n) => {
        if (!n.expanded && !n.loadedChildren) needsLoad = true;
        return { ...n, expanded: !n.expanded };
      });
      if (needsLoad) {
        setLoadingIds((prev) => {
          const next = new Set(prev);
          next.add(nodeId);
          return next;
        });
        try {
          const kids = await getChildrenTree(id, 0);
          updateNode(id, (n) => ({
            ...n,
            loadedChildren: true,
            children: (kids || []).map((c) => {
              const child = fromTree(c);
              child.expanded = false;
              child.children = [];
              child.loadedChildren = false;
              return child;
            }),
          }));
        } catch (e: any) {
          toast.error(e.message || "Failed to load branch");
        } finally {
          setLoadingIds((prev) => {
            const next = new Set(prev);
            next.delete(nodeId);
            return next;
          });
        }
      }
      setTimeout(() => fitView({ duration: 600, padding: 0.2 }), 80);
    },
    [updateNode, fitView, loadingIds]
  );

  const collectNodes = useCallback((node: InternalNode): InternalNode[] => {
    return [node, ...node.children.flatMap(collectNodes)];
  }, []);

  const setExpandedForAll = useCallback((expanded: boolean) => {
    setRoot((prev) => {
      if (!prev) return prev;
      const walk = (n: InternalNode): InternalNode => ({
        ...n,
        expanded: n.children.length > 0 ? expanded : n.expanded,
        children: n.children.map(walk),
      });
      return walk(prev);
    });
    setTimeout(() => fitView({ duration: 600, padding: 0.2 }), 80);
  }, [fitView]);

  const growOneLevel = useCallback(async () => {
    if (!root) return;
    const frontier = collectNodes(root).filter((n) => n.expanded && !n.loadedChildren);
    if (frontier.length === 0) {
      toast.message("No more visible branches to grow.");
      return;
    }
    for (const n of frontier) {
      await onToggle(n.id);
    }
  }, [root, collectNodes, onToggle]);

  const { nodes, edges } = useMemo(
    () => (root ? layout(root, onToggle, loadingIds) : { nodes: [], edges: [] }),
    [root, onToggle, loadingIds]
  );

  const stats = useMemo(() => {
    if (!root) return { total: 0, visible: 0 };
    const all = collectNodes(root);
    const visibleCount = nodes.length;
    return { total: all.length, visible: visibleCount };
  }, [root, nodes, collectNodes]);

  if (loading) return <Skeleton className="h-[70vh] w-full rounded-2xl" />;
  if (error || !root) {
    return (
      <Card className="p-10 text-center">
        <h3 className="font-display text-2xl">Couldn't load tree</h3>
        <p className="mt-2 text-muted-foreground">{error || "No tree available."}</p>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-muted-foreground">
          Showing {stats.visible} visible nodes
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={growOneLevel}>
            <ChevronsDown className="h-4 w-4 mr-2" />
            Grow one level
          </Button>
          <Button size="sm" variant="outline" onClick={() => setExpandedForAll(true)}>
            <RefreshCcw className="h-4 w-4 mr-2" />
            Expand loaded
          </Button>
          <Button size="sm" variant="outline" onClick={() => setExpandedForAll(false)}>
            <Minimize2 className="h-4 w-4 mr-2" />
            Collapse loaded
          </Button>
        </div>
      </div>
      <div className="h-[78vh] w-full rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.25 }}
        proOptions={{ hideAttribution: true }}
        minZoom={0.2}
        maxZoom={1.6}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} className="!bg-parchment" />
        <Controls className="!bg-card !border-border" />
        <MiniMap pannable zoomable className="!bg-card !border-border" maskColor="hsl(var(--muted) / 0.6)" nodeColor="hsl(var(--accent))" />
      </ReactFlow>
      </div>
    </div>
  );
};

const Tree = () => {
  const { rootId } = useParams();
  return (
    <section className="container py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <Button asChild variant="ghost" size="sm" className="mb-2">
            <Link to="/public-home"><ArrowLeft className="h-4 w-4 mr-2" /> Home</Link>
          </Button>
          <h1 className="font-display text-3xl md:text-4xl font-semibold">Family Tree</h1>
          <p className="text-muted-foreground mt-1">Pan, zoom, and expand branches to explore generations.</p>
        </div>
        <Card className="px-4 py-3 flex items-center gap-3 text-xs text-muted-foreground">
          <Info className="h-4 w-4 text-accent" />
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent" /> Member</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 bg-accent" /> Spouse / Lineage</span>
          </div>
        </Card>
      </div>
      <ReactFlowProvider>
        <TreeView rootId={rootId || "1"} />
      </ReactFlowProvider>
    </section>
  );
};

export default Tree;
