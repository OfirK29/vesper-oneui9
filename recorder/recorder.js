/**
 * ============================================================================
 * Samsung Voice Recorder (One UI 9) — Drop-In ES Module
 * ============================================================================
 * Zero dependencies, zero build step. Auto-loads sibling `recorder.css`.
 *
 * Host API (modeled after Vesper UI/UX's openVoiceMemos + LoopPlayer):
 *   import { openVoiceRecorder, LoopPlayer, createDemoBuffer } from './recorder/recorder.js';
 *
 *   const player = new LoopPlayer(audioBuffer);
 *   const vr = await openVoiceRecorder(container, {
 *     player,
 *     title: 'Voice 250830_154210',
 *     minSpeed: 0.25,     // Configurable lowest speed (supports very slow audio for Vesper!)
 *     maxSpeed: 2.0,      // Configurable highest speed
 *     speedStep: 0.05,    // Configurable slider step
 *     initialSpeed: 1.0,  // Starting speed
 *     initialDrawer: 'speed', // 'none' | 'tools' | 'speed'
 *     skipSeconds: 'auto', // 'auto' (1s for <15s, 5s for >=15s) or number
 *     onSpeed: (rate, p) => player.setRate(rate),
 *     onPlay: (playing) => {},
 *     onBack: () => {},
 *     onClose: () => {}
 *   });
 */

const ICONS = {
  back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.8 5.2L8 12l6.8 6.8"/></svg>`,
  menu: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4.5 7h15M4.5 12h15M4.5 17h15"/></svg>`,
  search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.8" cy="10.8" r="6.6"/><path d="M16 16l4.4 4.4"/></svg>`,
  micFilled: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="9" y="3.2" width="6" height="10.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 18v3.2M9 21.2h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  stopFilled: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="6.5" width="11" height="11" rx="2.6"/></svg>`,
  playSmall: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.6c0-1 .9-1.5 1.7-1l9 5.9c.8.5.8 1.6 0 2.1l-9 5.9c-.8.5-1.7 0-1.7-1V5.6z"/></svg>`,
  pauseSmall: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6.8" y="5.2" width="3.8" height="13.6" rx="1.4"/><rect x="13.4" y="5.2" width="3.8" height="13.6" rx="1.4"/></svg>`,
  ai: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M11.2 3.2c.25-.7 1.25-.7 1.5 0l1.15 3.35a3.5 3.5 0 0 0 2.15 2.15l3.35 1.15c.7.25.7 1.25 0 1.5l-3.35 1.15a3.5 3.5 0 0 0-2.15 2.15l-1.15 3.35c-.25.7-1.25.7-1.5 0l-1.15-3.35a3.5 3.5 0 0 0-2.15-2.15L4.55 11.35c-.7-.25-.7-1.25 0-1.5L7.9 8.7a3.5 3.5 0 0 0 2.15-2.15L11.2 3.2z"/><path d="M18.3 15.2c.12-.34.6-.34.72 0l.45 1.3a1.4 1.4 0 0 0 .85.85l1.3.45c.34.12.34.6 0 .72l-1.3.45a1.4 1.4 0 0 0-.85.85l-.45 1.3c-.12.34-.6.34-.72 0l-.45-1.3a1.4 1.4 0 0 0-.85-.85l-1.3-.45c-.34-.12-.34-.6 0-.72l1.3-.45a1.4 1.4 0 0 0 .85-.85l.45-1.3z" opacity="0.88"/></svg>`,
  more: `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5.5" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="12" cy="18.5" r="1.65"/></svg>`,
  chevronUp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>`,
  chevronDown: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  bookmarkPlus: `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4.5h9a1.8 1.8 0 0 1 1.8 1.8v6.2"/><path d="M6.5 4.5v15l5.4-3.6 1.6 1.1"/><circle cx="17.5" cy="17.2" r="3.6" fill="currentColor" stroke="none"/><path d="M17.5 15.6v3.2M15.9 17.2h3.2" stroke="#000" stroke-width="1.7"/></svg>`,
  bookmarkSolid: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.2h10a1.8 1.8 0 0 1 1.8 1.8v14.2l-6.8-4.5-6.8 4.5V6A1.8 1.8 0 0 1 7 4.2z"/></svg>`,
  play: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8.3 5.5c0-1 .9-1.5 1.7-1l9.4 6c.8.5.8 1.7 0 2.2l-9.4 6c-.8.5-1.7 0-1.7-1v-12.2z"/></svg>`,
  pause: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="3.8" height="14" rx="1.6"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.6"/></svg>`,
  repeat: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 4l3 3-3 3"/><path d="M4 11V9a2 2 0 0 1 2-2h14"/><path d="M7 20l-3-3 3-3"/><path d="M20 13v2a2 2 0 0 1-2 2H4"/></svg>`,
  skipSilences: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M5 10v4M8.5 7.5v9M15.5 7.5v9M19 10v4"/><path d="M11 12h2" stroke-dasharray="1 2"/><path d="M9.5 4.8l2.5 2 2.5-2" stroke-linejoin="round"/></svg>`,
  audioEraser: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10v4M8 7.5v9M11 6v5.5"/><path d="M13.5 14.2l4.1-4.1a1.6 1.6 0 0 1 2.2 0l1.1 1.1a1.6 1.6 0 0 1 0 2.2l-3.6 3.6a1.6 1.6 0 0 1-1.1.5H13l-.7-.7a1.6 1.6 0 0 1 1.2-2.6z" fill="#ffffff" stroke="none"/></svg>`,
  upload: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4.5M7.5 9L12 4.5 16.5 9"/><path d="M4.5 16.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2"/></svg>`,
  skipBack(sec = 1) {
    return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6.2a8.2 8.2 0 1 1-7.4 4.7"/><path d="M14.5 3.6L11.8 6.2l2.7 2.6"/><text x="14" y="18.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="${sec >= 10 ? '8.2' : '9.5'}" font-weight="600" font-family="Inter, sans-serif">${sec}</text></svg>`;
  },
  skipForward(sec = 1) {
    return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6.2a8.2 8.2 0 1 0 7.4 4.7"/><path d="M13.5 3.6l2.7 2.6-2.7 2.6"/><text x="14" y="18.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="${sec >= 10 ? '8.2' : '9.5'}" font-weight="600" font-family="Inter, sans-serif">${sec}</text></svg>`;
  }
};

/* ---------- Auto-Load Sibling Stylesheet ---------- */
function ensureStylesheet() {
  const existing = document.querySelector('link[data-mod="oneui-recorder"]');
  if (existing) return Promise.resolve();
  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.mod = 'oneui-recorder';
    link.href = new URL('./recorder.css', import.meta.url).href;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}

/* ==========================================================================
   CUSTOMIZE: Waveform Geometry & RMS Height Scaling
   - PT_PER_SEC:   horizontal scroll speed in CSS pixels per second
   - BARS_PER_SEC: density of vertical waveform bars per second
   - BAR_W:        width of each vertical bar in CSS pixels
   - WAVE:         RMS-to-height curve (matched to vesper-uiux so real mic/MP3
                   speech around -40 dB to -15 dB scales naturally)
   ========================================================================== */
export const PT_PER_SEC = 160;   // One UI 9 horizontal scale (pt/s)
export const BARS_PER_SEC = 35;  // One fine Samsung bar every ~28.6 ms (~4.6 pt pitch)
export const BAR_W = 2.0;

export const WAVE = { gain: 1705, power: 0.98, base: 0.25, min: 4, cap: 0.68 };

/** Total vertical height in pt of a bar for RMS `amp` (full scale 1) inside panel height `full`. */
export function barHeight(amp, full) {
  const h = WAVE.gain * Math.pow(Math.max(0, amp), WAVE.power) + WAVE.base;
  return Math.max(WAVE.min, Math.min(full * WAVE.cap, h));
}

/* ---------- Vesper-Compatible 10 ms Envelope & Loop-Wrapping Loudness ---------- */
const ENV_HOP = 0.01;

/**
 * Sums the squared energy of an AudioBuffer in 10 ms steps across all channels
 * (cached directly on `buf.__env`), so RMS loudness over any stretch—even wrapping
 * around a loop—is O(1) via two prefix-sum lookups.
 */
export function envelope(buf) {
  if (buf.__env) return buf.__env;
  const sr = buf.sampleRate;
  const hop = Math.max(1, Math.round(sr * ENV_HOP));
  const n = Math.max(1, Math.floor(buf.length / hop));
  const chans = [];
  for (let c = 0; c < buf.numberOfChannels; c++) chans.push(buf.getChannelData(c));
  const cum = new Float64Array(n + 1);
  for (let k = 0; k < n; k++) {
    let e = 0;
    for (const d of chans) {
      for (let i = k * hop, j = i + hop; i < j; i++) e += d[i] * d[i];
    }
    cum[k + 1] = cum[k] + e / chans.length / sr;
  }
  buf.__env = { cum, hop: hop / sr, n };
  return buf.__env;
}

/** RMS (full scale 1) over `len` seconds starting at `from` seconds, wrapping cleanly round loops. */
export function loudness(env, from, len) {
  if (!env || !(len > 0)) return 0;
  const { cum, hop, n } = env;
  const all = cum[n];
  const upTo = (s) => {
    const k = s / hop;
    const loops = Math.floor(k / n);
    const r = k - loops * n;
    const i = Math.min(n - 1, Math.floor(r));
    return loops * all + cum[i] + (cum[i + 1] - cum[i]) * (r - i);
  };
  return Math.sqrt(Math.max(0, upTo(from + len) - upTo(from)) / len);
}

/* ---------- Synthesized Acoustic Demo Buffer (Calibrated for WAVE RMS Scale) ---------- */
export function createDemoBuffer(audioCtx, duration = 8.6, seed = 101, preset = 'dense-speech') {
  const sampleRate = audioCtx.sampleRate || 44100;
  const len = Math.max(1, Math.floor(duration * sampleRate));
  const buffer = audioCtx.createBuffer(1, len, sampleRate);
  const data = buffer.getChannelData(0);

  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  // Pre-build realistic speech cadence envelope calibrated to real mic RMS (~0.01 - 0.11)
  const envRate = 35;
  const totalSteps = Math.max(20, Math.ceil(duration * envRate));
  const peaks = new Float32Array(totalSteps);

  if (preset === 'dense-speech') {
    for (let i = 0; i < totalSteps; i++) {
      const t = i / envRate;
      const syll = 0.56 + 0.24 * Math.sin(t * 7.2) + 0.14 * Math.cos(t * 15.8);
      const micro = (rand() - 0.5) * 0.24;
      const edge = Math.min(1, i / 4) * Math.min(1, (totalSteps - 1 - i) / 5);
      peaks[i] = Math.max(0.08, Math.min(0.95, (syll + micro) * edge));
    }
  } else {
    let phraseTimer = 0.55;
    let inSpeech = false;
    let phraseAmp = 0.72;
    for (let i = 0; i < totalSteps; i++) {
      phraseTimer -= 1 / envRate;
      if (phraseTimer <= 0) {
        inSpeech = !inSpeech;
        phraseTimer = inSpeech ? 0.9 + rand() * 2.4 : 0.45 + rand() * 1.1;
        phraseAmp = 0.58 + rand() * 0.38;
      }
      const t = i / envRate;
      if (inSpeech) {
        const syll = 0.45 + 0.55 * Math.abs(Math.sin(t * (5.2 + (i % 3)) + rand() * 0.5));
        const spike = rand() > 0.86 ? 1.25 : 1.0;
        peaks[i] = Math.max(0.06, Math.min(0.98, phraseAmp * syll * spike * (0.7 + rand() * 0.34)));
      } else {
        peaks[i] = 0.015 + rand() * 0.025;
      }
    }
  }

  const baseFreq = preset === 'dense-speech' ? 168 : 148;
  let ph1 = 0, ph2 = 0, ph3 = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const pIdx = Math.min(totalSteps - 1, Math.floor((t / duration) * totalSteps));
    const env = peaks[pIdx];
    const f = baseFreq * (1 + 0.14 * Math.sin(t * 2.1) + 0.06 * Math.sin(t * 5.7));
    ph1 += (2 * Math.PI * f) / sampleRate;
    ph2 += (2 * Math.PI * f * 2.01) / sampleRate;
    ph3 += (2 * Math.PI * f * 3.02) / sampleRate;
    const harm = Math.sin(ph1) * 0.52 + Math.sin(ph2) * 0.28 + Math.sin(ph3) * 0.12;
    const breath = (rand() * 2 - 1) * 0.07;
    // Calibrated so speech RMS (~0.01-0.11) maps naturally through WAVE.gain = 1705
    data[i] = (harm + breath) * env * 0.26;
  }
  return buffer;
}

/* ---------- Vesper-Compatible LoopPlayer (AudioBuffer -> 6-Member Contract) ---------- */
export class LoopPlayer {
  /**
   * Accepts either `new LoopPlayer(audioBuffer, audioContext)` (exact vesper-uiux signature)
   * or `new LoopPlayer(bufferOrFactory, { audioContext, duration, loop, rate })`.
   */
  constructor(audioBufferOrFactory, ctxOrOptions = {}) {
    const isCtx =
      ctxOrOptions &&
      typeof ctxOrOptions === 'object' &&
      typeof ctxOrOptions.createBufferSource === 'function';
    const opts = isCtx ? { audioContext: ctxOrOptions } : ctxOrOptions || {};

    this.buf = audioBufferOrFactory instanceof AudioBuffer ? audioBufferOrFactory : null;
    this._factory = typeof audioBufferOrFactory === 'function' ? audioBufferOrFactory : null;
    this._fallbackDuration = opts.duration || (this.buf ? this.buf.duration : 8.6);
    this.ctx = opts.audioContext || null;
    this.src = null;
    this._wind = null;
    this._noise = null;
    this._voice = null;
    this.out = null;

    this.playing = false;
    this.loop = !!opts.loop;
    this.rate = opts.rate || 1.0;
    this.p0 = 0; // position at audio clock t0
    this.t0 = 0;
  }

  get duration() {
    return this.buf ? this.buf.duration : this._fallbackDuration;
  }

  _ensureGraph() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    if (!this.buf && this._factory) {
      this.buf = this._factory(this.ctx);
    }
    if (!this.out) {
      this._wind = this.ctx.createBiquadFilter();
      this._wind.type = 'highpass';
      this._wind.frequency.value = 30;
      this._noise = this.ctx.createBiquadFilter();
      this._noise.type = 'lowpass';
      this._noise.frequency.value = 18000;
      this._voice = this.ctx.createBiquadFilter();
      this._voice.type = 'peaking';
      this._voice.frequency.value = 1400;
      this._voice.Q.value = 1.1;
      this._voice.gain.value = 0;
      this.out = this.ctx.createGain();
      this.out.gain.value = 1.15;
      this._wind.connect(this._noise);
      this._noise.connect(this._voice);
      this._voice.connect(this.out);
      this.out.connect(this.ctx.destination);
    }
  }

  start() {
    if (!this.buf) return;
    if (this.p0 >= this.duration - 0.04) this.p0 = 0;
    const s = (this.src = this.ctx.createBufferSource());
    s.buffer = this.buf;
    s.loop = this.loop;
    s.playbackRate.value = this.rate;
    s.connect(this._wind);
    this.t0 = this.ctx.currentTime;
    s.start(this.t0, this.p0 % this.duration);
  }

  stop() {
    if (!this.src) return;
    try {
      this.src.stop();
    } catch (_) {}
    this.src.disconnect();
    this.src = null;
  }

  play() {
    if (this.playing) return;
    this._ensureGraph();
    this.playing = true;
    this.start();
  }

  pause() {
    if (!this.playing) return;
    this.p0 = this.position();
    this.playing = false;
    this.stop();
  }

  seek(t) {
    const was = this.playing;
    if (was) this.stop();
    this.p0 = Math.max(0, Math.min(Math.max(0, this.duration - 0.01), t));
    if (was) this.start();
  }

  setRate(r) {
    // Allow ultra-slow Inception rates down to 0.01x (100x slower) up to 8.0x
    const next = Math.max(0.01, Math.min(8.0, Number(r) || 1.0));
    if (this.playing && this.ctx) {
      this.p0 = this.position();
      this.t0 = this.ctx.currentTime;
    }
    this.rate = next;
    if (this.src && this.ctx) {
      // Smooth rate glide (same 50 ms time constant as vesper-uiux)
      this.src.playbackRate.setTargetAtTime(next, this.ctx.currentTime, 0.05);
    }
  }

  setLoop(on) {
    this.loop = !!on;
    if (this.src) this.src.loop = this.loop;
  }

  setEraser({ voice = 0, noise = 0, wind = 0 }) {
    if (!this.ctx || !this._wind) return;
    const now = this.ctx.currentTime;
    this._wind.frequency.setTargetAtTime(30 + Math.abs(wind) * 3.5, now, 0.05);
    this._noise.frequency.setTargetAtTime(18000 - Math.abs(noise) * 150, now, 0.05);
    this._voice.gain.setTargetAtTime((voice / 100) * 10, now, 0.05);
  }

  position() {
    if (!this.playing || !this.ctx) return this.p0;
    const p = this.p0 + (this.ctx.currentTime - this.t0) * this.rate;
    if (this.loop && this.duration > 0) return ((p % this.duration) + this.duration) % this.duration;
    if (p >= this.duration) {
      this.stop();
      this.playing = false;
      this.p0 = this.duration;
      return this.duration;
    }
    return p;
  }

  /** RMS (full scale 1) of `len` seconds of the recording from `from` seconds. */
  level(from, len) {
    if (!this.buf) {
      if (this._factory) {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          this.ctx = this.ctx || new AC();
          this.buf = this._factory(this.ctx);
        } catch (_) {
          return -1;
        }
      } else {
        return -1;
      }
    }
    return loudness(envelope(this.buf), from, len);
  }

  close() {
    this.pause();
    try {
      if (this.out) this.out.disconnect();
    } catch (_) {}
  }
}

/* ---------- Helper to Decode Any Local Audio File into a LoopPlayer ---------- */
export async function playerFromAudioFile(file) {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();
  const arr = await file.arrayBuffer();
  const audioBuffer = await ctx.decodeAudioData(arr);
  return new LoopPlayer(audioBuffer, { audioContext: ctx });
}

/* ==========================================================================
   CUSTOMIZE: Default UI Labels (`DEFAULT_RECORDER_WORDS`)
   Override via `openVoiceRecorder(el, { words: { ... } })` or `vr.setWords(...)`.
   ========================================================================== */
export const DEFAULT_RECORDER_WORDS = {
  listTitle: 'All recordings',       // Large collapsible title on the recordings list screen
  recordingsUnit: 'recordings',      // Subtitle unit under listTitle (e.g. "6 recordings")
  bookmarks: 'Bookmarks',            // Tools drawer button 1
  repeat: 'Repeat',                  // Tools drawer button 2
  skipSilences: 'Skip silences',     // Tools drawer button 3
  speed: 'Speed',                    // Tools drawer button 4
  audioEraser: 'Audio Eraser',       // Galaxy AI Audio Eraser sheet title
  transcript: 'Transcript'           // Galaxy AI Transcript sheet title
};

/* ==========================================================================
   CUSTOMIZE: Default Recordings List (`createDefaultRecordings`)
   Replace with your own recordings or pass a single `player` directly to
   `openVoiceRecorder(el, { player, title, minSpeed, maxSpeed })`.
   Each recording object supports:
     - id:         unique string id
     - title:      displayed recording name
     - group:      section heading on the list view ('This week', '2025', etc.)
     - dateLabel:  date/time subtitle under the title
     - duration:   length in seconds
     - rtl:        optional true for right-to-left titles
     - player:     any 6-member player ({ playing, duration, play, pause, seek, position, level })
     - transcript: optional array of `{ time, speaker, text }` lines
   ========================================================================== */
export function createDefaultRecordings() {
  return [
    {
      id: 'rec-1',
      title: 'Voice 250830_151505',
      group: 'This week',
      dateLabel: '30 Aug 2025 15:15',
      duration: 8.6,
      rtl: false,
      player: new LoopPlayer((ctx) => createDemoBuffer(ctx, 8.6, 101, 'dense-speech'), { duration: 8.6 }),
      transcript: [
        { time: 0.4, speaker: 'Speaker 1', text: 'Quick reminder to test slower playback speeds with the One UI 9 slider.' },
        { time: 4.8, speaker: 'Speaker 1', text: 'Confirm the 1.0 marker stays aligned beneath the thumb at every min/max bound.' }
      ]
    },
    {
      id: 'rec-2',
      title: 'Design Review Memo',
      group: 'This month',
      dateLabel: '22 Aug 2025 11:15',
      duration: 30.0,
      rtl: false,
      player: new LoopPlayer((ctx) => createDemoBuffer(ctx, 30.0, 309, 'phrased-voice'), { duration: 30.0 }),
      transcript: [
        { time: 0.8, speaker: 'Speaker 1', text: 'Both Gallery and Voice Recorder follow One UI 9 dark OLED glass aesthetics.' }
      ]
    },
    {
      id: 'rec-3',
      title: 'Quick Note 4',
      group: 'This month',
      dateLabel: '17 Aug 2025 05:01',
      duration: 21.0,
      rtl: false,
      player: new LoopPlayer((ctx) => createDemoBuffer(ctx, 21.0, 412, 'phrased-voice'), { duration: 21.0 }),
      transcript: []
    },
    {
      id: 'rec-4',
      title: 'Voice 250213_125810',
      group: '2025',
      dateLabel: '13 Feb 2025 12:58',
      duration: 16.0,
      rtl: false,
      player: new LoopPlayer((ctx) => createDemoBuffer(ctx, 16.0, 515, 'dense-speech'), { duration: 16.0 }),
      transcript: []
    },
    {
      id: 'rec-5',
      title: 'Voice 250128_105600',
      group: '2025',
      dateLabel: '28 Jan 2025 10:56',
      duration: 27.0,
      rtl: false,
      player: new LoopPlayer((ctx) => createDemoBuffer(ctx, 27.0, 622, 'phrased-voice'), { duration: 27.0 }),
      transcript: []
    },
    {
      id: 'rec-6',
      title: 'Late Night Idea',
      group: '2024',
      dateLabel: '28 Dec 2024 01:08',
      duration: 67.6,
      rtl: false,
      player: new LoopPlayer((ctx) => createDemoBuffer(ctx, 67.6, 202, 'phrased-voice'), { duration: 67.6 }),
      transcript: [
        { time: 1.2, speaker: 'Speaker 1', text: 'One UI 9 Voice Recorder scrolling waveform, silence skip, and configurable speed bounds.' },
        { time: 18.0, speaker: 'Speaker 1', text: 'Quiet pauses are jumped smoothly when Skip silences is enabled.' }
      ]
    }
  ];
}

export function formatListDuration(sec) {
  const totalSec = Math.floor(Math.max(0, sec));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ---------- Formatting Helpers ---------- */
export function formatTimeRaw(sec) {
  const totalTenths = Math.round(Math.max(0, sec) * 10);
  const tenth = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const wholeSec = totalSeconds % 60;
  const mins = Math.floor(totalSeconds / 60);
  return `${String(mins).padStart(2, '0')}:${String(wholeSec).padStart(2, '0')}.${tenth}`;
}

function formatHeroTimerHTML(sec) {
  const str = formatTimeRaw(sec);
  let firstLit = 5; // Keep ".d" bright at 00:00.x
  for (let i = 0; i < 5; i++) {
    const ch = str[i];
    if (ch !== '0' && ch !== ':') {
      firstLit = i;
      break;
    }
  }
  return `<span class="ovr-dim">${str.slice(0, firstLit)}</span><span class="ovr-lit">${str.slice(firstLit)}</span>`;
}

/* ==========================================================================
   CUSTOMIZE: Built-In Inception & Samsung Speed Presets (`SPEED_PRESETS`)
   Vesper's Inception routine defaults to 30x slower -> 1.0x (and also lets
   performers start at 20x slower or 40x slower). Pass `speedPreset` or set
   custom `minSpeed`, `maxSpeed`, `initialSpeed`, `speedStep`, `speedCurve`.
   ========================================================================== */
export const SPEED_PRESETS = {
  'inception-30x': {
    label: '30× slower → 1.0x (Inception Default)',
    minSpeed: 1 / 30,
    maxSpeed: 1.0,
    initialSpeed: 1 / 30,
    speedStep: 0.005,
    speedCurve: 'log'
  },
  'inception-20x': {
    label: '20× slower → 1.0x',
    minSpeed: 1 / 20,
    maxSpeed: 1.0,
    initialSpeed: 1 / 20,
    speedStep: 0.005,
    speedCurve: 'log'
  },
  'inception-40x': {
    label: '40× slower → 1.0x',
    minSpeed: 1 / 40,
    maxSpeed: 1.0,
    initialSpeed: 1 / 40,
    speedStep: 0.005,
    speedCurve: 'log'
  },
  'samsung-stock': {
    label: '0.5x → 2.0x (Samsung Stock)',
    minSpeed: 0.5,
    maxSpeed: 2.0,
    initialSpeed: 1.0,
    speedStep: 0.1,
    speedCurve: 'linear'
  }
};

export function formatSpeedLabel(rate, step = 0.05) {
  if (rate < 0.04) {
    // e.g. 0.025x (40x slower) vs 0.03x (30x slower)
    const r3 = Math.round(rate * 1000) / 1000;
    const frac = r3 * 100 - Math.floor(r3 * 100);
    const isHalfHundredth = Math.abs(frac - 0.5) < 0.08;
    return `${isHalfHundredth ? r3.toFixed(3) : r3.toFixed(2)}x`;
  }
  if (rate < 0.1) {
    return `${(Math.round(rate * 100) / 100).toFixed(2)}x`;
  }
  const rounded = Math.round(rate * 100) / 100;
  if (step < 0.1 && Math.abs(rounded * 10 - Math.round(rounded * 10)) > 0.001) {
    return `${rounded.toFixed(2)}x`;
  }
  return `${rounded.toFixed(1)}x`;
}

const isRTLText = (s) => /[\u0590-\u08FF]/.test(s || '');

/* ---------- Main Factory: openVoiceRecorder(container, options) ---------- */
export async function openVoiceRecorder(container, options = {}) {
  await ensureStylesheet();

  const isBody = container === document.body;
  const prevSbar = document.documentElement.style.getPropertyValue('--sbar');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const prevThemeColor = themeMeta ? themeMeta.getAttribute('content') : null;

  const resolveTheme = (pref) => {
    if (pref === 'light' || pref === 'dark') return pref;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  let words = { ...DEFAULT_RECORDER_WORDS, ...(options.words || {}) };
  let recordings = Array.isArray(options.recordings)
    ? options.recordings
    : options.player
    ? null
    : createDefaultRecordings();

  let activeRecIndex = 0;
  let player = options.player || (recordings && recordings[0] ? recordings[0].player : new LoopPlayer((ctx) => createDemoBuffer(ctx, 8.6, 101)));

  /* ========================================================================
     CUSTOMIZE: Initial Player State, Theme & Speed Bounds
     - theme:         'dark' (One UI 9 OLED) | 'light' (One UI 9 Light) | 'auto'
     - speedPreset:   'inception-30x' (default: 30x slower -> 1.0x) |
                      'inception-20x' (20x slower -> 1.0x) |
                      'inception-40x' (40x slower -> 1.0x) |
                      'samsung-stock' (0.5x -> 2.0x)
     - minSpeed / maxSpeed / speedStep: override any bound freely.
       The "1.0" reference tick automatically aligns under the 1.0x thumb center.
     - speedCurve:    'auto' (log when minSpeed < 0.2, linear otherwise) | 'log' | 'linear'
     - initialSpeed:  starting playback rate (defaults to preset's starting speed)
     - formatSpeed:   optional custom `(rate, p) => string` label formatter
     - initialDrawer: 'speed' | 'tools' | 'none'
     - skipSeconds:   'auto' (±1s under 15s, ±5s for 15s+) or any custom number
     - showAudioEraser: show/hide the iridescent Galaxy AI Audio Eraser orb
     ======================================================================== */
  const presetCfg = SPEED_PRESETS[options.speedPreset || 'inception-30x'] || SPEED_PRESETS['inception-30x'];
  const state = {
    theme: resolveTheme(options.theme || 'dark'),
    title: options.title != null ? options.title : recordings ? recordings[0].title : 'Voice 250830_151505',
    rtl: options.rtl != null ? !!options.rtl : isRTLText(options.title || (recordings && recordings[0] && recordings[0].title)),
    lengthOverride: options.length || null,
    secondsOverride: options.seconds || null,
    minSpeed: typeof options.minSpeed === 'number' ? options.minSpeed : presetCfg.minSpeed,
    maxSpeed: typeof options.maxSpeed === 'number' ? options.maxSpeed : presetCfg.maxSpeed,
    speedStep: typeof options.speedStep === 'number' ? options.speedStep : presetCfg.speedStep,
    speedCurve: options.speedCurve || 'auto', // 'auto' | 'log' | 'linear'
    speed: typeof options.initialSpeed === 'number' ? options.initialSpeed : presetCfg.initialSpeed,
    drawerMode: options.initialDrawer || 'speed', // 'none' | 'tools' | 'speed'
    skipSeconds: options.skipSeconds != null ? options.skipSeconds : 'auto',
    showAudioEraser: options.showAudioEraser !== false,
    repeat: false,
    skipSilences: false,
    eraser: { voice: 0, noise: 0, wind: 0 },
    isDragging: false,
    isRecordingLive: false,
    liveRecSec: 0
  };

  // Clamp initial speed into [minSpeed, maxSpeed]
  state.speed = Math.max(state.minSpeed, Math.min(state.maxSpeed, state.speed));
  if (typeof player.setRate === 'function') player.setRate(state.speed);

  const haptic = (kind) => {
    if (typeof options.onHaptic === 'function') options.onHaptic(kind);
  };

  const syncStatusBar = () => {
    if (!isBody) return;
    const bg = state.theme === 'light' ? '#f5f6f9' : '#000000';
    document.documentElement.style.setProperty('--sbar', bg);
    if (themeMeta) themeMeta.setAttribute('content', bg);
  };
  syncStatusBar();

  // Build Root Element
  const root = document.createElement('div');
  root.className = `ovr-root${isBody ? ' ovr-fixed' : ''}`;
  root.dataset.theme = state.theme;
  root.innerHTML = `
    <input type="file" accept="audio/*" class="ovr-upload" style="display:none" />

    <!-- Screen 1: Recordings List (Authentic One UI 9 Grouped List View) -->
    <section class="ovr-screen ovr-list-screen ovr-pushed-back">
      <header class="ovr-list-topbar">
        <div class="ovr-list-left">
          <button class="ovr-list-menu-btn" data-ovr="list-menu" aria-label="Menu">${ICONS.menu}</button>
          <span class="ovr-list-collapsed-title" data-w="listTitle"></span>
        </div>
        <div class="ovr-list-actions">
          <button class="ovr-icon-btn" data-ovr="open-list-search" aria-label="Search">${ICONS.search}</button>
          <button class="ovr-icon-btn" data-ovr="list-more" aria-label="More">${ICONS.more}</button>
        </div>
      </header>

      <div class="ovr-list-search-bar">
        <button class="ovr-icon-btn" data-ovr="close-list-search" aria-label="Close search">${ICONS.back}</button>
        <input type="text" class="ovr-list-search-input" placeholder="Search recordings..." />
      </div>

      <div class="ovr-list-scroll ovr-no-scroll"></div>

      <button class="ovr-list-scroll-top" data-ovr="list-scroll-top" aria-label="Scroll to top">${ICONS.chevronUp}</button>

      <div class="ovr-live-badge"><span style="width:8px;height:8px;border-radius:50%;background:#f0544f;"></span><span class="ovr-live-timer">00:00.0</span></div>
      <div class="ovr-record-dock">
        <button class="ovr-record-trigger" data-ovr="toggle-record" aria-label="Record">${ICONS.micFilled}</button>
      </div>
    </section>

    <!-- Screen 2: Active One UI 9 Voice Player -->
    <section class="ovr-screen ovr-player-screen">
      <div class="ovr-ambient-glow"></div>

      <header class="ovr-topbar">
        <div class="ovr-topbar-left">
          <button class="ovr-icon-btn" data-ovr="back" aria-label="Back">${ICONS.back}</button>
          <h2 class="ovr-title"></h2>
        </div>
        <div class="ovr-topbar-right">
          <button class="ovr-icon-btn" data-ovr="ai" aria-label="Transcribe">${ICONS.ai}</button>
          <button class="ovr-icon-btn" data-ovr="more" aria-label="More">${ICONS.more}</button>
        </div>
      </header>

      <div class="ovr-timer-block">
        <div class="ovr-hero-time"></div>
        <div class="ovr-total-duration"></div>
      </div>

      <div class="ovr-wave-stage">
        <canvas class="ovr-wave-canvas"></canvas>
        <div class="ovr-scrub-overview"><div class="ovr-scrub-thumb"></div></div>
        <button class="ovr-eraser-fab" data-ovr="eraser" aria-label="Audio Eraser">${ICONS.audioEraser}</button>
      </div>

      <div class="ovr-bottom">
        <div class="ovr-drawer-slot">
          <!-- 4-Tool Pill -->
          <div class="ovr-pill-panel ovr-tools-tray" data-drawer="tools">
            <button class="ovr-tool-btn" data-ovr="bookmarks-tool">
              <span>${ICONS.bookmarkSolid}</span>
              <span class="ovr-tool-label" data-w="bookmarks"></span>
            </button>
            <button class="ovr-tool-btn" data-ovr="toggle-repeat">
              <span>${ICONS.repeat}</span>
              <span class="ovr-tool-label" data-w="repeat"></span>
            </button>
            <button class="ovr-tool-btn" data-ovr="toggle-skip-silences">
              <span>${ICONS.skipSilences}</span>
              <span class="ovr-tool-label" data-w="skipSilences"></span>
            </button>
            <button class="ovr-tool-btn" data-ovr="open-speed">
              <span class="ovr-tool-speed-val">1.0x</span>
              <span class="ovr-tool-label" data-w="speed"></span>
            </button>
          </div>

          <!-- Speed Slider Pill (Configurable minSpeed / maxSpeed + Exact 1.0 Tick) -->
          <div class="ovr-pill-panel ovr-speed-tray" data-drawer="speed">
            <div class="ovr-slider-wrap">
              <div class="ovr-slider-rail"><div class="ovr-slider-fill"></div></div>
              <input type="range" class="ovr-speed-range" aria-label="Playback speed" />
              <button type="button" class="ovr-speed-tick" data-ovr="snap-1x" title="Reset to 1.0x">1.0</button>
            </div>
            <button type="button" class="ovr-speed-readout" data-ovr="open-tools" title="Show tools">1.0x</button>
          </div>
        </div>

        <div class="ovr-transport">
          <button class="ovr-tbtn" data-ovr="bookmark" aria-label="Add bookmark">${ICONS.bookmarkPlus}</button>
          <button class="ovr-tbtn ovr-skip-back" data-ovr="skip-back" aria-label="Skip back"></button>
          <button class="ovr-play-btn" data-ovr="toggle-play" aria-label="Play or pause">${ICONS.play}</button>
          <button class="ovr-tbtn ovr-skip-fwd" data-ovr="skip-fwd" aria-label="Skip forward"></button>
          <button class="ovr-tbtn ovr-chevron" data-ovr="toggle-drawer" aria-label="Toggle tools"></button>
        </div>
      </div>
    </section>

    <div class="ovr-sheet-bg"><div class="ovr-sheet"></div></div>
    <div class="ovr-toast"></div>
  `;

  container.appendChild(root);

  const $ = (sel) => root.querySelector(sel);
  const els = {
    upload: $('.ovr-upload'),
    listScreen: $('.ovr-list-screen'),
    listTopbar: $('.ovr-list-topbar'),
    listSearchBar: $('.ovr-list-search-bar'),
    listSearchInput: $('.ovr-list-search-input'),
    listScroll: $('.ovr-list-scroll'),
    listScrollTopBtn: $('.ovr-list-scroll-top'),
    recTrigger: $('.ovr-record-trigger'),
    liveBadge: $('.ovr-live-badge'),
    liveTimer: $('.ovr-live-timer'),
    playerScreen: $('.ovr-player-screen'),
    glow: $('.ovr-ambient-glow'),
    title: $('.ovr-title'),
    heroTime: $('.ovr-hero-time'),
    totalDur: $('.ovr-total-duration'),
    waveStage: $('.ovr-wave-stage'),
    canvas: $('.ovr-wave-canvas'),
    scrubOverview: $('.ovr-scrub-overview'),
    scrubThumb: $('.ovr-scrub-thumb'),
    eraserFab: $('.ovr-eraser-fab'),
    toolsTray: $('[data-drawer="tools"]'),
    speedTray: $('[data-drawer="speed"]'),
    sliderFill: $('.ovr-slider-fill'),
    speedRange: $('.ovr-speed-range'),
    speedTick: $('.ovr-speed-tick'),
    speedReadout: $('.ovr-speed-readout'),
    toolSpeedVal: $('.ovr-tool-speed-val'),
    repeatBtn: $('[data-ovr="toggle-repeat"]'),
    skipSilBtn: $('[data-ovr="toggle-skip-silences"]'),
    skipBack: $('.ovr-skip-back'),
    skipFwd: $('.ovr-skip-fwd'),
    playBtn: $('.ovr-play-btn'),
    chevron: $('.ovr-chevron'),
    sheetBg: $('.ovr-sheet-bg'),
    sheet: $('.ovr-sheet'),
    toast: $('.ovr-toast')
  };

  // Vesper-style flat typed-array bar cache (computed once on first appearance, never flickers)
  let amps = new Float32Array(0);
  let known = new Uint8Array(0);
  let scrub = null; // Finger scrub position while dragging (seeks player on release, like vesper-uiux)
  let elapsed = 0;
  let rafId = null;
  let toastTimer = null;
  let mediaRecorder = null;
  let recChunks = [];
  let recInterval = null;
  let disposed = false;

  const resetBarCache = () => {
    const dur = Math.max(0.5, state.secondsOverride != null ? state.secondsOverride : player.duration || 0);
    const n = Math.max(1, Math.ceil(dur * BARS_PER_SEC));
    amps = new Float32Array(n);
    known = new Uint8Array(n);
  };
  resetBarCache();

  const toast = (msg) => {
    els.toast.textContent = msg;
    els.toast.classList.add('ovr-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('ovr-visible'), 2000);
  };

  const getDuration = () => (state.secondsOverride != null ? state.secondsOverride : player.duration || 0);

  const getSkipStep = () => {
    if (typeof state.skipSeconds === 'number' && state.skipSeconds > 0) return state.skipSeconds;
    return getDuration() >= 15 ? 5 : 1;
  };

  const syncWords = () => {
    root.querySelectorAll('[data-w]').forEach((el) => {
      const k = el.dataset.w;
      if (words[k] != null) el.textContent = words[k];
    });
  };

  /**
   * Maps between normalized slider position `p` (0..1) and numeric playback rate.
   * Uses logarithmic mapping when `speedCurve === 'log'` (or `'auto'` with `minSpeed < 0.2`)
   * so ultra-slow Inception ranges (40x/30x/20x slower -> 1.0x) feel smooth across the full track.
   */
  const getEffectiveCurve = () => {
    if (state.speedCurve === 'log' || state.speedCurve === 'linear') return state.speedCurve;
    return state.minSpeed < 0.2 ? 'log' : 'linear';
  };

  const rateToNormalized = (rate) => {
    const min = Math.max(0.01, state.minSpeed);
    const max = Math.max(min + 0.01, state.maxSpeed);
    const clamped = Math.max(min, Math.min(max, rate));
    if (getEffectiveCurve() === 'log') {
      return Math.log(clamped / min) / Math.log(max / min);
    }
    return (clamped - min) / (max - min);
  };

  const normalizedToRate = (p) => {
    const min = Math.max(0.01, state.minSpeed);
    const max = Math.max(min + 0.01, state.maxSpeed);
    const t = Math.max(0, Math.min(1, p));
    if (getEffectiveCurve() === 'log') {
      const raw = min * Math.pow(max / min, t);
      // Gentle magnetic snap to exact 1.0x when 1.0 is inside the range
      if (1.0 >= min && 1.0 <= max && Math.abs(t - rateToNormalized(1.0)) < 0.012) return 1.0;
      return raw;
    }
    const step = Math.max(0.005, state.speedStep);
    const raw = min + (max - min) * t;
    const snapped = Math.round((raw - min) / step) * step + min;
    return Math.max(min, Math.min(max, snapped));
  };

  /**
   * Synchronizes the speed slider bounds, thumb position, exact blue track fill,
   * and mathematically exact `1.0` tick position under the thumb center!
   */
  const syncSpeedUI = () => {
    const min = Math.max(0.01, state.minSpeed);
    const max = Math.max(min + 0.01, state.maxSpeed);
    const step = Math.max(0.005, state.speedStep);
    state.minSpeed = min;
    state.maxSpeed = max;
    state.speed = Math.max(min, Math.min(max, state.speed));

    const curve = getEffectiveCurve();
    const ratioCur = Math.max(0, Math.min(1, rateToNormalized(state.speed)));

    if (curve === 'log') {
      els.speedRange.min = '0';
      els.speedRange.max = '1';
      els.speedRange.step = '0.001';
      els.speedRange.value = ratioCur.toFixed(4);
    } else {
      els.speedRange.min = String(min);
      els.speedRange.max = String(max);
      els.speedRange.step = String(step);
      els.speedRange.value = String(state.speed);
    }

    // Thumb diameter is 15px -> thumb center travels from 7.5px to (100% - 7.5px)
    els.sliderFill.style.width = `calc(${(ratioCur * 100).toFixed(4)}% + ${((0.5 - ratioCur) * 15).toFixed(3)}px)`;

    // Position the "1.0" label directly beneath where the thumb sits at 1.0x!
    if (1.0 >= min - 1e-6 && 1.0 <= max + 1e-6) {
      const ratio1 = Math.max(0, Math.min(1, rateToNormalized(1.0)));
      els.speedTick.style.display = '';
      els.speedTick.style.left = `calc(${(ratio1 * 100).toFixed(4)}% + ${((0.5 - ratio1) * 15).toFixed(3)}px)`;
    } else {
      els.speedTick.style.display = 'none';
    }

    const label =
      typeof options.formatSpeed === 'function'
        ? options.formatSpeed(state.speed, ratioCur)
        : formatSpeedLabel(state.speed, step);
    els.speedReadout.textContent = label;
    els.toolSpeedVal.textContent = label;
  };

  const syncDrawerUI = () => {
    els.toolsTray.classList.toggle('ovr-open', state.drawerMode === 'tools');
    els.speedTray.classList.toggle('ovr-open', state.drawerMode === 'speed');
    els.chevron.innerHTML = state.drawerMode === 'none' ? ICONS.chevronUp : ICONS.chevronDown;
    els.repeatBtn.classList.toggle('ovr-active', state.repeat);
    els.skipSilBtn.classList.toggle('ovr-active', state.skipSilences);
  };

  const syncPlayUI = () => {
    const playing = !!player.playing;
    els.playerScreen.classList.toggle('ovr-playing', playing);
    els.playBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
    if (!playing) els.glow.style.transform = 'scale(0.96)';
  };

  const syncHeaderAndMeta = () => {
    els.title.textContent = state.title;
    els.title.dir = state.rtl ? 'rtl' : 'ltr';
    els.totalDur.textContent = state.lengthOverride != null ? state.lengthOverride : formatTimeRaw(getDuration());
    const step = getSkipStep();
    els.skipBack.innerHTML = ICONS.skipBack(step);
    els.skipFwd.innerHTML = ICONS.skipForward(step);
    els.eraserFab.classList.toggle('ovr-hidden', !state.showAudioEraser);
  };

  const syncTimerUI = (pos) => {
    const dur = getDuration();
    els.heroTime.innerHTML = formatHeroTimerHTML(pos);
    const pct = dur > 0 ? (pos / dur) * 100 : 0;
    els.scrubThumb.style.left = `${Math.max(4, Math.min(96, pct))}%`;
  };

  let listSearchQuery = '';
  let inlinePlayingIdx = -1;

  const renderRecordingsList = () => {
    if (!recordings) return;
    const q = listSearchQuery.trim().toLowerCase();
    const filtered = recordings
      .map((rec, idx) => ({ rec, idx }))
      .filter(({ rec }) => !q || rec.title.toLowerCase().includes(q) || (rec.dateLabel || '').toLowerCase().includes(q));

    // Group recordings preserving section order (This week, This month, 2025, 2024, etc.)
    const groups = [];
    const groupMap = new Map();
    filtered.forEach((entry) => {
      const gName = entry.rec.group || 'Recent';
      if (!groupMap.has(gName)) {
        const arr = [];
        groupMap.set(gName, arr);
        groups.push({ name: gName, items: arr });
      }
      groupMap.get(gName).push(entry);
    });

    const groupsHTML = groups
      .map(
        (g) => `
      <div class="ovr-list-group-label">${g.name}</div>
      ${g.items
        .map(({ rec, idx }) => {
          const isInlinePlaying = inlinePlayingIdx === idx && rec.player && rec.player.playing;
          return `
            <article class="ovr-rec-card ${idx === activeRecIndex ? 'ovr-current' : ''}" data-rec-idx="${idx}">
              <div class="ovr-rec-info">
                <div class="ovr-rec-name" ${rec.rtl ? 'dir="rtl"' : ''}>${rec.title}</div>
                <div class="ovr-rec-meta">${rec.dateLabel || 'Today'}</div>
              </div>
              <div class="ovr-rec-right">
                <button type="button" class="ovr-rec-play-circle ${isInlinePlaying ? 'ovr-playing-inline' : ''}" data-inline-play="${idx}" aria-label="${isInlinePlaying ? 'Pause' : 'Play'}">
                  ${isInlinePlaying ? ICONS.pauseSmall : ICONS.playSmall}
                </button>
                <span class="ovr-rec-dur">${formatListDuration(rec.duration)}</span>
              </div>
            </article>
          `;
        })
        .join('')}
    `
      )
      .join('');

    els.listScroll.innerHTML = `
      <div class="ovr-list-hero">
        <h1 class="ovr-list-title">${words.listTitle}</h1>
        <div class="ovr-list-sub">${recordings.length} ${words.recordingsUnit || 'recordings'}</div>
      </div>
      ${groupsHTML}
    `;
  };

  const loadRecordingIndex = (idx, showPlayer = true) => {
    if (!recordings || !recordings[idx]) return;
    if (player && player.playing) player.pause();
    activeRecIndex = idx;
    const rec = recordings[idx];
    player = rec.player;
    resetBarCache();
    state.title = rec.title;
    state.rtl = rec.rtl != null ? !!rec.rtl : isRTLText(rec.title);
    state.lengthOverride = null;
    if (typeof player.setRate === 'function') player.setRate(state.speed);
    if (typeof player.setLoop === 'function') player.setLoop(state.repeat);
    player.seek(0);
    syncHeaderAndMeta();
    syncPlayUI();
    syncTimerUI(0);
    renderRecordingsList();
    if (showPlayer) {
      els.listScreen.classList.add('ovr-pushed-back');
      els.playerScreen.classList.remove('ovr-hidden-right');
    }
  };

  /* ---------- Vesper-Style HiDPI Canvas Waveform (NO Bookmark Pins) ---------- */
  const pitch = PT_PER_SEC / BARS_PER_SEC;

  const ensureBarKnown = (i) => {
    if (i < 0 || i >= amps.length) return false;
    if (known[i]) return true;
    const a = typeof player.level === 'function' ? player.level(i / BARS_PER_SEC, 1 / BARS_PER_SEC) : 0.04;
    if (!(a >= 0)) return false; // Player says "not ready yet" — will ask again next frame
    amps[i] = a;
    known[i] = 1;
    return true;
  };

  const paintWave = (posSec) => {
    const cv = els.canvas;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const w = cv.clientWidth || 390;
    const hgt = cv.clientHeight || 290;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(hgt * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(hgt * dpr);
    }

    const g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, hgt);

    const mid = w / 2;
    const cy = hgt / 2;
    const cyPx = Math.round(cy * dpr);
    const snap = (x) => Math.round(x * dpr) / dpr;
    const xOf = (t) => mid + (t - posSec) * PT_PER_SEC;

    // Ensure cache length covers current duration if player duration changed
    const dur = getDuration();
    const expectedLen = Math.max(1, Math.ceil(dur * BARS_PER_SEC));
    if (amps.length !== expectedLen) resetBarCache();

    // Audio-reactive ambient bottom rose glow driven by current bar RMS
    if (player.playing) {
      const curIdx = Math.min(amps.length - 1, Math.max(0, Math.floor(posSec * BARS_PER_SEC)));
      if (ensureBarKnown(curIdx)) {
        const norm = Math.min(1, barHeight(amps[curIdx], hgt) / (hgt * WAVE.cap));
        els.glow.style.transform = `scale(${(0.96 + norm * 0.14).toFixed(3)})`;
      }
    }

    const first = Math.max(0, Math.floor((posSec - mid / PT_PER_SEC) * BARS_PER_SEC) - 2);
    const last = Math.min(amps.length - 1, Math.ceil((posSec + (w - mid) / PT_PER_SEC) * BARS_PER_SEC) + 1);

    for (let i = first; i <= last; i++) {
      if (!ensureBarKnown(i)) continue;
      const x = snap(xOf(i / BARS_PER_SEC) + pitch);
      // Whole, even device pixels centered on the midline (identical to vesper-uiux)
      const hp = Math.max(2, Math.round((barHeight(amps[i], hgt) * dpr) / 2) * 2);
      const topY = (cyPx - hp / 2) / dpr;
      const barH = hp / dpr;
      const isPlayed = x < mid;

      // CUSTOMIZE: Theme-aware Waveform Rose-Coral Bar Gradient (dimmed left of playhead, bright right)
      const edgeDist = Math.min(x, w - x);
      const edgeFade = Math.min(1, Math.max(0, edgeDist / 26));
      const isLight = state.theme === 'light';
      const baseAlpha = (isPlayed ? (isLight ? 0.3 : 0.36) : (isLight ? 0.92 : 0.95)) * edgeFade;

      const grad = g.createLinearGradient(0, topY, 0, topY + barH);
      if (isLight) {
        grad.addColorStop(0, 'rgba(214, 96, 106, 0)');
        grad.addColorStop(0.26, `rgba(214, 96, 106, ${(baseAlpha * 0.72).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(196, 66, 78, ${baseAlpha.toFixed(3)})`);
        grad.addColorStop(0.74, `rgba(214, 96, 106, ${(baseAlpha * 0.72).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(214, 96, 106, 0)');
      } else {
        grad.addColorStop(0, 'rgba(186, 102, 104, 0)');
        grad.addColorStop(0.28, `rgba(218, 138, 134, ${(baseAlpha * 0.75).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(242, 182, 174, ${baseAlpha.toFixed(3)})`);
        grad.addColorStop(0.72, `rgba(218, 138, 134, ${(baseAlpha * 0.75).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(186, 102, 104, 0)');
      }

      g.fillStyle = grad;
      g.fillRect(x - BAR_W / 2, topY, BAR_W, barH);
    }

    // CUSTOMIZE: Tapered Vertical Center Playhead Line (theme-aware)
    const lineHalfH = hgt * 0.44;
    const phX = snap(mid) - 0.85;
    const phGrad = g.createLinearGradient(0, cy - lineHalfH, 0, cy + lineHalfH);
    if (state.theme === 'light') {
      phGrad.addColorStop(0, 'rgba(208, 72, 84, 0)');
      phGrad.addColorStop(0.16, 'rgba(208, 72, 84, 0.82)');
      phGrad.addColorStop(0.5, 'rgba(192, 48, 62, 1)');
      phGrad.addColorStop(0.84, 'rgba(208, 72, 84, 0.82)');
      phGrad.addColorStop(1, 'rgba(208, 72, 84, 0)');
    } else {
      phGrad.addColorStop(0, 'rgba(244, 190, 183, 0)');
      phGrad.addColorStop(0.16, 'rgba(235, 170, 162, 0.85)');
      phGrad.addColorStop(0.5, 'rgba(255, 224, 218, 1)');
      phGrad.addColorStop(0.84, 'rgba(235, 170, 162, 0.85)');
      phGrad.addColorStop(1, 'rgba(244, 190, 183, 0)');
    }
    g.fillStyle = phGrad;
    g.fillRect(phX, cy - lineHalfH, 1.7, lineHalfH * 2);
  };

  /* ---------- Frame Loop Driven Directly by Audio Clock (Vesper Pattern) ---------- */
  const tick = () => {
    if (disposed) return;
    const dur = getDuration();

    if (scrub == null && player.playing && state.skipSilences && dur > 0) {
      const pos = player.position();
      const idx = Math.floor(pos * BARS_PER_SEC);
      if (ensureBarKnown(idx) && amps[idx] < 0.008) {
        let next = idx;
        while (next < amps.length && ensureBarKnown(next) && amps[next] < 0.011) next++;
        if (next < amps.length && next - idx > 5) {
          player.seek(next / BARS_PER_SEC);
        }
      }
    }

    elapsed = scrub != null ? scrub : player.position();

    // Sync play state if audio naturally reached end
    if (!player.playing && els.playerScreen.classList.contains('ovr-playing')) {
      syncPlayUI();
      if (typeof options.onPlay === 'function') options.onPlay(false);
    }

    syncTimerUI(elapsed);
    paintWave(elapsed);
    rafId = requestAnimationFrame(tick);
  };

  /* ---------- Sheets ---------- */
  const openSheet = (html) => {
    els.sheet.innerHTML = html;
    els.sheetBg.classList.add('ovr-open');
  };
  const closeSheet = () => els.sheetBg.classList.remove('ovr-open');

  const openAudioEraserSheet = () => {
    const { voice, noise, wind } = state.eraser;
    openSheet(`
      <div class="ovr-sheet-head">
        <h3>${words.audioEraser} <span class="ovr-ai-pill">Galaxy AI</span></h3>
        <button class="ovr-btn-ghost" data-ovr="reset-eraser" style="color:var(--ovr-accent)">Reset</button>
      </div>
      <div class="ovr-er-row">
        <div class="ovr-er-head"><span>Voices</span><span id="ovrErVoice">${voice > 0 ? '+' : ''}${voice}%</span></div>
        <input type="range" class="ovr-er-range" data-er-key="voice" min="-100" max="100" step="10" value="${voice}" />
      </div>
      <div class="ovr-er-row">
        <div class="ovr-er-head"><span>Background noise</span><span id="ovrErNoise">${noise}%</span></div>
        <input type="range" class="ovr-er-range" data-er-key="noise" min="-100" max="0" step="10" value="${noise}" />
      </div>
      <div class="ovr-er-row">
        <div class="ovr-er-head"><span>Wind</span><span id="ovrErWind">${wind}%</span></div>
        <input type="range" class="ovr-er-range" data-er-key="wind" min="-100" max="0" step="10" value="${wind}" />
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:8px;">
        <button class="ovr-btn-primary" data-ovr="close-sheet">Done</button>
      </div>
    `);
  };

  const openTranscriptSheet = () => {
    const rec = recordings && recordings[activeRecIndex];
    const lines = (rec && rec.transcript) || [];
    openSheet(`
      <div class="ovr-sheet-head">
        <h3>${words.transcript} <span class="ovr-ai-pill">Galaxy AI</span></h3>
        <button class="ovr-btn-ghost" data-ovr="close-sheet">Close</button>
      </div>
      ${
        lines.length
          ? lines
              .map(
                (l) => `
          <div class="ovr-tx-line" data-jump-time="${l.time}">
            <div class="ovr-tx-meta">${l.speaker} • ${formatTimeRaw(l.time)}</div>
            <div class="ovr-tx-text">${l.text}</div>
          </div>
        `
              )
              .join('')
          : `<p style="color:var(--ovr-text-secondary);font-size:13.5px;margin:0;">No transcript attached to this recording.</p>`
      }
    `);
  };

  /* ---------- Vesper-Style Waveform Scrubbing (1:1 Drag, Seeks on Release) ---------- */
  let sx = null;
  let e0 = 0;
  let moving = false;

  els.waveStage.addEventListener('pointerdown', (e) => {
    if (e.isPrimary === false || e.target.closest('.ovr-eraser-fab')) return;
    sx = e.clientX;
    e0 = elapsed;
    moving = false;
    state.isDragging = true;
    els.waveStage.setPointerCapture(e.pointerId);
  });

  els.waveStage.addEventListener('pointermove', (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx;
    if (!moving && Math.abs(dx) > 8) {
      moving = true;
      els.scrubOverview.classList.add('ovr-visible');
    }
    if (moving) {
      const dur = getDuration();
      scrub = Math.max(0, Math.min(Math.max(0, dur - 0.01), e0 - dx / PT_PER_SEC));
    }
  });

  const endScrub = () => {
    if (sx == null) return;
    if (moving && scrub != null) {
      player.seek(scrub);
      elapsed = player.position();
      if (typeof options.onSeek === 'function') options.onSeek(elapsed);
    }
    scrub = null;
    sx = null;
    moving = false;
    state.isDragging = false;
    setTimeout(() => {
      if (!state.isDragging) els.scrubOverview.classList.remove('ovr-visible');
    }, 600);
  };
  els.waveStage.addEventListener('pointerup', endScrub);
  els.waveStage.addEventListener('pointercancel', endScrub);

  const applySpeed = (nextRate) => {
    state.speed = Math.max(state.minSpeed, Math.min(state.maxSpeed, nextRate));
    if (typeof player.setRate === 'function') player.setRate(state.speed);
    syncSpeedUI();
    haptic('select');
    if (typeof options.onSpeed === 'function') {
      options.onSpeed(state.speed, rateToNormalized(state.speed));
    }
  };

  els.speedRange.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    applySpeed(getEffectiveCurve() === 'log' ? normalizedToRate(val) : val);
  });

  els.sheet.addEventListener('input', (e) => {
    const inp = e.target.closest('.ovr-er-range');
    if (!inp) return;
    const k = inp.dataset.erKey;
    const v = Number(inp.value);
    state.eraser[k] = v;
    if (typeof player.setEraser === 'function') player.setEraser(state.eraser);
    const active = state.eraser.voice !== 0 || state.eraser.noise !== 0 || state.eraser.wind !== 0;
    els.eraserFab.classList.toggle('ovr-active', active);
    const map = { voice: '#ovrErVoice', noise: '#ovrErNoise', wind: '#ovrErWind' };
    const el = els.sheet.querySelector(map[k]);
    if (el) el.textContent = `${k === 'voice' && v > 0 ? '+' : ''}${v}%`;
  });

  els.upload.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const nextPlayer = await playerFromAudioFile(file);
      const title = file.name.replace(/\.[^.]+$/, '');
      if (recordings) {
        recordings.unshift({
          id: `rec-file-${Date.now()}`,
          title,
          dateLabel: 'Imported',
          duration: nextPlayer.duration,
          rtl: isRTLText(title),
          player: nextPlayer,
          transcript: []
        });
        loadRecordingIndex(0, true);
      } else {
        if (player.playing) player.pause();
        player = nextPlayer;
        resetBarCache();
        state.title = title;
        state.rtl = isRTLText(title);
        state.lengthOverride = null;
        if (typeof player.setRate === 'function') player.setRate(state.speed);
        syncHeaderAndMeta();
        syncPlayUI();
      }
      closeSheet();
      toast(`Loaded "${title}"`);
    } catch (_) {
      toast('Could not decode audio file');
    }
    e.target.value = '';
  });

    // Collapsible One UI 9 List Scroll Behavior (bare icons -> frosted glass pills + scroll-to-top FAB)
  els.listScroll.addEventListener('scroll', () => {
    const y = els.listScroll.scrollTop;
    const hero = els.listScroll.querySelector('.ovr-list-hero');
    if (hero) {
      const p = Math.min(1, y / 100);
      hero.style.opacity = String(1 - p * 1.15);
      hero.style.transform = `translateY(${-p * 16}px) scale(${1 - p * 0.06})`;
    }
    els.listTopbar.classList.toggle('ovr-scrolled', y > 56);
    els.listScrollTopBtn.classList.toggle('ovr-visible', y > 160);
  }, { passive: true });

  els.listSearchInput.addEventListener('input', (e) => {
    listSearchQuery = e.target.value;
    renderRecordingsList();
  });

  const toggleLiveRecord = async () => {
    if (state.isRecordingLive) {
      state.isRecordingLive = false;
      els.recTrigger.classList.remove('ovr-recording');
      els.recTrigger.innerHTML = ICONS.micFilled;
      els.liveBadge.classList.remove('ovr-visible');
      clearInterval(recInterval);
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      } else if (recordings) {
        const dur = Math.max(3.5, state.liveRecSec);
        const title = `Voice ${new Date().toTimeString().slice(0, 8).replace(/:/g, '')}`;
        recordings.unshift({
          id: `rec-live-${Date.now()}`,
          title,
          group: 'This week',
          dateLabel: 'Just now',
          duration: dur,
          rtl: false,
          player: new LoopPlayer((ctx) => createDemoBuffer(ctx, dur, Math.floor(Math.random() * 900) + 100, 'phrased-voice'), { duration: dur }),
          transcript: []
        });
        loadRecordingIndex(0, true);
        toast('Recording saved');
      }
      return;
    }

    state.isRecordingLive = true;
    state.liveRecSec = 0;
    els.recTrigger.classList.add('ovr-recording');
    els.recTrigger.innerHTML = ICONS.stopFilled;
    els.liveBadge.classList.add('ovr-visible');
    els.liveTimer.textContent = '00:00.0';
    recInterval = setInterval(() => {
      state.liveRecSec += 0.1;
      els.liveTimer.textContent = formatTimeRaw(state.liveRecSec);
    }, 100);

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) recChunks.push(ev.data);
        };
        mediaRecorder.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(recChunks, { type: 'audio/webm' });
          try {
            const p = await playerFromAudioFile(blob);
            const title = `Voice ${new Date().toTimeString().slice(0, 8).replace(/:/g, '')}`;
            if (recordings) {
              recordings.unshift({
                id: `rec-mic-${Date.now()}`,
                title,
                dateLabel: 'Just now',
                duration: p.duration,
                rtl: false,
                player: p,
                transcript: []
              });
              loadRecordingIndex(0, true);
            }
            toast('Microphone recording saved');
          } catch (_) {
            toast('Could not decode mic recording');
          }
        };
        mediaRecorder.start();
      }
    } catch (_) {
      toast('Mic unavailable — simulating recording');
    }
  };

  root.addEventListener('click', (e) => {
    // Inline play button inside a recording list card
    const inlineBtn = e.target.closest('[data-inline-play]');
    if (inlineBtn && recordings) {
      e.stopPropagation();
      const idx = Number(inlineBtn.dataset.inlinePlay);
      const target = recordings[idx];
      if (!target || !target.player) return;
      if (inlinePlayingIdx === idx && target.player.playing) {
        target.player.pause();
        inlinePlayingIdx = -1;
      } else {
        recordings.forEach((r) => r.player && r.player.playing && r.player.pause());
        target.player.seek(0);
        target.player.play();
        inlinePlayingIdx = idx;
      }
      renderRecordingsList();
      return;
    }

    const recCard = e.target.closest('[data-rec-idx]');
    if (recCard) {
      inlinePlayingIdx = -1;
      if (recordings) recordings.forEach((r) => r.player && r.player.playing && r.player.pause());
      loadRecordingIndex(Number(recCard.dataset.recIdx), true);
      return;
    }

    const jumpEl = e.target.closest('[data-jump-time]');
    if (jumpEl) {
      const t = parseFloat(jumpEl.dataset.jumpTime);
      closeSheet();
      player.seek(t);
      if (typeof options.onSeek === 'function') options.onSeek(t);
      return;
    }

    if (e.target === els.sheetBg) {
      closeSheet();
      return;
    }

    const actEl = e.target.closest('[data-ovr]');
    if (!actEl) return;
    const act = actEl.dataset.ovr;

    switch (act) {
      case 'toggle-play':
        haptic('tap');
        if (player.playing) player.pause();
        else player.play();
        syncPlayUI();
        if (typeof options.onPlay === 'function') options.onPlay(!!player.playing);
        break;
      case 'skip-back': {
        haptic('tap');
        const next = Math.max(0, player.position() - getSkipStep());
        player.seek(next);
        if (typeof options.onSeek === 'function') options.onSeek(next);
        break;
      }
      case 'skip-fwd': {
        haptic('tap');
        const next = Math.min(getDuration(), player.position() + getSkipStep());
        player.seek(next);
        if (typeof options.onSeek === 'function') options.onSeek(next);
        break;
      }
      case 'bookmark': {
        haptic('tap');
        const t = player.position();
        if (typeof options.onBookmark === 'function') options.onBookmark(t);
        else toast(`Bookmark marked (${formatTimeRaw(t)})`);
        break;
      }
      case 'bookmarks-tool':
        haptic('tap');
        if (typeof options.onBookmark === 'function') options.onBookmark(player.position());
        else toast('Bookmarks (hookable callback)');
        break;
      case 'toggle-drawer':
        haptic('tap');
        state.drawerMode = state.drawerMode === 'none' ? 'tools' : 'none';
        syncDrawerUI();
        break;
      case 'open-speed':
        haptic('tap');
        state.drawerMode = 'speed';
        syncDrawerUI();
        break;
      case 'open-tools':
        haptic('tap');
        state.drawerMode = 'tools';
        syncDrawerUI();
        break;
      case 'snap-1x':
        applySpeed(1.0);
        break;
      case 'toggle-repeat':
        haptic('tap');
        state.repeat = !state.repeat;
        if (typeof player.setLoop === 'function') player.setLoop(state.repeat);
        syncDrawerUI();
        toast(`Repeat ${state.repeat ? 'on' : 'off'}`);
        break;
      case 'toggle-skip-silences':
        haptic('tap');
        state.skipSilences = !state.skipSilences;
        syncDrawerUI();
        toast(`Skip silences ${state.skipSilences ? 'on' : 'off'}`);
        break;
      case 'eraser':
        haptic('tap');
        if (typeof options.onEraserClick === 'function') options.onEraserClick();
        else openAudioEraserSheet();
        break;
      case 'reset-eraser':
        state.eraser = { voice: 0, noise: 0, wind: 0 };
        els.eraserFab.classList.remove('ovr-active');
        if (typeof player.setEraser === 'function') player.setEraser(state.eraser);
        openAudioEraserSheet();
        break;
      case 'ai':
        haptic('tap');
        if (typeof options.onAiClick === 'function') options.onAiClick();
        else openTranscriptSheet();
        break;
      case 'more':
        haptic('tap');
        if (typeof options.onMoreClick === 'function') {
          options.onMoreClick();
        } else {
          openSheet(`
            <div class="ovr-sheet-head">
              <h3>Options</h3>
              <button class="ovr-btn-ghost" data-ovr="close-sheet">Close</button>
            </div>
            <div class="ovr-menu-list">
              <button class="ovr-menu-item" data-ovr="import-audio">Import audio file (.mp3 / .wav / .m4a)</button>
              ${recordings ? `<button class="ovr-menu-item" data-ovr="open-list">All recordings (${recordings.length})</button>` : ''}
            </div>
          `);
        }
        break;
      case 'import-audio':
        els.upload.click();
        break;
      case 'back':
      case 'open-list':
        closeSheet();
        if (typeof options.onBack === 'function' && !recordings) {
          options.onBack();
        } else if (recordings) {
          if (player.playing) player.pause();
          syncPlayUI();
          renderRecordingsList();
          els.listScreen.classList.remove('ovr-pushed-back');
          els.playerScreen.classList.add('ovr-hidden-right');
          if (typeof options.onBack === 'function') options.onBack();
        }
        break;
      case 'close-sheet':
        closeSheet();
        break;
      case 'open-list-search':
        els.listSearchBar.classList.add('ovr-open');
        els.listSearchInput.focus();
        break;
      case 'close-list-search':
        listSearchQuery = '';
        els.listSearchInput.value = '';
        els.listSearchBar.classList.remove('ovr-open');
        renderRecordingsList();
        break;
      case 'list-scroll-top':
        els.listScroll.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'list-menu':
        toast('Categories: All recordings');
        break;
      case 'list-more':
        openSheet(`
          <div class="ovr-sheet-head">
            <h3>Recordings</h3>
            <button class="ovr-btn-ghost" data-ovr="close-sheet">Close</button>
          </div>
          <div class="ovr-menu-list">
            <button class="ovr-menu-item" data-ovr="import-audio">Import audio file (.mp3 / .wav / .m4a)</button>
          </div>
        `);
        break;
      case 'toggle-record':
        toggleLiveRecord();
        break;
    }
  });

  // Initial UI sync & start clock loop
  syncWords();
  syncHeaderAndMeta();
  syncSpeedUI();
  syncDrawerUI();
  syncPlayUI();
  syncTimerUI(player.position());
  renderRecordingsList();
  rafId = requestAnimationFrame(tick);

  /* ---------- Public Controller API (Everything Editable at Runtime) ---------- */
  return {
    root,
    setTitle(text, rtl) {
      state.title = String(text ?? '');
      state.rtl = rtl != null ? !!rtl : isRTLText(state.title);
      if (recordings && recordings[activeRecIndex]) {
        recordings[activeRecIndex].title = state.title;
        recordings[activeRecIndex].rtl = state.rtl;
        renderRecordingsList();
      }
      syncHeaderAndMeta();
    },
    setLength(text) {
      state.lengthOverride = text === '' || text == null ? null : String(text);
      syncHeaderAndMeta();
    },
    setSeconds(sec) {
      state.secondsOverride = sec == null ? null : Math.max(0.5, Number(sec));
      syncHeaderAndMeta();
    },
    setSpeedRange(minSpeed, maxSpeed, speedStep, speedCurve) {
      const nextMin = Math.max(0.01, Number(minSpeed) || 1 / 30);
      const nextMax = Math.max(nextMin + 0.01, Number(maxSpeed) || 1.0);
      state.minSpeed = nextMin;
      state.maxSpeed = nextMax;
      if (speedStep != null) state.speedStep = Math.max(0.005, Number(speedStep));
      if (speedCurve) state.speedCurve = speedCurve;
      state.speed = Math.max(state.minSpeed, Math.min(state.maxSpeed, state.speed));
      if (typeof player.setRate === 'function') player.setRate(state.speed);
      syncSpeedUI();
    },
    applySpeedPreset(presetKey) {
      const p = SPEED_PRESETS[presetKey];
      if (!p) return false;
      state.minSpeed = p.minSpeed;
      state.maxSpeed = p.maxSpeed;
      state.speedStep = p.speedStep;
      state.speedCurve = p.speedCurve;
      state.speed = p.initialSpeed;
      if (typeof player.setRate === 'function') player.setRate(state.speed);
      syncSpeedUI();
      if (typeof options.onSpeed === 'function') {
        options.onSpeed(state.speed, rateToNormalized(state.speed));
      }
      return true;
    },
    setSpeedCurve(curve) {
      if (curve === 'auto' || curve === 'log' || curve === 'linear') {
        state.speedCurve = curve;
        syncSpeedUI();
      }
    },
    setSpeed(rate) {
      applySpeed(Number(rate));
    },
    setDrawer(mode) {
      if (mode === 'none' || mode === 'tools' || mode === 'speed') {
        state.drawerMode = mode;
        syncDrawerUI();
      }
    },
    setSkipSeconds(secOrAuto) {
      state.skipSeconds = secOrAuto === 'auto' ? 'auto' : Math.max(1, Number(secOrAuto) || 1);
      syncHeaderAndMeta();
    },
    setShowAudioEraser(show) {
      state.showAudioEraser = !!show;
      syncHeaderAndMeta();
    },
    setTheme(theme) {
      state.theme = resolveTheme(theme);
      root.dataset.theme = state.theme;
      syncStatusBar();
    },
    setWords(nextWords) {
      words = { ...words, ...nextWords };
      syncWords();
    },
    setPlayer(nextPlayer, meta = {}) {
      if (player && player.playing) player.pause();
      player = nextPlayer;
      resetBarCache();
      if (meta.title != null) state.title = meta.title;
      if (meta.rtl != null) state.rtl = !!meta.rtl;
      if (meta.length !== undefined) state.lengthOverride = meta.length;
      if (typeof player.setRate === 'function') player.setRate(state.speed);
      syncHeaderAndMeta();
      syncPlayUI();
      syncTimerUI(player.position());
    },
    loadAudioFile: async (file) => {
      const nextPlayer = await playerFromAudioFile(file);
      const title = file.name.replace(/\.[^.]+$/, '');
      if (player && player.playing) player.pause();
      player = nextPlayer;
      resetBarCache();
      state.title = title;
      state.rtl = isRTLText(title);
      state.lengthOverride = null;
      if (typeof player.setRate === 'function') player.setRate(state.speed);
      syncHeaderAndMeta();
      syncPlayUI();
      return nextPlayer;
    },
    refresh() {
      syncWords();
      syncHeaderAndMeta();
      syncSpeedUI();
      syncDrawerUI();
      syncPlayUI();
    },
    getState() {
      return {
        theme: state.theme,
        title: state.title,
        rtl: state.rtl,
        length: state.lengthOverride,
        duration: getDuration(),
        minSpeed: state.minSpeed,
        maxSpeed: state.maxSpeed,
        speedStep: state.speedStep,
        speedCurve: state.speedCurve,
        speed: state.speed,
        drawerMode: state.drawerMode,
        skipSeconds: state.skipSeconds,
        showAudioEraser: state.showAudioEraser,
        words: { ...words }
      };
    },
    close() {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(toastTimer);
      clearInterval(recInterval);
      if (player && player.playing) player.pause();
      root.remove();
      if (isBody) {
        if (prevSbar) document.documentElement.style.setProperty('--sbar', prevSbar);
        else document.documentElement.style.removeProperty('--sbar');
        if (themeMeta && prevThemeColor != null) themeMeta.setAttribute('content', prevThemeColor);
      }
      if (typeof options.onClose === 'function') options.onClose();
    }
  };
}
