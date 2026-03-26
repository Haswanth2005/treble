import { useState, useEffect, useCallback } from 'react';
import HeroSection from './HeroSection';

/* ── Platform Data ── */
const PLATFORMS = [
  {
    id: 'spotify',
    name: 'Spotify',
    color: '#1DB954',
    hint: 'https://open.spotify.com/playlist/...',
    regex: /spotify\.com/i,
    icon: (
      <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
  },
  {
    id: 'youtube',
    name: 'YouTube Music',
    color: '#FF0000',
    hint: 'https://music.youtube.com/playlist?list=...',
    regex: /music\.youtube\.com/i,
    icon: (
      <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
        <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm4.95 16.464c-.168.792-.72 1.392-1.464 1.608-1.752.468-5.484.468-5.484.468s-3.732 0-5.484-.468c-.744-.216-1.296-.816-1.464-1.608C2.82 14.712 2.82 12 2.82 12s0-2.712.234-4.464c.168-.792.72-1.392 1.464-1.608C6.27 5.46 10.002 5.46 10.002 5.46s3.732 0 5.484.468c.744.216 1.296.816 1.464 1.608.234 1.752.234 4.464.234 4.464s0 2.712-.234 4.464zM9.6 14.832L14.4 12 9.6 9.168v5.664z"/>
      </svg>
    ),
  },
  {
    id: 'apple',
    name: 'Apple Music',
    color: '#FC3C44',
    hint: 'https://music.apple.com/playlist/...',
    regex: /music\.apple\.com/i,
    icon: (
      <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
        <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043A5.022 5.022 0 0019.7.246C18.982.094 18.246.036 17.508.01 17.272 0 17.035 0 16.798.003H7.207c-.285 0-.57.003-.854.013-.738.026-1.473.084-2.191.236a5.027 5.027 0 00-1.874.746C1.17 1.684.424 2.684.107 3.994A9.199 9.199 0 00.003 5.88c-.003.127-.003.254-.003.38v11.494c0 .133 0 .26.004.387a9.19 9.19 0 00.24 2.19c.316 1.3 1.062 2.3 2.172 3.032.579.382 1.21.634 1.89.78.738.15 1.488.208 2.24.23.27.01.54.017.81.017h9.598c.27 0 .54-.003.81-.014.75-.022 1.5-.08 2.24-.23a5.03 5.03 0 001.89-.78c1.11-.738 1.856-1.738 2.17-3.04.143-.62.205-1.25.232-1.882.013-.33.013-.66.013-.99V6.5c-.003-.126-.003-.253-.006-.376zM17.892 12c-.03 2.81-2.41 5.13-5.32 5.16a5.21 5.21 0 01-3.65-1.49 5.07 5.07 0 01-1.56-3.63c.03-2.81 2.412-5.13 5.32-5.16a5.21 5.21 0 013.65 1.49 5.07 5.07 0 011.56 3.63zm-2.1-7.2a1.53 1.53 0 01-1.08-.41 1.42 1.42 0 01-.44-1.05c0-.39.15-.76.44-1.05.28-.29.67-.45 1.08-.45.41 0 .8.16 1.08.45.29.28.44.66.44 1.05 0 .4-.16.77-.44 1.05-.28.29-.67.41-1.08.41z"/>
      </svg>
    ),
  },
  {
    id: 'amazon',
    name: 'Amazon Music',
    color: '#00A8E1',
    hint: 'https://music.amazon.com/playlists/...',
    regex: /music\.amazon\.com/i,
    icon: (
      <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
        <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.685zm3.186 7.705a.66.66 0 01-.753.077c-1.06-.876-1.25-1.283-1.828-2.119-1.748 1.782-2.985 2.315-5.25 2.315-2.683 0-4.77-1.654-4.77-4.967 0-2.585 1.4-4.347 3.393-5.205 1.728-.756 4.14-.891 5.985-1.098v-.41c0-.753.058-1.642-.385-2.292-.385-.583-1.124-.824-1.775-.824-1.205 0-2.277.618-2.54 1.897-.054.285-.261.566-.547.58l-3.065-.33c-.258-.058-.544-.266-.47-.66C5.891 1.558 9.164.3 12.113.3c1.504 0 3.467.4 4.651 1.538 1.504 1.4 1.36 3.27 1.36 5.305v4.807c0 1.444.599 2.078 1.163 2.86.197.28.24.614-.01.822-.626.522-1.737 1.496-2.35 2.04l-.782.072zM21.779 19.9C19.482 21.69 16.07 22.7 13.11 22.7c-4.16 0-7.905-1.537-10.738-4.095-.222-.203-.024-.48.244-.322 3.057 1.778 6.838 2.85 10.742 2.85 2.635 0 5.532-.546 8.197-1.677.402-.173.74.264.224.444zM22.814 18.57c-.304-.388-2.016-.184-2.784-.093-.233.028-.27-.175-.059-.322 1.364-.958 3.6-.682 3.861-.361.262.325-.069 2.571-1.349 3.644-.196.164-.383.077-.296-.14.288-.716.932-2.34.627-2.728z"/>
      </svg>
    ),
  },
  {
    id: 'tidal',
    name: 'Tidal',
    color: '#00FFFF',
    hint: 'https://tidal.com/browse/playlist/...',
    regex: /tidal\.com/i,
    icon: (
      <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
        <path d="M12 0L8 4l4 4-4 4-4-4L0 12l4 4 4-4 4 4 4-4-4-4 4-4 4 4 4-4-4-4L12 0z"/>
      </svg>
    ),
  },
  {
    id: 'deezer',
    name: 'Deezer',
    color: '#A238FF',
    hint: 'https://www.deezer.com/playlist/...',
    regex: /deezer\.com/i,
    icon: (
      <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
        <path d="M18.81 4.16v3.03H24V4.16h-5.19zM6.27 8.38v3.027h5.189V8.38H6.27zm12.54 0v3.027H24V8.38h-5.19zM6.27 12.594v3.027h5.189v-3.027H6.27zm6.27 0v3.027h5.19v-3.027h-5.19zm6.27 0v3.027H24v-3.027h-5.19zM0 16.81v3.029h5.19V16.81H0zm6.27 0v3.029h5.189V16.81H6.27zm6.27 0v3.029h5.19V16.81h-5.19zm6.27 0v3.029H24V16.81h-5.19z"/>
      </svg>
    ),
  },
];

/* ── Mock Track Data ── */
const MOCK_TRACKS = [
  { title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', status: 'found' },
  { title: 'Midnight City', artist: 'M83', duration: '4:03', status: 'found' },
  { title: 'Redbone', artist: 'Childish Gambino', duration: '5:26', status: 'found' },
  { title: 'Electric Feel', artist: 'MGMT', duration: '3:49', status: 'found' },
  { title: 'Levitating', artist: 'Dua Lipa', duration: '3:23', status: 'found' },
  { title: 'Starboy', artist: 'The Weeknd ft. Daft Punk', duration: '3:50', status: 'found' },
  { title: 'Feel Good Inc.', artist: 'Gorillaz', duration: '3:41', status: 'found' },
  { title: 'Take On Me', artist: 'a-ha', duration: '3:48', status: 'partial' },
  { title: 'Digital Love', artist: 'Daft Punk', duration: '4:58', status: 'found' },
  { title: 'Nights', artist: 'Frank Ocean', duration: '5:07', status: 'found' },
  { title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', duration: '4:32', status: 'found' },
  { title: 'Tame Impala', artist: 'The Less I Know The Better', duration: '3:36', status: 'found' },
  { title: 'Dissolve', artist: 'Absofacto', duration: '3:20', status: 'not_found' },
  { title: 'Heart-Shaped Box', artist: 'Nirvana', duration: '4:41', status: 'found' },
  { title: 'Somebody Else', artist: 'The 1975', duration: '5:42', status: 'found' },
];

const CONVERSION_STEPS = [
  { text: 'Fetching playlist metadata...', icon: '📡', delay: 1200 },
  { text: 'Identifying tracks...', icon: '🎵', delay: 1500 },
  { text: (dest) => `Matching songs on ${dest}...`, icon: '🔍', delay: 2000 },
  { text: 'Building your playlist...', icon: '🏗️', delay: 1000 },
];

/* ── App ── */
export default function App() {
  const [showHero, setShowHero] = useState(true);
  const [step, setStep] = useState(1);
  const [source, setSource] = useState(null);
  const [destination, setDestination] = useState(null);
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [conversionStep, setConversionStep] = useState(-1);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  /* ── Dark / Light Mode ── */
  useEffect(() => {
    document.body.classList.toggle('light', !darkMode);
  }, [darkMode]);

  /* ── Accent Color ── */
  const getAccent = useCallback(() => {
    if (step >= 3 && destination) return PLATFORMS.find(p => p.id === destination)?.color || '#1DB954';
    if (source) return PLATFORMS.find(p => p.id === source)?.color || '#1DB954';
    return '#1DB954';
  }, [step, source, destination]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', getAccent());
  }, [getAccent]);

  /* ── Toast helper ── */
  const fireToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2800);
  };

  /* ── URL validation ── */
  const validateUrl = (value) => {
    if (!value.trim()) { setUrlError(''); return false; }
    const platform = PLATFORMS.find(p => p.id === source);
    if (!platform) return false;
    if (!platform.regex.test(value)) {
      setUrlError(`Please enter a valid ${platform.name} playlist URL`);
      return false;
    }
    setUrlError('');
    return true;
  };

  /* ── Paste ── */
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
      validateUrl(text);
      fireToast('📋 Pasted from clipboard');
    } catch {
      fireToast('⚠️ Clipboard access denied');
    }
  };

  /* ── Select Source ── */
  const selectSource = (id) => {
    setSource(id);
    setStep(2);
  };

  /* ── Continue from URL step ── */
  const continueFromUrl = () => {
    if (validateUrl(url)) setStep(3);
  };

  /* ── Select Destination & Start Conversion ── */
  const selectDestination = (id) => {
    setDestination(id);
    setStep(4);
    runConversion(id);
  };

  /* ── Conversion Simulation ── */
  const runConversion = (destId) => {
    const destName = PLATFORMS.find(p => p.id === destId)?.name || 'destination';
    let stepIdx = 0;

    const advance = () => {
      if (stepIdx >= CONVERSION_STEPS.length) {
        setStep(5);
        return;
      }
      setConversionStep(stepIdx);
      const currentDelay = CONVERSION_STEPS[stepIdx].delay;
      stepIdx++;
      setTimeout(advance, currentDelay);
    };

    // Small initial delay so the UI renders first
    setTimeout(advance, 300);
  };

  /* ── Reset ── */
  const reset = () => {
    setStep(1);
    setSource(null);
    setDestination(null);
    setUrl('');
    setUrlError('');
    setConversionStep(-1);
  };

  /* ── Copy Result Link ── */
  const copyResultLink = () => {
    navigator.clipboard.writeText('https://treble.app/playlist/abc123').then(() => {
      fireToast('🔗 Playlist link copied!');
    }).catch(() => {
      fireToast('⚠️ Could not copy');
    });
  };

  /* ── Helpers ── */
  const sourcePlatform = PLATFORMS.find(p => p.id === source);
  const destPlatform = PLATFORMS.find(p => p.id === destination);
  const matched = MOCK_TRACKS.filter(t => t.status === 'found').length;
  const partial = MOCK_TRACKS.filter(t => t.status === 'partial').length;
  const notFound = MOCK_TRACKS.filter(t => t.status === 'not_found').length;
  const progressPct = step === 4
    ? Math.min(((conversionStep + 1) / CONVERSION_STEPS.length) * 100, 100)
    : 0;

  const getConversionStepText = (s, idx) => {
    if (typeof s.text === 'function') return s.text(destPlatform?.name || '');
    return s.text;
  };

  const statusIcon = (status) => {
    if (status === 'found') return '✅';
    if (status === 'partial') return '⚠️';
    return '❌';
  };

  return (
    <>
      {/* ── Hero Landing Page ── */}
      {showHero && <HeroSection onEnter={() => setShowHero(false)} />}

      {/* ── Background ── */}
      <div className="bg-blobs">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="film-grain" />

      {/* ── App Container ── */}
      <div className={`app-container ${!showHero ? 'converter-enter' : ''}`}>

        {/* ── Header ── */}
        <header className="header">
          <div className="logo">
            <span className="logo-icon">🎵</span>
            Treble
          </div>
          <div className="header-right">
            <div className="equalizer">
              {[...Array(5)].map((_, i) => <div key={i} className="eq-bar" />)}
            </div>
            <button
              id="theme-toggle"
              className="theme-toggle"
              onClick={() => setDarkMode(prev => !prev)}
              title="Toggle theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </header>

        {/* ── Step Indicator ── */}
        <div className="step-indicator">
          {[1, 2, 3, 4, 5].map((s, i) => (
            <div key={s} className="step-dot-wrap">
              <div
                className={`step-dot ${step === s ? 'active' : ''} ${step > s ? 'done' : ''}`}
              >
                {step > s ? '✓' : s}
              </div>
              {i < 4 && (
                <div className={`step-line ${step > s ? 'active' : ''}`} />
              )}
            </div>
          ))}
        </div>

        {/* ── Main Content ── */}
        <div className="main-content" key={step}>

          {/* ===== STEP 1: Source Selection ===== */}
          {step === 1 && (
            <>
              <h1 className="section-title">Select Source Platform</h1>
              <p className="section-sub">Choose where your playlist currently lives</p>
              <div className="platform-grid">
                {PLATFORMS.map(p => (
                  <div
                    key={p.id}
                    id={`source-${p.id}`}
                    className={`platform-card ${source === p.id ? 'selected' : ''}`}
                    onClick={() => selectSource(p.id)}
                    style={{
                      borderColor: source === p.id ? p.color : undefined,
                      boxShadow: source === p.id ? `0 0 30px ${p.color}33, inset 0 0 30px ${p.color}11` : undefined,
                      '--card-color': p.color,
                    }}
                  >
                    <span className="platform-icon" style={{ color: p.color }}>{p.icon}</span>
                    <span className="platform-name">{p.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ===== STEP 2: URL Input ===== */}
          {step === 2 && (
            <div className="url-section">
              <h1 className="section-title">Enter Playlist URL</h1>
              <p className="section-sub">
                Paste the link from <span style={{ color: sourcePlatform?.color, fontWeight: 600 }}>{sourcePlatform?.name}</span>
              </p>

              <div className="input-group">
                <input
                  id="url-input"
                  type="url"
                  className={`url-input ${urlError ? 'error' : ''}`}
                  placeholder="Paste your playlist URL..."
                  value={url}
                  onChange={e => { setUrl(e.target.value); validateUrl(e.target.value); }}
                  autoFocus
                />
                <button id="paste-btn" className="paste-btn" onClick={handlePaste}>
                  📋 Paste
                </button>
              </div>

              <p className="input-hint">e.g. {sourcePlatform?.hint}</p>
              {urlError && <p className="input-error">{urlError}</p>}

              <button
                id="continue-btn"
                className="continue-btn"
                onClick={continueFromUrl}
                disabled={!url.trim() || !!urlError}
                style={{
                  background: sourcePlatform?.color,
                  boxShadow: url.trim() && !urlError ? `0 8px 25px ${sourcePlatform?.color}44` : undefined,
                }}
              >
                Continue →
              </button>

              <button
                className="cta-btn secondary"
                style={{ marginTop: 12, width: '100%' }}
                onClick={() => { setStep(1); setSource(null); setUrl(''); setUrlError(''); }}
              >
                ← Back
              </button>
            </div>
          )}

          {/* ===== STEP 3: Destination Selection ===== */}
          {step === 3 && (
            <>
              <h1 className="section-title">Select Destination</h1>
              <p className="section-sub">Where should we convert your playlist to?</p>
              <div className="platform-grid">
                {PLATFORMS.filter(p => p.id !== source).map(p => (
                  <div
                    key={p.id}
                    id={`dest-${p.id}`}
                    className={`platform-card ${destination === p.id ? 'selected' : ''}`}
                    onClick={() => selectDestination(p.id)}
                    style={{
                      borderColor: destination === p.id ? p.color : undefined,
                      boxShadow: destination === p.id ? `0 0 30px ${p.color}33, inset 0 0 30px ${p.color}11` : undefined,
                    }}
                  >
                    <span className="platform-icon" style={{ color: p.color }}>{p.icon}</span>
                    <span className="platform-name">{p.name}</span>
                  </div>
                ))}
              </div>
              <button
                className="cta-btn secondary"
                style={{ marginTop: 8, width: '100%', maxWidth: 600, display: 'block', marginLeft: 'auto', marginRight: 'auto' }}
                onClick={() => setStep(2)}
              >
                ← Back
              </button>
            </>
          )}

          {/* ===== STEP 4: Conversion Animation ===== */}
          {step === 4 && (
            <div className="conversion-section">
              <h1 className="section-title">Converting Playlist</h1>
              <p className="section-sub">
                <span style={{ color: sourcePlatform?.color, fontWeight: 600 }}>{sourcePlatform?.name}</span>
                {' → '}
                <span style={{ color: destPlatform?.color, fontWeight: 600 }}>{destPlatform?.name}</span>
              </p>

              <div className="conversion-steps">
                {CONVERSION_STEPS.map((s, i) => (
                  <div
                    key={i}
                    className={`conv-step ${conversionStep === i ? 'active' : ''} ${conversionStep > i ? 'done' : ''}`}
                    style={conversionStep === i ? { borderColor: destPlatform?.color } : undefined}
                  >
                    <span className="conv-icon">{s.icon}</span>
                    <span className="conv-text">{getConversionStepText(s, i)}</span>
                    {conversionStep > i && <span className="conv-check">✓</span>}
                  </div>
                ))}
              </div>

              <div className="progress-bar-wrap">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${progressPct}%`,
                    background: destPlatform?.color,
                  }}
                />
              </div>
            </div>
          )}

          {/* ===== STEP 5: Results ===== */}
          {step === 5 && (
            <div className="results-section">
              <h1 className="section-title">Conversion Complete! 🎉</h1>
              <p className="section-sub">
                Your playlist has been converted to{' '}
                <span style={{ color: destPlatform?.color, fontWeight: 600 }}>{destPlatform?.name}</span>
              </p>

              {/* Summary */}
              <div className="summary-card" style={{ borderColor: `${destPlatform?.color}44` }}>
                <div className="summary-stat" style={{ color: destPlatform?.color }}>
                  {matched + partial}/{MOCK_TRACKS.length} tracks matched
                </div>
                <div className="summary-detail">
                  ✅ {matched} found • ⚠️ {partial} partial • ❌ {notFound} unavailable on {destPlatform?.name}
                </div>
              </div>

              {/* Track List */}
              <div className="track-list">
                {MOCK_TRACKS.map((t, i) => (
                  <div
                    key={i}
                    className="track-item"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <span className="track-num">{i + 1}</span>
                    <div className="track-info">
                      <div className="track-title">{t.title}</div>
                      <div className="track-artist">{t.artist}</div>
                    </div>
                    <span className="track-duration">{t.duration}</span>
                    <span className="track-status">{statusIcon(t.status)}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="result-actions">
                <a
                  href="#"
                  className="cta-btn primary"
                  id="open-playlist-btn"
                  style={{ background: destPlatform?.color, textDecoration: 'none' }}
                  onClick={(e) => { e.preventDefault(); fireToast(`🎧 Opening in ${destPlatform?.name}...`); }}
                >
                  Open in {destPlatform?.name} →
                </a>
                <button className="cta-btn secondary" id="copy-link-btn" onClick={copyResultLink}>
                  🔗 Copy Link
                </button>
                <button className="cta-btn secondary" id="convert-another-btn" onClick={reset}>
                  ↻ Convert Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Toast ── */}
      {showToast && (
        <div className="toast">{toastMessage}</div>
      )}
    </>
  );
}
