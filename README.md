# AUDIOKRAFT Studio

**AUDIOKRAFT Studio** is a high-performance, browser-based WebAudio synthesis workbench, DSP signal engine, and live audio code playground built with **React** and **Vite**.

![AUDIOKRAFT Studio](https://raw.githubusercontent.com/placeholder/audiokraft-banner.png)

---

## Key Features

- **Modular Hardware Synthesizer Rack**:
  - Dual Oscillators with customizable waveforms (Sawtooth, Square, Sine, Triangle), Octaves, and Detune controls.
  - State Variable Biquad Filter (Lowpass, Highpass, Bandpass) with Cutoff frequency and Resonance ($Q$) controls.
  - ADSR Envelope Generator (Attack, Decay, Sustain, Release) applying amplitude envelopes to note triggers.
- **60 FPS Oscilloscope Canvas**: Real-time HTML5 Canvas waveform visualizer powered directly by WebAudio `AnalyserNode`.
- **8-Step Hardware Sequencer**: Interactive step sequence grid with real-time step highlighting, note assignment, and BPM tempo adjustment.
- **Preset Engine with Skeleton Loaders**: Includes pre-built patches (*Classical Lead*, *Analog Sub Bass*, *Ambient Pad*, *Acid Arp*) with realistic skeleton loading states.
- **Executable DSP Code Playground**: Compile and execute custom JavaScript WebAudio signal graphs live in your browser with zero network latency.
- **Custom Team License Calculator**: Transparent seats slider calculator for custom rate estimations.
- **Accessible Legal Modals**: Built-in native HTML `<dialog>` modals for Terms of Service and Privacy Policy.

---

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Audio Engine**: W3C Native WebAudio API (`AudioContext`, `OscillatorNode`, `BiquadFilterNode`, `GainNode`, `AnalyserNode`)
- **Graphics**: HTML5 2D Canvas API
- **Styling**: Modern CSS with CSS Custom Properties, tactile grid aesthetics, and Light/Dark mode support.

---

## Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/audiokraft-studio.git
   cd audiokraft-studio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the local development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

---

## License

Distributed under the MIT License. See `LICENSE` for more information.
