import { useState, useCallback, useRef } from 'react';

/**
 * useConnect — manages the in-progress bezier line drawn while
 * the user drags from an anchor point to another node.
 *
 * Returns:
 *   draftPath  — SVG path string for the in-progress line (or null)
 *   startConnect(fromId, anchorX, anchorY) — call on anchor mousedown
 *   finishConnect(toId) — call when mouse is released over a target node
 *   cancelConnect() — call on mouseup over empty canvas
 */
export function useConnect({ onConnect, containerRef }) {
  const [draftPath, setDraftPath] = useState(null);
  const fromRef = useRef(null);
  const startPos = useRef(null);

  const startConnect = useCallback((fromId, anchorX, anchorY, e) => {
    e.stopPropagation();
    fromRef.current = fromId;
    startPos.current = { x: anchorX, y: anchorY };

    const onMouseMove = (ev) => {
      const wrap = containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
      const tx = ev.clientX - wrap.left;
      const ty = ev.clientY - wrap.top;
      const { x: sx, y: sy } = startPos.current;
      const cx = (sx + tx) / 2;
      setDraftPath(`M${sx},${sy} C${cx},${sy} ${cx},${ty} ${tx},${ty}`);
    };

    const onMouseUp = (ev) => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      // Hit-test: did we land on a node?
      const wrap = containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0 };
      const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-node-id]');
      const toId = el?.dataset?.nodeId;

      if (toId && toId !== fromRef.current) {
        onConnect(fromRef.current, toId);
      }

      setDraftPath(null);
      fromRef.current = null;
      startPos.current = null;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [onConnect, containerRef]);

  return { draftPath, startConnect };
}
