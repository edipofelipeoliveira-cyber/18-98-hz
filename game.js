import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ======================================================
// 1. ESTADO DO JOGO & UI
// ======================================================
const $ = (id) => document.getElementById(id);

const ui = {
  titleScreen: $('title-screen'),
  introScreen: $('intro-screen'),
  choiceScreen: $('choice-screen'),
  endingScreen: $('ending-screen'),
  hud: $('hud'),
  menuVideo: $('menu-bg-video'),
  startBtn: $('start-btn'),
  enterBtn: $('enter-btn'),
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
  objective: $('objective-text'),
  toast: $('toast'),
  flash: $('flash-overlay'),
  scareFrame: $('scare-frame'),
  vhsNoise: $('vhs-noise'),
  endingTag: $('ending-tag'),
  endingTitle: $('ending-title'),
  endingText: $('ending-text'),
  endingMeta: $('ending-meta'),
  joystickZone: $('joystick-zone'),
  joystickKnob: $('joystick-knob'),
  btnInteract: $('btn-interact'),
  btnFlashlight: $('btn-flashlight'),
};

const isTouchDevice =
  'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 820;
if (isTouchDevice) document.body.classList.add('is-touch');

const state = {
  mode: 'title', // title | playing | choice | ending
  act: 1,
  elapsed: 0,
  phoneRinging: true,
  phoneStep: 0, // 0=1a ligacao, 1=atendida, 2=2a ligacao, 3=atendida, 4=3a ligacao, 5=encerrada
  checkedMeter: false,
  fanOn: true,
  lampOn: true,
  flashlightOn: false,
  battery: 100,
  fusesCollected: 0,
  fusesInstalled: 0,
  targetHz: 18.98,
  displayHz: 18.98,
  tension: 0.25,
  figureStage: 0, // 0=escondida, 1=janela, 2=porta, 3=ao lado da escrivaninha
  figureExpression: 'neutral', // neutral | wide | horror | faceless
  figurePendingStage: 0, // muda de lugar APENAS fora do campo de visao!
  lastStepTime: 0,
  act4Timer: 0,
  act4LightPulse: false,
  subtitleTimer: 0,
  toastTimer: 0,
  flashTimer: 0,
  cameraShake: 0,
  activeTarget: null,
};

function setObjective(text) {
  ui.objective.textContent = text;
}

function showSubtitle(speaker, text, duration = 6.5) {
  ui.subtitleSpeaker.textContent = speaker;
  ui.subtitleText.textContent = text;
  ui.subtitleBox.classList.remove('hidden');
  state.subtitleTimer = duration;
  if (audio.initialized) audio.playTextBlip();
}

function showToast(text, duration = 2.4) {
  ui.toast.textContent = text;
  ui.toast.classList.remove('hidden');
  state.toastTimer = duration;
}

function triggerFlash(strength = 0.65) {
  ui.flash.style.opacity = String(strength);
  state.flashTimer = 0.14;
}

function triggerScareFrame(dataUrl, durationMs = 180) {
  ui.scareFrame.style.backgroundImage = `url(${dataUrl})`;
  ui.scareFrame.style.opacity = '0.92';
  setTimeout(() => {
    ui.scareFrame.style.opacity = '0';
  }, durationMs);
}

// ======================================================
// 2. ÁUDIO PROCEDURAL DE TERROR (Web Audio API)
// ======================================================
class HorrorAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.fanGain = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.noiseGain = null;
    this.ringTimer = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);

    // Drone de tensão (18.98 Hz + harmônicos audíveis) — COMEÇA EM SILÊNCIO!
    // Só entra em momentos específicos de medo/alerta para o cérebro não se acostumar.
    this.fanGain = this.ctx.createGain();
    this.fanGain.gain.value = 0.0001;
    this.fanGain.connect(this.master);

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sawtooth';
    this.droneOsc1.frequency.value = 56.94; // 3x 18.98 Hz

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'sine';
    this.droneOsc2.frequency.value = 37.96; // 2x 18.98 Hz

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 120;

    this.droneOsc1.connect(lp);
    this.droneOsc2.connect(lp);
    lp.connect(this.fanGain);
    this.droneOsc1.start();
    this.droneOsc2.start();

    // Estática VHS / chuva distante
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.35;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 950;
    bp.Q.value = 0.7;

    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.value = 0.05;
    noise.connect(bp);
    bp.connect(this.noiseGain);
    this.noiseGain.connect(this.master);
    noise.start();

    this.initialized = true;
  }

  setFan(on) {
    if (!this.initialized) return;
    // Frequência NÃO fica ligada o tempo todo; o exaustor mantém só um leve chiado de fundo.
    const now = this.ctx.currentTime;
    this.noiseGain.gain.setTargetAtTime(on ? 0.055 : 0.015, now, 0.25);
    if (!on) {
      this.fanGain.gain.setTargetAtTime(0.0001, now, 0.15);
    }
  }

  // Ativa a frequência de 18.98 Hz APENAS em momentos de intenção de medo (0.0 a 1.0)
  setDreadFrequency(intensity) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const clamped = Math.max(0, Math.min(1, intensity));
    const targetGain = clamped < 0.04 ? 0.0001 : clamped * 0.28;
    this.fanGain.gain.setTargetAtTime(targetGain, now, 0.28);
  }

  playTextBlip() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  setTension(level) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    this.noiseGain.gain.setTargetAtTime(0.02 + level * 0.09, now, 0.4);
  }

  playClick(pitch = 620) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.06);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.08);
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
    g.gain.setValueAtTime(0.22, now);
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
    const freqs = [148, 157, 311, 622];
    freqs.forEach((f, idx) => {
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
      if (state.mode === 'playing' && state.phoneRinging) {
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
// 3. TEXTURAS PROCEDURAIS PS1 (64x64 / 128x128 + Nearest)
// ======================================================
function makeCanvasTex(size, drawFn) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addGrime(ctx, size, alpha = 0.09) {
  for (let i = 0; i < size * size * 0.25; i++) {
    const x = Math.floor(Math.random() * size);
    const y = Math.floor(Math.random() * size);
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }
}

const textures = {
  wall: makeCanvasTex(64, (ctx, s) => {
    ctx.fillStyle = '#3b4037';
    ctx.fillRect(0, 0, s, s);
    // Faixas verticais papel de parede antigo
    for (let x = 0; x < s; x += 8) {
      ctx.fillStyle = x % 16 === 0 ? 'rgba(20,24,18,0.28)' : 'rgba(255,255,240,0.04)';
      ctx.fillRect(x, 0, 2, s);
    }
    // Sombra pintada no rodapé (estilo Summer 85)
    const grad = ctx.createLinearGradient(0, s * 0.65, 0, s);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.58)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    addGrime(ctx, s, 0.14);
  }),

  floor: makeCanvasTex(64, (ctx, s) => {
    ctx.fillStyle = '#252622';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#2f302b';
    ctx.fillRect(0, 0, s / 2, s / 2);
    ctx.fillRect(s / 2, s / 2, s / 2, s / 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, s, s);
    addGrime(ctx, s, 0.16);
  }),

  wood: makeCanvasTex(64, (ctx, s) => {
    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? 'rgba(30,14,4,0.35)' : 'rgba(180,120,70,0.12)';
      ctx.fillRect(0, y, s, 2);
    }
    // Sombra pintada sob o tampo
    const grad = ctx.createLinearGradient(0, 0, 0, 18);
    grad.addColorStop(0, 'rgba(0,0,0,0.55)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, 18);
    addGrime(ctx, s, 0.1);
  }),

  phone: makeCanvasTex(64, (ctx, s) => {
    ctx.fillStyle = '#8b836f';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#1d1c19';
    ctx.fillRect(10, 12, 44, 44);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = '#d8d0ba';
        ctx.fillRect(15 + c * 12, 17 + r * 9, 9, 6);
      }
    }
    addGrime(ctx, s, 0.12);
  }),

  windowNight: makeCanvasTex(64, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, '#070b14');
    g.addColorStop(1, '#18212c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    // Riscos de chuva
    ctx.strokeStyle = 'rgba(150,180,210,0.22)';
    for (let i = 0; i < 18; i++) {
      const x = Math.random() * s;
      const y = Math.random() * s;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 3, y + 10);
      ctx.stroke();
    }
    // Moldura cruzada
    ctx.fillStyle = '#20221e';
    ctx.fillRect(0, 0, s, 4);
    ctx.fillRect(0, s - 4, s, 4);
    ctx.fillRect(0, 0, 4, s);
    ctx.fillRect(s - 4, 0, 4, s);
    ctx.fillRect(s / 2 - 2, 0, 4, s);
    ctx.fillRect(0, s / 2 - 2, s, 4);
  }),

  door: makeCanvasTex(64, (ctx, s) => {
    ctx.fillStyle = '#3b2b1d';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#1c1209';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, s - 16, 20);
    ctx.strokeRect(8, 36, s - 16, 20);
    addGrime(ctx, s, 0.14);
  }),
};

// Display dinâmico do medidor de Hz
const meterCanvas = document.createElement('canvas');
meterCanvas.width = 128;
meterCanvas.height = 64;
const meterCtx = meterCanvas.getContext('2d');
const meterTex = new THREE.CanvasTexture(meterCanvas);
meterTex.magFilter = THREE.NearestFilter;
meterTex.minFilter = THREE.NearestFilter;

function updateMeterTexture(hzValue, alert = false) {
  meterCtx.fillStyle = '#090e0a';
  meterCtx.fillRect(0, 0, 128, 64);
  meterCtx.strokeStyle = alert ? '#d94a3d' : '#4f8f53';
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

// Rostos 2D estilo "foto flat" (técnica do Vídeo 1: 4 estados — neutra, assustada, distorcida, sem rosto!)
function makeFaceCanvas(expression) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  // Pele cinzenta pálida granulada
  ctx.fillStyle = expression === 'horror' ? '#8c8a86' : expression === 'faceless' ? '#959490' : '#a9a49c';
  ctx.fillRect(0, 0, 64, 64);

  // Vinheta/sombra facial estilo foto velha de 1998
  const g = ctx.createRadialGradient(32, 30, 6, 32, 32, 36);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(8,8,10,0.78)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);

  if (expression === 'neutral') {
    // Olhos escuros parados, levemente assimétricos
    ctx.fillStyle = '#101012';
    ctx.fillRect(14, 21, 12, 6);
    ctx.fillRect(38, 22, 12, 6);
    ctx.fillStyle = '#d8d6d0';
    ctx.fillRect(19, 23, 3, 2);
    ctx.fillRect(43, 24, 3, 2);
    // Nariz quase apagado
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(30, 29, 4, 9);
    // Boca fina fechada
    ctx.fillStyle = '#211c1b';
    ctx.fillRect(22, 45, 20, 2);
  } else if (expression === 'wide') {
    // Assustada (olhos arregalados, boca entreaberta)
    ctx.fillStyle = '#e8e5df';
    ctx.fillRect(12, 17, 16, 13);
    ctx.fillRect(36, 18, 16, 13);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(18, 22, 4, 4);
    ctx.fillRect(42, 23, 4, 4);
    ctx.fillStyle = '#191314';
    ctx.fillRect(24, 42, 16, 9);
  } else if (expression === 'horror') {
    // Distorcida (clímax — cavidades fundas e mandíbula esticada)
    ctx.fillStyle = '#050507';
    ctx.fillRect(11, 14, 17, 20);
    ctx.fillRect(36, 16, 17, 20);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(18, 21, 4, 5);
    ctx.fillRect(42, 23, 4, 5);
    ctx.fillStyle = '#070506';
    ctx.fillRect(19, 39, 26, 20);
    ctx.fillStyle = '#c9c4bc';
    for (let x = 21; x < 43; x += 4) ctx.fillRect(x, 40, 2, 4);
  }
  // 'faceless': propositalmente liso e vazio (só pele cinzenta e sombra)

  addGrime(ctx, 64, 0.24);
  return c;
}

const faceCanvases = {
  neutral: makeFaceCanvas('neutral'),
  wide: makeFaceCanvas('wide'),
  horror: makeFaceCanvas('horror'),
  faceless: makeFaceCanvas('faceless'),
};

const faceTextures = {
  neutral: new THREE.CanvasTexture(faceCanvases.neutral),
  wide: new THREE.CanvasTexture(faceCanvases.wide),
  horror: new THREE.CanvasTexture(faceCanvases.horror),
  faceless: new THREE.CanvasTexture(faceCanvases.faceless),
};
Object.values(faceTextures).forEach((t) => {
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
});

// Carrega as fotografias reais 1998/PS1 da Figura Periférica (assets/)
const faceImageUrls = {
  neutral: './assets/face_neutral.jpg',
  wide: './assets/face_wide.jpg',
  horror: null,
};

function setupPhotoFaceTexture(tex) {
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const texLoader = new THREE.TextureLoader();
texLoader.load('./assets/face_neutral.jpg', (tex) => {
  faceTextures.neutral = setupPhotoFaceTexture(tex);
  if (state.figureExpression === 'neutral' && typeof facePlaneMat !== 'undefined') {
    facePlaneMat.map = faceTextures.neutral;
    facePlaneMat.needsUpdate = true;
  }
});

texLoader.load('./assets/face_wide.jpg', (tex) => {
  faceTextures.wide = setupPhotoFaceTexture(tex);
  if (state.figureExpression === 'wide' && typeof facePlaneMat !== 'undefined') {
    facePlaneMat.map = faceTextures.wide;
    facePlaneMat.needsUpdate = true;
  }

  // Carrega as texturas PS1 reais (128x128 com NearestFilter) enviadas pelo usuário!
  const loadWorldTex = (url, targetTexKey) => {
    texLoader.load(url, (tex) => {
      setupPhotoFaceTexture(tex);
      textures[targetTexKey].dispose();
      textures[targetTexKey] = tex;
      if (targetTexKey === 'wall' && typeof matWall !== 'undefined') {
        matWall.map = tex;
        matWall.needsUpdate = true;
      } else if (targetTexKey === 'floor' && typeof matFloor !== 'undefined') {
        matFloor.map = tex;
        matFloor.needsUpdate = true;
      } else if (targetTexKey === 'wood' && typeof matWood !== 'undefined') {
        matWood.map = tex;
        matWood.needsUpdate = true;
      }
    });
  };
  loadWorldTex('./assets/textures_ps1/wall_anexo4.png', 'wall');
  loadWorldTex('./assets/textures_ps1/floor_tiles.png', 'floor');
  loadWorldTex('./assets/textures_ps1/wood_desk.png', 'wood');

  // Carrega o 3º rosto real (02_character_closeup_analog_horror.png -> 128x128 PS1!)
  texLoader.load('./assets/textures_ps1/face_horror_ps1.png', (tex) => {
    setupPhotoFaceTexture(tex);
    faceTextures.horror = tex;
    faceImageUrls.horror = './assets/textures_ps1/face_horror_ps1.png';
    if (state.figureExpression === 'horror' && typeof facePlaneMat !== 'undefined') {
      facePlaneMat.map = faceTextures.horror;
      facePlaneMat.needsUpdate = true;
    }
  });

  // Deriva fallback inicial apenas enquanto carrega
  const img = tex.image;
  const hc = document.createElement('canvas');
  hc.width = 128;
  hc.height = 128;
  const hctx = hc.getContext('2d');
  hctx.drawImage(img, -4, -10, 136, 150); // leve esticamento vertical

  // Faixas de distorção VHS
  for (let i = 0; i < 6; i++) {
    const sy = Math.floor(Math.random() * 120);
    const sh = 2 + Math.floor(Math.random() * 6);
    const shift = Math.floor((Math.random() - 0.5) * 14);
    hctx.drawImage(hc, 0, sy, 128, sh, shift, sy, 128, sh);
  }

  // Alto contraste dessaturado + olhos/boca aprofundados
  const imgData = hctx.getImageData(0, 0, 128, 128);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const c = Math.max(0, Math.min(255, (lum - 122) * 2.1 + 108));
    const grain = (Math.random() - 0.5) * 30;
    d[i] = Math.max(0, Math.min(255, c + grain));
    d[i + 1] = Math.max(0, Math.min(255, c + grain));
    d[i + 2] = Math.max(0, Math.min(255, c + grain * 1.1));
  }
  hctx.putImageData(imgData, 0, 0);

  // Sombra profunda nas órbitas e na boca
  hctx.fillStyle = 'rgba(0,0,0,0.68)';
  hctx.beginPath();
  hctx.ellipse(42, 50, 14, 12, 0, 0, Math.PI * 2);
  hctx.ellipse(86, 50, 14, 12, 0, 0, Math.PI * 2);
  hctx.fill();
  hctx.fillStyle = 'rgba(0,0,0,0.72)';
  hctx.beginPath();
  hctx.ellipse(64, 98, 16, 13, 0, 0, Math.PI * 2);
  hctx.fill();

  const horrorTex = setupPhotoFaceTexture(new THREE.CanvasTexture(hc));
  faceTextures.horror = horrorTex;
  faceCanvases.horror = hc;
  faceImageUrls.horror = hc.toDataURL('image/jpeg', 0.82);

  if (state.figureExpression === 'horror' && typeof facePlaneMat !== 'undefined') {
    facePlaneMat.map = faceTextures.horror;
    facePlaneMat.needsUpdate = true;
  }
});

// ======================================================
// 4. CENA THREE.JS (RENDER PIXELADO PS1)
// ======================================================
const canvas = $('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' });
renderer.setPixelRatio(1);

const RENDER_SCALE = 0.36; // Resolução baixa estilo PS1!
function handleResize() {
  const w = Math.max(240, Math.floor(window.innerWidth * RENDER_SCALE));
  const h = Math.max(160, Math.floor(window.innerHeight * RENDER_SCALE));
  renderer.setSize(w, h, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050606);
scene.fog = new THREE.Fog(0x060706, 2.2, 8.8);

const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.08, 25);
camera.rotation.order = 'YXZ';
const player = {
  pos: new THREE.Vector3(0, 1.52, 2.15),
  yaw: 0,
  pitch: -0.04,
};
camera.position.copy(player.pos);

handleResize();
window.addEventListener('resize', handleResize);

// Materiais foscos estilo PS1 (roughness 1, metalness 0)
const matWall = new THREE.MeshStandardMaterial({ map: textures.wall, roughness: 1, metalness: 0 });
const matFloor = new THREE.MeshStandardMaterial({ map: textures.floor, roughness: 1, metalness: 0 });
const matCeiling = new THREE.MeshStandardMaterial({ color: 0x1d1f1b, roughness: 1, metalness: 0 });
const matWood = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 1, metalness: 0 });
const matMetal = new THREE.MeshStandardMaterial({ color: 0x626862, roughness: 0.9, metalness: 0.2 });
const matDark = new THREE.MeshStandardMaterial({ color: 0x181a18, roughness: 1, metalness: 0 });
const matPhone = new THREE.MeshStandardMaterial({ map: textures.phone, roughness: 1, metalness: 0 });
const matLampShade = new THREE.MeshBasicMaterial({ color: 0xf4cf6b });

// Iluminação
const ambient = new THREE.AmbientLight(0x2d332f, 0.42);
scene.add(ambient);

const lampLight = new THREE.PointLight(0xffcb66, 3.6, 8.5, 1.6);
lampLight.position.set(-0.95, 1.32, -2.0);
scene.add(lampLight);

const emergencyLight = new THREE.PointLight(0x70c778, 0.0, 7.5, 1.8);
emergencyLight.position.set(2.35, 1.65, -0.35);
scene.add(emergencyLight);

// Lanterna presa na câmera + mão/braço simples do Técnico (uniforme azul-escuro)
const flashlight = new THREE.SpotLight(0xfff1cc, 0, 10, Math.PI / 5.4, 0.55, 1.4);
flashlight.position.set(0.14, -0.08, 0);
flashlight.target.position.set(0, -0.05, -3);
camera.add(flashlight);
camera.add(flashlight.target);

const playerHandGroup = new THREE.Group();
const sleeveMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.12, 0.12, 0.36),
  new THREE.MeshStandardMaterial({ color: 0x1e2836, roughness: 1, metalness: 0 })
);
sleeveMesh.position.set(0.32, -0.26, -0.34);
const torchBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.032, 0.038, 0.2, 6),
  new THREE.MeshStandardMaterial({ color: 0x222424, roughness: 0.9, metalness: 0.2 })
);
torchBody.rotation.x = Math.PI / 2;
torchBody.position.set(0.32, -0.22, -0.5);
playerHandGroup.add(sleeveMesh, torchBody);
camera.add(playerHandGroup);
scene.add(camera);

// ======================================================
// 5. CONSTRUÇÃO DA SALA (ANEXO 4 — ESTILO SUMMER 85)
// ======================================================
const ROOM = { w: 6.2, h: 3.0, d: 6.2 };
const interactables = [];

function registerInteractable(obj, label, id, distance = 2.9) {
  obj.userData.interactId = id;
  obj.userData.label = label;
  obj.userData.maxDist = distance;
  interactables.push(obj);
}

// Piso, teto e paredes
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

// Mesa principal (estilo nightstand/escrivaninha Summer 85)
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

// Abajur emissor amarelo
const lampGroup = new THREE.Group();
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.28, 6), matDark);
lampBase.position.y = 0.14;
const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.22, 8, 1, true), matLampShade);
lampShade.material.side = THREE.DoubleSide;
lampShade.position.y = 0.36;
lampGroup.add(lampBase, lampShade);
lampGroup.position.set(-0.95, 0.87, -2.18);
scene.add(lampGroup);

// Telefone fixo (Summer 85!)
const phoneGroup = new THREE.Group();
const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.26), matPhone);
phoneBody.position.y = 0.07;
const handset = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.09), matDark);
handset.position.set(0, 0.16, -0.04);
phoneGroup.add(phoneBody, handset);
phoneGroup.position.set(-0.25, 0.87, -2.18);
scene.add(phoneGroup);
registerInteractable(phoneBody, '[E] ATENDER TELEFONE', 'phone', 3.4);

// Haste metálica vibrando (referência real à espada de esgrima de Vic Tandy!)
const vice = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.16), matMetal);
vice.position.set(0.55, 0.92, -2.2);
scene.add(vice);
const foilBlade = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.82, 0.015), new THREE.MeshBasicMaterial({ color: 0xc8d0ca }));
foilBlade.geometry.translate(0, 0.41, 0);
foilBlade.position.set(0.55, 0.97, -2.2);
scene.add(foilBlade);

// Medidor de frequência (Hz)
const meterBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.08), matDark);
meterBox.position.set(0.55, 1.56, -3.05);
scene.add(meterBox);
const meterScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.27), new THREE.MeshBasicMaterial({ map: meterTex }));
meterScreen.position.set(0.55, 1.56, -3.005);
scene.add(meterScreen);
registerInteractable(meterScreen, '[E] LER MEDIDOR Hz', 'meter', 3.4);

// Exaustor na parede esquerda (a causa do 18.98 Hz)
const fanFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 0.92), matDark);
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

const fanSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.16), new THREE.MeshStandardMaterial({ color: 0xb93c32, roughness: 1 }));
fanSwitch.position.set(-3.04, 1.24, -0.8);
scene.add(fanSwitch);
registerInteractable(fanSwitch, '[E] DESLIGAR EXAUSTOR', 'fan', 3.0);

// Painel / Caixa de força na parede direita
const panelBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.65), matDark);
panelBox.position.set(3.02, 1.48, -0.35);
scene.add(panelBox);
const led1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xd94a3d }));
led1.position.set(2.93, 1.72, -0.48);
const led2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xd94a3d }));
led2.position.set(2.93, 1.72, -0.22);
scene.add(led1, led2);
registerInteractable(panelBox, '[E] CAIXA DE FORÇA', 'panel', 3.2);

// Estante com Fusível 1
const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.35, 0.45), matWood);
shelf.position.set(2.45, 0.675, 2.25);
scene.add(shelf);

const fuseMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
const fuse1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), fuseMat);
fuse1.rotation.z = Math.PI / 2;
fuse1.position.set(2.38, 1.4, 2.2);
fuse1.visible = false; // aparece no Ato 2
scene.add(fuse1);
registerInteractable(fuse1, '[E] PEGAR FUSÍVEL', 'fuse1', 3.2);

// Fusível 2 no canto perto da janela/exaustor
const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.55), matWood);
crate.position.set(-2.35, 0.24, 1.75);
scene.add(crate);

const fuse2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), fuseMat);
fuse2.rotation.z = Math.PI / 2;
fuse2.position.set(-2.35, 0.54, 1.75);
fuse2.visible = false;
scene.add(fuse2);
registerInteractable(fuse2, '[E] PEGAR FUSÍVEL', 'fuse2', 3.2);

// Janela noturna na parede esquerda/fundo
const winMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(1.45, 1.25),
  new THREE.MeshBasicMaterial({ map: textures.windowNight })
);
winMesh.position.set(-1.95, 1.72, -3.07);
scene.add(winMesh);

// Porta trancada na parede de trás (atrás do jogador)
const doorMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(1.05, 2.15),
  new THREE.MeshStandardMaterial({ map: textures.door, roughness: 1, metalness: 0 })
);
doorMesh.rotation.y = Math.PI;
doorMesh.position.set(0.0, 1.075, 3.07);
scene.add(doorMesh);
registerInteractable(doorMesh, '[E] PORTA (TRANCADA)', 'door', 2.8);

// ======================================================
// 6. A FIGURA PERIFÉRICA (2,10 m • BRAÇOS LONGOS • CABEÇA TORTA • ROSTO 2D)
// ======================================================
const figure = new THREE.Group();
const figClothMat = new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 1, metalness: 0 });
const figSkinMat = new THREE.MeshStandardMaterial({ color: 0x878784, roughness: 1, metalness: 0 });

// Pernas extremamente finas e altas
const legL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.02, 0.12), figClothMat);
legL.position.set(-0.1, 0.51, 0);
const legR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.02, 0.12), figClothMat);
legR.position.set(0.1, 0.51, 0);

// Tronco esguio
const torso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.72, 0.18), figClothMat);
torso.position.y = 1.38;

// Braços ligeiramente compridos demais (chegam abaixo do joelho)
const armL = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.06, 0.085), figSkinMat);
armL.position.set(-0.25, 1.18, 0.03);
armL.rotation.z = 0.06;
const armR = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.06, 0.085), figSkinMat);
armR.position.set(0.25, 1.18, 0.03);
armR.rotation.z = -0.06;

// Cabeça inclinada alguns graus + rosto 2D plano (contraste perturbador)
const headGroup = new THREE.Group();
headGroup.position.set(0, 1.93, 0.02); // Topo ~2,10 m
headGroup.rotation.z = 0.19; // Cabeça levemente torta
const head = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.34, 0.25), figSkinMat);
const facePlaneMat = new THREE.MeshBasicMaterial({ map: faceTextures.neutral });
const facePlane = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.31), facePlaneMat);
facePlane.position.set(0, 0, 0.13);
headGroup.add(head, facePlane);

figure.add(legL, legR, torso, armL, armR, headGroup);
figure.visible = false;
scene.add(figure);

function setFigureExpression(expr) {
  if (state.figureExpression === expr) return;
  state.figureExpression = expr;
  facePlaneMat.map = faceTextures[expr] || faceTextures.neutral;
  facePlaneMat.needsUpdate = true;
}

function applyFigureStage(stage) {
  state.figureStage = stage;
  state.figurePendingStage = 0;
  if (stage === 0) {
    figure.visible = false;
    return;
  }
  figure.visible = true;
  if (stage === 1) {
    // 1a aparição: perto da janela (parece lá fora, mas já está dentro!)
    figure.position.set(-2.35, 0, -2.35);
    setFigureExpression('neutral');
  } else if (stage === 2) {
    // 2a aparição: perto da porta
    figure.position.set(0.25, 0, 2.38);
    setFigureExpression('faceless'); // em algumas aparições, sem rosto!
  } else if (stage === 3) {
    // Clímax: ao lado da escrivaninha
    figure.position.set(-1.38, 0, -1.62);
    setFigureExpression('horror');
  }
}

// Regra de ouro: o jogador NUNCA vê a criatura caminhar ou sumir diante dos olhos.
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
  return camDir.dot(figDir) > 0.62;
}

// ======================================================
// 7. CONTROLES (PC + CELULAR)
// ======================================================
const keys = {};
let isPointerLocked = false;
let lookDragging = false;
let lookTouchId = null;
let lastLookX = 0;
let lastLookY = 0;
const moveStick = { x: 0, y: 0, activeId: null, originX: 0, originY: 0 };

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (state.mode !== 'playing') return;
  if (e.code === 'KeyE') interact();
  if (e.code === 'KeyF') toggleFlashlight();
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

document.addEventListener('pointerlockchange', () => {
  isPointerLocked = document.pointerLockElement === canvas;
});

canvas.addEventListener('mousedown', (e) => {
  if (state.mode !== 'playing' || isTouchDevice) return;
  if (!isPointerLocked && canvas.requestPointerLock) {
    canvas.requestPointerLock();
  }
  lookDragging = true;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
});

window.addEventListener('mouseup', () => {
  lookDragging = false;
});

window.addEventListener('mousemove', (e) => {
  if (state.mode !== 'playing') return;
  if (isPointerLocked) {
    player.yaw -= e.movementX * 0.0028;
    player.pitch -= e.movementY * 0.0024;
  } else if (lookDragging) {
    const dx = e.clientX - lastLookX;
    const dy = e.clientY - lastLookY;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
    player.yaw -= dx * 0.0045;
    player.pitch -= dy * 0.0038;
  }
  player.pitch = Math.max(-1.05, Math.min(1.05, player.pitch));
});

// Touch: joystick esquerdo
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
      player.yaw -= dx * 0.0062;
      player.pitch = Math.max(-1.05, Math.min(1.05, player.pitch - dy * 0.0052));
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
    if (t.identifier === lookTouchId) {
      lookTouchId = null;
    }
  }
});

// Touch: olhar arrastando no canvas
canvas.addEventListener('touchstart', (e) => {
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
// 8. INTERAÇÕES & PROGRESSÃO (ROTEIRO DE DOPAMINA)
// ======================================================
const raycaster = new THREE.Raycaster();
const centerNDC = new THREE.Vector2(0, 0);

function updateTarget() {
  raycaster.setFromCamera(centerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  let best = null;
  for (const h of hits) {
    if (!h.object.visible) continue;
    if (h.distance <= (h.object.userData.maxDist || 3.0)) {
      best = h.object;
      break;
    }
  }
  state.activeTarget = best;
  if (best && state.mode === 'playing') {
    let label = best.userData.label;
    if (best.userData.interactId === 'fan') {
      label = state.fanOn ? '[E] DESLIGAR EXAUSTOR' : '[E] RELIGAR EXAUSTOR';
    } else if (best.userData.interactId === 'phone') {
      label = state.phoneRinging ? '[E] ATENDER TELEFONE' : '[E] TELEFONE (MUDO)';
    } else if (best.userData.interactId === 'panel') {
      label =
        state.fusesCollected > state.fusesInstalled
          ? '[E] INSTALAR FUSÍVEL'
          : `[E] PAINEL (${state.fusesInstalled}/2)`;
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
  flashlight.intensity = state.flashlightOn ? 4.4 : 0;
  audio.playClick(state.flashlightOn ? 780 : 480);
}

function interact() {
  const t = state.activeTarget;
  if (!t) return;
  const id = t.userData.interactId;

  if (id === 'phone') {
    if (state.phoneStep === 0 && state.phoneRinging) {
      state.phoneRinging = false;
      state.phoneStep = 1;
      audio.stopRingLoop();
      audio.playClick(700);
      handset.position.set(0, 0.08, 0.14);
      handset.rotation.y = 0.4;
      showSubtitle(
        'SUPERVISOR — 1ª LIGAÇÃO',
        '"Você chegou ao Anexo 4? Só desligue o exaustor e registre a frequência."',
        6.5
      );
      setObjective('VERIFIQUE O MEDIDOR DE Hz E DESLIGUE O EXAUSTOR');
    } else if (state.phoneStep === 2 && state.phoneRinging) {
      state.phoneRinging = false;
      state.phoneStep = 3;
      audio.stopRingLoop();
      audio.playClick(520);
      showSubtitle(
        'SUPERVISOR — 2ª LIGAÇÃO',
        '"Você ainda está aí? Não deveria ter desligado."',
        5.8
      );
      placeFigureStage(2); // move quando sair do foco!
      setObjective('ENCONTRE E INSTALE O ÚLTIMO FUSÍVEL');
    } else if (state.phoneStep === 4 && state.phoneRinging) {
      state.phoneRinging = false;
      state.phoneStep = 5;
      audio.stopRingLoop();
      audio.playStinger();
      triggerFlash(0.45);
      state.cameraShake = 0.22;
      showSubtitle(
        'LINHA DESCONHECIDA — 3ª LIGAÇÃO',
        '"Por que você desligou o ventilador?"',
        5.5
      );
      placeFigureStage(3);
      setObjective('FAÇA SUA ESCOLHA');
    } else {
      audio.playClick(320);
      showSubtitle('TELEFONE', 'Só estática e uma respiração muito baixa do outro lado.', 3.2);
    }
    return;
  }

  if (id === 'meter') {
    audio.playClick(820);
    state.checkedMeter = true;
    if (state.fanOn) {
      showSubtitle(
        'REGISTRO — 1998',
        'Onda estacionária: 18.98 Hz. Mesma faixa de ressonância do globo ocular humano (caso Coventry).',
        6.0
      );
      if (state.act === 1) setObjective('DESLIGUE O EXAUSTOR (PAREDE ESQUERDA)');
    } else if (state.act === 4) {
      showSubtitle('REGISTRO', '0.00 Hz — SILÊNCIO. Mas a haste metálica ainda vibra.', 4.5);
    } else {
      showSubtitle('REGISTRO', `Anomalia: ${state.targetHz.toFixed(2)} Hz mesmo sem ventilação.`, 4.5);
    }
    return;
  }

  if (id === 'fan') {
    if (state.fanOn) {
      // VIRADA DO ATO 1 -> ATO 2!
      state.fanOn = false;
      state.act = 2;
      state.lampOn = false;
      state.tension = 0.55;
      state.targetHz = 0.0;
      audio.setFan(false);
      audio.playClick(240);
      triggerFlash(0.35);
      // Liga lanterna automaticamente para evitar frustração
      state.flashlightOn = true;
      flashlight.intensity = 4.4;
      // Revela os 2 fusíveis e muda iluminação para atmosfera azulada fria!
      fuse1.visible = true;
      fuse2.visible = true;
      ambient.color.setHex(0x1f2d42);
      ambient.intensity = 0.36;
      scene.fog.color.setHex(0x05080f);
      // Primeira aparição da Figura Periférica (perto da janela — mas já dentro!)
      placeFigureStage(1, true);
      showToast('EXAUSTOR: OFF');
      showSubtitle(
        'SISTEMA',
        'Silêncio absoluto. A luz amarela apagou — agora só o azul frio da janela. Use a lanterna (F / LUZ) e ache os 2 fusíveis.',
        6.5
      );
      setObjective('ENCONTRE OS FUSÍVEIS (0/2)');
    } else if (state.act === 4) {
      openChoice();
    } else {
      audio.playClick(280);
      showSubtitle('EXAUSTOR', 'Sem energia no painel. Precisa religar os 2 fusíveis primeiro.', 3.8);
    }
    return;
  }

  if (id === 'fuse1' || id === 'fuse2') {
    t.visible = false;
    state.fusesCollected += 1;
    audio.playClick(920);
    showToast(`FUSÍVEL COLETADO (${state.fusesCollected}/2)`);
    ui.fuses.textContent = `FUSÍVEIS: ${state.fusesInstalled}/2 (BOLSO: ${state.fusesCollected - state.fusesInstalled})`;
    setObjective('INSTALE O FUSÍVEL NA CAIXA DE FORÇA (PAREDE DIREITA)');
    return;
  }

  if (id === 'panel') {
    if (state.fusesCollected > state.fusesInstalled) {
      state.fusesInstalled += 1;
      audio.playClick(1040);
      triggerFlash(0.28);
      if (state.fusesInstalled === 1) {
        led1.material.color.setHex(0x5dd36a);
        emergencyLight.intensity = 1.4;
        state.act = 3;
        state.targetHz = 19.04;
        state.tension = 0.72;
        updateMeterTexture(state.targetHz, true);
        placeFigureStage(2);
        audio.playFootstep(-0.75);
        showToast('FUSÍVEL 1/2 INSTALADO');
        // Susto falso: telefone toca de novo!
        state.phoneStep = 2;
        state.phoneRinging = true;
        audio.startRingLoop();
        setObjective('O TELEFONE ESTÁ TOCANDO — OU PROCURE O FUSÍVEL 2/2');
      } else {
        led2.material.color.setHex(0x5dd36a);
        emergencyLight.intensity = 2.8;
        state.act = 4;
        state.act4Timer = 0;
        state.targetHz = 0.0;
        state.tension = 0.92;
        state.lampOn = true;
        lampLight.color.setHex(0x88aadd); // Retorno da luz agora frio/azulado
        updateMeterTexture(0.0, true);
        placeFigureStage(3, true); // Agora ela está ao lado da escrivaninha!
        audio.playStinger();
        triggerScareFrame(faceImageUrls.horror || faceCanvases.horror.toDataURL(), 140);
        showToast('ENERGIA RESTAURADA — 0.00 Hz');
        showSubtitle(
          'ÚLTIMA LIGAÇÃO (SUA PRÓPRIA VOZ)',
          '"Não atende. Não importa o que você escute. Não atende."',
          5.0
        );
        setObjective('FAÇA SUA ESCOLHA');
      }
      ui.fuses.textContent = `FUSÍVEIS: ${state.fusesInstalled}/2`;
    } else {
      audio.playClick(300);
      showSubtitle('CAIXA DE FORÇA', `Faltam fusíveis (${state.fusesInstalled}/2). Procure na estante e no canto.`, 3.5);
    }
    return;
  }

  if (id === 'door') {
    audio.playClick(200);
    showSubtitle('PORTA', 'Trancada pelo lado de fora. O turno só acaba depois da leitura.', 3.2);
  }
}

function openChoice() {
  state.mode = 'choice';
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  ui.hud.classList.add('hidden');
  ui.choiceScreen.classList.remove('hidden');
}

function finishGame(ending) {
  state.mode = 'ending';
  audio.stopRingLoop();
  ui.choiceScreen.classList.add('hidden');
  ui.endingScreen.classList.remove('hidden');

  if (ending === 'A') {
    audio.setFan(true);
    audio.playClick(760);
    triggerScareFrame(faceImageUrls.wide || faceCanvases.wide.toDataURL(), 110);
    ui.endingTag.textContent = 'FINAL A — RELATÓRIO ARQUIVADO';
    ui.endingTitle.textContent = 'RESSONÂNCIA MECÂNICA';
    ui.endingText.textContent =
      'Você religou o exaustor. O zumbido de 18.98 Hz voltou — e a figura sumiu. No papel oficial, tudo foi encerrado como "falha de ventilação". Mas você ainda sabe por que ela não queria o ar ligado.';
    ui.endingMeta.textContent = 'Dica: tente o Final B para descobrir o que havia na linha.';
  } else {
    audio.setFan(false);
    audio.playStinger();
    triggerScareFrame(faceImageUrls.horror || faceCanvases.horror.toDataURL(), 240);
    ui.endingTag.textContent = 'FINAL B — ANEXO APAGADO';
    ui.endingTitle.textContent = 'FREQUÊNCIA HUMANA DETECTADA';
    ui.endingText.textContent =
      'Com a sala em 0.00 Hz, o telefone atendeu sozinho. Do outro lado não havia chiado — apenas a sua própria respiração. O exaustor nunca criou o vulto. Ele só impedia você de ouvi-lo chegar.';
    ui.endingMeta.textContent = 'Dica: jogue novamente e religue o exaustor para ver o Final A.';
  }
}

// ======================================================
// 9. INÍCIO E REINÍCIO
// ======================================================
function resetState() {
  state.mode = 'playing';
  state.act = 1;
  state.elapsed = 0;
  state.phoneRinging = true;
  state.phoneStep = 0;
  state.checkedMeter = false;
  state.fanOn = true;
  state.lampOn = true;
  state.flashlightOn = false;
  state.battery = 100;
  state.fusesCollected = 0;
  state.fusesInstalled = 0;
  state.targetHz = 18.98;
  state.displayHz = 18.98;
  state.tension = 0.25;
  state.act4Timer = 0;
  state.cameraShake = 0;
  player.pos.set(0, 1.52, 2.15);
  player.yaw = 0;
  player.pitch = -0.04;
  flashlight.intensity = 0;
  emergencyLight.intensity = 0;
  ambient.color.setHex(0x2d332f);
  ambient.intensity = 0.42;
  scene.fog.color.setHex(0x060706);
  lampLight.color.setHex(0xffcb66);
  lampLight.intensity = 3.6;
  led1.material.color.setHex(0xd94a3d);
  led2.material.color.setHex(0xd94a3d);
  fuse1.visible = false;
  fuse2.visible = false;
  handset.position.set(0, 0.16, -0.04);
  handset.rotation.y = 0;
  placeFigureStage(0);
  updateMeterTexture(18.98, false);
  ui.fuses.textContent = 'FUSÍVEIS: 0/2';
  ui.battery.textContent = 'LANTERNA: 100%';
  ui.hz.textContent = '18.98';
  setObjective('ATENDA O TELEFONE');
  ui.subtitleBox.classList.add('hidden');
  ui.toast.classList.add('hidden');
}

ui.startBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(640);
  ui.titleScreen.classList.add('hidden');
  ui.introScreen.classList.remove('hidden');
});

ui.enterBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(780);
  ui.introScreen.classList.add('hidden');
  if (ui.menuVideo) {
    ui.menuVideo.pause();
    ui.menuVideo.classList.add('hidden');
  }
  ui.hud.classList.remove('hidden');
  resetState();
  audio.setFan(true);
  audio.setDreadFrequency(0.0); // Começa sem drone contínuo!
  audio.startRingLoop();
});

ui.choiceABtn.addEventListener('click', () => finishGame('A'));
ui.choiceBBtn.addEventListener('click', () => finishGame('B'));

ui.restartBtn.addEventListener('click', () => {
  ui.endingScreen.classList.add('hidden');
  ui.hud.classList.remove('hidden');
  resetState();
  audio.setFan(true);
  audio.startRingLoop();
});

// ======================================================
// 10. LOOP PRINCIPAL
// ======================================================
let lastTime = performance.now();
const forward = new THREE.Vector3();
const right = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  // Movimento suave da câmera no menu
  if (state.mode === 'title') {
    const t = now * 0.00035;
    camera.position.set(Math.sin(t) * 0.85, 1.48, 1.4);
    camera.lookAt(-0.1, 1.15, -2.2);
    foilBlade.rotation.z = Math.sin(now * 0.06) * 0.055;
    fanBlades.rotation.x += dt * 7.5;
    renderer.render(scene, camera);
    return;
  }

  if (state.mode !== 'playing') {
    renderer.render(scene, camera);
    return;
  }

  state.elapsed += dt;

  // Relógio VHS começando em 02:14:00
  const totalSec = 2 * 3600 + 14 * 60 + Math.floor(state.elapsed);
  const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  ui.clock.textContent = `${hh}:${mm}:${ss}`;

  // Movimento do jogador (PC WASD + Celular Joystick)
  let moveX = moveStick.x;
  let moveY = moveStick.y;
  if (keys.KeyW || keys.ArrowUp) moveY -= 1;
  if (keys.KeyS || keys.ArrowDown) moveY += 1;
  if (keys.KeyA || keys.ArrowLeft) moveX -= 1;
  if (keys.KeyD || keys.ArrowRight) moveX += 1;

  const speed = 2.55;
  forward.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  right.set(Math.cos(player.yaw), 0, -Math.sin(player.yaw));

  if (Math.hypot(moveX, moveY) > 0.05) {
    const len = Math.hypot(moveX, moveY);
    const nx = moveX / Math.max(1, len);
    const ny = moveY / Math.max(1, len);
    player.pos.addScaledVector(forward, -ny * speed * dt);
    player.pos.addScaledVector(right, nx * speed * dt);
    // Passos do jogador
    if (now - state.lastStepTime > 490) {
      state.lastStepTime = now;
      audio.playFootstep((Math.random() - 0.5) * 0.25);
    }
  }

  // Limites da sala (colisão simples)
  player.pos.x = Math.max(-2.55, Math.min(2.55, player.pos.x));
  player.pos.z = Math.max(-1.62, Math.min(2.55, player.pos.z));

  // Tremor leve na câmera (tensão)
  if (state.cameraShake > 0) state.cameraShake = Math.max(0, state.cameraShake - dt * 0.9);
  const sx = (Math.random() - 0.5) * state.cameraShake * 0.08;
  const sy = (Math.random() - 0.5) * state.cameraShake * 0.08;
  camera.position.set(player.pos.x + sx, player.pos.y + sy, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

  // Exaustor e haste metálica (18.98 Hz!)
  if (state.fanOn) {
    fanBlades.rotation.x += dt * 8.2;
    foilBlade.rotation.z = Math.sin(now * 0.058) * 0.06;
  } else if (state.act === 4) {
    // Clímax: mesmo com exaustor desligado, a haste vibra VIOLENTAMENTE
    foilBlade.rotation.z = Math.sin(now * 0.095) * 0.14;
  } else {
    foilBlade.rotation.z *= 0.92;
  }

  // Telefone vibrando quando toca
  if (state.phoneRinging) {
    phoneGroup.position.x = -0.25 + Math.sin(now * 0.09) * 0.014;
  } else {
    phoneGroup.position.x = -0.25;
  }

  // Luz do abajur (pisca no Ato 4!)
  if (state.lampOn) {
    if (state.act === 4) {
      lampLight.intensity = 2.6 + Math.sin(now * 0.025) * 1.1;
    } else {
      lampLight.intensity = 3.4 + Math.sin(now * 0.008) * 0.18;
    }
  } else {
    lampLight.intensity = 0.0;
  }

  // Bateria da lanterna
  if (state.flashlightOn) {
    state.battery = Math.max(0, state.battery - dt * 1.8);
    if (state.battery === 0) {
      state.flashlightOn = false;
      flashlight.intensity = 0;
      audio.playClick(200);
    } else if (state.battery < 18) {
      flashlight.intensity = Math.random() > 0.25 ? 3.5 : 0.8;
    }
  }
  ui.battery.textContent = `LANTERNA: ${Math.ceil(state.battery)}%`;
  // Atualiza pilha diegética de 3 barras
  if (ui.batteryBars) {
    const bars = ui.batteryBars.querySelectorAll('.bar');
    const lit = state.battery > 66 ? 3 : state.battery > 33 ? 2 : state.battery > 0 ? 1 : 0;
    bars.forEach((b, i) => b.classList.toggle('on', i < lit));
    ui.batteryBars.classList.toggle('low', state.battery <= 25);
  }
  // Atualiza ícones de fusíveis
  if (ui.fuseIcons) {
    const slots = ui.fuseIcons.querySelectorAll('.fuse-slot');
    slots.forEach((s, i) => {
      s.classList.toggle('installed', i < state.fusesInstalled);
      s.classList.toggle('collected', i >= state.fusesInstalled && i < state.fusesCollected);
    });
  }

  // Figura Periférica: NUNCA se move diante dos olhos; só troca de lugar fora do centro da visão!
  if (state.figurePendingStage > 0 && !isFigureInCenterView()) {
    applyFigureStage(state.figurePendingStage);
  }
  if (figure.visible) {
    figure.lookAt(player.pos.x, 0, player.pos.z);
    const dist = figure.position.distanceTo(player.pos);
    if (dist < 2.2) {
      setFigureExpression('horror');
    } else if (state.figureStage === 2 && !isFigureInCenterView()) {
      setFigureExpression('faceless');
    } else if (state.act >= 3) {
      setFigureExpression('wide');
    }
  }

  // Estática VHS cresce com a tensão, MAS a frequência 18.98 Hz só entra em momentos de medo!
  audio.setTension(state.tension);
  let dreadIntensity = 0.0;
  if (figure.visible && isFigureInCenterView()) {
    const dist = figure.position.distanceTo(player.pos);
    dreadIntensity = Math.max(0.45, Math.min(1.0, (4.2 - dist) / 2.6));
  } else if (state.act === 4) {
    dreadIntensity = 0.95;
  } else if (state.phoneRinging && state.phoneStep >= 2) {
    dreadIntensity = 0.35;
  }
  audio.setDreadFrequency(dreadIntensity);
  ui.vhsNoise.style.opacity = String(0.05 + state.tension * 0.11 + dreadIntensity * 0.09);

  // Mini osciloscópio diegético (reta no silêncio, vermelha/agitada no medo!)
  if (ui.hzScope) {
    const sc = ui.hzScope.getContext('2d');
    sc.fillStyle = 'rgba(6, 9, 8, 0.92)';
    sc.fillRect(0, 0, 96, 28);
    sc.strokeStyle = dreadIntensity > 0.35 ? '#c93b32' : '#5dd36a';
    sc.lineWidth = 2;
    sc.beginPath();
    const amp = 1.5 + dreadIntensity * 9.5;
    for (let x = 0; x < 96; x += 2) {
      const y = 14 + Math.sin(x * 0.25 + now * (0.008 + dreadIntensity * 0.025)) * amp;
      if (x === 0) sc.moveTo(x, y);
      else sc.lineTo(x, y);
    }
    sc.stroke();
  }

  // Leitura de Hz
  state.displayHz += (state.targetHz - state.displayHz) * Math.min(1, dt * 4);
  ui.hz.textContent = state.displayHz.toFixed(2);

  // Ato 4: após 3.8s da energia voltar, abre a escolha final
  if (state.act === 4) {
    state.act4Timer += dt;
    if (state.act4Timer >= 3.8) {
      openChoice();
    }
  }

  // Timers de UI
  if (state.subtitleTimer > 0) {
    state.subtitleTimer -= dt;
    if (state.subtitleTimer <= 0) ui.subtitleBox.classList.add('hidden');
  }
  if (state.toastTimer > 0) {
    state.toastTimer -= dt;
    if (state.toastTimer <= 0) ui.toast.classList.add('hidden');
  }
  if (state.flashTimer > 0) {
    state.flashTimer -= dt;
    if (state.flashTimer <= 0) ui.flash.style.opacity = '0';
  }

  updateTarget();
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
