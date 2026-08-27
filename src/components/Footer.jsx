import React from 'react';

export default function Footer({ onOpenModal }) {
  return (
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style={{ marginBottom: '12px' }}>
              <span>AUDIOKRAFT</span>
              <span class="brand-badge">STUDIO</span>
            </div>
            <p style={{ color: 'var(--text-muted)', maxWidth: '400px', fontFamily: 'var(--font-serif)', fontSize: '0.95rem' }}>
              A high-performance WebAudio synthesis & DSP signal workbench engineered for real-time sound creation.
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase' }}>NAVIGATION</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><a href="#workbench">Synth Workbench</a></li>
              <li><a href="#dsp-api">Live DSP API</a></li>
              <li><a href="#specs">Latency Specs</a></li>
              <li><a href="#pricing">License Calc</a></li>
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase' }}>LEGAL & PRIVACY</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenModal('tos'); }}>Terms of Service</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenModal('privacy'); }}>Privacy Policy</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenModal('privacy'); }}>Local Data Guarantee</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div>© 2026 AUDIOKRAFT STUDIO. ALL RIGHTS RESERVED.</div>
          <div>REACT + WEBAUDIO CORE V2.0</div>
        </div>
      </div>
    </footer>
  );
}
