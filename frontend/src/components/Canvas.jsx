import { useRef } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { useDrag } from '../hooks/useDrag';
import { useConnect } from '../hooks/useConnect';
import NodeCard from './NodeCard';
import SvgOverlay from './SvgOverlay';

const SNAP = 24;
const snap = v => Math.round(v / SNAP) * SNAP;

export default function Canvas() {
  const { nodes, connections, addNode, updateNode, addConnection } = useWorkspace();
  const containerRef = useRef(null);

  const { onMouseDown: onDragMouseDown } = useDrag({
    onMove: (id, x, y) => updateNode(id, { x, y }),
    containerRef,
  });

  const { draftPath, startConnect } = useConnect({
    onConnect: addConnection,
    containerRef,
  });

  const handleDrop = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/plain');
    if (!type) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = snap(Math.max(0, e.clientX - rect.left - 74));
    const y = snap(Math.max(0, e.clientY - rect.top - 50));
    addNode(type, x, y);
  };

  return (
    <div
      className="canvas-wrap"
      ref={containerRef}
      onDragOver={e => e.preventDefault()}
      onDrop={handleDrop}
    >
      <GridBackground />
      <SvgOverlay
        nodes={nodes}
        connections={connections}
        draftPath={draftPath}
      />
      {nodes.map(node => (
        <NodeCard
          key={node.id}
          node={node}
          onDragMouseDown={onDragMouseDown}
          onStartConnect={startConnect}
        />
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <svg className="grid-bg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth="0.5" className="grid-line" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}
