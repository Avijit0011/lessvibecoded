import React, { useState, useEffect, useRef } from 'react';
import OscilloscopeCanvas from './OscilloscopeCanvas';

const noteFreqs = {
  'C2': 65.41, 'D2': 73.42, 'E2': 82.41, 'F2': 87.31, 'G2': 98.00, 'A2': 110.00, 'B2': 123.47,
  'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
  'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
  'C5': 523.25
};

const presets = {
  lead: { name: 'CLASSICAL LEAD', osc1Wave: 'sawtooth', osc2Wave: 'square', filterCutoff: 2400, filterRes: 6, attack: 0.02, decay: 0.15, sustain: 0.7, release: 0.3, detune: 12 },
  bass: { name: 'ANALOG SUB BASS', osc1Wave: 'sawtooth', osc2Wave: 'triangle', filterCutoff: 450, filterRes: 9, attack: 0.01, decay: 0.3, sustain: 0.4, release: 0.2, detune: 0 },
  pad: { name: 'AMBIENT PAD', osc1Wave: 'triangle', osc2Wave: 'sine', filterCutoff: 1100, filterRes: 1.5, attack: 0.6, decay: 0.8, sustain: 0.9, release: 1.2, detune: 5 },
  acid: { name: 'ACID ARP', osc1Wave: 'sawtooth', osc2Wave: 'sawtooth', filterCutoff: 3800, filterRes: 14, attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.1, detune: 2 }
};

export default function SynthRack({ onAudioInit, audioStatus }) {
  const [activePreset, setActivePreset] = useState('lead');
  const [isSkeleton, setIsSkeleton] = useState(false);
  const [osc1Wave, setOsc1Wave] = useState('sawtooth');
  const [osc2Wave, setOsc2Wave] = useState('square');
  const [detune, setDetune] = useState(7);
  const [filterType, setFilterType] = useState('lowpass');
  const [filterCutoff, setFilterCutoff] = useState(1200);
  const [filterRes, setFilterRes] = useState(4);
  const [attack, setAttack] = useState(0.05);
  const [decay, setDecay] = useState(0.2);
  const [sustain, setSustain] = useState(0.6);
  const [release, setRelease] = useState(0.4);
  const [bpm, setBpm] = useState(120);

  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([
    { active: true, note: 'C3' },
    { active: false, note: 'E3' },
    { active: true, note: 'G3' },
    { active: true, note: 'B3' },
    { active: true, note: 'C4' },
    { active: false, note: 'G3' },
    { active: true, note: 'E3' },
    { active: true, note: 'D3' }
  ]);

  const audioCtxRef = useRef(null);
  const filterNodeRef = useRef(null);
  const masterGainRef = useRef(null);
  const analyserNodeRef = useRef(null);
  const seqTimerRef = useRef(null);
  const currentStepRef = useRef(0);

  const initAudioCtx = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterCutoff, ctx.currentTime);
      filter.Q.setValueAtTime(filterRes, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.7, ctx.currentTime);

      filter.connect(gain);
      gain.connect(analyser);
      analyser.connect(ctx.destination);

      audioCtxRef.current = ctx;
      filterNodeRef.current = filter;
      masterGainRef.current = gain;
      analyserNodeRef.current = analyser;

      if (onAudioInit) onAudioInit(ctx);
    } else if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const triggerNote = (freq) => {
    initAudioCtx();
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    osc1.type = osc1Wave;
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = osc2Wave;
    osc2.frequency.setValueAtTime(freq, now);
    osc2.detune.setValueAtTime(detune * 10, now);

    const envGain = ctx.createGain();
    envGain.gain.setValueAtTime(0.0001, now);
    envGain.gain.linearRampToValueAtTime(0.5, now + attack);
    envGain.gain.exponentialRampToValueAtTime(Math.max(0.001, sustain * 0.5), now + attack + decay);
    envGain.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay + release);

    osc1.connect(envGain);
    osc2.connect(envGain);
    envGain.connect(filterNodeRef.current);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + attack + decay + release + 0.1);
    osc2.stop(now + attack + decay + release + 0.1);
  };

  // Update Live Filter node parameters
  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.type = filterType;
      filterNodeRef.current.frequency.setValueAtTime(filterCutoff, audioCtxRef.current.currentTime);
      filterNodeRef.current.Q.setValueAtTime(filterRes, audioCtxRef.current.currentTime);
    }
  }, [filterType, filterCutoff, filterRes]);

  // Handle Preset Switching with simulated loading state
  const handlePresetSelect = (key) => {
    const p = presets[key];
    if (!p) return;
    setActivePreset(key);
    setIsSkeleton(true);

    setTimeout(() => {
      setOsc1Wave(p.osc1Wave);
      setOsc2Wave(p.osc2Wave);
      setFilterCutoff(p.filterCutoff);
      setFilterRes(p.filterRes);
      setAttack(p.attack);
      setDecay(p.decay);
      setSustain(p.sustain);
      setRelease(p.release);
      setDetune(p.detune);
      setIsSkeleton(false);
    }, 350);
  };

  // Sequencer loop
  useEffect(() => {
    if (isPlayingSeq) {
      const intervalMs = (60 / bpm) * 1000 / 2;
      seqTimerRef.current = setInterval(() => {
        const stepIdx = currentStepRef.current;
        setCurrentStep(stepIdx);
        const s = steps[stepIdx];
        if (s && s.active) {
          triggerNote(noteFreqs[s.note] || 261.63);
        }
        currentStepRef.current = (stepIdx + 1) % 8;
      }, intervalMs);
    } else {
      clearInterval(seqTimerRef.current);
      setCurrentStep(-1);
    }
    return () => clearInterval(seqTimerRef.current);
  }, [isPlayingSeq, bpm, steps, osc1Wave, osc2Wave, detune, attack, decay, sustain, release]);

  const toggleStep = (idx) => {
    setSteps(prev => prev.map((s, i) => i === idx ? { ...s, active: !s.active } : s));
  };

  return (
    <div id="workbench" class="synth-rack">
      <div class="rack-header">
        <div class="rack-title">
          <span class={`status-indicator ${audioStatus ? '' : 'inactive'}`} />
          <span>AUDIOKRAFT RACK-01 // SIGNAL GENERATOR</span>
        </div>
        <div class="mono" style={{ fontSize: '0.75rem' }}>LATENCY: &lt; 0.4ms</div>
      </div>

      <div class="presets-bar">
        <span style={{ fontWeight: 700 }}>PRESETS:</span>
        {Object.keys(presets).map(key => (
          <button
            key={key}
            class={`preset-chip ${activePreset === key ? 'active' : ''}`}
            onClick={() => handlePresetSelect(key)}
          >
            {presets[key].name}
          </button>
        ))}
      </div>

      <OscilloscopeCanvas analyserNode={analyserNodeRef.current} />

      <div class={`rack-modules ${isSkeleton ? 'skeleton-loading' : ''}`}>
        {/* Oscillator 1 */}
        <div class="module-box">
          <div class="module-title">
            <span>OSCILLATOR 1</span>
            <span>[PRIMARY]</span>
          </div>
          <div class="control-row">
            <label htmlFor="osc1-wave">WAVE</label>
            <select id="osc1-wave" value={osc1Wave} onChange={e => setOsc1Wave(e.target.value)}>
              <option value="sawtooth">SAWTOOTH</option>
              <option value="square">SQUARE</option>
              <option value="sine">SINE</option>
              <option value="triangle">TRIANGLE</option>
            </select>
          </div>
        </div>

        {/* Oscillator 2 */}
        <div class="module-box">
          <div class="module-title">
            <span>OSCILLATOR 2</span>
            <span>[DETUNE]</span>
          </div>
          <div class="control-row">
            <label htmlFor="osc2-wave">WAVE</label>
            <select id="osc2-wave" value={osc2Wave} onChange={e => setOsc2Wave(e.target.value)}>
              <option value="square">SQUARE</option>
              <option value="sawtooth">SAWTOOTH</option>
              <option value="sine">SINE</option>
              <option value="triangle">TRIANGLE</option>
            </select>
          </div>
          <div class="control-row">
            <label htmlFor="detune-slider">DETUNE</label>
            <input
              type="range"
              id="detune-slider"
              min="0"
              max="24"
              value={detune}
              onChange={e => setDetune(parseInt(e.target.value, 10))}
            />
            <span class="value-display">{detune} st</span>
          </div>
        </div>

        {/* Filter */}
        <div class="module-box">
          <div class="module-title">
            <span>BIQUAD FILTER</span>
            <span>[DSP]</span>
          </div>
          <div class="control-row">
            <label htmlFor="filter-type">TYPE</label>
            <select id="filter-type" value={filterType} onChange={e => setFilterType(e.target.value)}>
              <option value="lowpass">LOWPASS</option>
              <option value="highpass">HIGHPASS</option>
              <option value="bandpass">BANDPASS</option>
            </select>
          </div>
          <div class="control-row">
            <label htmlFor="cutoff-slider">CUTOFF</label>
            <input
              type="range"
              id="cutoff-slider"
              min="100"
              max="8000"
              step="50"
              value={filterCutoff}
              onChange={e => setFilterCutoff(parseInt(e.target.value, 10))}
            />
            <span class="value-display">{filterCutoff} Hz</span>
          </div>
          <div class="control-row">
            <label htmlFor="res-slider">RES (Q)</label>
            <input
              type="range"
              id="res-slider"
              min="0"
              max="20"
              step="0.5"
              value={filterRes}
              onChange={e => setFilterRes(parseFloat(e.target.value))}
            />
            <span class="value-display">{filterRes}</span>
          </div>
        </div>

        {/* ADSR Envelope */}
        <div class="module-box">
          <div class="module-title">
            <span>ADSR ENVELOPE</span>
            <span>[AMP]</span>
          </div>
          <div class="control-row">
            <label htmlFor="attack-slider">ATTACK</label>
            <input
              type="range"
              id="attack-slider"
              min="0.01"
              max="1"
              step="0.01"
              value={attack}
              onChange={e => setAttack(parseFloat(e.target.value))}
            />
            <span class="value-display">{attack}s</span>
          </div>
          <div class="control-row">
            <label htmlFor="decay-slider">DECAY</label>
            <input
              type="range"
              id="decay-slider"
              min="0.05"
              max="2"
              step="0.05"
              value={decay}
              onChange={e => setDecay(parseFloat(e.target.value))}
            />
            <span class="value-display">{decay}s</span>
          </div>
          <div class="control-row">
            <label htmlFor="sustain-slider">SUSTAIN</label>
            <input
              type="range"
              id="sustain-slider"
              min="0"
              max="1"
              step="0.05"
              value={sustain}
              onChange={e => setSustain(parseFloat(e.target.value))}
            />
            <span class="value-display">{sustain}</span>
          </div>
          <div class="control-row">
            <label htmlFor="release-slider">RELEASE</label>
            <input
              type="range"
              id="release-slider"
              min="0.05"
              max="3"
              step="0.05"
              value={release}
              onChange={e => setRelease(parseFloat(e.target.value))}
            />
            <span class="value-display">{release}s</span>
          </div>
        </div>

        {/* 8-Step Sequencer */}
        <div class="sequencer-module">
          <div class="module-title">
            <span>8-STEP HARDWARE SEQUENCER</span>
            <span>[CLOCK & TEMPO]</span>
          </div>
          <div class="control-row" style={{ marginTop: '10px' }}>
            <button
              class={`btn btn-sm ${isPlayingSeq ? 'btn-primary' : ''}`}
              onClick={() => {
                initAudioCtx();
                setIsPlayingSeq(!isPlayingSeq);
              }}
            >
              {isPlayingSeq ? '[PAUSE SEQUENCER]' : '[RUN SEQUENCER]'}
            </button>
            <button class="btn btn-sm" onClick={() => triggerNote(261.63)}>
              [TRIGGER NOTE C4]
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, maxWidth: '240px' }}>
              <label htmlFor="bpm-slider">TEMPO</label>
              <input
                type="range"
                id="bpm-slider"
                min="60"
                max="180"
                value={bpm}
                onChange={e => setBpm(parseInt(e.target.value, 10))}
              />
              <span class="value-display">{bpm} BPM</span>
            </div>
          </div>

          <div class="seq-steps">
            {steps.map((step, idx) => (
              <button
                key={idx}
                class={`seq-step ${step.active ? 'active' : ''} ${currentStep === idx ? 'playing' : ''}`}
                onClick={() => toggleStep(idx)}
              >
                <div>STEP {idx + 1}</div>
                <div class="step-note">{step.note}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
