import React from 'react';
import {
    PlayIcon,
    PauseIcon,
    ResetIcon,
    StepBackIcon,
    StepForwardIcon,
    GaugeIcon
} from './Icons';
import './Controls.css';

interface Props {
    isPlaying: boolean;
    onPlayPause: () => void;
    onReset: () => void;
    stepIndex: number;
    maxSteps: number;
    onSeek: (value: number) => void;
    speed: number;
    onSpeedChange: (val: number) => void;
}

export const Controls: React.FC<Props> = ({
    isPlaying,
    onPlayPause,
    onReset,
    stepIndex,
    maxSteps,
    onSeek,
    speed,
    onSpeedChange
}) => {
    // Map speed (1..100) to a readable multiplier (0.25x .. 4.0x)
    const speedMultiplier = (0.25 + (speed / 100) * 3.75).toFixed(1);

    const handleStepBack = () => {
        if (stepIndex > 0) {
            onSeek(stepIndex - 1);
        }
    };

    const handleStepForward = () => {
        if (stepIndex < maxSteps) {
            onSeek(stepIndex + 1);
        }
    };

    return (
        <div className="controls-container">
            {/* Playback Buttons */}
            <div className="control-group">
                <button
                    type="button"
                    className="icon-btn"
                    onClick={onReset}
                    title="Reset to start"
                    aria-label="Reset to start"
                    disabled={stepIndex === 0 && !isPlaying}
                >
                    <ResetIcon size={15} />
                </button>
                <button
                    type="button"
                    className="icon-btn"
                    onClick={handleStepBack}
                    title="Previous step"
                    aria-label="Previous step"
                    disabled={stepIndex <= 0}
                >
                    <StepBackIcon size={15} />
                </button>
                <button
                    type="button"
                    className={`icon-btn play-btn ${isPlaying ? 'is-playing' : ''}`}
                    onClick={onPlayPause}
                    title={isPlaying ? 'Pause' : 'Play'}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    disabled={maxSteps === 0}
                >
                    {isPlaying ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
                </button>
                <button
                    type="button"
                    className="icon-btn"
                    onClick={handleStepForward}
                    title="Next step"
                    aria-label="Next step"
                    disabled={stepIndex >= maxSteps}
                >
                    <StepForwardIcon size={15} />
                </button>
            </div>

            {/* Step Counter & Scrubber */}
            <div className="scrubber-group">
                <input
                    type="range"
                    min="0"
                    max={maxSteps}
                    value={stepIndex}
                    onChange={(e) => onSeek(Number(e.target.value))}
                    className="scrubber"
                    aria-label="Timeline step scrubber"
                    style={{ width: '100%' }}
                />
                <span className="step-counter">
                    {stepIndex} / {maxSteps}
                </span>
            </div>

            {/* Speed Control */}
            <div className="slider-container" title="Playback speed">
                <GaugeIcon size={15} />
                <input
                    type="range"
                    min="1"
                    max="100"
                    value={speed}
                    onChange={(e) => onSpeedChange(Number(e.target.value))}
                    aria-label="Playback speed"
                    style={{ width: '76px' }}
                />
                <span className="speed-readout">{speedMultiplier}x</span>
            </div>
        </div>
    );
};
