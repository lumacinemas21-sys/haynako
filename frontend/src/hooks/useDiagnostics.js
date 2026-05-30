import { useMemo } from 'react';

/**
 * useDiagnostics — mirrors the backend topology validator in the browser.
 * Runs on every nodes/connections change so the user sees issues before saving.
 *
 * Returns an array of { level: 'ok'|'warn'|'error', message: string }
 */
export function useDiagnostics(nodes, connections) {
  return useMemo(() => {
    const results = [];
    if (nodes.length === 0) return results;

    const online = nodes.filter(n => n.online);
    const offline = nodes.filter(n => !n.online);

    if (online.length) results.push({ level: 'ok', message: `${online.length} node${online.length > 1 ? 's' : ''} running` });
    if (offline.length) results.push({ level: 'error', message: `${offline.length} node${offline.length > 1 ? 's' : ''} offline` });

    // Isolated nodes
    const connected = new Set(connections.flatMap(c => [c.from, c.to]));
    const isolated = nodes.filter(n => !connected.has(n.id));
    if (isolated.length) results.push({ level: 'warn', message: `${isolated.length} node${isolated.length > 1 ? 's' : ''} unconnected` });

    // Storage must have at least one connection
    const badStorage = nodes.filter(n => n.type === 'store' && !connected.has(n.id));
    badStorage.forEach(n => results.push({ level: 'error', message: `${n.id} has no access channel` }));

    // Load balancer must connect to a VM
    const lbs = nodes.filter(n => n.type === 'lb');
    lbs.forEach(lb => {
      const peers = connections
        .filter(c => c.from === lb.id || c.to === lb.id)
        .map(c => c.from === lb.id ? c.to : c.from);
      const hasVm = peers.some(pid => nodes.find(n => n.id === pid)?.type === 'vm');
      if (!hasVm) results.push({ level: 'warn', message: `${lb.id} not linked to any VM` });
    });

    if (connections.length) results.push({ level: 'ok', message: `${connections.length} connection${connections.length > 1 ? 's' : ''} mapped` });

    return results;
  }, [nodes, connections]);
}
