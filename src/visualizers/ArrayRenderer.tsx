import React from 'react';
import type { VisualState } from '../core/types';
import { motion, AnimatePresence } from 'framer-motion';
import './ArrayRenderer.css';

interface Props {
  state: VisualState;
}

export const ArrayRenderer: React.FC<Props> = ({ state }) => {
  const { array, highlightedIndices, sortedIndices, itemIds } = state;

  const getVal = (v: number | string): number => {
    if (typeof v === 'number') return v;
    if (typeof v === 'string' && v.length > 0) return v.charCodeAt(0);
    return 0;
  };

  const vals = array.map(getVal);
  const maxValue = Math.max(...vals, 1);
  const showLabels = array.length <= 24;

  return (
    <div className="array-container">
      <AnimatePresence>
        {array.map((val, idx) => {
          const isHighlighted = highlightedIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);
          const key = itemIds ? itemIds[idx] : idx;

          const heightPct = Math.max(4, (getVal(val) / maxValue) * 90);
          const wrapperClass = `array-bar-wrapper ${isSorted ? 'is-sorted' : ''} ${isHighlighted ? 'is-highlighted' : ''}`;

          return (
            <motion.div
              layout
              key={key}
              className={wrapperClass}
              title={`Index ${idx}: ${val}`}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 32
              }}
            >
              {showLabels && (
                <span className="array-bar-label">{String(val)}</span>
              )}
              <motion.div
                className="array-bar"
                style={{ height: `${heightPct}%` }}
                initial={{ opacity: 0, scaleY: 0.7 }}
                animate={{
                  opacity: 1,
                  scaleY: 1,
                  backgroundColor: isHighlighted
                    ? '#eab308'
                    : isSorted
                      ? '#22c55e'
                      : '#4f8ff7'
                }}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 32
                }}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
