import { useRef, useEffect, useState, useCallback } from 'react';

/* ── Film Grain Generator ── */
class FilmGrain {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.grainCanvas = document.createElement('canvas');
    this.grainCanvas.width = width;
    this.grainCanvas.height = height;
    this.grainCtx = this.grainCanvas.getContext('2d');
    this.grainData = null;
    this.frame = 0;
    this.generateGrainPattern();
  }

  generateGrainPattern() {
    const imageData = this.grainCtx.createImageData(this.width, this.height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.random() * 255;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    this.grainData = imageData;
  }

  update() {
    this.frame++;
    if (this.frame % 2 === 0) {
      const data = this.grainData.data;
      const time = this.frame * 0.01;
      for (let i = 0; i < data.length; i += 4) {
        const grain = Math.random();
        const x = (i / 4) % this.width;
        const y = Math.floor((i / 4) / this.width);
        const pattern = Math.sin(x * 0.01 + time) * Math.cos(y * 0.01 - time);
        const value = (grain * 0.8 + pattern * 0.2) * 255;
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
      }
      this.grainCtx.putImageData(this.grainData, 0, 0);
    }
  }

  apply(ctx, intensity = 0.05, colorize = true, hue = 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = intensity * 0.5;
    ctx.drawImage(this.grainCanvas, 0, 0);
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 1 - (intensity * 0.3);
    ctx.drawImage(this.grainCanvas, 0, 0);
    if (colorize) {
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = intensity * 0.3;
      ctx.fillStyle = `hsla(${hue}, 50%, 50%, 1)`;
      ctx.fillRect(0, 0, this.width, this.height);
    }
    ctx.restore();
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    this.grainCanvas.width = width;
    this.grainCanvas.height = height;
    this.generateGrainPattern();
  }
}

/* ── Platform icons for the floating row ── */
const HERO_PLATFORMS = [
  { name: 'Spotify', color: '#1DB954', icon: '🎧' },
  { name: 'YouTube Music', color: '#FF0000', icon: '▶️' },
  { name: 'Apple Music', color: '#FC3C44', icon: '🎵' },
  { name: 'Amazon Music', color: '#00A8E1', icon: '🎶' },
  { name: 'Tidal', color: '#00FFFF', icon: '🌊' },
  { name: 'Deezer', color: '#A238FF', icon: '💜' },
];

export default function HeroSection({ onEnter }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const beamRef = useRef(null);
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => onEnter(), 800);
  }, [onEnter]);

  /* ── Canvas Animation ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const filmGrain = new FilmGrain(window.innerWidth, window.innerHeight);

    const beam = {
      time: 0,
      filmGrain: filmGrain,
      colorState: {
        hue: 160, targetHue: 160,
        saturation: 70, targetSaturation: 70,
        lightness: 50, targetLightness: 50,
      },
      waves: [
        { amplitude: 30, frequency: 0.003, speed: 0.02, offset: 0, opacity: 0.9 },
        { amplitude: 25, frequency: 0.004, speed: 0.015, offset: Math.PI * 0.5, opacity: 0.7 },
        { amplitude: 20, frequency: 0.005, speed: 0.025, offset: Math.PI, opacity: 0.5 },
        { amplitude: 35, frequency: 0.002, speed: 0.01, offset: Math.PI * 1.5, opacity: 0.6 },
      ],
      postProcessing: {
        filmGrainIntensity: 0.04,
        vignetteIntensity: 0.4,
        scanlineIntensity: 0.02,
      },
    };
    beamRef.current = beam;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      beam.filmGrain.resize(canvas.width, canvas.height);
    };
    resizeCanvas();

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.92)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Demo-mode pulsing intensities
      const bassIntensity = 0.4 + Math.sin(beam.time * 0.01) * 0.3;
      const midIntensity = 0.3 + Math.sin(beam.time * 0.015) * 0.2;

      // Cycle hue through Treble brand colors
      beam.colorState.targetHue = 160 + Math.sin(beam.time * 0.004) * 160;
      beam.colorState.targetSaturation = 70 + Math.sin(beam.time * 0.01) * 30;
      beam.colorState.targetLightness = 50 + Math.sin(beam.time * 0.008) * 20;

      beam.colorState.hue += (beam.colorState.targetHue - beam.colorState.hue) * 0.05;
      beam.colorState.saturation += (beam.colorState.targetSaturation - beam.colorState.saturation) * 0.05;
      beam.colorState.lightness += (beam.colorState.targetLightness - beam.colorState.lightness) * 0.05;

      beam.time++;
      const centerY = canvas.height / 2;

      // Draw waves
      beam.waves.forEach((wave, wi) => {
        wave.offset += wave.speed * (1 + bassIntensity * 0.8);
        const freqInfluence = wi < 2 ? bassIntensity : midIntensity;
        const dynamicAmplitude = wave.amplitude * (1 + freqInfluence * 5);

        const waveHue = beam.colorState.hue + wi * 15;
        const waveSat = beam.colorState.saturation - wi * 5;
        const waveLit = beam.colorState.lightness + wi * 5;

        const gradient = ctx.createLinearGradient(0, centerY - dynamicAmplitude, 0, centerY + dynamicAmplitude);
        const alpha = wave.opacity * (0.5 + bassIntensity * 0.5);
        gradient.addColorStop(0, `hsla(${waveHue}, ${waveSat}%, ${waveLit}%, 0)`);
        gradient.addColorStop(0.5, `hsla(${waveHue}, ${waveSat}%, ${waveLit + 10}%, ${alpha})`);
        gradient.addColorStop(1, `hsla(${waveHue}, ${waveSat}%, ${waveLit}%, 0)`);

        ctx.beginPath();
        for (let x = -50; x <= canvas.width + 50; x += 2) {
          const y1 = Math.sin(x * wave.frequency + wave.offset) * dynamicAmplitude;
          const y2 = Math.sin(x * wave.frequency * 2 + wave.offset * 1.5) * (dynamicAmplitude * 0.3 * midIntensity);
          const y3 = Math.sin(x * wave.frequency * 0.5 + wave.offset * 0.7) * (dynamicAmplitude * 0.5);
          const y = centerY + y1 + y2 + y3;
          if (x === -50) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width + 50, canvas.height);
        ctx.lineTo(-50, canvas.height);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Post-processing
      beam.filmGrain.update();
      beam.filmGrain.apply(ctx, beam.postProcessing.filmGrainIntensity, true, beam.colorState.hue);

      // Scanlines
      ctx.strokeStyle = `rgba(0, 0, 0, ${beam.postProcessing.scanlineIntensity})`;
      ctx.lineWidth = 1;
      for (let y = 0; y < canvas.height; y += 3) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Vignette
      const vignette = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, canvas.width * 0.2,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.9
      );
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(0.5, `rgba(0, 0, 0, ${beam.postProcessing.vignetteIntensity * 0.3})`);
      vignette.addColorStop(0.8, `rgba(0, 0, 0, ${beam.postProcessing.vignetteIntensity * 0.6})`);
      vignette.addColorStop(1, `rgba(0, 0, 0, ${beam.postProcessing.vignetteIntensity})`);
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Film dust
      if (Math.random() < 0.02) {
        for (let i = 0; i < Math.floor(Math.random() * 5) + 1; i++) {
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.3})`;
          ctx.beginPath();
          ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2 + 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Flicker
      const flicker = Math.sin(beam.time * 0.3) * 0.02 + Math.random() * 0.01;
      ctx.fillStyle = `rgba(255, 255, 255, ${flicker})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Color grading
      ctx.save();
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.08;
      const cg = ctx.createLinearGradient(0, 0, 0, canvas.height);
      cg.addColorStop(0, 'rgb(255, 240, 220)');
      cg.addColorStop(0.5, 'rgb(255, 255, 255)');
      cg.addColorStop(1, 'rgb(220, 230, 255)');
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Film scratch (rare)
      if (Math.random() < 0.005) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.2 + 0.1})`;
        ctx.lineWidth = Math.random() * 2 + 0.5;
        ctx.beginPath();
        const sx = Math.random() * canvas.width;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx + (Math.random() - 0.5) * 20, canvas.height);
        ctx.stroke();
      }
    };

    animate();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className={`hero-section ${isExiting ? 'hero-exit' : ''}`}>
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-overlay">
        {/* Top bar */}
        <div className="hero-topbar">
          <div className="hero-logo">
            <span className="hero-logo-icon">🎵</span>
            Treble
          </div>
          <div className="hero-nav">
            <span className="hero-nav-item">Converter</span>
            <span className="hero-nav-item">About</span>
          </div>
        </div>

        {/* Center content */}
        <div className="hero-center">
          <p className="hero-tagline">Seamlessly transfer your music across platforms</p>
          <h1 className="hero-title">
            <span className="hero-title-line">YOUR MUSIC</span>
            <span className="hero-title-line hero-title-accent">EVERYWHERE</span>
          </h1>
          <p className="hero-subtitle">
            Convert playlists between Spotify, YouTube Music, Apple Music, Amazon Music, Tidal & Deezer in seconds
          </p>

          <button className="hero-cta" id="hero-start-btn" onClick={handleEnter}>
            <span className="hero-cta-text">Start Converting</span>
            <span className="hero-cta-arrow">→</span>
          </button>
        </div>

        {/* Platform strip */}
        <div className="hero-platforms">
          {HERO_PLATFORMS.map((p, i) => (
            <div
              key={p.name}
              className="hero-platform-pill"
              style={{ '--pill-color': p.color, animationDelay: `${i * 0.15}s` }}
            >
              <span>{p.icon}</span>
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
