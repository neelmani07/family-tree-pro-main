import { BaseEdge, EdgeProps } from "reactflow";

const LineageBusEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  style,
}: EdgeProps) => {
  // Draw a shared-looking horizontal lineage bus above children.
  const busY = sourceY + 18;
  const d = `M ${sourceX} ${sourceY} L ${sourceX} ${busY} L ${targetX} ${busY} L ${targetX} ${targetY}`;

  return (
    <BaseEdge
      id={id}
      path={d}
      style={{
        stroke: "hsl(var(--accent))",
        strokeWidth: 2.5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...style,
      }}
    />
  );
};

export default LineageBusEdge;
