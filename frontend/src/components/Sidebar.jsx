const COMPONENTS = [
  { type: 'vm',    label: 'Virtual machine', icon: 'ti-server' },
  { type: 'db',    label: 'Database',        icon: 'ti-database' },
  { type: 'lb',    label: 'Load balancer',   icon: 'ti-switch-horizontal' },
  { type: 'store', label: 'Storage block',   icon: 'ti-box' },
];

export default function Sidebar() {
  const handleDragStart = (e, type) => {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', type);
  };

  return (
    <aside className="sidebar">
      <p className="sidebar-label">Components</p>
      {COMPONENTS.map(({ type, label, icon }) => (
        <div
          key={type}
          className={`comp-card comp-card--${type}`}
          draggable
          onDragStart={e => handleDragStart(e, type)}
          title={`Drag ${label} onto canvas`}
        >
          <i className={`ti ${icon}`} aria-hidden="true" />
          {label}
        </div>
      ))}
    </aside>
  );
}
