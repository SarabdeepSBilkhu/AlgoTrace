import React from 'react';
import type { VisualState } from '../core/types';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  state: VisualState;
}

export const GraphRenderer: React.FC<Props> = ({ state }) => {
  const { graph, highlightedIndices, sortedIndices } = state;

  const hasManualLayout = graph.nodes.some(n => n.x !== undefined && n.x !== 0);
  const safe = (val: number | undefined | null) => (typeof val === 'number' && !isNaN(val)) ? val : 0;

  const layout = new Map<string, { x: number; y: number }>();
  let rank = 0;

  if (!hasManualLayout) {
    const adj = new Map<string, string[]>();
    const incoming = new Set<string>();

    graph.edges.forEach(e => {
      if (!adj.has(e.source)) adj.set(e.source, []);
      adj.get(e.source)!.push(e.target);
      incoming.add(e.target);
    });

    adj.forEach((children, parentId) => {
      const pNode = graph.nodes.find(n => n.id === parentId);
      if (!pNode) return;

      children.sort((aId, bId) => {
        const a = graph.nodes.find(n => n.id === aId);
        const b = graph.nodes.find(n => n.id === bId);
        if (!a || !b) return 0;
        return a.value < b.value ? -1 : 1;
      });
    });

    const roots = graph.nodes.filter(n => !incoming.has(n.id));

    const traverse = (nodeId: string, depth: number) => {
      const children = adj.get(nodeId) || [];
      const node = graph.nodes.find(n => n.id === nodeId);
      if (!node) return;

      const left = children.filter(cId => {
        const c = graph.nodes.find(n => n.id === cId);
        return c && c.value < node.value;
      });
      const right = children.filter(cId => {
        const c = graph.nodes.find(n => n.id === cId);
        return c && c.value >= node.value;
      });

      left.forEach(c => traverse(c, depth + 1));

      layout.set(nodeId, {
        x: rank++ * 56,
        y: 50 + depth * 66
      });

      right.forEach(c => traverse(c, depth + 1));
    };

    roots.forEach(r => traverse(r.id, 0));
  }

  // Compute dynamic bounding box so wide/deep trees fit cleanly without clipping
  const positions = graph.nodes.map(n => layout.get(n.id) || { x: safe(n.x), y: safe(n.y) });
  let viewBox = '0 0 800 500';
  if (positions.length > 0) {
    const xs = positions.map(p => p.x);
    const ys = positions.map(p => p.y);
    const padX = 60;
    const padY = 50;
    const minX = Math.min(...xs) - padX;
    const maxX = Math.max(...xs) + padX;
    const minY = Math.min(...ys) - padY;
    const maxY = Math.max(...ys) + padY;
    const width = Math.max(420, maxX - minX);
    const height = Math.max(320, maxY - minY);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    viewBox = `${cx - width / 2} ${cy - height / 2} ${width} ${height}`;
  }

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'transparent',
      borderRadius: '8px',
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <svg width="100%" height="100%" viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
        <AnimatePresence>
          {graph.edges.map((edge) => {
            const source = graph.nodes.find(n => n.id === edge.source);
            const target = graph.nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;

            const sPos = layout.get(edge.source) || { x: safe(source.x), y: safe(source.y) };
            const tPos = layout.get(edge.target) || { x: safe(target.x), y: safe(target.y) };

            return (
              <motion.line
                key={edge.id}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: 1,
                  opacity: 1,
                  x1: safe(sPos.x),
                  y1: safe(sPos.y),
                  x2: safe(tPos.x),
                  y2: safe(tPos.y)
                }}
                exit={{ opacity: 0 }}
                stroke="rgba(161, 161, 170, 0.35)"
                strokeWidth="2"
              />
            );
          })}

          {graph.nodes.map((node) => {
            const isHighlighted = highlightedIndices.some(idx => String(idx) === String(node.id));
            const isSorted = sortedIndices.includes(Number(node.id));
            const pos = layout.get(node.id) || { x: safe(node.x), y: safe(node.y) };

            return (
              <motion.g
                key={node.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  x: safe(pos.x),
                  y: safe(pos.y)
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <motion.circle
                  r="20"
                  animate={{
                    stroke: isHighlighted ? '#eab308' : (isSorted ? '#22c55e' : (node.color || '#4f8ff7')),
                    strokeWidth: isHighlighted ? 2.5 : 2,
                    fill: isHighlighted ? '#252113' : '#13151a'
                  }}
                />
                <text
                  textAnchor="middle"
                  dy=".32em"
                  fill="#f4f4f5"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                  fontSize="12"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {String(node.value)}
                </text>
              </motion.g>
            );
          })}
        </AnimatePresence>
      </svg>

      {graph.nodes.length === 0 && (
        <div style={{
          position: 'absolute',
          color: 'var(--text-muted)',
          fontSize: '0.88rem',
          textAlign: 'center',
          padding: '16px'
        }}>
          Click <strong>Run Code</strong> to build and visualize the tree/graph
        </div>
      )}
    </div>
  );
};
