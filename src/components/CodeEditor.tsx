import React, { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { LanguageSelector } from './LanguageSelector';
import { PlayIcon } from './Icons';

type Language = 'javascript' | 'python' | 'java' | 'cpp';

interface Props {
    code: string;
    onCodeChange: (code: string) => void;
    onRun: () => void;
    activeLine?: number;
    isPlaying?: boolean;
    language?: Language | '';
    onLanguageChange?: (language: Language | '') => void;
}

export const CodeEditor: React.FC<Props> = ({
    code,
    onCodeChange,
    onRun,
    activeLine,
    isPlaying,
    language = 'javascript',
    onLanguageChange,
}) => {
    const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
    const decorationsCollectionRef = useRef<editor.IEditorDecorationsCollection | null>(null);

    const handleEditorDidMount = (editorInstance: editor.IStandaloneCodeEditor) => {
        editorRef.current = editorInstance;
        decorationsCollectionRef.current = editorInstance.createDecorationsCollection();
    };

    useEffect(() => {
        if (!editorRef.current || !decorationsCollectionRef.current) return;

        const editorInstance = editorRef.current;
        const decorationsCollection = decorationsCollectionRef.current;

        decorationsCollection.clear();

        if (activeLine !== undefined && activeLine > 0) {
            decorationsCollection.set([
                {
                    range: {
                        startLineNumber: activeLine,
                        startColumn: 1,
                        endLineNumber: activeLine,
                        endColumn: 1
                    },
                    options: {
                        isWholeLine: true,
                        className: 'active-line-highlight',
                        glyphMarginClassName: 'active-line-glyph'
                    }
                }
            ]);

            editorInstance.revealLineInCenter(activeLine);
        }
    }, [activeLine]);

    const isSimulatedLang = Boolean(language && language !== 'javascript');

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '100%',
            height: '100%',
            padding: '16px 20px',
            boxSizing: 'border-box'
        }}>
            <style>{`
                .active-line-highlight {
                    background-color: rgba(245, 158, 11, 0.16) !important;
                    border-left: 3px solid #f59e0b !important;
                }
                .active-line-glyph {
                    background-color: #f59e0b !important;
                    width: 4px !important;
                }
            `}</style>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                paddingBottom: '10px',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        Code Editor
                    </span>
                    {isPlaying && (
                        <span style={{
                            fontSize: '0.72rem',
                            fontFamily: 'var(--font-mono)',
                            color: '#fbbf24',
                            background: 'var(--warning-soft)',
                            border: '1px solid rgba(245, 158, 11, 0.3)',
                            padding: '2px 8px',
                            borderRadius: '999px',
                            fontWeight: 500
                        }}>
                            Running
                        </span>
                    )}
                    {isSimulatedLang && (
                        <span
                            title="Non-JavaScript presets are visualized using their equivalent JavaScript trace"
                            style={{
                                fontSize: '0.72rem',
                                fontFamily: 'var(--font-mono)',
                                color: 'var(--text-secondary)',
                                background: 'rgba(255, 255, 255, 0.05)',
                                border: '1px solid var(--border-color)',
                                padding: '2px 8px',
                                borderRadius: '999px'
                            }}
                        >
                            JS-backed trace
                        </span>
                    )}
                </div>

                <div>
                    {onLanguageChange && (
                        <LanguageSelector
                            language={language}
                            onLanguageChange={onLanguageChange}
                            disabled={isPlaying}
                        />
                    )}
                </div>
            </div>

            <div style={{
                flex: 1,
                minHeight: 0,
                border: '1px solid var(--border-color)',
                borderRadius: '10px',
                overflow: 'hidden',
                background: '#1e1e1e'
            }}>
                <Editor
                    height="100%"
                    defaultLanguage="javascript"
                    language={language || 'javascript'}
                    theme="vs-dark"
                    value={code}
                    onChange={(value) => onCodeChange(value || '')}
                    onMount={handleEditorDidMount}
                    options={{
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        fontSize: 13.5,
                        fontFamily: "'JetBrains Mono', monospace",
                        automaticLayout: true,
                        lineNumbers: 'on',
                        roundedSelection: false,
                        scrollBeyondLastColumn: 5,
                        padding: { top: 12, bottom: 12 },
                        scrollbar: {
                            vertical: 'auto',
                            horizontal: 'auto',
                            verticalScrollbarSize: 6,
                            horizontalScrollbarSize: 6,
                            handleMouseWheel: true
                        },
                        overviewRulerLanes: 0,
                        hideCursorInOverviewRuler: true,
                        readOnly: isPlaying || false,
                        cursorStyle: isPlaying ? 'line-thin' : 'line',
                    }}
                />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {language === 'javascript'
                        ? 'Editable JavaScript — modify and click Run Code'
                        : 'Select an algorithm preset to visualize'}
                </span>
                <button
                    type="button"
                    onClick={onRun}
                    disabled={isPlaying}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        padding: '8px 16px',
                        backgroundColor: isPlaying ? '#1e222b' : 'var(--accent-primary)',
                        color: isPlaying ? 'var(--text-muted)' : '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: isPlaying ? 'not-allowed' : 'pointer',
                        fontWeight: 600,
                        fontSize: '0.84rem'
                    }}
                >
                    <PlayIcon size={14} />
                    <span>{isPlaying ? 'Running...' : 'Run Code'}</span>
                </button>
            </div>
        </div>
    );
};
