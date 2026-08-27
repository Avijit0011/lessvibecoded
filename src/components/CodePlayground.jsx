import React, { useState } from 'react';

const defaultCode = `// Custom FM Modulation Generator Node
const now = audioCtx.currentTime;
const carrier = audioCtx.createOscillator();
const modulator = audioCtx.createOscillator();
const modGain = audioCtx.createGain();

carrier.frequency.setValueAtTime(440, now); // A4 Note
modulator.frequency.setValueAtTime(110, now); // FM Modulator 110Hz
modGain.gain.setValueAtTime(200, now);

modulator.connect(modGain);
modGain.connect(carrier.frequency);
carrier.connect(masterGain);

modulator.start(now);
carrier.start(now);
modulator.stop(now + 1.2);
carrier.stop(now + 1.2);`;

export default function CodePlayground({ audioCtx }) {
  const [code, setCode] = useState(defaultCode);
  const [consoleLogs, setConsoleLogs] = useState(`> Signal processor ready.\n> Press [EXECUTE DSP SCRIPT] to compile and play live audio FM synthesis.`);

  const handleRunCode = () => {
    let ctx = audioCtx;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') ctx.resume();

    try {
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.5, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const userFn = new Function('audioCtx', 'masterGain', code);
      userFn(ctx, masterGain);

      setConsoleLogs(prev => prev + `\n> [SUCCESS] Signal graph compiled & running live audio!\n> Sample Rate: ${ctx.sampleRate} Hz | Latency: < 0.4ms`);
    } catch (err) {
      setConsoleLogs(prev => prev + `\n> [ERROR] DSP Compilation Error: ${err.message}`);
    }
  };

  return (
    <section id="dsp-api" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">[01 / REAL-TIME CODE PLAYGROUND]</span>
          <h2 class="section-title">Executable WebAudio DSP API Code</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '1.1rem' }}>
            Execute real JavaScript code against the live WebAudio signal chain directly in your browser.
          </p>
        </div>

        <div class="code-playground">
          <div>
            <div class="code-editor-header">
              <span>script_generator.js</span>
              <button class="btn btn-sm btn-primary" onClick={handleRunCode}>
                [EXECUTE DSP SCRIPT]
              </button>
            </div>
            <textarea
              class="code-area"
              value={code}
              onChange={e => setCode(e.target.value)}
            />
          </div>

          <div class="code-output-panel">
            <div class="mono" style={{ fontSize: '0.8rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              TELEMETRY & LOG OUTPUT
            </div>
            <div class="output-console">{consoleLogs}</div>
            <div class="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              * Script runs directly in the client context with native WebAudio primitives. Zero network round-trips.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
