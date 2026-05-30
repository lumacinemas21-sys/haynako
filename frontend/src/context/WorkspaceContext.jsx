import { createContext, useContext, useState, useCallback } from 'react';

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const addNode = useCallback((type, x, y) => {
    const count = nodes.filter(n => n.type === type).length + 1;
    const id = `${type}-${String(count).padStart(2, '0')}`;
    setNodes(prev => [...prev, {
      id, type, x, y,
      online: true,
      sliderA: 1,
      sliderB: 1,
    }]);
  }, [nodes]);

  const updateNode = useCallback((id, patch) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, ...patch } : n));
  }, []);

  const removeNode = useCallback((id) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setConnections(prev => prev.filter(c => c.from !== id && c.to !== id));
    if (selectedId === id) setSelectedId(null);
  }, [selectedId]);

  const addConnection = useCallback((from, to) => {
    const dup = connections.find(
      c => (c.from === from && c.to === to) || (c.from === to && c.to === from)
    );
    if (!dup) setConnections(prev => [...prev, { from, to }]);
  }, [connections]);

  const removeConnection = useCallback((from, to) => {
    setConnections(prev =>
      prev.filter(c => !(c.from === from && c.to === to))
    );
  }, []);

  return (
    <WorkspaceContext.Provider value={{
      nodes, connections, selectedId,
      setSelectedId, addNode, updateNode,
      removeNode, addConnection, removeConnection,
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export const useWorkspace = () => useContext(WorkspaceContext);
