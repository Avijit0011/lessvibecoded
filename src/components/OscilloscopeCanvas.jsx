import React, { useRef, useEffect } from 'react';

export default function OscilloscopeCanvas({ analyserNode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const bufferLength = analyserNode ? analyserNode.frequencyBinCount : 1024;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animId = requestAnimationFrame(draw);

      if (analyserNode) {
        analyserNode.getByteTimeDomainData(dataArray);
      }

      const computedStyle = getComputedStyle(document.documentElement);
      const bgCanvas = computedStyle.getPropertyValue('--text-primary').trim() || '#1c1b18';
      const waveColor = computedStyle.getPropertyValue('--accent-vermillion').trim() || '#d94326';

      ctx.fillStyle = bgCanvas;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Millimeter Architectural Grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += 20) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
      }
      for (let y = 0; y < canvas.height; y += 20) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();

      // Draw Waveform Line
      ctx.lineWidth = 2;
      ctx.strokeStyle = waveColor;
      ctx.beginPath();

      const sliceWidth = canvas.width * 1.0 / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = analyserNode ? (dataArray[i] / 128.0) : 1.0;
        const y = v * canvas.height / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        x += sliceWidth;
      }

      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [analyserNode]);

  return (
    <div class="canvas-wrapper">
      <canvas ref={canvasRef} id="oscilloscope" />
      <div class="canvas-overlay">60 FPS // WAVEFORM OSCILLOSCOPE</div>
    </div>
  );
}
