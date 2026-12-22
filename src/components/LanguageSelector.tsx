import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CodeIcon, ChevronDownIcon } from './Icons';

type Language = 'javascript' | 'python' | 'java' | 'cpp';

interface Props {
    language: Language | '';
    onLanguageChange: (language: Language) => void;
    disabled?: boolean;
}

const languageLabels: Record<Language, string> = {
    javascript: 'JavaScript',
    python: 'Python',
    java: 'Java',
    cpp: 'C++'
};

export const LanguageSelector: React.FC<Props> = ({ language, onLanguageChange, disabled }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleSelect = (lang: Language) => {
        onLanguageChange(lang);
        setIsOpen(false);
    };

    return (
        <div ref={containerRef} style={{ position: 'relative', zIndex: 20 }}>
            <button
                type="button"
                className={`selector-btn ${language ? '' : 'is-placeholder'}`}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                disabled={disabled}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                style={{
                    height: '32px',
                    minWidth: '142px',
                    fontSize: '0.82rem',
                    opacity: disabled ? 0.55 : 1,
                    cursor: disabled ? 'not-allowed' : 'pointer'
                }}
            >
                <CodeIcon size={14} />
                <span style={{ flex: 1, textAlign: 'left' }}>
                    {language ? languageLabels[language] : 'Language'}
                </span>
                <ChevronDownIcon size={13} />
            </button>

            <AnimatePresence>
                {isOpen && !disabled && (
                    <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.14 }}
                        role="listbox"
                        aria-label="Language"
                        style={{
                            position: 'absolute',
                            top: 'calc(100% + 6px)',
                            right: 0,
                            background: 'rgba(20, 20, 25, 0.98)',
                            backdropFilter: 'blur(16px)',
                            WebkitBackdropFilter: 'blur(16px)',
                            border: '1px solid var(--border-strong)',
                            borderRadius: '10px',
                            boxShadow: '0 16px 36px rgba(0, 0, 0, 0.5)',
                            padding: '6px',
                            minWidth: '150px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px'
                        }}
                    >
                        {(Object.keys(languageLabels) as Language[]).map((lang) => (
                            <button
                                key={lang}
                                type="button"
                                role="option"
                                aria-selected={language === lang}
                                className={`dropdown-option ${language === lang ? 'is-selected' : ''}`}
                                onClick={() => handleSelect(lang)}
                            >
                                {language === lang && <span className="dropdown-dot" />}
                                <span>{languageLabels[lang]}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
