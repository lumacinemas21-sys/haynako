import { useMemo } from 'react';

/**
 * SvgOverlay — pure render layer for bezier connections.
 * pointer-events: none so it never intercepts canvas interactions.
 *
 * Anchor positions:
 *   from: right-center of the source card  (x + 148, y + 80)
 *   to:   left-center of the target card   (x,       y + 80)
 */
const CARD_W = 148;
const CARD_H = 160;

function anchorOut(node) {
  return { x: node.x + CARD_W, y: node.y + CARD_H / 2 };
}
function anchorIn(node) {
  return { x: node.x, y: node.y + CARD_H / 2 };
}
function bezier(from, to) {
  const cx = (from.x + to.x) / 2;
  return `M${from.x},${from.y} C${cx},${from.y} ${cx},${to.y} ${to.x},${to.y}`;
}

export default function SvgOverlay({ nodes, connections, draftPath }) {
  const paths = useMemo(() => {
    return connections.map(c => {
      const fromNode = nodes.find(n => n.id === c.from);
      const toNode   = nodes.find(n => n.id === c.to);
      if (!fromNode || !toNode) return null;
      const online = fromNode.online && toNode.online;
      return {
        key: `${c.from}-${c.to}`,
        d: bezier(anchorOut(fromNode), anchorIn(toNode)),
        online,
      };
    }).filter(Boolean);
  }, [nodes, connections]);

  return (
    <svg className="svg-overlay" style={{ pointerEvents: 'none' }}>
      <defs>
        <marker id="arrow-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="#1D9E75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="arrow-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="#E24B4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id="arrow-draft" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="#378ADD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {paths.map(({ key, d, online }) => (
        <path
          key={key}
          d={d}
          fill="none"
          stroke={online ? '#1D9E75' : '#E24B4A'}
          strokeWidth="1.5"
          strokeDasharray={online ? undefined : '6 4'}
          markerEnd={online ? 'url(#arrow-ok)' : 'url(#arrow-err)'}
        />
      ))}

      {draftPath && (
        <path
          d={draftPath}
          fill="none"
          stroke="#378ADD"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          markerEnd="url(#arrow-draft)"
        />
      )}
    </svg>
  );
}
