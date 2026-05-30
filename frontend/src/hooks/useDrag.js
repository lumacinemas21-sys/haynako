import { useRef, useCallback } from 'react';

const SNAP = 24;
const snap = v => Math.round(v / SNAP) * SNAP;

/**
 * useDrag — returns a mousedown handler that tracks drag motion
 * and calls onMove(id, x, y) with snapped coordinates.
 *
 * Usage:
 *   const { onMouseDown } = useDrag({ onMove: updateNode });
 *   <div onMouseDown={e => onMouseDown(e, node.id, node.x, node.y)} />
 */
export function useDrag({ onMove, containerRef }) {
  const state = useRef(null);

  const onMouseDown = useCallback((e, id, nodeX, nodeY) => {
    if (e.target.closest('.no-drag')) return;
    e.preventDefault();

    state.current = {
      id,
      offX: e.clientX - nodeX,
      offY: e.clientY - nodeY,
    };

    const onMouseMove = (e) => {
      if (!state.current) return;
      const wrap = containerRef.current?.getBoundingClientRect() ?? { left: 0, top: 0, width: 9999, height: 9999 };
      const x = snap(Math.max(0, Math.min(e.clientX - state.current.offX, wrap.width - 148)));
      const y = snap(Math.max(0, Math.min(e.clientY - state.current.offY, wrap.height - 160)));
      onMove(state.current.id, x, y);
    };

    const onMouseUp = () => {
      state.current = null;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [onMove, containerRef]);

  return { onMouseDown };
}
