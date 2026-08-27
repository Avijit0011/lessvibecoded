import React from 'react';
import SynthRack from './SynthRack';

export default function Hero({ audioCtxState, onAudioInit }) {
  return (
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="hero-meta">
              <span class={`status-indicator ${audioCtxState === 'running' ? '' : 'inactive'}`} />
              <span>{audioCtxState === 'running' ? 'ENGINE RUNNING (44.1 kHz)' : 'STANDBY (CLICK TO INITIALIZE)'}</span>
            </div>

            <h1 class="hero-title">
              Crafted for sound,<br />
              <em>engineered for speed.</em>
            </h1>

            <p class="hero-lead">
              AUDIOKRAFT Studio is a high-performance WebAudio synthesis & DSP signal workbench built for zero-latency browser sound creation and direct audio node editing.
            </p>

            <div class="hero-actions">
              <a href="#workbench" class="btn btn-primary">[LAUNCH RACK-01]</a>
              <a href="#dsp-api" class="btn">[DSP API PLAYGROUND]</a>
            </div>
          </div>

          <SynthRack onAudioInit={onAudioInit} audioStatus={audioCtxState === 'running'} />
        </div>
      </div>
    </section>
  );
}
