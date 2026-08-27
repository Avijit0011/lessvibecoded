import React from 'react';

export default function Header({ theme, onToggleTheme, onOpenModal }) {
  return (
    <header class="site-header">
      <div class="container header-inner">
        <a href="#" class="brand">
          <span>AUDIOKRAFT</span>
          <span class="brand-badge">STUDIO</span>
        </a>

        <nav>
          <ul class="nav-links">
            <li><a href="#workbench">Workbench</a></li>
            <li><a href="#dsp-api">DSP Playground</a></li>
            <li><a href="#specs">Benchmarks</a></li>
            <li><a href="#pricing">License</a></li>
          </ul>
        </nav>

        <div class="header-actions">
          <button class="btn btn-sm" onClick={onToggleTheme}>
            [THEME: {theme.toUpperCase()}]
          </button>
          <a href="#workbench" class="btn btn-sm btn-primary">[LAUNCH SYNTH]</a>
        </div>
      </div>
    </header>
  );
}
