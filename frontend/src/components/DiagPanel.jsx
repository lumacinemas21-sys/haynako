import { useWorkspace } from '../context/WorkspaceContext';
import { useDiagnostics } from '../hooks/useDiagnostics';

const ICON = { ok: 'ti-circle-check', warn: 'ti-alert-triangle', error: 'ti-circle-x' };

const REGIONS = [
  'ap-southeast-1 (Singapore)',
  'us-east-1 (N. Virginia)',
  'eu-west-1 (Ireland)',
  'ap-northeast-1 (Tokyo)',
];

export default function DiagPanel() {
  const { nodes, connections } = useWorkspace();
  const diags = useDiagnostics(nodes, connections);

  return (
    <aside className="diag-panel">
      <h3 className="diag-title">
        <i className="ti ti-activity" aria-hidden="true" /> Diagnostics
      </h3>

      <ul className="diag-list">
        {diags.length === 0 ? (
          <li className="diag-item diag-item--ok">
            <i className="ti ti-circle-check" aria-hidden="true" /> Drop components to start
          </li>
        ) : diags.map((d, i) => (
          <li key={i} className={`diag-item diag-item--${d.level}`}>
            <i className={`ti ${ICON[d.level]}`} aria-hidden="true" /> {d.message}
          </li>
        ))}
      </ul>

      <div className="diag-section">
        <label className="diag-section-label">Region</label>
        <select className="region-select">
          {REGIONS.map(r => <option key={r}>{r}</option>)}
        </select>
      </div>

      <div className="diag-section">
        <p className="conn-hint">
          Hover a node and drag the blue anchor to connect components.
        </p>
      </div>
    </aside>
  );
}
