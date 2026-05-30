import { useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { useRates } from '../context/RateContext';
import api from '../api';

export default function TopBar() {
  const { nodes, connections } = useWorkspace();
  const { computeCost } = useRates();
  const [status, setStatus] = useState('idle'); // idle | saving | saved | error

  const totalCost = nodes.reduce((sum, n) => sum + computeCost(n), 0).toFixed(2);

  const saveLayout = async () => {
    setStatus('saving');
    try {
      await api.post('/architectures', {
        name: 'My architecture',
        canvas_layout_json: { nodes, connections },
      });
      setStatus('saved');
      setTimeout(() => setStatus('idle'), 2500);
    } catch (err) {
      // 422 topology errors surface to DiagPanel via the error payload
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <header className="topbar">
      <span className="topbar-brand">
        <i className="ti ti-topology-star-3" /> CloudSim
      </span>
      <span className="topbar-cost">
        Total: <strong>${totalCost}</strong> / mo
      </span>
      <button
        className={`save-btn save-btn--${status}`}
        onClick={saveLayout}
        disabled={status === 'saving'}
      >
        {status === 'saving' && <i className="ti ti-loader-2 spin" />}
        {status === 'saved'  && <i className="ti ti-check" />}
        {status === 'error'  && <i className="ti ti-alert-triangle" />}
        {status === 'idle'   && <i className="ti ti-device-floppy" />}
        {status === 'saving' ? ' Saving…' : status === 'saved' ? ' Saved' : status === 'error' ? ' Failed' : ' Save layout'}
      </button>
    </header>
  );
}
