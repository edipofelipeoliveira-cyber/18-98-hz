import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ======================================================
// 1. UI & ESTADO DA HISTÓRIA (4 SALAS CONECTADAS + CASA)
// ======================================================
const $ = (id) => document.getElementById(id);

const ui = {
  stage: $('stage'),
  canvas: $('game-canvas'),
  vhsCanvas: $('vhs-canvas'),
  titleScreen: $('title-screen'),
  homeHud: $('home-hud'),
  homeAnswerDock: $('home-answer-dock'),
  answerHomePhoneBtn: $('answer-home-phone-btn'),
  puppetDialogue: $('puppet-dialogue'),
  puppetPortraitWrap: $('puppet-portrait-wrap'),
  puppetPortrait: $('puppet-portrait'),
  puppetSpeaker: $('puppet-speaker'),
  puppetLineTag: $('puppet-line-tag'),
  puppetText: $('puppet-text'),
  puppetNextHint: $('puppet-next-hint'),
  briefingScreen: $('briefing-screen'),
  enterAnexoBtn: $('enter-anexo-btn'),
  hud: $('hud'),
  docModal: $('doc-modal'),
  docPortrait: $('doc-portrait'),
  docPortraitLabel: $('doc-portrait-label'),
  docDate: $('doc-date'),
  docTitle: $('doc-title'),
  docContent: $('doc-content'),
  docCloseBtn: $('doc-close-btn'),
  notesBtn: $('notes-btn'),
  notesModal: $('notes-modal'),
  notesList: $('notes-list'),
  notesCloseBtn: $('notes-close-btn'),
  choiceScreen: $('choice-screen'),
  endingScreen: $('ending-screen'),
  startBtn: $('start-btn'),
  audioToggleBtn: $('audio-toggle-btn'),
  audioToggleLabel: $('audio-toggle-label'),
  restartBtn: $('restart-btn'),
  choiceABtn: $('choice-a-btn'),
  choiceBBtn: $('choice-b-btn'),
  clock: $('hud-clock'),
  roomName: $('room-name'),
  hz: $('hud-hz'),
  battery: $('hud-battery'),
  batteryBars: $('battery-bars'),
  hzScope: $('hz-scope'),
  crosshair: $('crosshair'),
  promptPill: $('prompt-pill'),
  subtitleBox: $('subtitle-box'),
  subtitlePortrait: $('subtitle-portrait'),
  subtitleSpeaker: $('subtitle-speaker'),
  subtitleText: $('subtitle-text'),
  objectiveStep: $('objective-step'),
  objective: $('objective-text'),
  directionGuide: $('direction-guide'),
  toast: $('toast'),
  flash: $('flash-overlay'),
  scareFrame: $('scare-frame'),
  joystickZone: $('joystick-zone'),
  joystickKnob: $('joystick-knob'),
  btnInteract: $('btn-interact'),
  btnFlashlight: $('btn-flashlight'),
};

// Fluxo linear da história em 4 atos dentro do prédio conectado:
// chapter 1: Anexo 4 (Ler Caderno de Daniel -> porta pro Corredor B destrava!)
// chapter 2: Corredor B & Sala de Daniel (Encontro no Corredor -> Ler Página Arrancada na Sala de Daniel!)
// chapter 3: Arquivo Analógico (Tocar Fita de 1998 no Monitor CRT Verde -> Sala das Máquinas abre!)
// chapter 4: Sala das Máquinas (Diante do Exaustor Gigante + Console Final -> Final A ou B!)
const state = {
  mode: 'title', // title | home_approach | home_call | briefing | playing | reading | crt_tape | notes | choice | ending
  chapter: 1,
  elapsed: 0,
  homeTimer: 0,
  phoneRinging: false,
  corridorScareDone: false,
  hasDanielNote: false,
  hasArchiveTape: false,
  flashlightOn: true,
  battery: 100,
  targetHz: 18.98,
  displayHz: 18.98,
  tension: 0.22,
  lastStepTime: 0,
  subtitleTimer: 0,
  toastTimer: 0,
  flashTimer: 0,
  cameraShake: 0,
  activeTarget: null,
  audioEnabled: false,
  unlockedNotes: [],
  onDocClose: null,
};

function setChapterGoal(ch, text) {
  state.chapter = ch;
  ui.objectiveStep.textContent = `CENA ${ch}/4`;
  ui.objective.textContent = text;
}

function addCaseNote(title, body) {
  if (state.unlockedNotes.some((n) => n.title === title)) return;
  state.unlockedNotes.push({ title, body });
}

const PORTRAITS = {
  lucas: './assets/textures_ps1/portrait_lucas.png',
  daniel: './assets/textures_ps1/portrait_daniel.png',
  henrique: './assets/textures_ps1/portrait_henrique.png',
  presenca: './assets/textures_ps1/portrait_presenca.png',
};

function resolvePortrait(speaker, explicitKey = null) {
  if (explicitKey && PORTRAITS[explicitKey]) return PORTRAITS[explicitKey];
  const s = (speaker || '').toUpperCase();
  if (s.includes('LUCAS') || s.includes('VOCÊ')) return PORTRAITS.lucas;
  if (s.includes('HENRIQUE')) return PORTRAITS.henrique;
  if (s.includes('DANIEL') || s.includes('FITA')) return PORTRAITS.daniel;
  if (s.includes('PRESENÇA') || s.includes('TELEFONE')) return PORTRAITS.presenca;
  return PORTRAITS.lucas;
}

function showSubtitle(speaker, text, duration = 6.2, portraitKey = null) {
  ui.subtitleSpeaker.textContent = speaker;
  ui.subtitleText.textContent = text;
  if (ui.subtitlePortrait) {
    ui.subtitlePortrait.src = resolvePortrait(speaker, portraitKey);
  }
  ui.subtitleBox.classList.remove('hidden');
  state.subtitleTimer = duration;
  if (audio.initialized) audio.playWordBlip(speaker.includes('LUCAS') ? 'player' : 'supervisor');
}

function showToast(text, duration = 2.8) {
  ui.toast.textContent = text;
  ui.toast.classList.remove('hidden');
  state.toastTimer = duration;
}

function triggerFlash(strength = 0.6) {
  ui.flash.style.opacity = String(strength);
  state.flashTimer = 0.14;
}

function triggerScareFrame(dataUrl, durationMs = 170) {
  ui.scareFrame.style.backgroundImage = `url(${dataUrl})`;
  ui.scareFrame.style.opacity = '0.92';
  setTimeout(() => {
    ui.scareFrame.style.opacity = '0';
  }, durationMs);
}

// Levanta a folha física sobre o fundo 3D desfocado (sem caixa quadrada!)
function openDocument(meta, title, content, onClose = null) {
  state.mode = 'reading';
  state.onDocClose = onClose;
  ui.docDate.textContent = meta;
  ui.docTitle.textContent = title;
  ui.docContent.textContent = content;
  ui.docModal.classList.remove('hidden');
  audio.playAntigravityNotify();
}

ui.docCloseBtn.addEventListener('click', () => {
  ui.docModal.classList.add('hidden');
  audio.playClick(640);
  state.mode = 'playing';
  const cb = state.onDocClose;
  state.onDocClose = null;
  if (cb) cb();
});

ui.notesBtn.addEventListener('click', () => {
  if (state.mode !== 'playing') return;
  state.mode = 'notes';
  audio.playClick(640);
  ui.notesList.innerHTML = '';
  state.unlockedNotes.forEach((n) => {
    const div = document.createElement('div');
    div.className = 'note-entry';
    div.innerHTML = `<b>${n.title}</b>${n.body}`;
    ui.notesList.appendChild(div);
  });
  ui.notesModal.classList.remove('hidden');
});

ui.notesCloseBtn.addEventListener('click', () => {
  ui.notesModal.classList.add('hidden');
  audio.playClick(540);
  state.mode = 'playing';
});

// ======================================================
// 2. GRANULAÇÃO VHS PROCEDURAL EM TEMPO REAL
// ======================================================
const vhsCtx = ui.vhsCanvas.getContext('2d');
ui.vhsCanvas.width = 160;
ui.vhsCanvas.height = 284;
let vhsFrameTick = 0;

function drawVhsNoise(intensity = 0.25) {
  vhsFrameTick++;
  if (vhsFrameTick % 2 !== 0) return;
  const w = ui.vhsCanvas.width;
  const h = ui.vhsCanvas.height;
  const img = vhsCtx.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = Math.random() * 255;
    d[i] = v;
    d[i + 1] = v;
    d[i + 2] = v;
    d[i + 3] = Math.random() < 0.28 ? 46 + intensity * 85 : 10;
  }
  vhsCtx.putImageData(img, 0, 0);
  if (Math.random() < 0.22 + intensity * 0.35) {
    const y = Math.floor(Math.random() * h);
    vhsCtx.fillStyle = `rgba(255,255,255,${0.22 + Math.random() * 0.38})`;
    vhsCtx.fillRect(Math.random() * w * 0.4, y, w * (0.25 + Math.random() * 0.5), 1);
  }
}

// ======================================================
// 3. ÁUDIO: 10-BIT (18.98 Hz) + CHUVA + PUPPET COMBO + ANTIGRAVITY NOTIFY
// ======================================================
class HorrorAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.rainGain = null;
    this.dreadGain = null;
    this.musicGain = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.ringTimer = null;
    this.crusherCurve = null;
    this.initialized = false;
  }

  make10BitCurve() {
    const samples = 2048;
    const curve = new Float32Array(samples);
    const levels = 512;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.round(x * levels) / levels;
    }
    return curve;
  }

  init() {
    if (this.initialized) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.62;
    this.master.connect(this.ctx.destination);
    this.crusherCurve = this.make10BitCurve();

    // Chuva
    const bufLen = this.ctx.sampleRate * 3;
    const noiseBuf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.08 * white) / 1.08;
      ch[i] = lastOut * 2.4 + white * 0.16;
    }
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuf;
    rainSrc.loop = true;
    const rainBp = this.ctx.createBiquadFilter();
    rainBp.type = 'bandpass';
    rainBp.frequency.value = 1150;
    rainBp.Q.value = 0.55;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.18;
    rainSrc.connect(rainBp);
    rainBp.connect(this.rainGain);
    this.rainGain.connect(this.master);
    rainSrc.start();

    // Ressonância 18.98 Hz (harmônicos + eco longo)
    this.dreadGain = this.ctx.createGain();
    this.dreadGain.gain.value = 0.0001;
    const echoDelay = this.ctx.createDelay(1.2);
    echoDelay.delayTime.value = 0.42;
    const echoFeedback = this.ctx.createGain();
    echoFeedback.gain.value = 0.42;
    echoDelay.connect(echoFeedback);
    echoFeedback.connect(echoDelay);
    this.dreadGain.connect(this.master);
    this.dreadGain.connect(echoDelay);
    echoDelay.connect(this.master);

    const lpDread = this.ctx.createBiquadFilter();
    lpDread.type = 'lowpass';
    lpDread.frequency.value = 135;
    lpDread.connect(this.dreadGain);

    const oscSub = this.ctx.createOscillator();
    oscSub.type = 'sine';
    oscSub.frequency.value = 37.96;
    const oscHarm = this.ctx.createOscillator();
    oscHarm.type = 'sawtooth';
    oscHarm.frequency.value = 56.94;
    const oscLfo = this.ctx.createOscillator();
    oscLfo.frequency.value = 0.35;
    const lfoDepth = this.ctx.createGain();
    lfoDepth.gain.value = 1.6;
    oscLfo.connect(lfoDepth);
    lfoDepth.connect(oscHarm.frequency);
    oscSub.connect(lpDread);
    oscHarm.connect(lpDread);
    oscSub.start();
    oscHarm.start();
    oscLfo.start();

    // Música 10-bit sombria (18.98 Hz multiples)
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.0001;
    const bitCrusher = this.ctx.createWaveShaper();
    bitCrusher.curve = this.crusherCurve;
    const musicLp = this.ctx.createBiquadFilter();
    musicLp.type = 'lowpass';
    musicLp.frequency.value = 1450;
    const musicDelay = this.ctx.createDelay(1.0);
    musicDelay.delayTime.value = 0.37;
    const musicFb = this.ctx.createGain();
    musicFb.gain.value = 0.46;
    const musicWet = this.ctx.createGain();
    musicWet.gain.value = 0.38;
    this.musicGain.connect(bitCrusher);
    bitCrusher.connect(musicLp);
    musicLp.connect(this.master);
    musicLp.connect(musicDelay);
    musicDelay.connect(musicFb);
    musicFb.connect(musicDelay);
    musicDelay.connect(musicWet);
    musicWet.connect(this.master);

    this.initialized = true;
    state.audioEnabled = true;
    ui.audioToggleBtn.classList.add('active-audio');
    ui.audioToggleLabel.textContent = '♪ SOM 10-BIT + CHUVA: LIGADO';
  }

  start10BitHorrorMusic(volume = 0.24) {
    if (!this.initialized) return;
    this.musicGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.6);
    if (this.musicTimer) return;
    const melody = [151.84, 0, 180.57, 0, 160.86, 0, 0, 151.84, 214.73, 0, 202.68, 0, 151.84, 0, 143.31, 0];
    const bass = [75.92, 0, 0, 0, 75.92, 0, 56.94, 0, 71.66, 0, 0, 0, 56.94, 0, 0, 0];

    this.musicTimer = setInterval(() => {
      if (!this.initialized || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const idx = this.musicStep % melody.length;
      const note = melody[idx];
      const bNote = bass[idx];
      this.musicStep++;
      if (note > 0) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(note, t);
        osc.frequency.linearRampToValueAtTime(note * 0.994, t + 0.72);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.16, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
        osc.connect(g);
        g.connect(this.musicGain);
        osc.start(t);
        osc.stop(t + 0.9);
      }
      if (bNote > 0) {
        const oscB = this.ctx.createOscillator();
        const gB = this.ctx.createGain();
        oscB.type = 'triangle';
        oscB.frequency.setValueAtTime(bNote, t);
        gB.gain.setValueAtTime(0.001, t);
        gB.gain.linearRampToValueAtTime(0.32, t + 0.08);
        gB.gain.exponentialRampToValueAtTime(0.001, t + 1.45);
        oscB.connect(gB);
        gB.connect(this.musicGain);
        oscB.start(t);
        oscB.stop(t + 1.5);
      }
    }, 520);
  }

  setMusicVolume(vol) {
    if (!this.initialized) return;
    this.musicGain.gain.setTargetAtTime(Math.max(0.0001, vol), this.ctx.currentTime, 0.5);
  }

  setRainVolume(vol) {
    if (!this.initialized) return;
    this.rainGain.gain.setTargetAtTime(Math.max(0.0001, vol), this.ctx.currentTime, 0.4);
  }

  setDreadFrequency(intensity) {
    if (!this.initialized) return;
    const clamped = Math.max(0, Math.min(1, intensity));
    this.dreadGain.gain.setTargetAtTime(clamped < 0.03 ? 0.0001 : clamped * 0.28, this.ctx.currentTime, 0.35);
  }

  playWordBlip(who = 'supervisor') {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    if (who === 'supervisor') {
      osc.type = 'sawtooth';
      const base = 172 + Math.random() * 34;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 0.84, now + 0.055);
      filt.type = 'bandpass';
      filt.frequency.value = 780;
      filt.Q.value = 2.2;
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    } else {
      osc.type = 'triangle';
      const base = 275 + Math.random() * 32;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 0.9, now + 0.048);
      filt.type = 'lowpass';
      filt.frequency.value = 1100;
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
    }
    osc.connect(filt);
    filt.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.068);
  }

  playAntigravityNotify() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    [
      { f: 587.33, t: 0.0, d: 0.32 },
      { f: 880.0, t: 0.11, d: 0.55 },
    ].forEach(({ f, t, d }) => {
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      harm.type = 'triangle';
      osc.frequency.value = f;
      harm.frequency.value = f * 2;
      const hg = this.ctx.createGain();
      hg.gain.value = 0.12;
      g.gain.setValueAtTime(0.0001, now + t);
      g.gain.linearRampToValueAtTime(0.24, now + t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0008, now + t + d);
      osc.connect(g);
      harm.connect(hg);
      hg.connect(g);
      g.connect(this.master);
      osc.start(now + t);
      harm.start(now + t);
      osc.stop(now + t + d + 0.05);
      harm.stop(now + t + d + 0.05);
    });
  }

  playClick(pitch = 620) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.06);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playDoorCreak() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.linearRampToValueAtTime(84, now + 0.45);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  playPhoneRing() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    for (let burst = 0; burst < 2; burst++) {
      const start = now + burst * 0.34;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc1.type = 'triangle';
      osc2.type = 'triangle';
      osc1.frequency.value = 440;
      osc2.frequency.value = 480;
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.16, start + 0.02);
      g.gain.setValueAtTime(0.16, start + 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.26);
      osc1.connect(g);
      osc2.connect(g);
      g.connect(this.master);
      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + 0.28);
      osc2.stop(start + 0.28);
    }
  }

  playFootstep(pan = 0) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95 + Math.random() * 25, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
    g.gain.setValueAtTime(0.20, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    if (this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      osc.connect(g);
      g.connect(panner);
      panner.connect(this.master);
    } else {
      osc.connect(g);
      g.connect(this.master);
    }
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playStinger() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    [151.84, 160.86, 303.68, 607.36].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f * (idx % 2 === 0 ? 0.91 : 1.07), now + 0.65);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  startRingLoop() {
    this.stopRingLoop();
    this.playPhoneRing();
    this.ringTimer = setInterval(() => {
      if ((state.mode === 'playing' || state.mode === 'home_approach') && state.phoneRinging) {
        this.playPhoneRing();
      }
    }, 2600);
  }

  stopRingLoop() {
    if (this.ringTimer) {
      clearInterval(this.ringTimer);
      this.ringTimer = null;
    }
  }
}

const audio = new HorrorAudio();

// ======================================================
// 4. RENDERER THREE.JS (VERTICAL PIXELADO PS1)
// ======================================================
const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: false, powerPreference: 'low-power' });
renderer.setPixelRatio(1);

const camera = new THREE.PerspectiveCamera(72, 9 / 16, 0.08, 45);
camera.rotation.order = 'YXZ';

const RENDER_SCALE = 0.42;
function handleResize() {
  const rect = ui.stage.getBoundingClientRect();
  const w = Math.max(180, Math.floor(rect.width * RENDER_SCALE));
  const h = Math.max(320, Math.floor(rect.height * RENDER_SCALE));
  renderer.setSize(w, h, false);
  camera.aspect = rect.width / Math.max(1, rect.height);
  camera.updateProjectionMatrix();
}
handleResize();
window.addEventListener('resize', handleResize);

const texLoader = new THREE.TextureLoader();
const gltfLoader = new GLTFLoader();

function loadPS1Tex(url, repeatX = 1, repeatY = 1) {
  const t = texLoader.load(url);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
  }
  return t;
}

function makePS1MaterialsInModel(root) {
  root.traverse((n) => {
    if (n.isMesh && n.material) {
      const mats = Array.isArray(n.material) ? n.material : [n.material];
      mats.forEach((m) => {
        if (m.map) {
          m.map.magFilter = THREE.NearestFilter;
          m.map.minFilter = THREE.NearestFilter;
          m.map.generateMipmaps = false;
        }
        m.roughness = 1.0;
        m.metalness = 0.0;
      });
    }
  });
}

const texWallBlue = loadPS1Tex('./assets/textures_ps1/wall_corridor_blue.png', 2, 1);
const texCeil = loadPS1Tex('./assets/textures_ps1/ceiling_tiles.png', 2, 2);
const texWood = loadPS1Tex('./assets/textures_ps1/wood_desk.png');
const texDark = loadPS1Tex('./assets/textures_ps1/dark_pillar.png');
const texWindow = loadPS1Tex('./assets/textures_ps1/window_rain.png');
const texLamp = loadPS1Tex('./assets/textures_ps1/lamp_shade.png');
const texNote = loadPS1Tex('./assets/textures_ps1/note_daniel.png');

// ======================================================
// 5. CENA A: CASA DE LUCAS (COM TELEFONE RETRÔ REAL GLB!)
// ======================================================
const homeScene = new THREE.Scene();
homeScene.background = new THREE.Color(0x04060a);
homeScene.fog = new THREE.Fog(0x04060a, 1.8, 7.2);

homeScene.add(new THREE.AmbientLight(0x28354a, 0.58));
const homeLampLight = new THREE.PointLight(0xffc966, 3.4, 6.8, 1.5);
homeLampLight.position.set(0.65, 1.25, -1.55);
homeScene.add(homeLampLight);
const homeWindowLight = new THREE.PointLight(0x4b74a8, 1.4, 6.0, 1.6);
homeWindowLight.position.set(-1.6, 1.7, -1.8);
homeScene.add(homeWindowLight);

const mHomeWall = new THREE.MeshStandardMaterial({ map: texWallBlue, roughness: 1 });
const mHomeWood = new THREE.MeshStandardMaterial({ map: texWood, roughness: 1 });
const mHomeCeil = new THREE.MeshStandardMaterial({ map: texCeil, roughness: 1 });
const mHomeDark = new THREE.MeshStandardMaterial({ map: texDark, roughness: 1 });

const hFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), mHomeWood);
hFloor.rotation.x = -Math.PI / 2;
homeScene.add(hFloor);
const hCeil = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), mHomeCeil);
hCeil.rotation.x = Math.PI / 2;
hCeil.position.y = 2.8;
homeScene.add(hCeil);

const hWallGeo = new THREE.PlaneGeometry(4.6, 2.8);
const hwBack = new THREE.Mesh(hWallGeo, mHomeWall);
hwBack.position.set(0, 1.4, -2.3);
homeScene.add(hwBack);
const hwLeft = new THREE.Mesh(hWallGeo, mHomeWall);
hwLeft.rotation.y = Math.PI / 2;
hwLeft.position.set(-2.3, 1.4, 0);
homeScene.add(hwLeft);
const hwRight = new THREE.Mesh(hWallGeo, mHomeWall);
hwRight.rotation.y = -Math.PI / 2;
hwRight.position.set(2.3, 1.4, 0);
homeScene.add(hwRight);

const bedBase = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 2.0), mHomeWood);
bedBase.position.set(-1.35, 0.21, -0.4);
const bedBlanket = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.14, 1.85), new THREE.MeshStandardMaterial({ color: 0x2a3542, roughness: 1 }));
bedBlanket.position.set(-1.35, 0.48, -0.35);
const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.42), new THREE.MeshStandardMaterial({ color: 0x9c988a, roughness: 1 }));
pillow.position.set(-1.35, 0.56, -1.12);
homeScene.add(bedBase, bedBlanket, pillow);

const hWin = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.25), new THREE.MeshBasicMaterial({ map: texWindow }));
hWin.position.set(-1.2, 1.65, -2.27);
homeScene.add(hWin);

const nightStand = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.58), mHomeWood);
nightStand.position.set(0.45, 0.36, -1.68);
homeScene.add(nightStand);

const hLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.22, 6), mHomeDark);
hLampBase.position.set(0.75, 0.83, -1.72);
const hLampShade = new THREE.Mesh(
  new THREE.CylinderGeometry(0.12, 0.19, 0.2, 8, 1, true),
  new THREE.MeshBasicMaterial({ map: texLamp, side: THREE.DoubleSide })
);
hLampShade.position.set(0.75, 1.02, -1.72);
homeScene.add(hLampBase, hLampShade);

// Telefone Retrô REAL (prop_rotary_phone.glb) na casa de Lucas!
const homePhoneGroup = new THREE.Group();
homePhoneGroup.position.set(0.28, 0.72, -1.62);
homeScene.add(homePhoneGroup);

// Corpo 3D PS1 do Protagonista LUCAS (com o rosto enviado!) ao lado do criado-mudo olhando para o telefone!
const homeLucasGroup = new THREE.Group();
homeLucasGroup.position.set(-0.34, 0.0, -1.52);
homeLucasGroup.rotation.y = 0.28;
homeScene.add(homeLucasGroup);
gltfLoader.load('./assets/models/char_lucas.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  homeLucasGroup.add(gltf.scene);
});

// ======================================================
// 6. CENA B: COMPLEXO COMPLETO DE 4 SALAS (BLENDER GLB!)
// ======================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040608);
scene.fog = new THREE.Fog(0x050709, 2.2, 13.5);

const player = {
  pos: new THREE.Vector3(-0.6, 1.52, 1.9),
  yaw: -0.45, // já olhando para a mesa do Anexo 4!
  pitch: -0.08,
};

const ambient = new THREE.AmbientLight(0x28323d, 0.45);
scene.add(ambient);

// Luzes das 4 salas (coordenadas Three.js: Z_t = -Y_blender!)
// Sala 1: Anexo 4 (Amarelo quente do abajur)
const lAnexo = new THREE.PointLight(0xffcb66, 3.8, 8.5, 1.6);
lAnexo.position.set(1.15, 1.4, 0.0);
scene.add(lAnexo);

// Sala 2: Corredor B (Luzes fluorescentes azuladas — a do meio pisca!)
const lCorr1 = new THREE.PointLight(0x7ca6dc, 3.0, 9.0, 1.6);
lCorr1.position.set(0, 2.55, -6.2);
const lCorr2 = new THREE.PointLight(0x7ca6dc, 3.0, 9.0, 1.6);
lCorr2.position.set(0, 2.55, -11.5);
const lCorr3 = new THREE.PointLight(0x7ca6dc, 2.8, 9.0, 1.6);
lCorr3.position.set(0, 2.55, -17.2);
const lDaniel = new THREE.PointLight(0xcab77b, 2.4, 7.5, 1.6);
lDaniel.position.set(-5.2, 2.3, -13.3);
scene.add(lCorr1, lCorr2, lCorr3, lDaniel);

// Sala 3: Arquivo Analógico (Verde do CRT)
const lArchive = new THREE.PointLight(0x4be69c, 3.6, 9.5, 1.5);
lArchive.position.set(1.15, 1.35, -26.0);
const lArchiveTop = new THREE.PointLight(0x527468, 1.6, 9.0, 1.7);
lArchiveTop.position.set(0, 2.6, -24.5);
scene.add(lArchive, lArchiveTop);

// Sala 4: Sala das Máquinas (Vermelho de emergência!)
const lMachRed = new THREE.PointLight(0xff2c24, 5.5, 12.0, 1.4);
lMachRed.position.set(0, 3.45, -37.2);
const lMachConsole = new THREE.PointLight(0x648fc4, 2.2, 7.5, 1.6);
lMachConsole.position.set(0, 1.85, -34.1);
scene.add(lMachRed, lMachConsole);

// Farol guia suave sobre o próximo ponto da história
const beaconLight = new THREE.PointLight(0x7be3ff, 1.8, 3.0, 1.6);
scene.add(beaconLight);

// Lanterna + braço do Técnico Lucas
const flashlight = new THREE.SpotLight(0xfff1cc, 3.8, 12.0, Math.PI / 4.8, 0.55, 1.35);
flashlight.position.set(0.14, -0.08, 0);
flashlight.target.position.set(0, -0.05, -3);
camera.add(flashlight);
camera.add(flashlight.target);

const playerHandGroup = new THREE.Group();
const sleeveMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.12, 0.12, 0.36),
  new THREE.MeshStandardMaterial({ color: 0x1e2836, roughness: 1 })
);
sleeveMesh.position.set(0.28, -0.28, -0.34);
const torchBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.032, 0.038, 0.2, 6),
  new THREE.MeshStandardMaterial({ color: 0x222424, roughness: 0.9 })
);
torchBody.rotation.x = Math.PI / 2;
torchBody.position.set(0.28, -0.24, -0.5);
playerHandGroup.add(sleeveMesh, torchBody);
camera.add(playerHandGroup);
scene.add(camera);

// Carrega o complexo INTEIRO texturizado do Blender!
let complexModel = null;
let giantFanBlades = [];
let foilBladeMesh = null;
const anexoPhoneAnchor = new THREE.Group();
anexoPhoneAnchor.position.set(1.75, 0.865, 0.05);
scene.add(anexoPhoneAnchor);

const consolePhoneAnchor = new THREE.Group();
consolePhoneAnchor.position.set(0.45, 1.05, -34.1);
scene.add(consolePhoneAnchor);

gltfLoader.load('./assets/models/complexo_anexo4_completo.glb', (gltf) => {
  complexModel = gltf.scene;
  makePS1MaterialsInModel(complexModel);
  complexModel.traverse((o) => {
    // Esconde os telefones "caixote" antigos do .blend para usar nosso prop_rotary_phone.glb real!
    if (o.name === 'A4_Phone' || o.name === 'SM_Phone') {
      o.visible = false;
    }
    if (o.name && o.name.startsWith('SM_FanBlade')) {
      giantFanBlades.push(o);
    }
    if (o.name === 'A4_FoilBlade') {
      foilBladeMesh = o;
    }
  });
  scene.add(complexModel);
});

// Carrega o TELEFONE RETRÔ DE DISCO (CC0 GitHub!) nos 3 locais (Casa, Anexo 4 e Sala das Máquinas!)
gltfLoader.load('./assets/models/prop_rotary_phone.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  const pHome = gltf.scene.clone(true);
  pHome.rotation.y = -0.35;
  homePhoneGroup.add(pHome);

  const pAnexo = gltf.scene.clone(true);
  pAnexo.rotation.y = -Math.PI / 2;
  anexoPhoneAnchor.add(pAnexo);

  const pConsole = gltf.scene.clone(true);
  pConsole.rotation.y = 0.25;
  consolePhoneAnchor.add(pConsole);
});

// ======================================================
// 7. PONTOS INTERATIVOS DA HISTÓRIA (EM TODO O PRÉDIO!)
// ======================================================
const interactables = [];
const worldTargets = {};

function addStoryTrigger(id, label, pos, size, maxDist = 3.2, visibleMesh = null) {
  const obj =
    visibleMesh ||
    new THREE.Mesh(
      new THREE.BoxGeometry(size[0], size[1], size[2]),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0 })
    );
  obj.position.set(pos[0], pos[1], pos[2]);
  obj.userData.interactId = id;
  obj.userData.label = label;
  obj.userData.maxDist = maxDist;
  scene.add(obj);
  interactables.push(obj);
  worldTargets[id] = obj;
  return obj;
}

// 1) Caderno de Daniel na mesa do Anexo 4 (visível com textura de folha!) + Foto 3x4 do crachá de Daniel!
const anexoNotebook = new THREE.Mesh(
  new THREE.BoxGeometry(0.32, 0.025, 0.42),
  new THREE.MeshBasicMaterial({ map: texNote })
);
anexoNotebook.rotation.y = 0.28;
addStoryTrigger('anexo_notebook', 'PEGAR CADERNO DE DANIEL', [1.45, 0.88, -0.18], [0.4, 0.2, 0.4], 3.2, anexoNotebook);

const texDanielBadge = loadPS1Tex('./assets/textures_ps1/portrait_daniel.png');
const danielDeskBadge = new THREE.Mesh(
  new THREE.PlaneGeometry(0.18, 0.18),
  new THREE.MeshBasicMaterial({ map: texDanielBadge })
);
danielDeskBadge.rotation.x = -Math.PI / 2;
danielDeskBadge.rotation.z = -0.22;
danielDeskBadge.position.set(1.22, 0.878, 0.22);
scene.add(danielDeskBadge);

// 2) Telefone Retrô no Anexo 4 (interativo)
addStoryTrigger('anexo_phone', 'TELEFONE DO ANEXO 4', [1.75, 0.98, 0.05], [0.42, 0.32, 0.42], 3.2);

// 3) Página Arrancada de Daniel na Sala de Descanso (X=-5.8, Z=-13.3)
const danielPage = new THREE.Mesh(
  new THREE.BoxGeometry(0.32, 0.025, 0.42),
  new THREE.MeshBasicMaterial({ map: texNote })
);
danielPage.rotation.y = -0.3;
addStoryTrigger('daniel_note', 'PEGAR ANOTAÇÃO DE DANIEL', [-5.8, 0.78, -13.3], [0.45, 0.25, 0.45], 3.4, danielPage);

// 4) Monitor CRT Verde no Arquivo Analógico (X=1.15, Z=-26.6)
addStoryTrigger('archive_crt', 'ASSISTIR FITA DE 1998 (CRT)', [1.15, 1.05, -26.6], [0.75, 0.65, 0.65], 3.6);

// 5) Console Final / Telefone na Sala das Máquinas (X=0, Z=-34.1)
addStoryTrigger('final_console', 'USAR CONSOLE / ATENDER LINHA', [0.0, 1.15, -34.1], [1.9, 0.65, 0.95], 3.8);

// ======================================================
// 8. A PRESENÇA (MODELO 3D REAL DO GITHUB!)
// ======================================================
const figure = new THREE.Group();
figure.visible = false;
scene.add(figure);

gltfLoader.load('./assets/models/figura_periferica_official.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  gltf.scene.traverse((n) => {
    if (n.isMesh && n.material) n.material.flatShading = true;
  });
  gltf.scene.rotation.y = Math.PI;
  figure.add(gltf.scene);
});

const figDir = new THREE.Vector3();
const camDir = new THREE.Vector3();
function isFigureInCenterView() {
  if (!figure.visible) return false;
  camera.getWorldDirection(camDir);
  figDir.copy(figure.position).add(new THREE.Vector3(0, 1.5, 0)).sub(camera.position).normalize();
  return camDir.dot(figDir) > 0.62;
}

// ======================================================
// 9. COLISÃO LIMPA DAS 5 ZONAS CONECTADAS (ZERO TRAVAMENTO!)
// ======================================================
function isWalkable(x, z) {
  // 1) Anexo 4
  if (x >= -2.65 && x <= 2.65 && z >= -2.75 && z <= 2.65) {
    // Evita atravessar a mesa principal (X: 0.65..2.85, Z: -0.55..0.55)
    if (x > 0.58 && z > -0.62 && z < 0.62) return false;
    return true;
  }
  // Porta Anexo 4 -> Corredor B (só abre depois de ler o Caderno no Anexo 4!)
  if (state.chapter >= 2 && Math.abs(x) <= 0.48 && z >= -3.4 && z <= -2.7) return true;

  // 2) Corredor B (Z: -20.8 .. -3.2)
  if (state.chapter >= 2 && x >= -1.18 && x <= 1.18 && z >= -20.8 && z <= -3.2) return true;

  // Porta Corredor B -> Sala de Descanso de Daniel (X=-1.6, Z=-13.3)
  if (state.chapter >= 2 && x >= -2.0 && x <= -1.15 && z >= -13.85 && z <= -12.75) return true;

  // 2b) Sala de Descanso de Daniel (X: -7.2 .. -1.9, Z: -15.0 .. -11.5)
  if (state.chapter >= 2 && x >= -7.1 && x <= -1.95 && z >= -14.95 && z <= -11.6) {
    // Evita atravessar a mesa de Daniel (X: -6.5..-5.1, Z: -13.8..-12.8)
    if (x < -5.0 && z > -13.85 && z < -12.75) return false;
    return true;
  }

  // Porta Corredor B -> Arquivo Analógico (abre após ler a Nota de Daniel!)
  if (state.chapter >= 3 && Math.abs(x) <= 0.48 && z >= -21.5 && z <= -20.75) return true;

  // 3) Arquivo Analógico (Z: -29.8 .. -21.4)
  if (state.chapter >= 3 && x >= -3.5 && x <= 3.5 && z >= -29.8 && z <= -21.4) {
    // Evita prateleiras laterais (|X| > 2.0) e mesa CRT
    if (Math.abs(x) > 1.95 && z < -22.2 && z > -29.2) return false;
    if (x > 0.35 && x < 2.25 && z > -27.4 && z < -26.2) return false;
    return true;
  }

  // Porta Arquivo -> Sala das Máquinas (abre após assistir a Fita no CRT!)
  if (state.chapter >= 4 && Math.abs(x) <= 0.48 && z >= -30.5 && z <= -29.75) return true;

  // 4) Sala das Máquinas (Z: -37.8 .. -30.4)
  if (state.chapter >= 4 && x >= -4.0 && x <= 4.0 && z >= -37.8 && z <= -30.4) {
    // Evita console central
    if (Math.abs(x) < 1.15 && z > -34.7 && z < -33.5) return false;
    return true;
  }

  return false;
}

function getRoomLabel(z, x) {
  if (z > -3.1) return 'ANEXO 4';
  if (x < -1.8) return 'SALA DE DANIEL';
  if (z > -21.1) return 'CORREDOR B';
  if (z > -30.1) return 'ARQUIVO 1998';
  return 'SALA DAS MÁQUINAS';
}

// ======================================================
// 10. BÚSSOLA DIRECIONAL + FAROL GUIA
// ======================================================
const targetWorldPos = new THREE.Vector3();
function getCurrentGoalObject() {
  if (state.chapter === 1) return worldTargets.anexo_notebook;
  if (state.chapter === 2) return worldTargets.daniel_note;
  if (state.chapter === 3) return worldTargets.archive_crt;
  return worldTargets.final_console;
}

function updateCompassAndBeacon(now) {
  const goal = getCurrentGoalObject();
  if (!goal) {
    beaconLight.intensity = 0;
    return;
  }
  goal.getWorldPosition(targetWorldPos);
  beaconLight.position.set(targetWorldPos.x, targetWorldPos.y + 0.45, targetWorldPos.z + 0.35);
  beaconLight.intensity = 1.6 + Math.sin(now * 0.005) * 0.55;

  const dx = targetWorldPos.x - player.pos.x;
  const dz = targetWorldPos.z - player.pos.z;
  const dist = Math.hypot(dx, dz);
  const targetAngle = Math.atan2(-dx, -dz);
  let diff = targetAngle - player.yaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;

  let label = '';
  if (Math.abs(diff) < 0.38) label = `▲ À FRENTE (${dist.toFixed(1)}m)`;
  else if (Math.abs(diff) > 2.35) label = `↻ ATRÁS DE VOCÊ (${dist.toFixed(1)}m)`;
  else if (diff > 0) label = `◀ VIRE À ESQUERDA (${dist.toFixed(1)}m)`;
  else label = `▶ VIRE À DIREITA (${dist.toFixed(1)}m)`;
  ui.directionGuide.textContent = label;
}

// ======================================================
// 11. DIÁLOGOS TYPEWRITER ESTILO PUPPET COMBO (CASA + FITA CRT!)
// ======================================================
const homeCallLines = [
  { who: 'supervisor', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'LINHA ANALÓGICA', text: 'Lucas, desculpa ligar às duas da manhã. Tivemos uma emergência no Bloco C.' },
  { who: 'player', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'LINHA ANALÓGICA', text: 'O que aconteceu lá?' },
  { who: 'supervisor', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'LINHA ANALÓGICA', text: 'O vigia Daniel desapareceu dentro do prédio depois de relatar vibração forte e passos vindo do Corredor B.' },
  { who: 'player', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'LINHA ANALÓGICA', text: 'Vibração e vultos... parece a ressonância de 18.98 Hz de Coventry.' },
  { who: 'supervisor', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'LINHA ANALÓGICA', text: 'Você é o único técnico de acústica disponível. Entra pelo Anexo 4, lê o caderno que o Daniel deixou na mesa e segue o rastro dele.' },
];

const archiveTapeLines = [
  { who: 'supervisor', portrait: 'daniel', speaker: 'FITA VHS #04 — DANIEL (1998)', tag: 'MONITOR CRT', text: '[CHIADO] Registro confidencial do Bloco C. Experiência acústica em 18.98 Hz.' },
  { who: 'supervisor', portrait: 'henrique', speaker: 'ARQUIVO — SR. HENRIQUE', tag: 'MONITOR CRT', text: 'A turbina principal da Sala das Máquinas não é ventilação. Ela mantém uma onda constante que mascara o silêncio.' },
  { who: 'supervisor', portrait: 'presenca', speaker: 'FITA VHS #04 — ALERTA 0.00 Hz', tag: 'DISTORÇÃO', text: 'Quando a turbina desliga e cai para 0.00 Hz, o atraso acústico da sala faz o cérebro humano separar o próprio reflexo.' },
  { who: 'player', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'PENSAMENTO', text: 'Então o Daniel foi até a Sala das Máquinas... A última porta acabou de destravar!' },
];

let activeScript = [];
let scriptIndex = 0;
let scriptOnFinish = null;
let typeInterval = null;
let waitingForAdvance = false;

function startTypewriterScript(lines, onFinish) {
  activeScript = lines;
  scriptIndex = 0;
  scriptOnFinish = onFinish;
  ui.homeHud.classList.remove('hidden');
  ui.homeAnswerDock.classList.add('hidden');
  ui.puppetDialogue.classList.remove('hidden');
  playScriptLine(0);
}

function playScriptLine(idx) {
  if (typeInterval) clearInterval(typeInterval);
  const line = activeScript[idx];
  ui.puppetSpeaker.textContent = line.speaker;
  ui.puppetLineTag.textContent = line.tag || 'LINHA ANALÓGICA';
  ui.puppetDialogue.classList.toggle('player-turn', line.who === 'player');
  if (ui.puppetPortrait) {
    ui.puppetPortrait.src = resolvePortrait(line.speaker, line.portrait);
  }
  if (ui.puppetPortraitWrap) {
    ui.puppetPortraitWrap.classList.add('talking');
  }
  ui.puppetText.textContent = '';
  ui.puppetNextHint.classList.add('hidden');
  waitingForAdvance = false;

  const words = line.text.split(' ');
  let count = 0;
  typeInterval = setInterval(() => {
    if (count < words.length) {
      ui.puppetText.textContent += (count > 0 ? ' ' : '') + words[count];
      audio.playWordBlip(line.who);
      count++;
    } else {
      clearInterval(typeInterval);
      typeInterval = null;
      waitingForAdvance = true;
      if (ui.puppetPortraitWrap) ui.puppetPortraitWrap.classList.remove('talking');
      ui.puppetNextHint.classList.remove('hidden');
    }
  }, 145);
}

function advanceScript() {
  if (state.mode !== 'home_call' && state.mode !== 'crt_tape') return;
  if (!waitingForAdvance) {
    if (typeInterval) clearInterval(typeInterval);
    typeInterval = null;
    ui.puppetText.textContent = activeScript[scriptIndex].text;
    waitingForAdvance = true;
    if (ui.puppetPortraitWrap) ui.puppetPortraitWrap.classList.remove('talking');
    ui.puppetNextHint.classList.remove('hidden');
    return;
  }
  scriptIndex++;
  if (scriptIndex < activeScript.length) {
    playScriptLine(scriptIndex);
  } else {
    ui.puppetDialogue.classList.add('hidden');
    ui.homeHud.classList.add('hidden');
    const cb = scriptOnFinish;
    scriptOnFinish = null;
    if (cb) cb();
  }
}

function startHomePrologue() {
  state.mode = 'home_approach';
  state.homeTimer = 0;
  state.phoneRinging = true;
  playerHandGroup.visible = false;
  flashlight.intensity = 0;

  ui.titleScreen.classList.add('hidden');
  ui.homeHud.classList.remove('hidden');
  ui.homeAnswerDock.classList.add('hidden');
  ui.puppetDialogue.classList.add('hidden');

  audio.setRainVolume(0.24);
  audio.start10BitHorrorMusic(0.16);
  audio.setDreadFrequency(0.0);
  audio.startRingLoop();
}

ui.answerHomePhoneBtn.addEventListener('click', () => {
  if (state.mode !== 'home_approach') return;
  state.mode = 'home_call';
  state.phoneRinging = false;
  audio.stopRingLoop();
  audio.playClick(760);
  startTypewriterScript(homeCallLines, () => {
    state.mode = 'briefing';
    ui.briefingScreen.classList.remove('hidden');
    audio.playAntigravityNotify();
    audio.setMusicVolume(0.08);
  });
});

ui.puppetDialogue.addEventListener('click', advanceScript);

// ======================================================
// 12. CONTROLES (1 MÃO + PC)
// ======================================================
const keys = {};
let lookDragging = false;
let lookTouchId = null;
let lastLookX = 0;
let lastLookY = 0;
const moveStick = { x: 0, y: 0, activeId: null, originX: 0, originY: 0 };

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if ((state.mode === 'home_call' || state.mode === 'crt_tape') && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE')) {
    advanceScript();
    return;
  }
  if (state.mode !== 'playing') return;
  if (e.code === 'KeyE') interact();
  if (e.code === 'KeyF') toggleFlashlight();
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

ui.canvas.addEventListener('mousedown', (e) => {
  if (state.mode !== 'playing') return;
  lookDragging = true;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
});

window.addEventListener('mouseup', () => {
  lookDragging = false;
});

window.addEventListener('mousemove', (e) => {
  if (state.mode !== 'playing' || !lookDragging) return;
  const dx = e.clientX - lastLookX;
  const dy = e.clientY - lastLookY;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
  player.yaw -= dx * 0.0052;
  player.pitch = Math.max(-1.05, Math.min(1.05, player.pitch - dy * 0.0044));
});

ui.joystickZone.addEventListener('touchstart', (e) => {
  const t = e.changedTouches[0];
  moveStick.activeId = t.identifier;
  const r = ui.joystickZone.getBoundingClientRect();
  moveStick.originX = r.left + r.width / 2;
  moveStick.originY = r.top + r.height / 2;
  updateStick(t.clientX, t.clientY);
  e.preventDefault();
}, { passive: false });

window.addEventListener('touchmove', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === moveStick.activeId) {
      updateStick(t.clientX, t.clientY);
      e.preventDefault();
    } else if (t.identifier === lookTouchId && state.mode === 'playing') {
      const dx = t.clientX - lastLookX;
      const dy = t.clientY - lastLookY;
      lastLookX = t.clientX;
      lastLookY = t.clientY;
      player.yaw -= dx * 0.0068;
      player.pitch = Math.max(-1.05, Math.min(1.05, player.pitch - dy * 0.0055));
      e.preventDefault();
    }
  }
}, { passive: false });

window.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === moveStick.activeId) {
      moveStick.activeId = null;
      moveStick.x = 0;
      moveStick.y = 0;
      ui.joystickKnob.style.transform = 'translate(0, 0)';
    }
    if (t.identifier === lookTouchId) lookTouchId = null;
  }
});

ui.canvas.addEventListener('touchstart', (e) => {
  if (state.mode !== 'playing') return;
  for (const t of e.changedTouches) {
    if (lookTouchId === null && t.identifier !== moveStick.activeId) {
      lookTouchId = t.identifier;
      lastLookX = t.clientX;
      lastLookY = t.clientY;
      break;
    }
  }
});

function updateStick(cx, cy) {
  const maxR = 38;
  let dx = cx - moveStick.originX;
  let dy = cy - moveStick.originY;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  moveStick.x = dx / maxR;
  moveStick.y = dy / maxR;
  ui.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
}

ui.btnInteract.addEventListener('click', () => {
  if (state.mode === 'playing') interact();
});
ui.btnFlashlight.addEventListener('click', () => {
  if (state.mode === 'playing') toggleFlashlight();
});

// ======================================================
// 13. INTERAÇÕES DA HISTÓRIA (4 CENAS PELO PRÉDIO!)
// ======================================================
const raycaster = new THREE.Raycaster();
const centerNDC = new THREE.Vector2(0, 0);

function updateTarget() {
  raycaster.setFromCamera(centerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  let best = null;
  for (const h of hits) {
    if (!h.object.visible) continue;
    if (h.distance <= (h.object.userData.maxDist || 3.3)) {
      best = h.object;
      break;
    }
  }
  state.activeTarget = best;
  if (best && state.mode === 'playing') {
    ui.promptPill.textContent = best.userData.label;
    ui.promptPill.classList.remove('hidden');
    ui.crosshair.classList.add('active');
  } else {
    ui.promptPill.classList.add('hidden');
    ui.crosshair.classList.remove('active');
  }
}

function toggleFlashlight() {
  if (state.battery <= 0 && !state.flashlightOn) {
    showToast('SEM BATERIA!');
    audio.playClick(260);
    return;
  }
  state.flashlightOn = !state.flashlightOn;
  flashlight.intensity = state.flashlightOn ? 3.8 : 0;
  audio.playClick(state.flashlightOn ? 780 : 480);
}

function interact() {
  const t = state.activeTarget;
  if (!t) return;
  const id = t.userData.interactId;

  // CENA 1: CADERNO DE DANIEL NO ANEXO 4 (folha levantada sobre fundo blur!)
  if (id === 'anexo_notebook') {
    const text =
      '00:40 — O ar no Anexo 4 está pesado demais.\n\n' +
      'A haste de metal na mesa vibra em 18.98 Hz, mas o zumbido NÃO vem daqui. Ele ecoa do fundo do Corredor B.\n\n' +
      'Fui até a minha Sala de Descanso (à esquerda no corredor) pegar o cartão do Arquivo para descobrir o que ligaram lá atrás.';
    addCaseNote('Caderno de Daniel (Anexo 4)', 'O som de 18.98 Hz não vem do Anexo 4 — ecoa do Corredor B. Daniel foi para a Sala de Descanso à esquerda.');
    openDocument('ANEXO 4 • 00:40', 'CADERNO DE DANIEL', text, () => {
      if (state.chapter === 1) {
        audio.playDoorCreak();
        setChapterGoal(2, 'SIGA PELO CORREDOR B ATÉ A SALA DE DANIEL');
        // Coloca a Criatura parada no fundo do Corredor B esperando você sair!
        figure.visible = true;
        figure.position.set(0.0, 0.0, -14.8);
        showToast('CORREDOR B LIBERADO');
        showSubtitle('LUCAS', 'A porta para o Corredor B está entreaberta. Vou até a sala de descanso do Daniel.', 5.8);
      }
    });
    return;
  }

  if (id === 'anexo_phone') {
    audio.playClick(360);
    showSubtitle('TELEFONE DO ANEXO 4', 'Apenas estática e um eco distante de 18.98 Hz vindo dos fundos do prédio.', 4.0);
    return;
  }

  // CENA 2: PÁGINA ARRANCADA NA SALA DE DESCANSO DE DANIEL
  if (id === 'daniel_note') {
    const text =
      '01:12 — Não existe invasor nenhum.\n\n' +
      'A estática deste prédio devolve meus próprios passos com 1 segundo de atraso. Quanto mais eu olho para trás, mais perto "ele" fica.\n\n' +
      'Deixei a fita original de 1998 rodando no Monitor Verde do Arquivo Analógico, no fim do Corredor B. Assista antes de entrar na Sala das Máquinas.';
    addCaseNote('Página de Daniel (01:12)', 'A estática copia os passos com atraso de 1 segundo. A fita explicando tudo está no Monitor CRT do Arquivo.');
    openDocument('SALA DE DANIEL • 01:12', 'PÁGINA ARRANCADA', text, () => {
      if (state.chapter === 2) {
        state.hasDanielNote = true;
        audio.playDoorCreak();
        setChapterGoal(3, 'VÁ AO ARQUIVO ANALÓGICO (FIM DO CORREDOR)');
        showToast('ARQUIVO ANALÓGICO DESTRAVADO');
        showSubtitle('LUCAS', 'O Arquivo fica bem no fim do Corredor B. Preciso ver essa fita no monitor verde.', 5.8);
      }
    });
    return;
  }

  // CENA 3: MONITOR CRT VERDE NO ARQUIVO ANALÓGICO (FITA DE 1998!)
  if (id === 'archive_crt') {
    if (state.chapter < 3) return;
    audio.playClick(820);
    state.mode = 'crt_tape';
    ui.hud.classList.add('hidden');
    startTypewriterScript(archiveTapeLines, () => {
      state.mode = 'playing';
      ui.hud.classList.remove('hidden');
      if (state.chapter === 3) {
        state.hasArchiveTape = true;
        state.targetHz = 0.0;
        state.tension = 0.88;
        audio.playDoorCreak();
        audio.playStinger();
        // Coloca a Presença parada na Sala das Máquinas ao lado do Exaustor Gigante!
        figure.visible = true;
        figure.position.set(-1.7, 0.0, -35.8);
        // Telefone do console começa a tocar!
        state.phoneRinging = true;
        audio.startRingLoop();
        addCaseNote('Fita Confidencial (1998)', 'A turbina gigante da Sala das Máquinas mascara o silêncio com 18.98 Hz. Em 0.00 Hz o cérebro descola o próprio reflexo.');
        setChapterGoal(4, 'ENTRE NA SALA DAS MÁQUINAS (LUZ VERMELHA)');
        showToast('SALA DAS MÁQUINAS ABERTA');
      }
    });
    return;
  }

  // CENA 4: CONSOLE FINAL NA SALA DAS MÁQUINAS
  if (id === 'final_console') {
    state.mode = 'choice';
    state.phoneRinging = false;
    audio.stopRingLoop();
    audio.playClick(760);
    ui.hud.classList.add('hidden');
    ui.choiceScreen.classList.remove('hidden');
  }
}

function finishGame(ending) {
  state.mode = 'ending';
  audio.stopRingLoop();
  ui.choiceScreen.classList.add('hidden');
  ui.endingScreen.classList.remove('hidden');
  audio.playAntigravityNotify();

  if (ending === 'A') {
    audio.setDreadFrequency(0.32);
    triggerScareFrame('./assets/face_wide.jpg', 120);
    ui.endingTag.textContent = 'FINAL A — RELATÓRIO ARQUIVADO (1998)';
    ui.endingTitle.textContent = 'RESSONÂNCIA MECÂNICA';
    ui.endingText.textContent =
      'Você religou a turbina gigante de 18.98 Hz. O zumbido preencheu o prédio inteiro e a figura desapareceu na sombra. O relatório foi arquivado como "falha de ventilação". Daniel nunca foi encontrado — e na saída, seu relógio ainda marcava 01:48: o minuto exato em que o telefone tocou na sua casa.';
    ui.endingMeta.textContent = 'Jogue novamente e escolha "Atender em Silêncio (0.00 Hz)" para ver o Final B.';
  } else {
    audio.setDreadFrequency(0.0);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 220);
    ui.endingTag.textContent = 'FINAL B — A VERDADE DO BLOCO C';
    ui.endingTitle.textContent = 'SENSAÇÃO DE PRESENÇA';
    ui.endingText.textContent =
      'No silêncio absoluto de 0.00 Hz, você atendeu o telefone do console. A figura ao lado da turbina parou de tremer. Do outro lado da linha havia apenas a sua própria voz repetida com 1 segundo de atraso. A sala ficou vazia — e na capa do caderno que você carregou desde o Anexo 4, o nome nunca foi Daniel. Sempre foi Lucas.';
    ui.endingMeta.textContent = 'Jogue novamente e escolha "Religar a Turbina" para ver o Final A.';
  }
}

// ======================================================
// 14. RESET & TRANSIÇÕES
// ======================================================
function enterBuildingGameplay() {
  state.mode = 'playing';
  state.chapter = 1;
  state.elapsed = 0;
  state.phoneRinging = false;
  state.corridorScareDone = false;
  state.hasDanielNote = false;
  state.hasArchiveTape = false;
  state.flashlightOn = true;
  state.battery = 100;
  state.targetHz = 18.98;
  state.displayHz = 18.98;
  state.tension = 0.22;
  state.cameraShake = 0;
  state.unlockedNotes = [];
  addCaseNote('Ligação em Casa (01:48)', 'Sr. Henrique pediu para você (Lucas) ir ao Bloco C investigar o sumiço do vigia Daniel.');

  player.pos.set(-0.6, 1.52, 1.85);
  player.yaw = -0.45;
  player.pitch = -0.06;
  playerHandGroup.visible = true;
  flashlight.intensity = 3.8;
  figure.visible = false;

  setChapterGoal(1, 'LEIA O CADERNO DE DANIEL NA MESA');
  ui.subtitleBox.classList.add('hidden');
  ui.toast.classList.add('hidden');
  ui.briefingScreen.classList.add('hidden');
  ui.endingScreen.classList.add('hidden');
  ui.hud.classList.remove('hidden');

  audio.setMusicVolume(0.0001);
  audio.setRainVolume(0.11);
  audio.setDreadFrequency(0.0);
  showSubtitle('LUCAS', 'Entrei no Anexo 4. O caderno do Daniel está aberto ali na mesa à direita.', 5.8);
}

ui.audioToggleBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(580);
  audio.setRainVolume(0.22);
  audio.start10BitHorrorMusic(0.24);
  audio.setDreadFrequency(0.38);
});

ui.startBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(740);
  startHomePrologue();
});

ui.enterAnexoBtn.addEventListener('click', () => {
  audio.playClick(780);
  triggerFlash(0.45);
  enterBuildingGameplay();
});

ui.choiceABtn.addEventListener('click', () => finishGame('A'));
ui.choiceBBtn.addEventListener('click', () => finishGame('B'));
ui.restartBtn.addEventListener('click', () => {
  triggerFlash(0.35);
  enterBuildingGameplay();
});

// ======================================================
// 15. LOOP PRINCIPAL
// ======================================================
let lastTime = performance.now();
const forward = new THREE.Vector3();
const right = new THREE.Vector3();
const homeCamStart = new THREE.Vector3(-0.75, 1.38, 0.55);
const homeCamPhone = new THREE.Vector3(0.06, 1.18, -0.82);
const homeLookStart = new THREE.Vector3(-0.85, 1.15, -1.6);
const homeLookPhone = new THREE.Vector3(0.28, 0.84, -1.62);
const tempLook = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  drawVhsNoise(state.mode === 'playing' ? state.tension : 0.25);

  if (state.flashTimer > 0) {
    state.flashTimer -= dt;
    if (state.flashTimer <= 0) ui.flash.style.opacity = '0';
  }

  if (state.mode === 'title') return;

  // Cena em casa (prólogo)
  if (state.mode === 'home_approach' || state.mode === 'home_call' || state.mode === 'briefing') {
    state.homeTimer += dt;
    const progress = Math.min(1, state.homeTimer / 3.2);
    const ease = 1 - Math.pow(1 - progress, 3);
    camera.position.lerpVectors(homeCamStart, homeCamPhone, ease);
    camera.position.y += Math.sin(now * 0.002) * 0.012;
    tempLook.lerpVectors(homeLookStart, homeLookPhone, ease);
    camera.lookAt(tempLook);

    homePhoneGroup.position.x = state.phoneRinging && state.mode === 'home_approach' ? 0.28 + Math.sin(now * 0.095) * 0.012 : 0.28;
    if (state.mode === 'home_approach' && progress >= 0.82 && ui.homeAnswerDock.classList.contains('hidden')) {
      ui.homeAnswerDock.classList.remove('hidden');
    }
    homeLampLight.intensity = 3.2 + Math.sin(now * 0.009) * 0.18;
    renderer.render(homeScene, camera);
    return;
  }

  if (state.mode !== 'playing') {
    renderer.render(scene, camera);
    return;
  }

  state.elapsed += dt;
  const totalSec = 2 * 3600 + 14 * 60 + Math.floor(state.elapsed);
  const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  ui.clock.textContent = `${hh}:${mm}:${ss}`;

  let moveX = moveStick.x;
  let moveY = moveStick.y;
  if (keys.KeyW || keys.ArrowUp) moveY -= 1;
  if (keys.KeyS || keys.ArrowDown) moveY += 1;
  if (keys.KeyA || keys.ArrowLeft) moveX -= 1;
  if (keys.KeyD || keys.ArrowRight) moveX += 1;

  const speed = 2.85;
  forward.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  right.set(Math.cos(player.yaw), 0, -Math.sin(player.yaw));

  if (Math.hypot(moveX, moveY) > 0.05) {
    const len = Math.hypot(moveX, moveY);
    const stepX = (forward.x * (-moveY) + right.x * moveX) / Math.max(1, len) * speed * dt;
    const stepZ = (forward.z * (-moveY) + right.z * moveX) / Math.max(1, len) * speed * dt;

    // Deslize suave nas paredes (testa X e Z separadamente!)
    if (isWalkable(player.pos.x + stepX, player.pos.z)) player.pos.x += stepX;
    if (isWalkable(player.pos.x, player.pos.z + stepZ)) player.pos.z += stepZ;

    if (now - state.lastStepTime > 460) {
      state.lastStepTime = now;
      audio.playFootstep((Math.random() - 0.5) * 0.25);
    }
  }

  // Evento cinematográfico no Corredor B: ao chegar perto de Z = -9.5, a luz pisca e a Criatura SOME!
  if (state.chapter === 2 && !state.corridorScareDone && player.pos.z < -9.2) {
    state.corridorScareDone = true;
    state.tension = 0.72;
    lCorr2.intensity = 0.0;
    audio.playStinger();
    triggerFlash(0.32);
    state.cameraShake = 0.24;
    figure.visible = false;
    setTimeout(() => {
      lCorr2.intensity = 3.0;
    }, 650);
    showSubtitle('LUCAS', 'Tinha alguém parado no meio do corredor... e sumiu quando a luz piscou!', 5.2);
  }

  // Piscada sutil na luz fluorescente do meio do Corredor B
  if (state.corridorScareDone || state.chapter >= 2) {
    lCorr2.intensity = Math.sin(now * 0.03) > 0.94 ? 0.5 : 3.0;
  }

  // Haste metálica vibrando no Anexo 4
  if (foilBladeMesh) {
    foilBladeMesh.rotation.z = Math.sin(now * 0.06) * 0.06;
  }

  // Telefone do console vibrando na Sala das Máquinas
  if (state.phoneRinging && state.chapter === 4) {
    consolePhoneAnchor.position.x = 0.45 + Math.sin(now * 0.09) * 0.015;
  } else {
    consolePhoneAnchor.position.x = 0.45;
  }

  // Tremor leve + câmera
  if (state.cameraShake > 0) state.cameraShake = Math.max(0, state.cameraShake - dt * 0.9);
  const sx = (Math.random() - 0.5) * state.cameraShake * 0.08;
  const sy = (Math.random() - 0.5) * state.cameraShake * 0.08;
  camera.position.set(player.pos.x + sx, player.pos.y + sy, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

  // Bateria lenta para nunca frustrar explorando as 4 salas
  if (state.flashlightOn) {
    state.battery = Math.max(12, state.battery - dt * 0.35);
  }
  const bars = ui.batteryBars.querySelectorAll('.bar');
  const lit = state.battery > 66 ? 3 : state.battery > 33 ? 2 : 1;
  bars.forEach((b, i) => b.classList.toggle('on', i < lit));
  ui.batteryBars.classList.toggle('low', state.battery <= 25);

  if (figure.visible) {
    figure.lookAt(player.pos.x, 0, player.pos.z);
  }

  // Frequência 18.98 Hz entra APENAS nos momentos de medo!
  let dreadIntensity = 0.0;
  if (figure.visible && isFigureInCenterView()) {
    const dist = figure.position.distanceTo(player.pos);
    dreadIntensity = Math.max(0.45, Math.min(1.0, (9.0 - dist) / 6.5));
  } else if (state.chapter === 4 && player.pos.z < -30.5) {
    dreadIntensity = 0.85;
  }
  audio.setDreadFrequency(dreadIntensity);

  // Mini osciloscópio
  if (ui.hzScope) {
    const sc = ui.hzScope.getContext('2d');
    sc.fillStyle = 'rgba(6, 9, 8, 0.92)';
    sc.fillRect(0, 0, 84, 22);
    sc.strokeStyle = dreadIntensity > 0.35 ? '#d43f36' : '#5cd673';
    sc.lineWidth = 2;
    sc.beginPath();
    const amp = 1.4 + dreadIntensity * 7.8;
    for (let x = 0; x < 84; x += 2) {
      const y = 11 + Math.sin(x * 0.25 + now * (0.008 + dreadIntensity * 0.025)) * amp;
      if (x === 0) sc.moveTo(x, y);
      else sc.lineTo(x, y);
    }
    sc.stroke();
  }

  // Nome da sala atual + Hz
  state.displayHz += (state.targetHz - state.displayHz) * Math.min(1, dt * 3);
  const currentRoom = getRoomLabel(player.pos.z, player.pos.x);
  ui.roomName.innerHTML = `${currentRoom} • <span id="hud-hz">${state.displayHz.toFixed(2)}</span> Hz`;

  if (state.subtitleTimer > 0) {
    state.subtitleTimer -= dt;
    if (state.subtitleTimer <= 0) ui.subtitleBox.classList.add('hidden');
  }
  if (state.toastTimer > 0) {
    state.toastTimer -= dt;
    if (state.toastTimer <= 0) ui.toast.classList.add('hidden');
  }

  updateCompassAndBeacon(now);
  updateTarget();
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
