import React, { useState, useRef, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayersIcon, ChevronDownIcon, CloseIcon } from './Icons';
import type { AlgoCategory, AlgoPreset } from '../algorithms/algorithmLibrary';

interface Props {
    presets: Record<string, AlgoPreset>;
    selectedAlgo: string;
    onSelect: (name: string, preset: AlgoPreset, mode: 'array' | 'graph') => void;
}

const CATEGORY_ORDER: AlgoCategory[] = [
    'Sorting',
    'Divide & Conquer',
    'String & Geometry',
    'Dynamic Programming',
    'Trees & Graphs',
    'Greedy & Shortest Path',
    'Advanced & Transform',
    'Backtracking & Approx'
];

export const AlgorithmSelector: React.FC<Props> = ({ presets, selectedAlgo, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<AlgoCategory | 'All'>('All');
    const searchInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setActiveCategory('All');
            setTimeout(() => searchInputRef.current?.focus(), 30);
        }
    }, [isOpen]);

    const grouped = useMemo(() => {
        const q = query.trim().toLowerCase();
        const map = new Map<AlgoCategory, Array<[string, AlgoPreset]>>();
        CATEGORY_ORDER.forEach(cat => map.set(cat, []));

        Object.entries(presets).forEach(([name, preset]) => {
            const cat: AlgoCategory = preset.category ?? (preset.mode === 'array' ? 'Sorting' : 'Trees & Graphs');
            if (activeCategory !== 'All' && cat !== activeCategory) return;
            if (q && !name.toLowerCase().includes(q) && !cat.toLowerCase().includes(q)) return;
            if (!map.has(cat)) map.set(cat, []);
            map.get(cat)!.push([name, preset]);
        });

        return Array.from(map.entries()).filter(([, items]) => items.length > 0);
    }, [presets, query, activeCategory]);

    const totalCount = Object.keys(presets).length;

    const handleSelect = (name: string, preset: AlgoPreset) => {
        onSelect(name, preset, preset.mode);
        setIsOpen(false);
    };

    const modal = (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="algo-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) setIsOpen(false);
                    }}
                >
                    <motion.div
                        className="algo-modal-window"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Algorithm Library"
                        initial={{ opacity: 0, scale: 0.96, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 10 }}
                        transition={{ duration: 0.16 }}
                    >
                        <div className="algo-modal-header">
                            <div className="algo-modal-title-group">
                                <LayersIcon size={17} />
                                <h2>Algorithm Library</h2>
                                <span className="viz-badge">{totalCount} algorithms</span>
                            </div>
                            <button
                                type="button"
                                className="algo-modal-close"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close algorithm library"
                            >
                                <CloseIcon size={16} />
                            </button>
                        </div>

                        <div className="algo-modal-controls">
                            <input
                                ref={searchInputRef}
                                type="text"
                                className="algo-search-input"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search algorithms (e.g. KMP, Dijkstra, Knapsack, Convex Hull)..."
                                aria-label="Search algorithms"
                            />
                            <div className="algo-filter-pills" role="tablist" aria-label="Algorithm categories">
                                <button
                                    type="button"
                                    className={`algo-filter-pill ${activeCategory === 'All' ? 'is-active' : ''}`}
                                    onClick={() => setActiveCategory('All')}
                                >
                                    All
                                </button>
                                {CATEGORY_ORDER.map((cat) => (
                                    <button
                                        key={cat}
                                        type="button"
                                        className={`algo-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                                        onClick={() => setActiveCategory(cat)}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="algo-modal-body">
                            {grouped.length === 0 ? (
                                <div className="algo-empty-search">
                                    No matching algorithms found for "{query}".
                                </div>
                            ) : (
                                <div className="algo-categories-grid">
                                    {grouped.map(([category, items]) => (
                                        <div key={category} className="algo-dropdown-col">
                                            <div className="algo-dropdown-heading">{category}</div>
                                            {items.map(([name, preset]) => (
                                                <button
                                                    key={name}
                                                    type="button"
                                                    className={`dropdown-option ${selectedAlgo === name ? 'is-selected' : ''}`}
                                                    onClick={() => handleSelect(name, preset)}
                                                >
                                                    <span className="dropdown-option-name">
                                                        {selectedAlgo === name && <span className="dropdown-dot" />}
                                                        <span>{name}</span>
                                                    </span>
                                                    <span className="algo-mode-tag">
                                                        {preset.mode === 'array' ? 'Array' : 'Graph'}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <>
            <button
                type="button"
                className={`selector-btn ${selectedAlgo ? '' : 'is-placeholder'}`}
                onClick={() => setIsOpen(true)}
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                style={{ minWidth: '220px' }}
            >
                <LayersIcon size={15} />
                <span style={{ flex: 1, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {selectedAlgo || 'Select an algorithm'}
                </span>
                <ChevronDownIcon size={14} />
            </button>
            {createPortal(modal, document.body)}
        </>
    );
};
