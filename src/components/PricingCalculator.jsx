import React, { useState } from 'react';

export default function PricingCalculator() {
  const [seats, setSeats] = useState(1);

  const getTierInfo = () => {
    if (seats === 1) {
      return { price: '$0', tierName: 'FREE & OPEN SOURCE (COMMUNITY LICENSE)' };
    } else if (seats <= 5) {
      return { price: `$${seats * 19}/mo`, tierName: 'SMALL STUDIO RATE ($19/SEAT)' };
    } else if (seats <= 25) {
      return { price: `$${seats * 15}/mo`, tierName: 'ENTERPRISE PRO RACK ($15/SEAT)' };
    } else {
      return { price: `$${seats * 12}/mo`, tierName: 'UNLIMITED STUDIO SITE LICENSE ($12/SEAT)' };
    }
  };

  const { price, tierName } = getTierInfo();

  return (
    <section id="pricing" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-kicker">[03 / TRANSPARENT PRICING]</span>
          <h2 class="section-title">Custom Team License Calculator</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '1.1rem' }}>
            Adjust the slider for your exact team size to calculate transparent rates.
          </p>
        </div>

        <div class="pricing-box">
          <div class="pricing-calc">
            <div class="slider-group">
              <label htmlFor="seats-slider" style={{ fontWeight: 700 }}>SELECT NUMBER OF CREATORS / DEVELOPERS</label>
              <input
                type="range"
                id="seats-slider"
                min="1"
                max="50"
                value={seats}
                onChange={e => setSeats(parseInt(e.target.value, 10))}
              />
              <div class="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-vermillion)' }}>
                {seats} {seats === 1 ? 'Developer / Creator' : 'Developers / Team'}
              </div>
            </div>

            <div class="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              ✓ Perpetual license for all local browser exports.<br />
              ✓ Includes source code access for custom WebAssembly DSP filters.<br />
              ✓ Zero recurring lock-in. Cancel or export at any time.
            </div>
          </div>

          <div class="pricing-result">
            <div class="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              {tierName}
            </div>
            <div class="price-number">{price}</div>
            <a href="#" class="btn btn-primary" style={{ padding: '12px 24px' }}>
              [CLAIM LICENSE & EXPORT]
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
