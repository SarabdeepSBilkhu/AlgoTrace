import { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';

import type { Trace } from './core/types';
import { TraceManager } from './core/TraceManager';
import { ArrayRenderer } from './visualizers/ArrayRenderer';
import { GraphRenderer } from './visualizers/GraphRenderer';
import { Controls } from './components/Controls';
import { CodeEditor } from './components/CodeEditor';
import { JavascriptEngine } from './core/engines/JavascriptEngine';
import { AlgorithmSelector } from './components/AlgorithmSelector';
import { ALGO_PRESETS, type AlgoPreset } from './algorithms/algorithmLibrary';
import { ShuffleIcon, AlertCircleIcon, CloseIcon } from './components/Icons';
import './App.css';

type Language = 'javascript' | 'python' | 'java' | 'cpp';

const INITIAL_ARRAY: (number | string)[] = [25, 10, 45, 15, 8, 30, 50, 5, 20, 35, 12, 40, 60, 2, 18];
const DEFAULT_ALGORITHM = 'Bubble Sort';

function getPresetCode(
  preset: { code: string | { javascript: string; python: string; java: string; cpp: string } } | undefined,
  lang: Language
): string {
  if (!preset) return '';
  return typeof preset.code === 'string' ? preset.code : preset.code[lang] || preset.code.javascript;
}

function App() {
  const [inputArray, setInputArray] = useState(INITIAL_ARRAY);
  const [inputString, setInputString] = useState(INITIAL_ARRAY.join(', '));
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [currentAlgorithm, setCurrentAlgorithm] = useState<string>(DEFAULT_ALGORITHM);
  const [visualMode, setVisualMode] = useState<'array' | 'graph'>(
    ALGO_PRESETS[DEFAULT_ALGORITHM]?.mode || 'array'
  );
  const [language, setLanguage] = useState<Language | ''>('javascript');
  const [userCode, setUserCode] = useState(() =>
    getPresetCode(ALGO_PRESETS[DEFAULT_ALGORITHM], 'javascript')
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [traceData, setTraceData] = useState<{ trace: Trace; manager: TraceManager } | null>(null);
  const isInitialMount = useRef(true);
  const skipAutoPlayOnInputChange = useRef(false);

  const handleArrayInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputString(e.target.value);
  };

  const parseInputArray = () => {
    try {
      // Split by top-level commas (ignoring commas inside parentheses like "(160, 220)")
      const parts: string[] = [];
      let current = '';
      let depth = 0;
      for (const ch of inputString) {
        if (ch === '(') depth++;
        else if (ch === ')' && depth > 0) depth--;
        if (ch === ',' && depth === 0) {
          if (current.trim()) parts.push(current.trim());
          current = '';
        } else {
          current += ch;
        }
      }
      if (current.trim()) parts.push(current.trim());
      if (parts.length === 0) return;

      const allNumbers = parts.every(p => !isNaN(Number(p)));
      const parsed: (number | string)[] = allNumbers ? parts.map(Number) : parts;
      setInputArray(parsed);
      setErrorMessage(null);
    } catch (e) {
      setErrorMessage(`Invalid input: ${e instanceof Error ? e.message : String(e)}`);
    }
  };

  const generateRandomArray = () => {
    const preset = ALGO_PRESETS[currentAlgorithm];
    if (preset?.inputFormat === 'points') {
      const len = Math.floor(Math.random() * 4) + 6;
      const pts = Array.from({ length: len }, () => {
        const x = Math.floor(Math.random() * 460) + 120;
        const y = Math.floor(Math.random() * 260) + 70;
        return `(${x}, ${y})`;
      });
      setInputArray(pts);
      setInputString(pts.join(', '));
      setErrorMessage(null);
      return;
    }

    if (preset?.defaultInput && preset.defaultInput.some(v => typeof v === 'string')) {
      setInputArray(preset.defaultInput);
      setInputString(preset.defaultInput.join(', '));
      setErrorMessage(null);
      return;
    }

    const len = Math.floor(Math.random() * 10) + 10;
    const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 95) + 5);
    setInputArray(arr);
    setInputString(arr.join(', '));
    setErrorMessage(null);
  };

  const executeTrace = async (
    codeOverride?: string,
    algoOverride?: string,
    autoPlay = true,
    inputOverride?: (number | string)[]
  ) => {
    const activeAlgo = algoOverride ?? currentAlgorithm;
    const activeInput = inputOverride ?? inputArray;
    let codeToRun = codeOverride ?? userCode;

    if (language && language !== 'javascript') {
      const preset = ALGO_PRESETS[activeAlgo];
      if (preset) {
        codeToRun = getPresetCode(preset, 'javascript');
      } else {
        setErrorMessage(
          `Custom ${language.toUpperCase()} execution is not supported in the browser. Select a preset algorithm or switch to JavaScript to run custom code.`
        );
        return;
      }
    }

    setErrorMessage(null);
    setIsPlaying(false);
    setStepIndex(0);

    try {
      const engine = new JavascriptEngine();
      const t = await engine.execute(codeToRun, activeInput);
      const m = new TraceManager(t, activeInput);
      setTraceData({ trace: t, manager: m });
      if (autoPlay && t.length > 0) {
        setIsPlaying(true);
      }
    } catch (e) {
      setErrorMessage(`Execution error: ${e instanceof Error ? e.message : String(e)}`);
    }
  };

  // Generate trace on mount (paused at step 0) and auto-play when inputArray changes afterwards
  useEffect(() => {
    const isInitial = isInitialMount.current;
    isInitialMount.current = false;
    const skipAutoPlay = skipAutoPlayOnInputChange.current;
    skipAutoPlayOnInputChange.current = false;
    executeTrace(undefined, undefined, !isInitial && !skipAutoPlay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputArray]);

  const currentState = useMemo(() => {
    if (!traceData) return null;
    const state = traceData.manager.getStateAt(stepIndex);

    if (stepIndex === traceData.manager.stepCount) {
      state.highlightedIndices = [];
      state.activeLine = -1;
    }
    return state;
  }, [traceData, stepIndex]);

  const handleLanguageChange = (newLanguage: Language | '') => {
    if (!newLanguage) return;
    setLanguage(newLanguage);
    setErrorMessage(null);

    const preset = ALGO_PRESETS[currentAlgorithm];
    if (preset) {
      setUserCode(getPresetCode(preset, newLanguage));
    } else {
      setUserCode(
        newLanguage === 'python'
          ? '# Select an algorithm from the menu above'
          : '// Select an algorithm from the menu above'
      );
    }
  };

  const handleAlgorithmSelect = (
    name: string,
    preset: AlgoPreset,
    mode: 'array' | 'graph'
  ) => {
    setCurrentAlgorithm(name);
    setErrorMessage(null);

    const currentLang = (language || 'javascript') as Language;
    if (!language) setLanguage('javascript');

    const code = getPresetCode(preset, currentLang);
    const jsCode = getPresetCode(preset, 'javascript');
    setUserCode(code);
    setVisualMode(mode);

    const nextInput = preset.defaultInput ?? INITIAL_ARRAY;
    skipAutoPlayOnInputChange.current = true;
    setInputArray(nextInput);
    setInputString(nextInput.join(', '));

    // Prepare the newly selected algorithm at step 0 without auto-playing
    executeTrace(jsCode, name, false, nextInput);
  };

  const handleSeek = (value: number) => {
    if (isPlaying) setIsPlaying(false);
    setStepIndex(value);
  };

  const traceLength = traceData ? traceData.trace.length : 0;
  const activePreset = ALGO_PRESETS[currentAlgorithm];
  const inputLabel = activePreset?.inputLabel || 'Data';

  // Smooth exponential playback interval (speed 1 -> ~860ms, 50 -> ~90ms, 100 -> 12ms)
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying && stepIndex < traceLength) {
      const interval = Math.max(12, Math.round(900 * Math.pow(0.955, speed)));
      timer = setInterval(() => {
        setStepIndex(prev => {
          if (prev >= traceLength) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, interval);
    }
    return () => clearInterval(timer);
  }, [isPlaying, stepIndex, traceLength, speed]);

  useEffect(() => {
    if (isPlaying && stepIndex >= traceLength) {
      setIsPlaying(false);
    }
  }, [stepIndex, traceLength, isPlaying]);

  if (!traceData || !currentState) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', color: 'var(--text-secondary)' }}>
        Initializing visualizer...
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Compact Top Navigation + Toolbar */}
      <header className="app-topbar">
        <div className="app-brand">
          <div className="brand-mark" aria-hidden="true">AT</div>
          <div className="brand-text">
            <h1>AlgoTrace</h1>
            <p className="brand-subtitle">Deterministic Time-Travel Algorithm Visualizer</p>
          </div>
        </div>

        <div className="app-toolbar">
          <AlgorithmSelector
            presets={ALGO_PRESETS}
            selectedAlgo={currentAlgorithm}
            onSelect={handleAlgorithmSelect}
          />
          <div className="toolbar-divider" />
          <div className="data-input-group">
            <label htmlFor="data-array-input" className="data-label">{inputLabel}</label>
            <input
              id="data-array-input"
              className="data-input"
              value={inputString}
              onChange={handleArrayInputChange}
              onBlur={parseInputArray}
              onKeyDown={(e) => e.key === 'Enter' && parseInputArray()}
              placeholder={activePreset?.inputFormat === 'points' ? '(160, 220), (260, 100)...' : '10, 5, 8...'}
            />
            <button type="button" className="btn-primary-sm" onClick={parseInputArray}>
              Set
            </button>
            <button
              type="button"
              className="btn-icon-sm"
              onClick={generateRandomArray}
              title={activePreset?.defaultInput?.some(v => typeof v === 'string') && activePreset?.inputFormat !== 'points' ? 'Reset sample input' : 'Generate random input'}
              aria-label="Generate random input"
            >
              <ShuffleIcon size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Inline Dismissible Error Banner */}
      {errorMessage && (
        <div className="status-banner" role="alert">
          <div className="status-banner-content">
            <AlertCircleIcon size={16} />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            className="status-banner-close"
            onClick={() => setErrorMessage(null)}
            aria-label="Dismiss error"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      )}

      {/* Main Split Workspace */}
      <main className="app-main-split">
        <motion.section
          className="visualization-area"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="viz-header">
            <div className="viz-title-group">
              <span className="viz-title">{currentAlgorithm || 'Visualization'}</span>
              <span className="viz-badge">{visualMode === 'array' ? 'Array' : 'Tree / Graph'}</span>
            </div>
            <div className="viz-legend">
              <span className="legend-item">
                <span className="legend-dot" style={{ background: '#4f8ff7' }} />
                Default
              </span>
              <span className="legend-item">
                <span className="legend-dot" style={{ background: '#eab308' }} />
                Active
              </span>
              <span className="legend-item">
                <span className="legend-dot" style={{ background: '#22c55e' }} />
                Sorted
              </span>
            </div>
          </div>

          <div className="viz-stage">
            {visualMode === 'array' ? (
              <ArrayRenderer state={currentState} />
            ) : (
              <GraphRenderer state={currentState} />
            )}
          </div>

          {Object.keys(currentState.variables).length > 0 && (
            <div className="viz-variables" aria-label="Algorithm state variables">
              {Object.entries(currentState.variables).map(([key, val]) => (
                <span key={key} className="viz-var-pill">
                  <span className="viz-var-key">{key}:</span>
                  <span className="viz-var-val">{String(val)}</span>
                </span>
              ))}
            </div>
          )}

          <Controls
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onReset={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            stepIndex={stepIndex}
            maxSteps={traceLength}
            onSeek={handleSeek}
            speed={speed}
            onSpeedChange={setSpeed}
          />
        </motion.section>

        <motion.section
          className="editor-area"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <CodeEditor
            code={userCode}
            onCodeChange={setUserCode}
            onRun={() => executeTrace(undefined, undefined, true)}
            activeLine={currentState?.activeLine}
            isPlaying={isPlaying}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
        </motion.section>
      </main>
    </div>
  );
}

export default App;
