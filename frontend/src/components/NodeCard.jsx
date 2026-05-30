import { useMemo } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { useRates } from '../context/RateContext';

const SPEC_CONFIG = {
  vm:    { A: { label: 'CPU cores', vals: [1,2,4,8] },    B: { label: 'RAM',     vals: [2,4,8,16,32], unit: 'GB' } },
  db:    { A: { label: 'CPU cores', vals: [2,4,8] },       B: { label: 'RAM',     vals: [8,16,32,64],  unit: 'GB' } },
  lb:    { A: { label: 'Max RPS',   vals: [100,500,1000,5000] }, B: { label: 'Regions', vals: [1,2,3,5] } },
  store: { A: { label: 'Storage',   vals: [50,100,500,1000,2000], unit: 'GB' }, B: { label: 'IOPS', vals: [100,500,3000,16000] } },
};

export default function NodeCard({ node, onDragMouseDown, onStartConnect }) {
  const { updateNode, removeNode } = useWorkspace();
  const { computeCost } = useRates();

  const cost = useMemo(() => computeCost(node), [node, computeCost]);
  const spec = SPEC_CONFIG[node.type];

  const valA = spec.A.vals[node.sliderA - 1];
  const valB = spec.B.vals[node.sliderB - 1];

  // Anchor position: right-center of the card
  const handleAnchorMouseDown = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.closest('[data-node-id]').getBoundingClientRect();
    const wrap = e.currentTarget.closest('.canvas-wrap').getBoundingClientRect();
    const ax = rect.right - wrap.left;
    const ay = rect.top + rect.height / 2 - wrap.top;
    onStartConnect(node.id, ax, ay, e);
  };

  return (
    <div
      className={`node-card node-card--${node.type} ${node.online ? '' : 'node-card--offline'}`}
      style={{ left: node.x, top: node.y }}
      data-node-id={node.id}
      onMouseDown={e => onDragMouseDown(e, node.id, node.x, node.y)}
    >
      <div className="node-anchor" onMouseDown={handleAnchorMouseDown} />

      <div className="node-header">
        <span className={`node-type-dot node-type-dot--${node.type}`} />
        <span className="node-id">{node.id}</span>
        <span className={`node-status ${node.online ? 'node-status--on' : 'node-status--off'}`} />
      </div>

      <div className="node-body no-drag">
        <div className="node-cost">${cost.toFixed(2)} / mo</div>

        <label className="spec-label">
          {spec.A.label}
          <span className="spec-val">{valA}{spec.A.unit ?? ''}</span>
        </label>
        <input
          type="range" min="1" max={spec.A.vals.length} step="1" value={node.sliderA}
          onChange={e => updateNode(node.id, { sliderA: +e.target.value })}
        />

        <label className="spec-label">
          {spec.B.label}
          <span className="spec-val">{valB}{spec.B.unit ?? ''}</span>
        </label>
        <input
          type="range" min="1" max={spec.B.vals.length} step="1" value={node.sliderB}
          onChange={e => updateNode(node.id, { sliderB: +e.target.value })}
        />
      </div>

      <div className="node-footer no-drag">
        <button className="node-btn" onClick={() => updateNode(node.id, { online: !node.online })}>
          <i className="ti ti-power" aria-hidden="true" /> {node.online ? 'Stop' : 'Start'}
        </button>
        <button className="node-btn node-btn--danger" onClick={() => removeNode(node.id)}>
          <i className="ti ti-trash" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
