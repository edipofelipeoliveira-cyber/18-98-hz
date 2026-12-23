import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ======================================================
// 1. UI & ESTADO GERAL (VERTICAL 9:16 • HISTÓRIA 6 PASSOS)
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
  puppetSpeaker: $('puppet-speaker'),
  puppetText: $('puppet-text'),
  puppetNextHint: $('puppet-next-hint'),
  briefingScreen: $('briefing-screen'),
  enterAnexoBtn: $('enter-anexo-btn'),
  hud: $('hud'),
  docModal: $('doc-modal'),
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
  hz: $('hud-hz'),
  battery: $('hud-battery'),
  batteryBars: $('battery-bars'),
  fuseIcons: $('fuse-icons'),
  hzScope: $('hz-scope'),
  fuses: $('hud-fuses'),
  crosshair: $('crosshair'),
  promptPill: $('prompt-pill'),
  subtitleBox: $('subtitle-box'),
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

const state = {
  // title | home_approach | home_call | briefing | playing | reading | notes | choice | ending
  mode: 'title',
  step: 1, // 1=caderno, 2=telefone, 3=medidor, 4=exaustor, 5=fusivel1/painel/fusivel2, 6=painel2/climax
  elapsed: 0,
  homeTimer: 0,
  phoneRinging: false,
  phoneStep: 0, // 0=aguardando caderno, 1=tocando Henrique, 2=atendido, 3=tocando estática (pós fusível 1), 4=encerrado
  fanOn: true,
  lampOn: true,
  doorLocked: true,
  flashlightOn: false,
  battery: 100,
  fusesCollected: 0,
  fusesInstalled: 0,
  targetHz: 18.98,
  displayHz: 18.98,
  tension: 0.2,
  figureStage: 0,
  figurePendingStage: 0,
  lastStepTime: 0,
  act4Timer: 0,
  subtitleTimer: 0,
  toastTimer: 0,
  flashTimer: 0,
  cameraShake: 0,
  activeTarget: null,
  audioEnabled: false,
  unlockedNotes: [],
  onDocClose: null,
};

function setStepObjective(stepNum, text) {
  state.step = stepNum;
  ui.objectiveStep.textContent = `PASSO ${stepNum}/6`;
  ui.objective.textContent = text;
}

function addCaseNote(title, body) {
  if (state.unlockedNotes.some((n) => n.title === title)) return;
  state.unlockedNotes.push({ title, body });
}

function showSubtitle(speaker, text, duration = 6.4) {
  ui.subtitleSpeaker.textContent = speaker;
  ui.subtitleText.textContent = text;
  ui.subtitleBox.classList.remove('hidden');
  state.subtitleTimer = duration;
  if (audio.initialized) audio.playWordBlip(speaker.includes('LUCAS') ? 'player' : 'supervisor');
}

function showToast(text, duration = 2.6) {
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
  audio.playClick(680);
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
    d[i + 3] = Math.random() < 0.28 ? 48 + intensity * 85 : 10;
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

    // Chuva contínua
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

    // Ressonância 18.98 Hz (harmônicos audíveis + eco)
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

    // Música 10-bit sombria afinada nos múltiplos de 18.98 Hz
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

    const melody = [
      151.84, 0, 180.57, 0, 160.86, 0, 0, 151.84,
      214.73, 0, 202.68, 0, 151.84, 0, 143.31, 0,
    ];
    const bass = [
      75.92, 0, 0, 0, 75.92, 0, 56.94, 0,
      71.66, 0, 0, 0, 56.94, 0, 0, 0,
    ];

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

  playLockClank() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.18);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.24);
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

const camera = new THREE.PerspectiveCamera(72, 9 / 16, 0.08, 28);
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

const texWallAnexo = loadPS1Tex('./assets/textures_ps1/wall_anexo4.png', 2, 1);
const texWallBlue = loadPS1Tex('./assets/textures_ps1/wall_corridor_blue.png', 2, 1);
const texFloor = loadPS1Tex('./assets/textures_ps1/floor_tiles.png', 3, 3);
const texCeil = loadPS1Tex('./assets/textures_ps1/ceiling_tiles.png', 3, 3);
const texWood = loadPS1Tex('./assets/textures_ps1/wood_desk.png');
const texDark = loadPS1Tex('./assets/textures_ps1/dark_pillar.png');
const texPhone = loadPS1Tex('./assets/textures_ps1/phone_panel.png');
const texWindow = loadPS1Tex('./assets/textures_ps1/window_rain.png');
const texDoor = loadPS1Tex('./assets/textures_ps1/door_old.png');
const texLamp = loadPS1Tex('./assets/textures_ps1/lamp_shade.png');
const texVent = loadPS1Tex('./assets/textures_ps1/vent_grille.png');
const texRed = loadPS1Tex('./assets/textures_ps1/red_panel.png');
const texNote = loadPS1Tex('./assets/textures_ps1/note_daniel.png');

const meterCanvas = document.createElement('canvas');
meterCanvas.width = 128;
meterCanvas.height = 64;
const meterCtx = meterCanvas.getContext('2d');
const meterTex = new THREE.CanvasTexture(meterCanvas);
meterTex.magFilter = THREE.NearestFilter;
meterTex.minFilter = THREE.NearestFilter;

function updateMeterTexture(hzValue, alert = false) {
  meterCtx.fillStyle = '#070c08';
  meterCtx.fillRect(0, 0, 128, 64);
  meterCtx.strokeStyle = alert ? '#d43f36' : '#4f8f53';
  meterCtx.lineWidth = 3;
  meterCtx.strokeRect(2, 2, 124, 60);
  meterCtx.fillStyle = alert ? '#ff6759' : '#7ef284';
  meterCtx.font = 'bold 26px monospace';
  meterCtx.textAlign = 'center';
  meterCtx.fillText(`${hzValue.toFixed(2)}`, 64, 34);
  meterCtx.font = '12px monospace';
  meterCtx.fillText(alert ? 'ALERTA Hz' : 'SENSOR Hz', 64, 52);
  meterTex.needsUpdate = true;
}
updateMeterTexture(18.98, false);

// ======================================================
// 5. CENA A: CASA DE LUCAS (PRÓLOGO 3D — 01:48)
// ======================================================
const homeScene = new THREE.Scene();
homeScene.background = new THREE.Color(0x04060a);
homeScene.fog = new THREE.Fog(0x04060a, 1.8, 7.2);

homeScene.add(new THREE.AmbientLight(0x28354a, 0.55));
const homeLampLight = new THREE.PointLight(0xffc966, 3.2, 6.8, 1.5);
homeLampLight.position.set(0.65, 1.25, -1.55);
homeScene.add(homeLampLight);
const homeWindowLight = new THREE.PointLight(0x4b74a8, 1.4, 6.0, 1.6);
homeWindowLight.position.set(-1.6, 1.7, -1.8);
homeScene.add(homeWindowLight);

const mHomeWall = new THREE.MeshStandardMaterial({ map: texWallBlue, roughness: 1, metalness: 0 });
const mHomeFloor = new THREE.MeshStandardMaterial({ map: texWood, roughness: 1, metalness: 0 });
const mHomeCeil = new THREE.MeshStandardMaterial({ map: texCeil, roughness: 1, metalness: 0 });
const mHomeWood = new THREE.MeshStandardMaterial({ map: texWood, roughness: 1, metalness: 0 });
const mHomeDark = new THREE.MeshStandardMaterial({ map: texDark, roughness: 1, metalness: 0 });
const mHomePhone = new THREE.MeshStandardMaterial({ map: texPhone, roughness: 1, metalness: 0 });

const hFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), mHomeFloor);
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

const nightStand = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.72, 0.56), mHomeWood);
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

const homePhoneGroup = new THREE.Group();
const hPhoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.24), mHomePhone);
hPhoneBody.position.y = 0.06;
const hHandset = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.085), mHomeDark);
hHandset.position.set(0, 0.145, -0.03);
homePhoneGroup.add(hPhoneBody, hHandset);
homePhoneGroup.position.set(0.28, 0.72, -1.62);
homeScene.add(homePhoneGroup);

// ======================================================
// 6. CENA B: ANEXO 4 (COM CADERNO DE DANIEL + FAROL GUIA)
// ======================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050606);
scene.fog = new THREE.Fog(0x060706, 2.0, 8.6);

const player = {
  pos: new THREE.Vector3(0, 1.52, 2.05),
  yaw: 0,
  pitch: -0.08,
};

const matWall = new THREE.MeshStandardMaterial({ map: texWallAnexo, roughness: 1, metalness: 0 });
const matFloor = new THREE.MeshStandardMaterial({ map: texFloor, roughness: 1, metalness: 0 });
const matCeiling = new THREE.MeshStandardMaterial({ map: texCeil, roughness: 1, metalness: 0 });
const matWood = new THREE.MeshStandardMaterial({ map: texWood, roughness: 1, metalness: 0 });
const matMetal = new THREE.MeshStandardMaterial({ color: 0x676e68, roughness: 0.9, metalness: 0.2 });
const matDark = new THREE.MeshStandardMaterial({ map: texDark, roughness: 1, metalness: 0 });
const matPhone = new THREE.MeshStandardMaterial({ map: texPhone, roughness: 1, metalness: 0 });
const matLampShade = new THREE.MeshBasicMaterial({ map: texLamp, side: THREE.DoubleSide });

const ambient = new THREE.AmbientLight(0x2d332f, 0.48);
scene.add(ambient);

const lampLight = new THREE.PointLight(0xffcb66, 3.6, 8.5, 1.6);
lampLight.position.set(-0.95, 1.32, -2.0);
scene.add(lampLight);

const emergencyLight = new THREE.PointLight(0x70c778, 0.0, 7.5, 1.8);
emergencyLight.position.set(2.35, 1.65, -0.35);
scene.add(emergencyLight);

// Luz guia sutil que ilumina o objeto do PASSO ATUAL (impede o jogador de se perder no escuro!)
const beaconLight = new THREE.PointLight(0x7be3ff, 1.8, 2.8, 1.6);
scene.add(beaconLight);

const flashlight = new THREE.SpotLight(0xfff1cc, 0, 10, Math.PI / 5.0, 0.55, 1.4);
flashlight.position.set(0.14, -0.08, 0);
flashlight.target.position.set(0, -0.05, -3);
camera.add(flashlight);
camera.add(flashlight.target);

const playerHandGroup = new THREE.Group();
const sleeveMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.12, 0.12, 0.36),
  new THREE.MeshStandardMaterial({ color: 0x1e2836, roughness: 1, metalness: 0 })
);
sleeveMesh.position.set(0.28, -0.28, -0.34);
const torchBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.032, 0.038, 0.2, 6),
  new THREE.MeshStandardMaterial({ color: 0x222424, roughness: 0.9, metalness: 0.2 })
);
torchBody.rotation.x = Math.PI / 2;
torchBody.position.set(0.28, -0.24, -0.5);
playerHandGroup.add(sleeveMesh, torchBody);
camera.add(playerHandGroup);
scene.add(camera);

const ROOM = { w: 6.2, h: 3.0, d: 6.2 };
const interactables = [];
const worldTargets = {};

function registerInteractable(obj, label, id, distance = 3.2) {
  obj.userData.interactId = id;
  obj.userData.label = label;
  obj.userData.maxDist = distance;
  interactables.push(obj);
  worldTargets[id] = obj;
}

const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.d), matFloor);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.d), matCeiling);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.y = ROOM.h;
scene.add(ceiling);

const wallGeo = new THREE.PlaneGeometry(ROOM.w, ROOM.h);
const backWall = new THREE.Mesh(wallGeo, matWall);
backWall.position.set(0, ROOM.h / 2, -ROOM.d / 2);
scene.add(backWall);

const frontWall = new THREE.Mesh(wallGeo, matWall);
frontWall.rotation.y = Math.PI;
frontWall.position.set(0, ROOM.h / 2, ROOM.d / 2);
scene.add(frontWall);

const leftWall = new THREE.Mesh(wallGeo, matWall);
leftWall.rotation.y = Math.PI / 2;
leftWall.position.set(-ROOM.w / 2, ROOM.h / 2, 0);
scene.add(leftWall);

const rightWall = new THREE.Mesh(wallGeo, matWall);
rightWall.rotation.y = -Math.PI / 2;
rightWall.position.set(ROOM.w / 2, ROOM.h / 2, 0);
scene.add(rightWall);

// Mesa principal
const deskGroup = new THREE.Group();
const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.9), matWood);
deskTop.position.set(0, 0.82, 0);
deskGroup.add(deskTop);
[[-1.08, -0.35], [1.08, -0.35], [-1.08, 0.35], [1.08, 0.35]].forEach(([x, z]) => {
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.82, 0.1), matWood);
  leg.position.set(x, 0.41, z);
  deskGroup.add(leg);
});
deskGroup.position.set(-0.2, 0, -2.25);
scene.add(deskGroup);

// Caderno de Ocorrências de Daniel (PASSO 1!)
const notebookMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.32, 0.03, 0.4),
  new THREE.MeshBasicMaterial({ map: texNote })
);
notebookMesh.position.set(0.16, 0.89, -2.02);
notebookMesh.rotation.y = -0.18;
scene.add(notebookMesh);
registerInteractable(notebookMesh, 'LER CADERNO DE DANIEL', 'notebook', 3.4);

const lampGroup = new THREE.Group();
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.28, 6), matDark);
lampBase.position.y = 0.14;
const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.22, 8, 1, true), matLampShade);
lampShade.position.y = 0.36;
lampGroup.add(lampBase, lampShade);
lampGroup.position.set(-0.95, 0.87, -2.18);
scene.add(lampGroup);

const phoneGroup = new THREE.Group();
const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.26), matPhone);
phoneBody.position.y = 0.07;
const handset = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.09), matDark);
handset.position.set(0, 0.16, -0.04);
phoneGroup.add(phoneBody, handset);
phoneGroup.position.set(-0.42, 0.87, -2.18);
scene.add(phoneGroup);
registerInteractable(phoneBody, 'ATENDER TELEFONE', 'phone', 3.5);

// Haste metálica (Vic Tandy 1998)
const vice = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.16), matMetal);
vice.position.set(0.65, 0.92, -2.2);
scene.add(vice);
const foilBlade = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.82, 0.015), new THREE.MeshBasicMaterial({ color: 0xc8d0ca }));
foilBlade.geometry.translate(0, 0.41, 0);
foilBlade.position.set(0.65, 0.97, -2.2);
scene.add(foilBlade);

// Medidor Hz (PASSO 3)
const meterBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.08), matDark);
meterBox.position.set(0.65, 1.56, -3.05);
scene.add(meterBox);
const meterScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.27), new THREE.MeshBasicMaterial({ map: meterTex }));
meterScreen.position.set(0.65, 1.56, -3.005);
scene.add(meterScreen);
registerInteractable(meterScreen, 'LER MEDIDOR Hz', 'meter', 3.5);

// Exaustor (PASSO 4)
const fanFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 0.92), new THREE.MeshStandardMaterial({ map: texVent, roughness: 1 }));
fanFrame.position.set(-3.04, 1.95, -0.8);
scene.add(fanFrame);
const fanBlades = new THREE.Group();
for (let i = 0; i < 4; i++) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.12), matMetal);
  b.rotation.x = (i * Math.PI) / 2;
  b.position.y = Math.cos((i * Math.PI) / 2) * 0.19;
  b.position.z = Math.sin((i * Math.PI) / 2) * 0.19;
  fanBlades.add(b);
}
fanBlades.position.set(-2.96, 1.95, -0.8);
scene.add(fanBlades);

const fanSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.18), new THREE.MeshStandardMaterial({ map: texRed, roughness: 1 }));
fanSwitch.position.set(-3.04, 1.24, -0.8);
scene.add(fanSwitch);
registerInteractable(fanSwitch, 'DESLIGAR EXAUSTOR', 'fan', 3.3);

// Caixa de força (PASSOS 5 e 6)
const panelBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.65), matDark);
panelBox.position.set(3.02, 1.48, -0.35);
scene.add(panelBox);
const led1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xd94a3d }));
led1.position.set(2.93, 1.72, -0.48);
const led2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xd94a3d }));
led2.position.set(2.93, 1.72, -0.22);
scene.add(led1, led2);
registerInteractable(panelBox, 'CAIXA DE FORÇA', 'panel', 3.4);

// Estante + Fusível 1
const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.35, 0.45), matWood);
shelf.position.set(2.45, 0.675, 2.25);
scene.add(shelf);
const fuseMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
const fuse1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 6), fuseMat);
fuse1.rotation.z = Math.PI / 2;
fuse1.position.set(2.38, 1.42, 2.2);
fuse1.visible = false;
scene.add(fuse1);
registerInteractable(fuse1, 'PEGAR FUSÍVEL 1/2', 'fuse1', 3.4);

// Caixote + Fusível 2 (e página arrancada de Daniel!)
const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.55), matWood);
crate.position.set(-2.35, 0.24, 1.75);
scene.add(crate);
const fuse2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 6), fuseMat);
fuse2.rotation.z = Math.PI / 2;
fuse2.position.set(-2.35, 0.55, 1.75);
fuse2.visible = false;
scene.add(fuse2);
registerInteractable(fuse2, 'PEGAR FUSÍVEL 2/2 + NOTA', 'fuse2', 3.4);

const winMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.25), new THREE.MeshBasicMaterial({ map: texWindow }));
winMesh.position.set(-1.95, 1.72, -3.07);
scene.add(winMesh);

const doorMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 2.15), new THREE.MeshStandardMaterial({ map: texDoor, roughness: 1, metalness: 0 }));
doorMesh.rotation.y = Math.PI;
doorMesh.position.set(0.0, 1.075, 3.07);
scene.add(doorMesh);
registerInteractable(doorMesh, 'PORTA ELÉTRICA', 'door', 3.0);

// ======================================================
// 7. A PRESENÇA (MODELO 3D CC0 DO GITHUB)
// ======================================================
const figure = new THREE.Group();
figure.visible = false;
scene.add(figure);

const gltfLoader = new GLTFLoader();
gltfLoader.load(
  './assets/models/figura_periferica_official.glb',
  (gltf) => {
    const model = gltf.scene;
    model.traverse((node) => {
      if (node.isMesh && node.material) {
        if (node.material.map) {
          node.material.map.magFilter = THREE.NearestFilter;
          node.material.map.minFilter = THREE.NearestFilter;
        }
        node.material.roughness = 1;
        node.material.metalness = 0;
        node.material.flatShading = true;
      }
    });
    model.rotation.y = Math.PI;
    figure.add(model);
  },
  undefined,
  () => {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.95, 0.2), matDark);
    body.position.y = 0.98;
    figure.add(body);
  }
);

function applyFigureStage(stage) {
  state.figureStage = stage;
  state.figurePendingStage = 0;
  if (stage === 0) {
    figure.visible = false;
    return;
  }
  figure.visible = true;
  if (stage === 1) figure.position.set(-2.35, 0, -2.35);
  else if (stage === 2) figure.position.set(0.25, 0, 2.38);
  else if (stage === 3) figure.position.set(-1.38, 0, -1.62);
}

function placeFigureStage(stage, forceNow = false) {
  if (forceNow || !figure.visible || stage === 0) {
    applyFigureStage(stage);
    return;
  }
  state.figurePendingStage = stage;
}

const figDir = new THREE.Vector3();
const camDir = new THREE.Vector3();
function isFigureInCenterView() {
  if (!figure.visible) return false;
  camera.getWorldDirection(camDir);
  figDir.copy(figure.position).add(new THREE.Vector3(0, 1.5, 0)).sub(camera.position).normalize();
  return camDir.dot(figDir) > 0.6;
}

// ======================================================
// 8. BÚSSOLA DIRECIONAL + FAROL GUIA (ZERO CONFUSÃO!)
// ======================================================
const targetWorldPos = new THREE.Vector3();
function getCurrentGoalObject() {
  if (state.step === 1) return worldTargets.notebook;
  if (state.step === 2) return worldTargets.phone;
  if (state.step === 3) return worldTargets.meter;
  if (state.step === 4) return worldTargets.fan;
  if (state.step === 5) {
    if (state.fusesCollected > state.fusesInstalled) return worldTargets.panel;
    if (fuse1.visible) return worldTargets.fuse1;
    if (fuse2.visible) return worldTargets.fuse2;
    return worldTargets.panel;
  }
  return worldTargets.panel;
}

function updateCompassAndBeacon(now) {
  const goal = getCurrentGoalObject();
  if (!goal) {
    beaconLight.intensity = 0;
    return;
  }
  goal.getWorldPosition(targetWorldPos);

  // Farol guia suave sobre o objeto do passo atual
  beaconLight.position.set(targetWorldPos.x, targetWorldPos.y + 0.35, targetWorldPos.z + (targetWorldPos.z < 0 ? 0.35 : -0.35));
  beaconLight.intensity = 1.4 + Math.sin(now * 0.005) * 0.55;

  // Calcula ângulo horizontal relativo à direção que o jogador está olhando
  const dx = targetWorldPos.x - player.pos.x;
  const dz = targetWorldPos.z - player.pos.z;
  const dist = Math.hypot(dx, dz);
  const targetAngle = Math.atan2(-dx, -dz); // compatível com player.yaw
  let diff = targetAngle - player.yaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;

  let label = '';
  if (Math.abs(diff) < 0.38) {
    label = `▲ À FRENTE (${dist.toFixed(1)}m)`;
  } else if (Math.abs(diff) > 2.35) {
    label = `↻ ATRÁS DE VOCÊ (${dist.toFixed(1)}m)`;
  } else if (diff > 0) {
    label = `◀ VIRE À ESQUERDA (${dist.toFixed(1)}m)`;
  } else {
    label = `▶ VIRE À DIREITA (${dist.toFixed(1)}m)`;
  }
  ui.directionGuide.textContent = label;
}

// ======================================================
// 9. PRÓLOGO EM CASA: CONVERSA LUCAS × SR. HENRIQUE
// ======================================================
const homeCallLines = [
  { who: 'supervisor', speaker: 'SR. HENRIQUE — DIRETOR', text: 'Lucas, desculpa ligar quase duas da manhã. Tivemos uma emergência no Bloco C.' },
  { who: 'player', speaker: 'VOCÊ (LUCAS)', text: 'O que aconteceu lá?' },
  { who: 'supervisor', speaker: 'SR. HENRIQUE — DIRETOR', text: 'O vigia Daniel se trancou no Anexo 4 e sumiu do rádio. Antes de cair, disse que o exaustor novo fazia tudo vibrar e que havia "alguém atrás dele na estática".' },
  { who: 'player', speaker: 'VOCÊ (LUCAS)', text: 'Vibração e vultos no canto do olho... parece o caso de ressonância de Coventry.' },
  { who: 'supervisor', speaker: 'SR. HENRIQUE — DIRETOR', text: 'Por isso te liguei. Você é o único técnico de acústica disponível. Vai ao Anexo 4, lê o caderno que o Daniel deixou na mesa, mede a frequência e desliga o exaustor.' },
  { who: 'supervisor', speaker: 'SR. HENRIQUE — DIRETOR', text: 'Quando ler o caderno lá dentro, eu ligo no telefone da sala pra confirmar o relatório.' },
];

let callIndex = 0;
let typingWords = [];
let typedCount = 0;
let typeInterval = null;
let waitingForAdvance = false;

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

  hHandset.position.set(0, 0.145, -0.03);
  hHandset.rotation.set(0, 0, 0);

  audio.setRainVolume(0.24);
  audio.start10BitHorrorMusic(0.16);
  audio.setDreadFrequency(0.0);
  audio.startRingLoop();
}

function answerHomePhone() {
  if (state.mode !== 'home_approach') return;
  state.mode = 'home_call';
  state.phoneRinging = false;
  audio.stopRingLoop();
  audio.playClick(760);

  hHandset.position.set(-0.08, 0.08, 0.14);
  hHandset.rotation.y = 0.55;

  ui.homeAnswerDock.classList.add('hidden');
  ui.puppetDialogue.classList.remove('hidden');
  callIndex = 0;
  playCallLine(callIndex);
}

function playCallLine(idx) {
  if (typeInterval) clearInterval(typeInterval);
  const line = homeCallLines[idx];
  ui.puppetSpeaker.textContent = line.speaker;
  ui.puppetDialogue.classList.toggle('player-turn', line.who === 'player');
  ui.puppetText.textContent = '';
  ui.puppetNextHint.classList.add('hidden');
  waitingForAdvance = false;

  typingWords = line.text.split(' ');
  typedCount = 0;

  typeInterval = setInterval(() => {
    if (typedCount < typingWords.length) {
      ui.puppetText.textContent += (typedCount > 0 ? ' ' : '') + typingWords[typedCount];
      audio.playWordBlip(line.who);
      typedCount++;
    } else {
      clearInterval(typeInterval);
      typeInterval = null;
      waitingForAdvance = true;
      ui.puppetNextHint.classList.remove('hidden');
    }
  }, 150);
}

function advanceHomeCall() {
  if (state.mode !== 'home_call') return;
  if (!waitingForAdvance) {
    if (typeInterval) clearInterval(typeInterval);
    typeInterval = null;
    ui.puppetText.textContent = homeCallLines[callIndex].text;
    waitingForAdvance = true;
    ui.puppetNextHint.classList.remove('hidden');
    return;
  }

  callIndex++;
  if (callIndex < homeCallLines.length) {
    playCallLine(callIndex);
  } else {
    state.mode = 'briefing';
    ui.homeHud.classList.add('hidden');
    ui.briefingScreen.classList.remove('hidden');
    audio.playAntigravityNotify();
    audio.setMusicVolume(0.08);
  }
}

ui.answerHomePhoneBtn.addEventListener('click', answerHomePhone);
ui.puppetDialogue.addEventListener('click', advanceHomeCall);

// ======================================================
// 10. CONTROLES (1 MÃO + PC)
// ======================================================
const keys = {};
let lookDragging = false;
let lookTouchId = null;
let lastLookX = 0;
let lastLookY = 0;
const moveStick = { x: 0, y: 0, activeId: null, originX: 0, originY: 0 };

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (state.mode === 'home_call' && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE')) {
    advanceHomeCall();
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
// 11. INTERAÇÕES DOS 6 PASSOS GUIADOS (HISTÓRIA FECHADA!)
// ======================================================
const raycaster = new THREE.Raycaster();
const centerNDC = new THREE.Vector2(0, 0);

function updateTarget() {
  raycaster.setFromCamera(centerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  let best = null;
  for (const h of hits) {
    if (!h.object.visible) continue;
    if (h.distance <= (h.object.userData.maxDist || 3.2)) {
      best = h.object;
      break;
    }
  }
  state.activeTarget = best;
  if (best && state.mode === 'playing') {
    let label = best.userData.label;
    if (best.userData.interactId === 'fan') {
      label = state.fanOn ? 'DESLIGAR EXAUSTOR' : 'EXAUSTOR (DESLIGADO)';
    } else if (best.userData.interactId === 'phone') {
      label = state.phoneRinging ? 'ATENDER TELEFONE' : 'TELEFONE (MUDO)';
    } else if (best.userData.interactId === 'panel') {
      label =
        state.fusesCollected > state.fusesInstalled
          ? `INSTALAR FUSÍVEL (${state.fusesInstalled + 1}/2)`
          : `CAIXA DE FORÇA (${state.fusesInstalled}/2)`;
    } else if (best.userData.interactId === 'door') {
      label = state.doorLocked ? 'PORTA (TRAVA ELÉTRICA)' : 'PORTA (DESTRAVADA)';
    }
    ui.promptPill.textContent = label;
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
  flashlight.intensity = state.flashlightOn ? 4.5 : 0;
  audio.playClick(state.flashlightOn ? 780 : 480);
}

function interact() {
  const t = state.activeTarget;
  if (!t) return;
  const id = t.userData.interactId;

  // PASSO 1: CADERNO DE OCORRÊNCIAS DE DANIEL
  if (id === 'notebook') {
    const content =
      '00:40 — O ar está pesado no Anexo 4.\n\n' +
      'A haste de metal na bancada começou a vibrar sozinha. Toda vez que a estática do rádio sobe, parece que alguém dá um passo atrás de mim.\n\n' +
      'Travei a porta elétrica por dentro. Se o exaustor estiver causando isso, quem vier depois precisa medir a frequência antes de desligar.';
    addCaseNote('Caderno de Daniel (00:40)', 'Haste vibrando sozinha + passos na estática. Daniel travou a porta elétrica por dentro.');
    openDocument('ANEXO 4 • 00:40', 'CADERNO DE DANIEL', content, () => {
      if (state.step === 1) {
        state.phoneStep = 1;
        state.phoneRinging = true;
        audio.startRingLoop();
        setStepObjective(2, 'ATENDA O TELEFONE NA MESA (SR. HENRIQUE)');
        showSubtitle('LUCAS', 'A haste está vibrando mesmo... O telefone tocou, deve ser o Sr. Henrique.', 5.5);
      }
    });
    return;
  }

  // PASSO 2 (e ligação sinistra no Passo 5): TELEFONE DO ANEXO 4
  if (id === 'phone') {
    if (state.phoneStep === 1 && state.phoneRinging) {
      state.phoneRinging = false;
      state.phoneStep = 2;
      audio.stopRingLoop();
      audio.playClick(700);
      handset.position.set(0, 0.08, 0.14);
      handset.rotation.y = 0.4;
      addCaseNote('Ligação no Anexo 4', 'Sr. Henrique pediu para ler o número exato no medidor da parede antes de desligar o exaustor.');
      showSubtitle(
        'SR. HENRIQUE',
        '"Lucas, chegou? Confere o medidor na parede atrás da mesa antes de desligar o exaustor. Preciso do número exato."',
        6.8
      );
      setStepObjective(3, 'LEIA O MEDIDOR DE Hz NA PAREDE');
    } else if (state.phoneStep === 3 && state.phoneRinging) {
      state.phoneRinging = false;
      state.phoneStep = 4;
      audio.stopRingLoop();
      audio.playStinger();
      triggerFlash(0.42);
      state.cameraShake = 0.22;
      addCaseNote('Ligação Sem Origem', 'Uma voz no meio da estática disse: "Você não deveria ter desligado o ventilador."');
      showSubtitle('ESTÁTICA NA LINHA', '"...você não deveria ter desligado o ventilador. A sala agora está copiando você."', 6.2);
    } else {
      audio.playClick(320);
      showSubtitle('TELEFONE', 'Só estática baixa e um chiado contínuo do outro lado.', 3.4);
    }
    return;
  }

  // PASSO 3: MEDIDOR DE FREQUÊNCIA (18.98 Hz)
  if (id === 'meter') {
    audio.playClick(820);
    if (state.step <= 3) {
      addCaseNote('Leitura Acústica: 18.98 Hz', 'Mesma frequência de ressonância do globo ocular humano (caso Coventry 1998).');
      showSubtitle(
        'LUCAS',
        '18.98 Hz exatos — ressonância ocular! Isso explica os vultos. Vou desligar o exaustor na parede esquerda.',
        6.5
      );
      setStepObjective(4, 'DESLIGUE O EXAUSTOR NA PAREDE ESQUERDA');
    } else if (state.step >= 6) {
      showSubtitle('LUCAS', '0.00 Hz — silêncio absoluto. Mas a haste continua tremendo...', 4.5);
    } else {
      showSubtitle('LUCAS', `O medidor ainda oscila em ${state.targetHz.toFixed(2)} Hz mesmo sem ventilação.`, 4.5);
    }
    return;
  }

  // PASSO 4: EXAUSTOR (A VIRADA — TRAVA A PORTA ELÉTRICA!)
  if (id === 'fan') {
    if (state.step < 3) {
      audio.playClick(280);
      showSubtitle('LUCAS', 'Preciso primeiro ler o caderno de Daniel e conferir o medidor antes de mexer no exaustor.', 4.5);
      return;
    }
    if (state.fanOn) {
      state.fanOn = false;
      state.lampOn = false;
      state.doorLocked = true;
      state.tension = 0.56;
      state.targetHz = 0.0;
      audio.playClick(220);
      audio.playLockClank();
      triggerFlash(0.38);

      // Lanterna liga sozinha para não deixar no breu
      state.flashlightOn = true;
      flashlight.intensity = 4.5;
      fuse1.visible = true;
      fuse2.visible = true;

      // Iluminação muda de amarelo quente para azul frio!
      ambient.color.setHex(0x1f2d42);
      ambient.intensity = 0.38;
      scene.fog.color.setHex(0x05080f);
      placeFigureStage(1, true);

      addCaseNote('Queda de Energia', 'Desligar o exaustor derrubou o disjuntor e travou a porta elétrica. Preciso de 2 fusíveis para sair.');
      showToast('DISJUNTOR CAIU — PORTA TRAVADA');
      showSubtitle(
        'LUCAS',
        'Merda! A queda de energia travou a porta elétrica! Preciso achar 2 fusíveis aqui na sala e religar a caixa de força.',
        6.8
      );
      setStepObjective(5, 'PEGUE O FUSÍVEL 1/2 (SIGA A SETA)');
    } else {
      audio.playClick(260);
      showSubtitle('LUCAS', 'O exaustor já está desligado e o disjuntor desarmou. Preciso dos 2 fusíveis.', 4.2);
    }
    return;
  }

  // PASSO 5a: FUSÍVEL 1 (ESTANTE)
  if (id === 'fuse1') {
    t.visible = false;
    state.fusesCollected += 1;
    audio.playClick(920);
    addCaseNote('Crachá de Daniel', 'Encontrei o crachá do vigia Daniel caído ao lado do 1º fusível na estante.');
    showToast('FUSÍVEL 1/2 COLETADO');
    showSubtitle('LUCAS', 'Achei o primeiro fusível... e o crachá do Daniel estava caído aqui. Vou encaixar na caixa de força.', 5.6);
    setStepObjective(5, 'INSTALE O FUSÍVEL NA CAIXA DE FORÇA');
    return;
  }

  // PASSO 5b: FUSÍVEL 2 + PÁGINA ARRANCADA DE DANIEL (CAIXOTE)
  if (id === 'fuse2') {
    t.visible = false;
    state.fusesCollected += 1;
    audio.playClick(940);
    const tornPage =
      '01:12 — Desliguei o exaustor.\n\n' +
      'A vibração não parou. No silêncio, a estática desta sala devolve cada movimento meu com 1 segundo de atraso.\n\n' +
      'Não existe nenhum invasor lá fora. A figura já está aqui dentro comigo.';
    addCaseNote('Página Arrancada (01:12)', 'Daniel descobriu que a sala devolve os movimentos com 1s de atraso — não há invasor lá fora.');
    openDocument('PÁGINA ARRANCADA • 01:12', 'ÚLTIMA ANOTAÇÃO DE DANIEL', tornPage, () => {
      showToast('FUSÍVEL 2/2 COLETADO');
      setStepObjective(6, 'INSTALE O 2º FUSÍVEL PARA DESTRAVAR A PORTA');
      showSubtitle('LUCAS', 'Último fusível na mão. Só encaixar na caixa de força para destravar a porta!', 5.2);
    });
    return;
  }

  // PASSOS 5 & 6: CAIXA DE FORÇA
  if (id === 'panel') {
    if (state.fusesCollected > state.fusesInstalled) {
      state.fusesInstalled += 1;
      audio.playClick(1040);
      triggerFlash(0.3);

      if (state.fusesInstalled === 1) {
        led1.material.color.setHex(0x5dd36a);
        emergencyLight.intensity = 1.5;
        state.targetHz = 19.04;
        state.tension = 0.74;
        updateMeterTexture(state.targetHz, true);
        placeFigureStage(2);
        audio.playFootstep(-0.8);

        // Telefone toca com a ligação sinistra da estática!
        state.phoneStep = 3;
        state.phoneRinging = true;
        audio.startRingLoop();

        showToast('FUSÍVEL 1/2 INSTALADO');
        showSubtitle('LUCAS', 'Metade da energia voltou... ouvi passos na estática! Preciso do 2º fusível no caixote.', 6.0);
        setStepObjective(5, 'PEGUE O FUSÍVEL 2/2 NO CAIXOTE (SIGA A SETA)');
      } else {
        // PASSO 6 CONCLUÍDO -> CLÍMAX!
        led2.material.color.setHex(0x5dd36a);
        emergencyLight.intensity = 2.8;
        state.doorLocked = false;
        state.step = 6;
        state.act4Timer = 0;
        state.targetHz = 0.0;
        state.tension = 0.94;
        state.lampOn = true;
        lampLight.color.setHex(0x88aadd);
        updateMeterTexture(0.0, true);
        placeFigureStage(3, true);
        audio.playLockClank();
        audio.playStinger();
        triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 150);

        showToast('PORTA DESTRAVADA — 0.00 Hz');
        showSubtitle(
          'ÚLTIMA LIGAÇÃO (SUA PRÓPRIA VOZ)',
          '"Não atende. Não importa o que você escute. Não atende."',
          5.0
        );
        setStepObjective(6, 'PORTA DESTRAVADA — TOME SUA DECISÃO');
      }
    } else {
      audio.playClick(300);
      showSubtitle('LUCAS', `A caixa de força precisa dos fusíveis (${state.fusesInstalled}/2). Siga a seta guia no topo.`, 4.0);
    }
    return;
  }

  // PORTA ELÉTRICA
  if (id === 'door') {
    if (state.doorLocked) {
      audio.playLockClank();
      showSubtitle('LUCAS', 'A trava elétrica está fechada. Preciso restaurar os 2 fusíveis na caixa de força.', 4.0);
    } else {
      openChoice();
    }
  }
}

function openChoice() {
  state.mode = 'choice';
  audio.stopRingLoop();
  ui.hud.classList.add('hidden');
  ui.choiceScreen.classList.remove('hidden');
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
      'Você religou o exaustor para afogar o silêncio com 18.98 Hz e escapou pela porta destravada. O caso foi arquivado como "falha de ventilação e privação sensorial". Daniel nunca apareceu — mas ao entregar seu crachá na portaria, o relógio da fita ainda marcava 01:48: o exato minuto em que você ainda estava em casa.';
    ui.endingMeta.textContent = 'Jogue novamente e escolha "Atender em 0.00 Hz" para descobrir o Final B.';
  } else {
    audio.setDreadFrequency(0.0);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 220);
    ui.endingTag.textContent = 'FINAL B — A VERDADE DO ANEXO 4';
    ui.endingTitle.textContent = 'SENSAÇÃO DE PRESENÇA';
    ui.endingText.textContent =
      'Você atendeu no silêncio absoluto. A estática cortou e a figura parou de tremer bem na sua frente. Do outro lado da linha havia apenas a sua própria voz repetida com 1 segundo de atraso. A porta abriu sozinha e a sala ficou vazia — mas na capa do Caderno de Ocorrências sobre a mesa, o nome escrito nunca foi Daniel. Sempre foi Lucas.';
    ui.endingMeta.textContent = 'Jogue novamente e escolha "Religar Exaustor" para ver o Final A.';
  }
}

// ======================================================
// 12. RESET & TRANSIÇÕES DE MENU
// ======================================================
function startAnexoGameplay() {
  state.mode = 'playing';
  state.step = 1;
  state.elapsed = 0;
  state.phoneRinging = false;
  state.phoneStep = 0;
  state.fanOn = true;
  state.lampOn = true;
  state.doorLocked = true;
  state.flashlightOn = false;
  state.battery = 100;
  state.fusesCollected = 0;
  state.fusesInstalled = 0;
  state.targetHz = 18.98;
  state.displayHz = 18.98;
  state.tension = 0.2;
  state.act4Timer = 0;
  state.cameraShake = 0;
  state.unlockedNotes = [];
  addCaseNote('Ligação de Sr. Henrique (01:48)', 'Daniel sumiu no Anexo 4 relatando vibração forte e vulto na estática. Ler caderno na mesa, medir Hz e desligar exaustor.');

  player.pos.set(0, 1.52, 2.05);
  player.yaw = 0;
  player.pitch = -0.08;
  playerHandGroup.visible = true;
  flashlight.intensity = 0;
  emergencyLight.intensity = 0;
  ambient.color.setHex(0x2d332f);
  ambient.intensity = 0.48;
  scene.fog.color.setHex(0x060706);
  lampLight.color.setHex(0xffcb66);
  lampLight.intensity = 3.6;
  led1.material.color.setHex(0xd94a3d);
  led2.material.color.setHex(0xd94a3d);
  fuse1.visible = false;
  fuse2.visible = false;
  handset.position.set(0, 0.16, -0.04);
  handset.rotation.y = 0;
  placeFigureStage(0, true);
  updateMeterTexture(18.98, false);

  setStepObjective(1, 'LEIA O CADERNO DE DANIEL NA MESA');
  ui.subtitleBox.classList.add('hidden');
  ui.toast.classList.add('hidden');
  ui.briefingScreen.classList.add('hidden');
  ui.endingScreen.classList.add('hidden');
  ui.hud.classList.remove('hidden');

  audio.setMusicVolume(0.0001);
  audio.setRainVolume(0.11);
  audio.setDreadFrequency(0.0);
  showSubtitle('LUCAS', 'Cheguei no Anexo 4. O caderno que o Daniel deixou está bem ali na mesa.', 5.5);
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
  startAnexoGameplay();
});

ui.choiceABtn.addEventListener('click', () => finishGame('A'));
ui.choiceBBtn.addEventListener('click', () => finishGame('B'));
ui.restartBtn.addEventListener('click', () => {
  triggerFlash(0.35);
  startAnexoGameplay();
});

// ======================================================
// 13. LOOP PRINCIPAL
// ======================================================
let lastTime = performance.now();
const forward = new THREE.Vector3();
const right = new THREE.Vector3();
const homeCamStart = new THREE.Vector3(-0.75, 1.38, 0.55);
const homeCamPhone = new THREE.Vector3(0.08, 1.24, -0.78);
const homeLookStart = new THREE.Vector3(-0.85, 1.15, -1.6);
const homeLookPhone = new THREE.Vector3(0.32, 0.84, -1.62);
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
    homeLampLight.intensity = 3.0 + Math.sin(now * 0.009) * 0.18;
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

  const speed = 2.5;
  forward.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  right.set(Math.cos(player.yaw), 0, -Math.sin(player.yaw));

  if (Math.hypot(moveX, moveY) > 0.05) {
    const len = Math.hypot(moveX, moveY);
    player.pos.addScaledVector(forward, (-moveY / Math.max(1, len)) * speed * dt);
    player.pos.addScaledVector(right, (moveX / Math.max(1, len)) * speed * dt);
    if (now - state.lastStepTime > 490) {
      state.lastStepTime = now;
      audio.playFootstep((Math.random() - 0.5) * 0.25);
    }
  }

  player.pos.x = Math.max(-2.55, Math.min(2.55, player.pos.x));
  player.pos.z = Math.max(-1.62, Math.min(2.55, player.pos.z));

  if (state.cameraShake > 0) state.cameraShake = Math.max(0, state.cameraShake - dt * 0.9);
  const sx = (Math.random() - 0.5) * state.cameraShake * 0.08;
  const sy = (Math.random() - 0.5) * state.cameraShake * 0.08;
  camera.position.set(player.pos.x + sx, player.pos.y + sy, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

  if (state.fanOn) {
    fanBlades.rotation.x += dt * 8.2;
    foilBlade.rotation.z = Math.sin(now * 0.058) * 0.06;
  } else if (state.step === 6 && !state.doorLocked) {
    foilBlade.rotation.z = Math.sin(now * 0.095) * 0.14;
  } else {
    foilBlade.rotation.z *= 0.92;
  }

  phoneGroup.position.x = state.phoneRinging ? -0.42 + Math.sin(now * 0.09) * 0.014 : -0.42;

  if (state.lampOn) {
    lampLight.intensity = !state.doorLocked ? 2.6 + Math.sin(now * 0.025) * 1.1 : 3.4 + Math.sin(now * 0.008) * 0.18;
  } else {
    lampLight.intensity = 0.0;
  }

  if (state.flashlightOn) {
    state.battery = Math.max(0, state.battery - dt * 1.5);
    if (state.battery === 0) {
      state.flashlightOn = false;
      flashlight.intensity = 0;
      audio.playClick(200);
    } else if (state.battery < 18) {
      flashlight.intensity = Math.random() > 0.25 ? 3.5 : 0.8;
    }
  }

  const bars = ui.batteryBars.querySelectorAll('.bar');
  const lit = state.battery > 66 ? 3 : state.battery > 33 ? 2 : state.battery > 0 ? 1 : 0;
  bars.forEach((b, i) => b.classList.toggle('on', i < lit));
  ui.batteryBars.classList.toggle('low', state.battery <= 25);

  const slots = ui.fuseIcons.querySelectorAll('.fuse-slot');
  slots.forEach((s, i) => {
    s.classList.toggle('installed', i < state.fusesInstalled);
    s.classList.toggle('collected', i >= state.fusesInstalled && i < state.fusesCollected);
  });

  if (state.figurePendingStage > 0 && !isFigureInCenterView()) {
    applyFigureStage(state.figurePendingStage);
  }
  if (figure.visible) {
    figure.lookAt(player.pos.x, 0, player.pos.z);
  }

  // Frequência 18.98 Hz entra APENAS nos momentos de medo!
  let dreadIntensity = 0.0;
  if (figure.visible && isFigureInCenterView()) {
    const dist = figure.position.distanceTo(player.pos);
    dreadIntensity = Math.max(0.45, Math.min(1.0, (4.4 - dist) / 2.6));
  } else if (state.step === 6 && !state.doorLocked) {
    dreadIntensity = 0.95;
  } else if (state.phoneRinging && state.phoneStep === 3) {
    dreadIntensity = 0.38;
  }
  audio.setDreadFrequency(dreadIntensity);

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

  state.displayHz += (state.targetHz - state.displayHz) * Math.min(1, dt * 4);
  ui.hz.textContent = state.displayHz.toFixed(2);

  if (state.step === 6 && !state.doorLocked) {
    state.act4Timer += dt;
    if (state.act4Timer >= 4.2) openChoice();
  }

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
