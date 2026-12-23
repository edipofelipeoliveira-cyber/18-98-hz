import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Registro PWA offline / tela cheia no celular
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ======================================================
// 1. UI & ESTADO GLOBAL (V2.5: SINTONIA DE FASE — SHADER PS1 GLSL + ÁUDIO 3D HRTF + IA CONTRA-VIGILANTE + ANTIFASE -18.98 Hz + DERIVA DE FASE + 2 ROTAS / 5 FINAIS)
// ======================================================
const $ = (id) => document.getElementById(id);

const ui = {
  rotateOverlay: $('rotate-overlay'),
  fullscreenLandscapeBtn: $('fullscreen-landscape-btn'),
  stage: $('stage'),
  canvas: $('game-canvas'),
  vhsCanvas: $('vhs-canvas'),
  hideOverlay: $('hide-overlay'),
  hideHudBar: $('hide-hud-bar'),
  hideStatusText: $('hide-status-text'),
  btnExitHide: $('btn-exit-hide'),
  touchControls: $('touch-controls'),
  btnCrouch: $('btn-crouch'),
  btnCrouchLabel: $('btn-crouch-label'),
  phaseBadge: $('phase-badge'),
  btnRadio: $('btn-radio'),
  btnRadioLabel: $('btn-radio-label'),
  antiphaseHud: $('antiphase-hud'),
  antiphaseCanvas: $('antiphase-canvas'),
  antiphaseDeg: $('antiphase-deg'),
  antiphaseStatus: $('antiphase-status'),
  antiphaseLockFill: $('antiphase-lock-fill'),
  antiphaseSlider: $('antiphase-slider'),
  antiphaseCloseBtn: $('antiphase-close-btn'),
  sceneFade: $('scene-fade'),
  sceneFadeText: $('scene-fade-text'),
  titleScreen: $('title-screen'),
  homeHud: $('home-hud'),
  homeRecStamp: $('home-rec-stamp'),
  homeLocStamp: $('home-loc-stamp'),
  eyelidsOverlay: $('eyelids-overlay'),
  wakeupCaption: $('wakeup-caption'),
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
  inventoryBar: $('inventory-bar'),
  docModal: $('doc-modal'),
  docPortrait: $('doc-portrait'),
  docPortraitLabel: $('doc-portrait-label'),
  docDate: $('doc-date'),
  docTitle: $('doc-title'),
  docContent: $('doc-content'),
  docCloseBtn: $('doc-close-btn'),
  notesBtn: $('notes-btn'),
  hudMuteBtn: $('hud-mute-btn'),
  hudMuteLabel: $('hud-mute-label'),
  notesModal: $('notes-modal'),
  notesProgress: $('notes-progress'),
  notesList: $('notes-list'),
  notesCloseBtn: $('notes-close-btn'),
  keypadModal: $('keypad-modal'),
  keypadSubtitle: $('keypad-subtitle'),
  keypadTitle: $('keypad-title'),
  keypadHint: $('keypad-hint'),
  keypadDisplay: $('keypad-display'),
  keypadGrid: $('keypad-grid'),
  keypadCloseBtn: $('keypad-close-btn'),
  radioModal: $('radio-modal'),
  radioFreqVal: $('radio-freq-val'),
  radioSignalBar: $('radio-signal-bar'),
  radioStatus: $('radio-status'),
  radioSlider: $('radio-slider'),
  radioCloseBtn: $('radio-close-btn'),
  choiceScreen: $('choice-screen'),
  endingScreen: $('ending-screen'),
  endingTag: $('ending-tag'),
  endingTitle: $('ending-title'),
  endingText: $('ending-text'),
  endingMeta: $('ending-meta'),
  startBtn: $('start-btn'),
  startBtnLabel: $('start-btn-label'),
  continueBtn: $('continue-btn'),
  continueBtnLabel: $('continue-btn-label'),
  audioToggleBtn: $('audio-toggle-btn'),
  audioToggleLabel: $('audio-toggle-label'),
  titleOptionsBtn: $('title-options-btn'),
  hudOptionsBtn: $('hud-options-btn'),
  settingsModal: $('settings-modal'),
  settingsCloseBtn: $('settings-close-btn'),
  settingsToTitleBtn: $('settings-to-title-btn'),
  optQuality: $('opt-quality'),
  optVhs: $('opt-vhs'),
  optPs1Shader: $('opt-ps1shader'),
  optParticles: $('opt-particles'),
  optBrightness: $('opt-brightness'),
  optBrightnessVal: $('opt-brightness-val'),
  optFov: $('opt-fov'),
  optFovVal: $('opt-fov-val'),
  optHud: $('opt-hud'),
  optHudScale: $('opt-hudscale'),
  optTouch: $('opt-touch'),
  optHudOp: $('opt-hudop'),
  optHudOpVal: $('opt-hudop-val'),
  optSens: $('opt-sens'),
  optSensVal: $('opt-sens-val'),
  optMonster: $('opt-monster'),
  optVol: $('opt-vol'),
  optVolVal: $('opt-vol-val'),
  restartBtn: $('restart-btn'),
  choiceABtn: $('choice-a-btn'),
  choiceBBtn: $('choice-b-btn'),
  choiceCBtn: $('choice-c-btn'),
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
  autowalkPill: $('autowalk-pill'),
  panicVignette: $('panic-vignette'),
  flash: $('flash-overlay'),
  scareFrame: $('scare-frame'),
  joystickZone: $('joystick-zone'),
  joystickKnob: $('joystick-knob'),
  btnAutowalk: $('btn-autowalk'),
  btnAutowalkLabel: $('btn-autowalk-label'),
  btnInteract: $('btn-interact'),
  btnFlashlight: $('btn-flashlight'),
};

const state = {
  mode: 'title', // title | home_approach | home_call | foley_fade | drive_transition | briefing | playing | reading | keypad | radio | crt_tape | final_call | notes | choice | ending
  chapter: 1,
  elapsed: 0,
  homeTimer: 0,
  driveTimer: 0,
  homeRingStarted: false,
  homeLightningDone: false,
  driveLightningFlash: 0,
  driveSpeed: 1.0,
  driveBraking: false,
  driveStopped: false,
  anexoFanStopped: false,
  phoneRinging: false,
  corridorScareDone: false,
  finalCallPlayed: false,
  freqDiscovered: false, // Lucas NÃO sabe o que é 18.98 Hz até investigar o rádio/fita!
  flashlightOn: true,
  battery: 100,
  targetHz: 18.98,
  displayHz: 18.98,
  tension: 0.24,
  lastStepTime: 0,
  subtitleTimer: 0,
  toastTimer: 0,
  flashTimer: 0,
  cameraShake: 0,
  eyePressure: 0,
  figureLookAwayTimer: 0,
  walkBobPhase: 0,
  floorTapTimer: 0,
  crouched: false,
  eyeHeight: 1.52,
  hiding: false,
  activeHideSpot: null,
  ductHintCooldown: 0,
  phaseLevel: 1, // Deriva de Fase (1=Estável, 2=Eco Mimético, 3=Ressonância, 4=Colapso -> Final D)
  gaslightTimer: 0,
  gaslightRoomText: '',
  vacuumTimer: 0,
  inBuilding: false,
  activeTarget: null,
  audioEnabled: false,
  unlockedNotes: [],
  onDocClose: null,
  secretClues: {
    rod: false,
    wallFan: false,
    clock: false,
    mug: false,
    dossier: false,
  },
  puzzles: {
    readAnexoBook: false,
    readBadge: false,
    hasFuse: false,
    hasScrewdriver: false,
    fuseInstalled: false,
    corridorUnlocked: false,
    readDanielPage: false,
    readDanielBoard: false,
    radioSolved: false,
    hasPortableRadio: false,
    checkedLockerAfterRadio: false,
    hasArchiveKey: false,
    archiveUnlocked: false,
    ventOpen: false,
    servA4Open: false,
    servCBOpen: false,
    servSMOpen: false,
    hasCarKey: false,
    patioGateUnlocked: false,
    exitDoorOpen: false,
    patioWestOpen: false,
    vestDanielOpen: false,
    subCBOpen: false,
    subServOpen: false,
    danLabOpen: false,
    labArchOpen: false,
    westSMOpen: false,
    corridorPowerOff: false,
    readArchiveDossier: false,
    hasVhsTape: false,
    vhsWatched: false,
    breakerA: false,
    breakerB: false,
  },
};

const autoWalk = {
  active: false,
  waypoints: [],
  targetObj: null,
  interactOnArrive: false,
  label: '',
};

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
  if (s.includes('DANIEL') || s.includes('RÁDIO')) return PORTRAITS.daniel;
  if (s.includes('PRESENÇA') || s.includes('TELEFONE') || s.includes('LINHA')) return PORTRAITS.presenca;
  return PORTRAITS.lucas;
}

function updateObjectiveUI() {
  const p = state.puzzles;
  let act = 1;
  let txt = '';
  if (!p.readAnexoBook) {
    act = 1;
    txt = 'Livro de ocorrências na mesa';
  } else if (!p.readBadge) {
    act = 1;
    txt = 'Crachá de Daniel na mesa';
  } else if (!p.hasFuse) {
    act = 1;
    txt = 'Fusível 30A (bancada oeste)';
  } else if (!p.fuseInstalled) {
    act = 1;
    txt = 'Instalar fusível no quadro';
  } else if (!p.corridorUnlocked) {
    act = 1;
    txt = 'PIN 0148 na porta do Corredor B';
  } else if (!p.readDanielPage) {
    act = 2;
    txt = 'Página na Sala de Daniel';
  } else if (!p.readDanielBoard) {
    act = 2;
    txt = 'Pôster acústico na parede';
  } else if (!p.radioSolved) {
    act = 2;
    txt = 'Sintonizar rádio (89.4 MHz)';
  } else if (!p.checkedLockerAfterRadio && !p.hasArchiveKey) {
    act = 2;
    txt = 'Armário de Daniel (código)';
  } else if (!p.hasArchiveKey) {
    act = 2;
    txt = 'Cofre na parede (372)';
  } else if (!p.archiveUnlocked && !p.ventOpen) {
    act = 2;
    txt = 'Abrir Arquivo (chave ou duto)';
  } else if (!p.hasVhsTape && !p.readArchiveDossier) {
    act = 3;
    txt = 'Vasculhar estantes do Arquivo';
  } else if (!p.hasVhsTape) {
    act = 3;
    txt = 'Fita VHS #04 (estante oeste)';
  } else if (!p.vhsWatched) {
    act = 3;
    txt = 'Inserir Fita #04 no monitor CRT';
  } else if (!p.breakerA || !p.breakerB) {
    act = 4;
    const rem = (!p.breakerA && !p.breakerB) ? 'disjuntores A e B' : !p.breakerA ? 'Disjuntor A (oeste)' : 'Disjuntor B (leste)';
    txt = `Desligar ${rem}`;
  } else {
    act = 4;
    txt = 'Atender celular no console';
  }
  state.chapter = act;
  if (ui.objectiveStep) ui.objectiveStep.textContent = `ATO ${act}/4`;
  if (ui.objective) ui.objective.textContent = txt;
  renderInventoryBar();
  if (state.inBuilding && state.mode !== 'ending' && state.mode !== 'title') {
    saveCheckpoint();
  }
}

const SAVE_KEY = 'hz1898_save_v25';

function countSecretClues() {
  return Object.values(state.secretClues).filter(Boolean).length;
}

function markSecretClue(key, label) {
  if (state.secretClues[key]) return;
  state.secretClues[key] = true;
  const total = countSecretClues();
  showToast(`INDÍCIO SECRETO (${total}/5): ${label}`);
  if (state.inBuilding) saveCheckpoint();
}

function saveCheckpoint() {
  try {
    const payload = {
      v: 25,
      chapter: state.chapter,
      phaseLevel: state.phaseLevel,
      elapsed: Math.floor(state.elapsed),
      freqDiscovered: state.freqDiscovered,
      anexoFanStopped: state.anexoFanStopped,
      corridorScareDone: state.corridorScareDone,
      puzzles: { ...state.puzzles },
      secretClues: { ...state.secretClues },
      unlockedNotes: state.unlockedNotes.slice(0, 28),
      pos: [Number(player.pos.x.toFixed(2)), Number(player.pos.z.toFixed(2))],
      yaw: Number(player.yaw.toFixed(2)),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch (_e) {}
}

function loadSavedCheckpoint() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.v !== 25 || !data.puzzles) return null;
    return data;
  } catch (_e) {
    return null;
  }
}

function clearCheckpoint() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (_e) {}
  refreshTitleContinueBtn();
}

function refreshTitleContinueBtn() {
  const saved = loadSavedCheckpoint();
  if (saved && ui.continueBtn) {
    ui.continueBtn.classList.remove('hidden');
    if (ui.continueBtnLabel) ui.continueBtnLabel.textContent = `CONTINUAR (ATO ${saved.chapter || 1}/4)`;
    if (ui.startBtnLabel) ui.startBtnLabel.textContent = 'NOVO JOGO';
  } else if (ui.continueBtn) {
    ui.continueBtn.classList.add('hidden');
    if (ui.startBtnLabel) ui.startBtnLabel.textContent = 'INICIAR JOGO';
  }
}

function renderInventoryBar() {
  if (!ui.inventoryBar) return;
  const items = [];
  if (state.puzzles.hasFuse && !state.puzzles.fuseInstalled) {
    items.push({ ico: './assets/ui_ps1/ico_fuse.png', label: 'FUSÍVEL 30A' });
  }
  if (state.puzzles.hasScrewdriver && !state.puzzles.ventOpen) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CHAVE FENDA' });
  }
  if (state.puzzles.hasArchiveKey && !state.puzzles.archiveUnlocked) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CHAVE ARQUIVO' });
  }
  if (state.puzzles.hasVhsTape && !state.puzzles.vhsWatched) {
    items.push({ ico: './assets/ui_ps1/ico_vhs.png', label: 'FITA VHS #04' });
  }
  if (state.puzzles.hasCarKey) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CHAVE CARRO' });
  }
  ui.inventoryBar.innerHTML = items
    .map((it) => `<span class="inv-slot"><img class="px-ico" src="${it.ico}" alt="" /><span>${it.label}</span></span>`)
    .join('');
}

function addCaseNote(title, body) {
  if (state.unlockedNotes.some((n) => n.title === title)) return;
  state.unlockedNotes.push({ title, body });
}

function showSubtitle(speaker, text, duration = 6.2, portraitKey = null) {
  ui.subtitleSpeaker.textContent = speaker;
  ui.subtitleText.textContent = text;
  if (ui.subtitlePortrait) {
    ui.subtitlePortrait.src = resolvePortrait(speaker, portraitKey);
  }
  ui.subtitleBox.classList.remove('hidden');
  state.subtitleTimer = duration;
  if (audio.initialized) {
    const up = speaker.toUpperCase();
    const isPhone = up.includes('TELEFONE') || up.includes('HENRIQUE') || up.includes('FITA') || up.includes('RÁDIO');
    const profile = up.includes('LUCAS')
      ? 'lucas'
      : up.includes('HENRIQUE')
      ? 'henrique'
      : up.includes('DANIEL')
      ? 'daniel'
      : 'presenca';
    const firstWords = text.split(' ').slice(0, 4);
    let accDelay = 0;
    firstWords.forEach((w, i) => {
      setTimeout(() => audio.speakUncannyWord(w, profile, i, firstWords.length, text, isPhone), accDelay);
      accDelay += audio.estimateWordMs(w);
    });
  }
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

function openDocument(meta, title, content, onClose = null) {
  cancelAutoWalk();
  state.mode = 'reading';
  state.onDocClose = onClose;
  ui.docDate.textContent = meta;
  ui.docTitle.textContent = title;
  ui.docContent.textContent = content;
  ui.docModal.classList.remove('hidden');
  audio.playSfx('paper_rustle', 0.8);
}

ui.docCloseBtn.addEventListener('click', () => {
  ui.docModal.classList.add('hidden');
  audio.playSfx('paper_rustle', 0.55);
  state.mode = 'playing';
  const cb = state.onDocClose;
  state.onDocClose = null;
  if (cb) cb();
});

ui.notesBtn.addEventListener('click', () => {
  if (state.mode !== 'playing') return;
  cancelAutoWalk();
  state.mode = 'notes';
  audio.playSfx('paper_rustle', 0.65);
  if (ui.notesProgress) {
    const p = state.puzzles;
    const r1 = 'ANEXO 4';
    const r2 = p.corridorUnlocked ? 'CORREDOR B' : '---';
    const r3 = (p.archiveUnlocked || p.ventOpen) ? 'ARQUIVO' : '---';
    const r4 = (p.vhsWatched || p.servSMOpen) ? 'MÁQUINAS' : '---';
    const shortcuts = [p.ventOpen ? 'DUTO' : null, (p.servCBOpen || p.servA4Open || p.servSMOpen) ? 'SERVIÇO' : null].filter(Boolean).join('+');
    ui.notesProgress.innerHTML = `<span>${r1} / ${r2} / ${r3} / ${r4}${shortcuts ? ' [' + shortcuts + ']' : ''}</span><span>INDÍCIOS: ${countSecretClues()}/5</span>`;
  }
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
ui.vhsCanvas.width = 284;
ui.vhsCanvas.height = 160;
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
    d[i + 3] = Math.random() < 0.26 ? 40 + intensity * 80 : 8;
  }
  vhsCtx.putImageData(img, 0, 0);
  if (Math.random() < 0.20 + intensity * 0.35) {
    const y = Math.floor(Math.random() * h);
    vhsCtx.fillStyle = `rgba(255,255,255,${0.20 + Math.random() * 0.35})`;
    vhsCtx.fillRect(Math.random() * w * 0.4, y, w * (0.25 + Math.random() * 0.5), 1);
  }
}

// ======================================================
// 3. ÁUDIO COMPLETO: 14 SFX REAIS + 5 MÚSICAS MP3 + VOZ ROSENBERG (TELEFONE vs SALA!)
// ======================================================
class HorrorAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.rainGain = null;
    this.rainSrc = null;
    this.dreadGain = null;
    this.musicGain = null;
    this.musicSrc = null;
    this.musicTrackMap = {};
    this.sfxMap = {};
    this.activeTrackKey = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.ringTimer = null;
    this.ringBuffer = null;
    this.ringSource = null;
    this.busySource = null;
    this.carLoopSource = null;
    this.radioStaticSrc = null;
    this.radioStaticGain = null;
    this.rodSrc = null;
    this.rodGain = null;
    this.stepIdx = 0;
    this.noiseBuffer = null;
    this.glottalWave = null;
    this.telephoneBus = null;
    this.roomVoiceBus = null;
    this.crusherCurve = null;
    this.synth10BitBus = null;
    this.fallbackCrusher = null;
    this.worklet10Bit = null;
    this.muted = false;
    this.initialized = false;
  }

  toggleMute() {
    if (!this.initialized || !this.master) return;
    this.muted = !this.muted;
    this.master.gain.setTargetAtTime(this.muted ? 0.0001 : 0.65, this.ctx.currentTime, 0.05);
    if (ui.hudMuteBtn) ui.hudMuteBtn.classList.toggle('muted', this.muted);
    if (ui.hudMuteLabel) ui.hudMuteLabel.textContent = this.muted ? 'MUDO' : 'SOM';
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

  makeRosenbergGlottalWave() {
    const N = 28;
    const real = new Float32Array(N);
    const imag = new Float32Array(N);
    for (let k = 1; k < N; k++) {
      const weight = 1.0 / Math.pow(k, 1.48);
      real[k] = weight * 0.25 * Math.cos(k * 0.4);
      imag[k] = weight * (k <= 3 ? 1.25 : 0.95);
    }
    return this.ctx.createPeriodicWave(real, imag, { disableNormalization: false });
  }

  async loadAudioFile(url) {
    try {
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const arr = await resp.arrayBuffer();
      return this.ctx ? await this.ctx.decodeAudioData(arr) : null;
    } catch (_e) {
      return null;
    }
  }

  async preloadAssets() {
    // 1. Toque real do celular (MyInstants) + Chuva suave
    this.ringBuffer = await this.loadAudioFile('./assets/audio/toque_celular.mp3');
    const rainBuf = await this.loadAudioFile('./assets/audio/chuva_suave.mp3');
    if (rainBuf && this.rainGain) {
      if (this.rainSrc) {
        try { this.rainSrc.stop(); } catch (_e) {}
      }
      const rs = this.ctx.createBufferSource();
      rs.buffer = rainBuf;
      rs.loop = true;
      rs.connect(this.rainGain);
      rs.start();
      this.rainSrc = rs;
    }

    // 2. Biblioteca completa de SFX coerentes (CC0 GitHub + foley MP3!)
    const sfxUrls = {
      door_open: './assets/audio/sfx/door_open.mp3',
      door_close: './assets/audio/sfx/door_close.mp3',
      step_tile_1: './assets/audio/sfx/step_tile_1.mp3',
      step_tile_2: './assets/audio/sfx/step_tile_2.mp3',
      step_tile_3: './assets/audio/sfx/step_tile_3.mp3',
      phone_busy_drop: './assets/audio/sfx/phone_busy_drop.mp3',
      car_transition_seq: './assets/audio/sfx/car_transition_seq.mp3',
      car_engine_loop: './assets/audio/sfx/car_engine_loop.mp3',
      breaker_clank: './assets/audio/sfx/breaker_clank.mp3',
      vhs_insert: './assets/audio/sfx/vhs_insert.mp3',
      key_unlock: './assets/audio/sfx/key_unlock.mp3',
      paper_rustle: './assets/audio/sfx/paper_rustle.mp3',
      entity_whisper_stinger: './assets/audio/sfx/entity_whisper_stinger.mp3',
      tuning_rod_hum: './assets/audio/sfx/tuning_rod_hum.mp3',
      thunder_distant: './assets/audio/sfx/thunder_distant.mp3',
      metal_tap: './assets/audio/sfx/metal_tap.mp3',
      sh1_briefing_chord: './assets/audio/sfx/sh1_briefing_chord.mp3',
      car_brake_stop: './assets/audio/sfx/car_brake_stop.mp3',
    };
    await Promise.all(
      Object.entries(sfxUrls).map(async ([k, u]) => {
        const b = await this.loadAudioFile(u);
        if (b) this.sfxMap[k] = b;
      })
    );
    if (this.sfxMap.tuning_rod_hum && state.mode === 'playing') {
      if (!this.rodSrc) this.startRodHum();
      else this.upgradeRodHumToMp3();
    }

    // 3. Músicas MP3 de terror (todas as 5 faixas!)
    const tracks = [
      ['menu', './assets/audio/musicas/01_tema_1898hz_10bit.mp3'],
      ['bedroom', './assets/audio/musicas/02_quarto_chuvoso_silent_ps1.mp3'],
      ['corridor', './assets/audio/musicas/03_corredor_puppet_combo.mp3'],
      ['machines', './assets/audio/musicas/04_sala_maquinas_ressonancia.mp3'],
      ['vhs', './assets/audio/musicas/05_fita_vhs_1998_melancolia.mp3'],
    ];
    for (const [key, url] of tracks) {
      const buf = await this.loadAudioFile(url);
      if (buf) {
        this.musicTrackMap[key] = buf;
        if (this.activeTrackKey === key && !this.musicSrc) {
          this.playMusicTrack(key, 0.25);
        }
      }
    }
  }

  init() {
    if (this.initialized) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.65;
    this.master.connect(this.ctx.destination);
    this.crusherCurve = this.make10BitCurve();

    // BARRAMENTO MESTRE 10-BIT PS1 SPU (TODOS os sons gerados em código passam por aqui!)
    // Quantização real 10-bit (1024 níveis = +-512 passos) + sample-hold ~22kHz estéreo + filtro SPU 7.8 kHz!
    this.synth10BitBus = this.ctx.createGain();
    this.synth10BitBus.gain.value = 1.0;
    const spuFilter = this.ctx.createBiquadFilter();
    spuFilter.type = 'lowpass';
    spuFilter.frequency.value = 7800;
    spuFilter.Q.value = 0.65;
    spuFilter.connect(this.master);

    this.fallbackCrusher = this.ctx.createWaveShaper();
    this.fallbackCrusher.curve = this.crusherCurve;
    this.fallbackCrusher.oversample = 'none';
    this.synth10BitBus.connect(this.fallbackCrusher);
    this.fallbackCrusher.connect(spuFilter);

    if (this.ctx.audioWorklet && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
      const workletSrc = `
        class PS1TenBitProcessor extends AudioWorkletProcessor {
          constructor() {
            super();
            this.holds = [0, 0];
            this.phase = [0, 0];
          }
          process(inputs, outputs) {
            const inp = inputs[0];
            const out = outputs[0];
            if (!inp || !out) return true;
            const steps = 512.0;
            const downsample = 2;
            for (let ch = 0; ch < out.length; ch++) {
              const iBuf = inp[ch] || inp[0];
              const oBuf = out[ch];
              if (!iBuf || !oBuf) continue;
              let hold = this.holds[ch] || 0;
              let ph = this.phase[ch] || 0;
              for (let i = 0; i < oBuf.length; i++) {
                ph++;
                if (ph >= downsample) {
                  ph = 0;
                  const s = iBuf[i];
                  if (Math.abs(s) < 0.00045) {
                    hold = 0;
                  } else {
                    const dither = (Math.random() - Math.random()) * (0.45 / steps);
                    const cl = Math.max(-1, Math.min(1, s + dither));
                    hold = Math.round(cl * steps) / steps;
                  }
                }
                oBuf[i] = hold;
              }
              this.holds[ch] = hold;
              this.phase[ch] = ph;
            }
            return true;
          }
        }
        registerProcessor('ps1-10bit-spu', PS1TenBitProcessor);
      `;
      try {
        const blobUrl = URL.createObjectURL(new Blob([workletSrc], { type: 'application/javascript' }));
        this.ctx.audioWorklet.addModule(blobUrl).then(() => {
          URL.revokeObjectURL(blobUrl);
          if (!this.ctx) return;
          const spuNode = new AudioWorkletNode(this.ctx, 'ps1-10bit-spu', {
            numberOfInputs: 1,
            numberOfOutputs: 1,
            outputChannelCount: [2],
          });
          this.synth10BitBus.disconnect(this.fallbackCrusher);
          this.synth10BitBus.connect(spuNode);
          spuNode.connect(spuFilter);
          this.worklet10Bit = spuNode;
        }).catch(() => {
          URL.revokeObjectURL(blobUrl);
        });
      } catch (_e) {}
    }

    // Chuva suave inicial (substituída por chuva_suave.mp3)
    const bufLen = this.ctx.sampleRate * 3;
    const noiseBuf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.04 * white) / 1.04;
      ch[i] = lastOut * 2.0;
    }
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuf;
    rainSrc.loop = true;
    const rainLp = this.ctx.createBiquadFilter();
    rainLp.type = 'lowpass';
    rainLp.frequency.value = 720;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.08;
    rainSrc.connect(rainLp);
    rainLp.connect(this.rainGain);
    this.rainGain.connect(this.master);
    rainSrc.start();
    this.rainSrc = rainSrc;

    // Ressonância 18.98 Hz (entra APENAS nos momentos de terror / atração da entidade!)
    this.dreadGain = this.ctx.createGain();
    this.dreadGain.gain.value = 0.0001;
    const echoDelay = this.ctx.createDelay(1.2);
    echoDelay.delayTime.value = 0.42;
    const echoFeedback = this.ctx.createGain();
    echoFeedback.gain.value = 0.42;
    echoDelay.connect(echoFeedback);
    echoFeedback.connect(echoDelay);
    this.dreadGain.connect(this.synth10BitBus);
    this.dreadGain.connect(echoDelay);
    echoDelay.connect(this.synth10BitBus);

    const lpDread = this.ctx.createBiquadFilter();
    lpDread.type = 'lowpass';
    lpDread.frequency.value = 175;
    lpDread.connect(this.dreadGain);

    // Reforço harmônico (37.96 + 56.94 + 75.92 Hz modulados a 18.98 Hz) para celular reproduzir o infrassom!
    const dreadPulseGain = this.ctx.createGain();
    dreadPulseGain.gain.value = 0.72;
    const dreadLfo = this.ctx.createOscillator();
    dreadLfo.frequency.value = 18.98;
    const dreadLfoAmt = this.ctx.createGain();
    dreadLfoAmt.gain.value = 0.28;
    dreadLfo.connect(dreadLfoAmt);
    dreadLfoAmt.connect(dreadPulseGain.gain);
    dreadPulseGain.connect(lpDread);
    dreadLfo.start();

    const oscSub = this.ctx.createOscillator();
    oscSub.type = 'sine';
    oscSub.frequency.value = 37.96;
    const oscHarm = this.ctx.createOscillator();
    oscHarm.type = 'sawtooth';
    oscHarm.frequency.value = 56.94;
    const oscMobile = this.ctx.createOscillator();
    oscMobile.type = 'triangle';
    oscMobile.frequency.value = 75.92;
    const gMobile = this.ctx.createGain();
    gMobile.gain.value = 0.42;
    oscSub.connect(dreadPulseGain);
    oscHarm.connect(dreadPulseGain);
    oscMobile.connect(gMobile);
    gMobile.connect(dreadPulseGain);
    oscSub.start();
    oscHarm.start();
    oscMobile.start();

    // Canal espacial da Haste / Diapasão metálico vibrando na mesa do Anexo 4 (passa no 10-bit SPU!)
    this.rodGain = this.ctx.createGain();
    this.rodGain.gain.value = 0.0001;
    this.rodGain.connect(this.synth10BitBus);

    // Canal de música (Camada 1: Ambiente)
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.0001;
    this.musicGain.connect(this.master);

    // V2.5 Camada 2: Batimentos Binaurais EXATOS em 18.98 Hz (110.0 Hz Esq / 128.98 Hz Dir) em 10-bit estéreo!
    this.binauralGain = this.ctx.createGain();
    this.binauralGain.gain.value = 0.0001;
    const binMerger = this.ctx.createChannelMerger(2);
    const binL = this.ctx.createOscillator();
    const binR = this.ctx.createOscillator();
    binL.type = 'sine';
    binR.type = 'sine';
    binL.frequency.value = 110.0;
    binR.frequency.value = 128.98;
    binL.connect(binMerger, 0, 0);
    binR.connect(binMerger, 0, 1);
    binMerger.connect(this.binauralGain);
    this.binauralGain.connect(this.synth10BitBus);
    binL.start();
    binR.start();

    // V2.6 Camada 3 (10-bit SPU): Pulso Industrial + Sub-Batimento Cardíaco Duplo em Proximidade Crítica!
    this.chaseGain = this.ctx.createGain();
    this.chaseGain.gain.value = 0.0001;
    const chaseOsc = this.ctx.createOscillator();
    chaseOsc.type = 'sawtooth';
    chaseOsc.frequency.value = 46.0;
    const chaseSub = this.ctx.createOscillator();
    chaseSub.type = 'triangle';
    chaseSub.frequency.value = 69.0;
    const chaseLfo = this.ctx.createOscillator();
    chaseLfo.frequency.value = 2.4;
    const chaseLfoAmt = this.ctx.createGain();
    chaseLfoAmt.gain.value = 0.48;
    const chaseMod = this.ctx.createGain();
    chaseMod.gain.value = 0.52;
    chaseLfo.connect(chaseLfoAmt);
    chaseLfoAmt.connect(chaseMod.gain);
    const chaseLp = this.ctx.createBiquadFilter();
    chaseLp.type = 'lowpass';
    chaseLp.frequency.value = 165;
    chaseOsc.connect(chaseMod);
    chaseSub.connect(chaseMod);
    chaseMod.connect(chaseLp);
    chaseLp.connect(this.chaseGain);
    this.chaseGain.connect(this.synth10BitBus);
    chaseOsc.start();
    chaseSub.start();
    chaseLfo.start();
    this.lastHapticAt = 0;

    // Ruído branco + Onda Glótica Rosenberg
    const vLen = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, vLen, this.ctx.sampleRate);
    const vn = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < vLen; i++) vn[i] = Math.random() * 2 - 1;
    this.glottalWave = this.makeRosenbergGlottalWave();

    const vocalComp = this.ctx.createDynamicsCompressor();
    vocalComp.threshold.value = -22;
    vocalComp.knee.value = 12;
    vocalComp.ratio.value = 6;
    vocalComp.attack.value = 0.004;
    vocalComp.release.value = 0.08;
    vocalComp.connect(this.synth10BitBus);

    // BARRAMENTO TELEFONE (efeito real de alto-falante de celular anos 90!)
    this.telephoneBus = this.ctx.createGain();
    this.telephoneBus.gain.value = 1.45;
    const telHp = this.ctx.createBiquadFilter();
    telHp.type = 'highpass';
    telHp.frequency.value = 520;
    telHp.Q.value = 1.2;
    const telPeak = this.ctx.createBiquadFilter();
    telPeak.type = 'peaking';
    telPeak.frequency.value = 1180;
    telPeak.Q.value = 1.8;
    telPeak.gain.value = 9.5;
    const telLp = this.ctx.createBiquadFilter();
    telLp.type = 'lowpass';
    telLp.frequency.value = 2150;
    const telDist = this.ctx.createWaveShaper();
    const dCurve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i * 2) / 1024 - 1;
      dCurve[i] = Math.tanh(x * 3.2);
    }
    telDist.curve = dCurve;
    this.telephoneBus.connect(telHp);
    telHp.connect(telPeak);
    telPeak.connect(telLp);
    telLp.connect(telDist);
    telDist.connect(vocalComp);

    // BARRAMENTO VOZ NA SALA / CARRO (sem efeito de telefone!)
    this.roomVoiceBus = this.ctx.createGain();
    this.roomVoiceBus.gain.value = 1.35;
    const roomHp = this.ctx.createBiquadFilter();
    roomHp.type = 'highpass';
    roomHp.frequency.value = 110;
    const roomLp = this.ctx.createBiquadFilter();
    roomLp.type = 'lowpass';
    roomLp.frequency.value = 4200;
    const roomEcho = this.ctx.createDelay(0.2);
    roomEcho.delayTime.value = 0.042;
    const roomEchoG = this.ctx.createGain();
    roomEchoG.gain.value = 0.16;
    this.roomVoiceBus.connect(roomHp);
    roomHp.connect(roomLp);
    roomLp.connect(vocalComp);
    roomLp.connect(roomEcho);
    roomEcho.connect(roomEchoG);
    roomEchoG.connect(vocalComp);

    this.initialized = true;
    this.preloadAssets();
    state.audioEnabled = true;
    const initVol = typeof settings !== 'undefined' ? Math.max(0.0001, (settings.volume / 100) * 0.85) : 0.65;
    this.master.gain.value = initVol;
    ui.audioToggleBtn.classList.add('active-audio');
    ui.audioToggleLabel.textContent = 'SOM: LIGADO';
  }

  playSfx(key, volume = 0.78, loop = false) {
    if (!this.initialized) return null;
    const buf = this.sfxMap[key];
    if (!buf) return null;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = loop;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g);
    g.connect(this.master);
    src.start();
    return src;
  }

  startBusyToneLoop() {
    this.stopBusyToneLoop();
    if (!this.initialized) return;
    if (this.sfxMap.phone_busy_drop) {
      this.busySource = this.playSfx('phone_busy_drop', 0.48, true);
    } else {
      this.playHangupBusyFallback();
      this.busyFallbackTimer = setInterval(() => this.playHangupBusyFallback(), 2000);
    }
  }

  stopBusyToneLoop() {
    if (this.busyFallbackTimer) {
      clearInterval(this.busyFallbackTimer);
      this.busyFallbackTimer = null;
    }
    if (this.busySource) {
      try { this.busySource.stop(); } catch (_e) {}
      this.busySource = null;
    }
  }

  playHangupBusyFallback() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const st = now + i * 0.5;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 425;
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.22, st + 0.01);
      g.gain.setValueAtTime(0.22, st + 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.25);
      osc.connect(g);
      g.connect(this.telephoneBus);
      osc.start(st);
      osc.stop(st + 0.27);
    }
  }

  startCarEngineLoop() {
    this.stopCarEngineLoop();
    this.carLoopSource = this.playSfx('car_engine_loop', 0.44, true);
  }

  stopCarEngineLoop() {
    if (this.carLoopSource) {
      try { this.carLoopSource.stop(); } catch (_e) {}
      this.carLoopSource = null;
    }
  }

  startRodHum() {
    if (!this.initialized || !this.rodGain) return;
    if (this.rodSrc) return;
    if (this.sfxMap.tuning_rod_hum) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.sfxMap.tuning_rod_hum;
      src.loop = true;
      src.connect(this.rodGain);
      src.start();
      this.rodSrc = src;
      return;
    }
    // Fallback metálico audível imediato (diapasão ~114Hz + pulso 19Hz) se o MP3 ainda estiver baixando
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = 114.0;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 18.98;
    const lfoG = this.ctx.createGain();
    lfoG.gain.value = 0.28;
    const modG = this.ctx.createGain();
    modG.gain.value = 0.55;
    lfo.connect(lfoG);
    lfoG.connect(modG.gain);
    osc.connect(modG);
    modG.connect(this.rodGain);
    osc.start();
    lfo.start();
    this.rodSrc = {
      stop: () => {
        try { osc.stop(); } catch (_e) {}
        try { lfo.stop(); } catch (_e) {}
      },
      isFallback: true,
    };
  }

  upgradeRodHumToMp3() {
    if (this.rodSrc && this.rodSrc.isFallback && this.sfxMap.tuning_rod_hum) {
      this.stopRodHum();
      this.startRodHum();
    }
  }

  setRodHumVolume(vol) {
    if (!this.initialized || !this.rodGain) return;
    const clamped = Math.max(0.0001, Math.min(0.75, vol));
    this.rodGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.14);
  }

  stopRodHum() {
    if (this.rodSrc) {
      try { this.rodSrc.stop(); } catch (_e) {}
      this.rodSrc = null;
    }
    if (this.rodGain && this.ctx) {
      this.rodGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    }
  }

  startRadioStatic() {
    this.stopRadioStatic();
    if (!this.initialized || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 1.2;
    const g = this.ctx.createGain();
    g.gain.value = 0.22;
    src.connect(bp);
    bp.connect(g);
    g.connect(this.telephoneBus);
    src.start();
    this.radioStaticSrc = src;
    this.radioStaticGain = g;
  }

  setRadioStaticLevel(lvl) {
    if (this.radioStaticGain && this.ctx) {
      this.radioStaticGain.gain.setTargetAtTime(Math.max(0.01, lvl * 0.28), this.ctx.currentTime, 0.05);
    }
  }

  stopRadioStatic() {
    if (this.radioStaticSrc) {
      try { this.radioStaticSrc.stop(); } catch (_e) {}
      this.radioStaticSrc = null;
      this.radioStaticGain = null;
    }
  }

  playMusicTrack(key, volume = 0.25) {
    if (!this.initialized) return;
    this.activeTrackKey = key;
    const buf = this.musicTrackMap[key];
    if (buf) {
      if (this.musicSrc) {
        try { this.musicSrc.stop(); } catch (_e) {}
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(this.musicGain);
      src.start();
      this.musicSrc = src;
      this.musicGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.55);
    }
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

  estimateWordMs(word) {
    const clean = (word || '').toLowerCase().replace(/[^a-zà-ú0-9]/g, '');
    const vCount = Math.max(1, Math.min(4, (clean.match(/[aáàâãeéêiíoóôõuú]+/g) || ['a']).length));
    let ms = 110 + vCount * 68;
    if (/[?!]/.test(word)) ms += 240;
    else if (word.includes('...')) ms += 290;
    else if (/[,.]/.test(word)) ms += 170;
    return ms;
  }

  speakUncannyWord(word, profile = 'henrique', wordIdx = 0, totalWords = 1, fullSentence = '', isPhone = true) {
    if (!this.initialized || !this.noiseBuffer || !this.glottalWave) return;
    const now = this.ctx.currentTime;
    const clean = (word || '').toLowerCase();
    const trimmedSentence = (fullSentence || word || '').trim();
    const targetBus = isPhone ? this.telephoneBus : this.roomVoiceBus;

    const isWordQuestion = clean.includes('?');
    const isSentenceQuestion = trimmedSentence.endsWith('?');
    const isUrgent = clean.includes('!') || trimmedSentence.endsWith('!');
    const isTrailing = clean.includes('...') || trimmedSentence.endsWith('...');
    const isComma = clean.endsWith(',');
    const isComplaining = profile === 'lucas_grumble';
    const progress = totalWords > 1 ? wordIdx / (totalWords - 1) : 0.5;

    const profiles = {
      henrique:      { baseF0: 108, fScale: 0.90, noiseMix: 0.36, vibrato: 4.5, echo: 0.0 },
      lucas:         { baseF0: 138, fScale: 1.00, noiseMix: 0.28, vibrato: 3.2, echo: 0.0 },
      lucas_grumble: { baseF0: 128, fScale: 0.97, noiseMix: 0.34, vibrato: 2.6, echo: 0.0 },
      daniel:        { baseF0: 162, fScale: 1.08, noiseMix: 0.48, vibrato: 7.2, echo: 0.035 },
      presenca:      { baseF0: 78,  fScale: 0.74, noiseMix: 0.62, vibrato: 2.0, echo: 0.14 },
    };
    const p = profiles[profile] || profiles.henrique;

    const vowelMap = {
      a: [740, 1180, 2500],
      e: [510, 1880, 2550],
      i: [300, 2280, 2980],
      o: [530, 870, 2420],
      u: [320, 780, 2240],
    };
    const normalized = clean
      .replace(/[áàâã]/g, 'a')
      .replace(/[éê]/g, 'e')
      .replace(/[í]/g, 'i')
      .replace(/[óôõ]/g, 'o')
      .replace(/[ú]/g, 'u');
    const sylMatches = normalized.match(/[aeiou]+/g) || ['a'];
    const vowels = sylMatches.map((m) => m[0]).slice(0, 4);
    const hasPlosive = /^[pbtdkg]/.test(normalized);
    const hasSibilant = /[szxcf]/.test(normalized);

    let wordPitch = 1.0;
    if (isWordQuestion || (isSentenceQuestion && progress > 0.68)) {
      wordPitch = 1.06 + progress * 0.24;
    } else if (isComplaining) {
      wordPitch = 1.04 - progress * 0.18;
    } else if (isUrgent) {
      wordPitch = 1.15 + Math.sin(progress * Math.PI) * 0.14;
    } else if (isTrailing) {
      wordPitch = 0.98 - progress * 0.20;
    } else {
      wordPitch = 1.06 + Math.sin(progress * Math.PI) * 0.10 - progress * 0.16;
    }
    if (isComma) wordPitch *= 1.08;

    const sylDur = isTrailing ? 0.115 : isComplaining ? 0.095 : 0.082;
    const stepGap = isTrailing ? 0.092 : isComplaining ? 0.078 : 0.068;

    if (isPhone) {
      const lineLen = vowels.length * stepGap + 0.08;
      const lSrc = this.ctx.createBufferSource();
      lSrc.buffer = this.noiseBuffer;
      const lBp = this.ctx.createBiquadFilter();
      lBp.type = 'bandpass';
      lBp.frequency.value = 1450;
      lBp.Q.value = 1.6;
      const lGain = this.ctx.createGain();
      lGain.gain.setValueAtTime(0.001, now);
      lGain.gain.linearRampToValueAtTime(0.095, now + 0.015);
      lGain.gain.setValueAtTime(0.085, now + lineLen - 0.02);
      lGain.gain.exponentialRampToValueAtTime(0.001, now + lineLen);
      lSrc.connect(lBp);
      lBp.connect(lGain);
      lGain.connect(this.telephoneBus);
      lSrc.start(now, Math.random() * 1.1, lineLen + 0.02);
    }

    if (hasPlosive) {
      const pl = this.ctx.createBufferSource();
      pl.buffer = this.noiseBuffer;
      const plF = this.ctx.createBiquadFilter();
      plF.type = 'lowpass';
      plF.frequency.value = 720;
      const plG = this.ctx.createGain();
      plG.gain.setValueAtTime(0.28, now);
      plG.gain.exponentialRampToValueAtTime(0.001, now + 0.018);
      pl.connect(plF);
      plF.connect(plG);
      plG.connect(targetBus);
      pl.start(now, Math.random() * 1.4, 0.022);
    }

    vowels.forEach((v, si) => {
      const t0 = now + (hasPlosive ? 0.014 : 0) + si * stepGap;
      const isLastSyl = si === vowels.length - 1;
      const nextV = vowels[Math.min(vowels.length - 1, si + 1)];
      const fmA = vowelMap[v] || vowelMap.a;
      const fmB = vowelMap[nextV] || fmA;

      let endSlope = 0.90;
      if (isLastSyl && (isWordQuestion || (isSentenceQuestion && progress > 0.70))) {
        endSlope = 1.34;
      } else if (isLastSyl && isUrgent) {
        endSlope = 1.14;
      } else if (isLastSyl && (isTrailing || isComplaining)) {
        endSlope = 0.76;
      } else if (si === 0 && vowels.length > 1) {
        endSlope = 1.07;
      }

      const f0Start = p.baseF0 * wordPitch * (0.95 + Math.random() * 0.10);
      const f0End = Math.max(52, f0Start * endSlope);

      const glot = this.ctx.createOscillator();
      glot.setPeriodicWave(this.glottalWave);
      glot.frequency.setValueAtTime(f0Start, t0);
      glot.frequency.exponentialRampToValueAtTime(f0End, t0 + sylDur);

      const vib = this.ctx.createOscillator();
      vib.frequency.value = p.vibrato + Math.random() * 1.5;
      const vibG = this.ctx.createGain();
      vibG.gain.value = f0Start * 0.022;
      vib.connect(vibG);
      vibG.connect(glot.frequency);

      const glotG = this.ctx.createGain();
      glotG.gain.value = 0.92;

      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      const nG = this.ctx.createGain();
      nG.gain.value = p.noiseMix * 0.85;

      const exc = this.ctx.createGain();
      exc.gain.setValueAtTime(0.001, t0);
      exc.gain.linearRampToValueAtTime(0.68, t0 + 0.014);
      exc.gain.setValueAtTime(0.56, t0 + sylDur * 0.65);
      exc.gain.exponentialRampToValueAtTime(0.001, t0 + sylDur + 0.022);

      glot.connect(glotG);
      glotG.connect(exc);
      nSrc.connect(nG);
      nG.connect(exc);

      const fWeights = [2.4, 2.0, 1.25];
      const fQs = [4.0, 5.2, 4.8];
      for (let fi = 0; fi < 3; fi++) {
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        const fA = Math.min(3500, fmA[fi] * p.fScale);
        const fB = Math.min(3500, fmB[fi] * p.fScale * (endSlope > 1.1 ? 1.06 : 0.96));
        bp.frequency.setValueAtTime(fA, t0);
        bp.frequency.exponentialRampToValueAtTime(fB, t0 + sylDur);
        bp.Q.value = fQs[fi];

        const fg = this.ctx.createGain();
        fg.gain.value = fWeights[fi];
        exc.connect(bp);
        bp.connect(fg);
        fg.connect(targetBus);

        if (p.echo > 0) {
          const dly = this.ctx.createDelay(0.4);
          dly.delayTime.value = p.echo;
          const dg = this.ctx.createGain();
          dg.gain.value = 0.45;
          fg.connect(dly);
          dly.connect(dg);
          dg.connect(targetBus);
        }
      }

      glot.start(t0);
      vib.start(t0);
      glot.stop(t0 + sylDur + 0.035);
      vib.stop(t0 + sylDur + 0.035);
      nSrc.start(t0, Math.random() * 1.2, sylDur + 0.035);
    });

    if (hasSibilant) {
      const ts = now + Math.max(0.02, (vowels.length - 0.5) * stepGap);
      const sib = this.ctx.createBufferSource();
      sib.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.value = isPhone ? 2050 : 3400;
      hp.Q.value = 3.2;
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.001, ts);
      sg.gain.linearRampToValueAtTime(0.16, ts + 0.008);
      sg.gain.exponentialRampToValueAtTime(0.001, ts + 0.044);
      sib.connect(hp);
      hp.connect(sg);
      sg.connect(targetBus);
      sib.start(ts, Math.random() * 1.2, 0.05);
    }
  }

  playBriefingChord() {
    if (!this.initialized) return;
    if (this.sfxMap.sh1_briefing_chord) {
      this.playSfx('sh1_briefing_chord', 0.85);
      return;
    }
    // Fallback sombrio estilo Silent Hill 1 (acorde grave abafado, sem som de app!)
    const now = this.ctx.currentTime;
    [73.42, 110.0, 174.61, 207.65].forEach((f) => {
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 520;
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.12, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.synth10BitBus);
      osc.start(now);
      osc.stop(now + 2.3);
    });
  }

  playAntigravityNotify() {
    this.playBriefingChord();
  }

  // V2.6: Teclado DTMF Dual-Tone real dos anos 90 passando pelo SPU 10-bit!
  playKeypadTone(key) {
    if (!this.initialized) return;
    const dtmf = {
      '1': [697, 1209], '2': [697, 1336], '3': [697, 1477],
      '4': [770, 1209], '5': [770, 1336], '6': [770, 1477],
      '7': [852, 1209], '8': [852, 1336], '9': [852, 1477],
      '0': [941, 1336], CLR: [320, 480], OK: [941, 1633],
    };
    const pair = dtmf[key] || [770, 1336];
    const now = this.ctx.currentTime;
    pair.forEach((f) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.008);
      g.gain.setValueAtTime(0.10, now + 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(g);
      g.connect(this.synth10BitBus);
      osc.start(now);
      osc.stop(now + 0.12);
    });
  }

  // V2.6: Trava elétrica rejeitada — pulso duplo áspero 10-bit industrial!
  playErrorBuzz() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    [0, 0.14].forEach((off) => {
      [112, 151].forEach((f) => {
        const osc = this.ctx.createOscillator();
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 680;
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.001, now + off);
        g.gain.linearRampToValueAtTime(0.13, now + off + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.11);
        osc.connect(lp);
        lp.connect(g);
        g.connect(this.synth10BitBus);
        osc.start(now + off);
        osc.stop(now + off + 0.12);
      });
    });
  }

  // V2.6: Clique mecânico estilo menu PS1 (transiente curto + pulso 10-bit SPU)
  playClick(pitch = 620) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(120, pitch * 0.24), now + 0.045);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g);
    g.connect(this.synth10BitBus);
    osc.start(now);
    osc.stop(now + 0.06);
    if (this.noiseBuffer) {
      const n = this.ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2100;
      bp.Q.value = 2.0;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.08, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      n.connect(bp);
      bp.connect(ng);
      ng.connect(this.synth10BitBus);
      n.start(now, Math.random(), 0.025);
    }
  }

  playDoorOpen() {
    if (!this.playSfx('door_open', 0.85)) {
      this.playClick(260);
    }
  }

  playCellBuzz() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 94;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 210;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.04);
    g.gain.setValueAtTime(0.11, now + 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.synth10BitBus);
    osc.start(now);
    osc.stop(now + 0.52);
  }

  playPhoneRing() {
    if (!this.initialized) return;
    this.playCellBuzz();
    if (this.ringBuffer) {
      if (this.ringSource) {
        try { this.ringSource.stop(); } catch (_e) {}
      }
      const src = this.ctx.createBufferSource();
      src.buffer = this.ringBuffer;
      const g = this.ctx.createGain();
      g.gain.value = 0.72;
      src.connect(g);
      g.connect(this.master);
      src.start();
      this.ringSource = src;
    }
  }

  playFootstep(vol = 0.36) {
    if (!this.initialized) return;
    const keys = ['step_tile_1', 'step_tile_2', 'step_tile_3'];
    const k = keys[this.stepIdx % keys.length];
    this.stepIdx++;
    if (this.sfxMap[k]) {
      this.playSfx(k, vol);
      return;
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95 + Math.random() * 25, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
    g.gain.setValueAtTime(vol * 0.5, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(g);
    g.connect(this.synth10BitBus);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playStinger() {
    if (this.sfxMap.entity_whisper_stinger) {
      this.playSfx('entity_whisper_stinger', 0.82);
      return;
    }
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    [151.84, 160.86, 303.68].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f * 0.91, now + 0.65);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      osc.connect(g);
      g.connect(this.synth10BitBus);
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  startRingLoop() {
    this.stopRingLoop();
    this.playPhoneRing();
    const gapMs = this.ringBuffer ? Math.max(2200, Math.round((this.ringBuffer.duration + 0.95) * 1000)) : 2600;
    this.ringTimer = setInterval(() => {
      if ((state.mode === 'playing' || state.mode === 'home_approach') && state.phoneRinging) {
        this.playPhoneRing();
      }
    }, gapMs);
  }

  stopRingLoop() {
    if (this.ringTimer) {
      clearInterval(this.ringTimer);
      this.ringTimer = null;
    }
    if (this.ringSource) {
      try { this.ringSource.stop(); } catch (_e) {}
      this.ringSource = null;
    }
  }

  // V2.5: Sincroniza o ouvinte 3D HRTF da Web Audio com a câmera Three.js a cada frame (zero alocação!)
  updateListener(cam) {
    if (!this.initialized || !this.ctx || !this.ctx.listener) return;
    const L = this.ctx.listener;
    const now = this.ctx.currentTime;
    if (!this._fwdVec) this._fwdVec = new THREE.Vector3();
    cam.getWorldDirection(this._fwdVec);
    if (L.positionX) {
      L.positionX.setValueAtTime(cam.position.x, now);
      L.positionY.setValueAtTime(cam.position.y, now);
      L.positionZ.setValueAtTime(cam.position.z, now);
      L.forwardX.setValueAtTime(this._fwdVec.x, now);
      L.forwardY.setValueAtTime(this._fwdVec.y, now);
      L.forwardZ.setValueAtTime(this._fwdVec.z, now);
      L.upX.setValueAtTime(0, now);
      L.upY.setValueAtTime(1, now);
      L.upZ.setValueAtTime(0, now);
    } else if (L.setPosition) {
      L.setPosition(cam.position.x, cam.position.y, cam.position.z);
      L.setOrientation(this._fwdVec.x, this._fwdVec.y, this._fwdVec.z, 0, 1, 0);
    }
  }

  // V2.5: Áudio Espacial 3D HRTF real + Oclusão Acústica de Paredes (BiquadFilter lowpass)!
  playSpatial3D(sfxKey, worldPos, volume = 0.72, occluded = false) {
    if (!this.initialized || !this.ctx) return null;
    const buf = this.sfxMap[sfxKey];
    if (!buf) return null;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = occluded ? 480 : 12000;
    const panner = this.ctx.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 1.6;
    panner.maxDistance = 28;
    panner.rolloffFactor = 1.3;
    if (panner.positionX) {
      panner.positionX.setValueAtTime(worldPos.x, now);
      panner.positionY.setValueAtTime(worldPos.y || 1.4, now);
      panner.positionZ.setValueAtTime(worldPos.z, now);
    } else if (panner.setPosition) {
      panner.setPosition(worldPos.x, worldPos.y || 1.4, worldPos.z);
    }
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(filter);
    filter.connect(panner);
    panner.connect(g);
    g.connect(this.master);
    src.start();
    return src;
  }

  // V2.5: Mimetismo Acústico 3D HRTF — projeta um eco distorcido da voz de Lucas vindo de outra sala!
  playMimeticVoice3D(worldPos, occluded = true) {
    if (!this.initialized || !this.ctx || !this.glottalWave) return;
    const now = this.ctx.currentTime;
    const panner = this.ctx.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 1.8;
    panner.maxDistance = 26;
    panner.rolloffFactor = 1.2;
    if (panner.positionX) {
      panner.positionX.setValueAtTime(worldPos.x, now);
      panner.positionY.setValueAtTime(1.5, now);
      panner.positionZ.setValueAtTime(worldPos.z, now);
    }
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = occluded ? 780 : 2100;
    const outG = this.ctx.createGain();
    outG.gain.value = 0.55;
    lp.connect(panner);
    panner.connect(outG);
    outG.connect(this.synth10BitBus);

    // 3 sílabas abafadas em formantes imitando "A-lô... quem..." com leve desafinação uncanny
    const freqs = [[132, 720], [148, 520], [118, 490]];
    freqs.forEach(([f0, form], idx) => {
      const t0 = now + idx * 0.24;
      const osc = this.ctx.createOscillator();
      osc.setPeriodicWave(this.glottalWave);
      osc.frequency.setValueAtTime(f0, t0);
      osc.frequency.exponentialRampToValueAtTime(f0 * (idx === 1 ? 1.18 : 0.84), t0 + 0.19);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = form;
      bp.Q.value = 3.6;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.65, t0 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.21);
      osc.connect(bp);
      bp.connect(g);
      g.connect(lp);
      osc.start(t0);
      osc.stop(t0 + 0.23);
    });
  }

  // V2.5: Música Dinâmica em 3 Camadas + Batimentos Binaurais 18.98 Hz + Vácuo de Antifase!
  setDynamicLayers(tensionLvl, chaseLvl, vacuumActive = false) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (vacuumActive) {
      if (this.binauralGain) this.binauralGain.gain.setTargetAtTime(0.0001, now, 0.06);
      if (this.chaseGain) this.chaseGain.gain.setTargetAtTime(0.0001, now, 0.06);
      if (this.dreadGain) this.dreadGain.gain.setTargetAtTime(0.0001, now, 0.06);
      if (this.musicGain) this.musicGain.gain.setTargetAtTime(0.0001, now, 0.08);
      return;
    }
    const tC = Math.max(0, Math.min(1, tensionLvl));
    const cC = Math.max(0, Math.min(1, chaseLvl));
    if (this.binauralGain) {
      this.binauralGain.gain.setTargetAtTime(tC < 0.05 ? 0.0001 : tC * 0.14, now, 0.25);
    }
    if (this.chaseGain) {
      this.chaseGain.gain.setTargetAtTime(cC < 0.05 ? 0.0001 : cC * 0.22, now, 0.22);
    }
    if (this.musicGain && state.mode === 'playing') {
      const targetMusic = Math.max(0.07, 0.18 - cC * 0.08);
      this.musicGain.gain.setTargetAtTime(targetMusic, now, 0.4);
    }
  }

  // V2.6: Som de Interferência Destrutiva 10-bit SPU (duas ondas convergindo + colapso para o vácuo!)
  playAntiPhaseVacuum() {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    [440, 458.98].forEach((startF) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(startF, now);
      osc.frequency.exponentialRampToValueAtTime(37.96, now + 0.58);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.64);
      osc.connect(g);
      g.connect(this.synth10BitBus);
      osc.start(now);
      osc.stop(now + 0.68);
    });
    if (this.noiseBuffer) {
      const ns = this.ctx.createBufferSource();
      ns.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3200, now);
      lp.frequency.exponentialRampToValueAtTime(90, now + 0.52);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.16, now);
      ng.gain.exponentialRampToValueAtTime(0.0005, now + 0.55);
      ns.connect(lp);
      lp.connect(ng);
      ng.connect(this.synth10BitBus);
      ns.start(now, Math.random(), 0.58);
    }
  }

  // V2.5: Háptica Mobile sincronizada ao infrassom 18.98 Hz (graceful no-op no PC/iOS)
  triggerHaptics(pattern, minGapMs = 1100) {
    if (this.muted) return;
    const nowMs = performance.now();
    if (nowMs - (this.lastHapticAt || 0) < minGapMs) return;
    this.lastHapticAt = nowMs;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch (_e) {}
  }
}

const audio = new HorrorAudio();

// ======================================================
// 4. RENDERER THREE.JS (HORIZONTAL 16:9 WIDESCREEN PIXELADO PS1)
// ======================================================
const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: false, powerPreference: 'low-power' });
renderer.setPixelRatio(1);

const camera = new THREE.PerspectiveCamera(66, 16 / 9, 0.06, 58);
camera.rotation.order = 'YXZ';

let RENDER_SCALE = 0.36;
function handleResize() {
  const rect = ui.stage.getBoundingClientRect();
  const w = Math.max(240, Math.floor(rect.width * RENDER_SCALE));
  const h = Math.max(135, Math.floor(rect.height * RENDER_SCALE));
  renderer.setSize(w, h, false);
  camera.aspect = rect.width / Math.max(1, rect.height);
  camera.updateProjectionMatrix();
}
handleResize();
window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', () => setTimeout(handleResize, 220));
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', handleResize);
}

if (ui.fullscreenLandscapeBtn) {
  ui.fullscreenLandscapeBtn.addEventListener('click', async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock('landscape');
      }
    } catch (_e) {}
    setTimeout(handleResize, 220);
  });
}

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

// V2.5: Shader GPU PS1 Real (onBeforeCompile — Vertex Snapping + Dithering Ordenado Bayer 4x4 em 15-bit)
// Inspirado nos projetos open-source GitHub picpakcode/ps1-three e codedgar/three-psx, reativo a 18.98 Hz!
const ps1Uniforms = {
  uSnapRes: { value: new THREE.Vector2(240, 135) },
  uDitherStrength: { value: 1.0 },
};

function applyPS1Shader(m) {
  if (!m || m.userData._ps1Patched) return;
  if (m.transparent && m.opacity === 0) return;
  m.userData._ps1Patched = true;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uSnapRes = ps1Uniforms.uSnapRes;
    shader.uniforms.uDitherStrength = ps1Uniforms.uDitherStrength;
    shader.vertexShader = 'uniform vec2 uSnapRes;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      `#include <project_vertex>
       vec4 ps1Snap = gl_Position;
       if (abs(ps1Snap.w) > 0.001) {
         ps1Snap.xyz /= ps1Snap.w;
         ps1Snap.xy = floor(ps1Snap.xy * uSnapRes) / uSnapRes;
         ps1Snap.xyz *= ps1Snap.w;
         gl_Position = ps1Snap;
       }`
    );
    shader.fragmentShader = 'uniform float uDitherStrength;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `#include <dithering_fragment>
       vec2 dPix = mod(floor(gl_FragCoord.xy), 4.0);
       float bayer = (
         (dPix.x < 1.0 ? (dPix.y < 1.0 ? 0.0 : dPix.y < 2.0 ? 12.0 : dPix.y < 3.0 ? 3.0 : 15.0) :
          dPix.x < 2.0 ? (dPix.y < 1.0 ? 8.0 : dPix.y < 2.0 ? 4.0 : dPix.y < 3.0 ? 11.0 : 7.0) :
          dPix.x < 3.0 ? (dPix.y < 1.0 ? 2.0 : dPix.y < 2.0 ? 14.0 : dPix.y < 3.0 ? 1.0 : 13.0) :
                         (dPix.y < 1.0 ? 10.0 : dPix.y < 2.0 ? 6.0 : dPix.y < 3.0 ? 9.0 : 5.0))
       ) / 16.0 - 0.5;
       gl_FragColor.rgb = floor((gl_FragColor.rgb + bayer * 0.036 * uDitherStrength) * 31.0 + 0.5) / 31.0;`
    );
  };
  m.needsUpdate = true;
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
        applyPS1Shader(m);
      });
    }
  });
}

const texNote = loadPS1Tex('./assets/textures_ps1/note_daniel.png');
const texCarRoad = loadPS1Tex('./assets/textures_ps1/car_road_ps1.png', 1, 10);
texCarRoad.wrapS = THREE.RepeatWrapping;
texCarRoad.wrapT = THREE.RepeatWrapping;

// ======================================================
// 5. CENA A: QUARTO 3D PS1 DE LUCAS (COM CELULAR EM PÉ PERFEITO!)
// ======================================================
const homeScene = new THREE.Scene();
homeScene.background = new THREE.Color(0x04060b);
homeScene.fog = new THREE.Fog(0x05070c, 2.2, 8.2);

homeScene.add(new THREE.AmbientLight(0x36445c, 0.72));
const homeLampLight = new THREE.PointLight(0xffcb6e, 3.8, 7.0, 1.5);
homeLampLight.position.set(0.26, 1.18, 1.38);
homeScene.add(homeLampLight);
const homeWindowLight = new THREE.PointLight(0x4f7ec0, 2.6, 7.2, 1.4);
homeWindowLight.position.set(-0.65, 1.65, -1.75);
homeScene.add(homeWindowLight);
const homeCellGlow = new THREE.PointLight(0x64ff52, 0.9, 2.0, 1.8);
homeCellGlow.position.set(-0.06, 0.80, 1.18);
homeScene.add(homeCellGlow);

gltfLoader.load('./assets/models/quarto_lucas.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  homeScene.add(gltf.scene);
});

// Celular Retrô anos 90 (prop_celular_retro.glb) sobre o criado-mudo
// Fica bonito e em pé ACIMA da caixa de diálogo (nunca tampando a tela!)
const homePhoneGroup = new THREE.Group();
homePhoneGroup.rotation.order = 'YXZ';
const homeCellRestPos = new THREE.Vector3(-0.06, 0.695, 1.18);
const homeCellCallPos = new THREE.Vector3(-0.06, 0.78, 1.18); // Erguido limpo sobre o criado-mudo (55cm da câmera!)
const homeCellRestRot = new THREE.Euler(0.0, -Math.PI / 2 - 0.14, 0.0, 'YXZ');
const homeCellCallRot = new THREE.Euler(Math.PI / 2 - 0.18, -Math.PI / 2 + 0.16, 0.0, 'YXZ');
homePhoneGroup.position.copy(homeCellRestPos);
homePhoneGroup.rotation.copy(homeCellRestRot);
homeScene.add(homePhoneGroup);

// ======================================================
// 5B. CENA A2: INTERIOR 3D PS1 DO CARRO DE LUCAS NA ESTRADA CHUVOSA! (carro_lucas.glb)
// ======================================================
const driveScene = new THREE.Scene();
driveScene.background = new THREE.Color(0x04070e);
driveScene.fog = new THREE.Fog(0x04070e, 4.0, 32.0);
driveScene.add(new THREE.AmbientLight(0x25324a, 0.75));

const carDashLight = new THREE.PointLight(0x52ff78, 0.75, 1.6, 1.8);
carDashLight.position.set(0.0, 0.96, -0.42);
driveScene.add(carDashLight);

const carHeadlight = new THREE.SpotLight(0xffe9b5, 22.0, 34.0, Math.PI / 4.2, 0.55, 1.15);
carHeadlight.position.set(0.25, 0.68, -1.85);
carHeadlight.target.position.set(0.25, 0.0, -18.0);
driveScene.add(carHeadlight, carHeadlight.target);

let carWheelMesh = null;
let carWiperL = null;
let carWiperR = null;
gltfLoader.load('./assets/models/carro_lucas.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  gltf.scene.traverse((o) => {
    if (o.name === 'Car_Wheel') carWheelMesh = o;
    if (o.name === 'Car_WiperL') carWiperL = o;
    if (o.name === 'Car_WiperR') carWiperR = o;
  });
  driveScene.add(gltf.scene);
});

// Estrada 3D molhada com rolagem contínua
const roadMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(7.2, 46.0),
  new THREE.MeshStandardMaterial({ map: texCarRoad, roughness: 0.85 })
);
roadMesh.rotation.x = -Math.PI / 2;
roadMesh.position.set(0.25, 0.0, -21.0);
driveScene.add(roadMesh);

// Postes de luz âmbar + árvores sombrias passando fora do carro em 3D!
const drivePoles = [];
const poleMat = new THREE.MeshStandardMaterial({ color: 0x1d2228, roughness: 1 });
const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffc862 });
const treeMat = new THREE.MeshStandardMaterial({ color: 0x0b120e, roughness: 1 });
for (let i = 0; i < 4; i++) {
  const g = new THREE.Group();
  const side = i % 2 === 0 ? 3.5 : -3.0;
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.8, 0.14), poleMat);
  pole.position.set(side, 2.4, 0);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.1, 0.1), poleMat);
  arm.position.set(side > 0 ? side - 0.5 : side + 0.5, 4.7, 0);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.18), bulbMat);
  bulb.position.set(side > 0 ? side - 0.95 : side + 0.95, 4.62, 0);
  const pl = new THREE.PointLight(0xffb44c, 8.0, 14.0, 1.5);
  pl.position.set(bulb.position.x, 4.4, 0);
  const tree = new THREE.Mesh(new THREE.ConeGeometry(1.35, 5.2, 5), treeMat);
  tree.position.set(side > 0 ? -4.2 : 4.6, 2.6, -2.5);
  g.add(pole, arm, bulb, pl, tree);
  g.position.z = -8 - i * 10;
  driveScene.add(g);
  drivePoles.push(g);
}

// Pátio do Bloco C + Carro 3D PS1 do Daniel estacionado (com pisca-alerta aceso na chuva!)
const blocoCApproach = new THREE.Group();
const bcBody = new THREE.Mesh(
  new THREE.BoxGeometry(13.0, 6.4, 5.2),
  new THREE.MeshStandardMaterial({ color: 0x1e2226, roughness: 1 })
);
bcBody.position.set(0.25, 3.2, 0);
const bcDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 2.5, 0.12),
  new THREE.MeshStandardMaterial({ color: 0x101316, roughness: 1 })
);
bcDoor.position.set(0.3, 1.25, 2.62);
const bcWin = new THREE.Mesh(
  new THREE.PlaneGeometry(1.9, 1.15),
  new THREE.MeshBasicMaterial({ color: 0xffd070 })
);
bcWin.position.set(2.5, 2.35, 2.62);
const bcLamp = new THREE.PointLight(0xffcb66, 9.0, 12.0, 1.4);
bcLamp.position.set(0.8, 3.2, 4.4);
blocoCApproach.add(bcBody, bcDoor, bcWin, bcLamp);

// Carro 3D PS1 do Daniel parado no pátio bem nos faróis de Lucas!
const danielCar = new THREE.Group();
const dCarPaint = new THREE.MeshStandardMaterial({ color: 0x3b4852, roughness: 0.92 });
const dCarDark = new THREE.MeshStandardMaterial({ color: 0x111316, roughness: 1 });
const dCarGlass = new THREE.MeshStandardMaterial({ color: 0x17242c, roughness: 0.7 });
const dCarBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.56, 4.15), dCarPaint);
dCarBase.position.set(0, 0.54, 0);
const dCarCabin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.52, 2.05), dCarPaint);
dCarCabin.position.set(0, 1.04, -0.15);
const dCarRearGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.40), dCarGlass);
dCarRearGlass.position.set(0, 1.04, 0.89);
const dCarBumper = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.22, 0.18), dCarDark);
dCarBumper.position.set(0, 0.34, 2.08);
const dCarPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.16), new THREE.MeshBasicMaterial({ color: 0xd8d0be }));
dCarPlate.position.set(0, 0.44, 2.09);
const dTailMat = new THREE.MeshBasicMaterial({ color: 0xb82018 });
const dTailL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.06), dTailMat);
dTailL.position.set(-0.62, 0.64, 2.08);
const dTailR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.06), dTailMat);
dTailR.position.set(0.62, 0.64, 2.08);
const dHazardMat = new THREE.MeshBasicMaterial({ color: 0xffa824 });
const dHazardL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.08), dHazardMat);
dHazardL.position.set(-0.78, 0.64, 2.08);
const dHazardR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.08), dHazardMat);
dHazardR.position.set(0.78, 0.64, 2.08);
const danielHazardLight = new THREE.PointLight(0xff9c20, 4.5, 7.0, 1.6);
danielHazardLight.position.set(0, 0.78, 2.35);
danielCar.add(dCarBase, dCarCabin, dCarRearGlass, dCarBumper, dCarPlate, dTailL, dTailR, dHazardL, dHazardR, danielHazardLight);
// 4 Rodas PS1
for (const [wx, wz] of [[-0.86, 1.25], [0.86, 1.25], [-0.86, -1.25], [0.86, -1.25]]) {
  const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.22, 8), dCarDark);
  wh.rotation.z = Math.PI / 2;
  wh.position.set(wx, 0.31, wz);
  danielCar.add(wh);
}
danielCar.position.set(-0.65, 0.0, 6.2);
danielCar.rotation.y = 0.28; // Estacionado levemente em diagonal no pátio bem nos faróis de Lucas!
blocoCApproach.add(danielCar);

blocoCApproach.position.set(0, 0, -45);
blocoCApproach.visible = false;
driveScene.add(blocoCApproach);

// Luz de relâmpago na estrada + silhueta imóvel no acostamento durante a chuva (tensão imediata!)
const driveLightningLight = new THREE.DirectionalLight(0xc2d8ff, 0.0);
driveLightningLight.position.set(-4, 12, -10);
driveScene.add(driveLightningLight);

const driveRoadFigure = new THREE.Group();
const drMat = new THREE.MeshStandardMaterial({ color: 0x090a0c, roughness: 1 });
const drTorso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.05, 0.24), drMat);
drTorso.position.set(0, 1.25, 0);
const drHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.24), drMat);
drHead.position.set(0, 1.94, 0);
const drLegs = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.85, 0.22), drMat);
drLegs.position.set(0, 0.42, 0);
driveRoadFigure.add(drTorso, drHead, drLegs);
driveRoadFigure.position.set(-2.35, 0, -18.0);
driveRoadFigure.visible = false;
driveScene.add(driveRoadFigure);

// Chuva 3D caindo na frente do para-brisa iluminada pelos faróis do carro!
const RAIN_COUNT = 96;
const driveRainPos = new Float32Array(RAIN_COUNT * 3);
for (let i = 0; i < RAIN_COUNT; i++) {
  driveRainPos[i * 3] = (Math.random() - 0.5) * 6.5;
  driveRainPos[i * 3 + 1] = Math.random() * 4.2 + 0.3;
  driveRainPos[i * 3 + 2] = -2.2 - Math.random() * 14.0;
}
const driveRainGeo = new THREE.BufferGeometry();
driveRainGeo.setAttribute('position', new THREE.BufferAttribute(driveRainPos, 3));
const driveRainPoints = new THREE.Points(
  driveRainGeo,
  new THREE.PointsMaterial({ color: 0x9bb2c8, size: 0.055, transparent: true, opacity: 0.58 })
);
driveScene.add(driveRainPoints);

// ======================================================
// 6. CENA B: COMPLEXO COMPLETO DE 4 SALAS + PUZZLES (complexo_anexo4_completo.glb)
// ======================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040608);
scene.fog = new THREE.Fog(0x050709, 2.2, 13.5);

const player = {
  pos: new THREE.Vector3(-0.6, 1.52, 1.85),
  yaw: -0.45,
  pitch: -0.06,
};

const ambient = new THREE.AmbientLight(0x222c38, 0.13);
scene.add(ambient);

const lAnexo = new THREE.PointLight(0xffcb66, 2.1, 5.6, 1.7);
lAnexo.position.set(1.15, 1.4, 0.0);
scene.add(lAnexo);

const lCorr1 = new THREE.PointLight(0x7ca6dc, 1.25, 6.8, 1.7);
lCorr1.position.set(0, 2.55, -6.2);
const lCorr2 = new THREE.PointLight(0x7ca6dc, 1.15, 6.5, 1.7);
lCorr2.position.set(0, 2.55, -11.5);
const lCorr3 = new THREE.PointLight(0x7ca6dc, 0.45, 5.8, 1.8);
lCorr3.position.set(0, 2.55, -17.2);
const lDaniel = new THREE.PointLight(0xcab77b, 1.45, 5.4, 1.7);
lDaniel.position.set(-5.2, 2.3, -13.3);
scene.add(lCorr1, lCorr2, lCorr3, lDaniel);

const lArchive = new THREE.PointLight(0x4be69c, 1.85, 6.2, 1.6);
lArchive.position.set(1.15, 1.35, -26.0);
const lArchiveTop = new THREE.PointLight(0x527468, 0.45, 6.5, 1.8);
lArchiveTop.position.set(0, 2.6, -24.5);
scene.add(lArchive, lArchiveTop);

const lMachRed = new THREE.PointLight(0xff2c24, 3.4, 10.5, 1.5);
lMachRed.position.set(0, 3.45, -37.2);
const lMachConsole = new THREE.PointLight(0x648fc4, 1.15, 5.6, 1.7);
lMachConsole.position.set(0, 1.85, -34.1);
scene.add(lMachRed, lMachConsole);

// Iluminação V3.2: Zonas sem energia reais (Duto + Corredor de Serviço Leste exigem lanterna!)
const lVent = new THREE.PointLight(0x5ca88e, 0.42, 5.8, 1.8);
lVent.position.set(-3.10, 1.08, -18.25);
const lServ1 = new THREE.PointLight(0xc96c38, 0.72, 7.2, 1.7);
lServ1.position.set(5.40, 2.35, -4.5);
const lServ2 = new THREE.PointLight(0xc96c38, 0.62, 7.0, 1.7);
lServ2.position.set(5.40, 2.35, -16.5);
const lServ3 = new THREE.PointLight(0xc96c38, 0.72, 7.2, 1.7);
lServ3.position.set(5.40, 2.35, -28.0);
// Iluminação V4.0: Pátio Externo (poste + pisca-alerta do carro + Guarita), Subestação, Vestiário, Lab Audiometria e Corredor Norte-Oeste!
const lPatioLamp = new THREE.PointLight(0xffcf82, 2.1, 11.0, 1.5);
lPatioLamp.position.set(-2.05, 3.45, 9.80);
const lPatioHazard = new THREE.PointLight(0xff8c1a, 2.6, 6.2, 1.6);
lPatioHazard.position.set(1.85, 1.20, 9.55);
const lGuarita = new THREE.PointLight(0x74c2a8, 1.15, 5.4, 1.7);
lGuarita.position.set(-6.28, 2.15, 10.90);
const lSub = new THREE.PointLight(0xe08240, 1.30, 7.2, 1.6);
lSub.position.set(3.10, 2.40, -6.95);
const lVest = new THREE.PointLight(0x88b4b8, 1.05, 7.6, 1.7);
lVest.position.set(-5.40, 2.40, -4.05);
const lLab = new THREE.PointLight(0x56d8b0, 1.35, 7.4, 1.6);
lLab.position.set(-5.82, 2.40, -20.10);
const lWestCorr = new THREE.PointLight(0xc96c38, 0.72, 7.2, 1.7);
lWestCorr.position.set(-6.08, 2.40, -29.65);
scene.add(lVent, lServ1, lServ2, lServ3, lPatioLamp, lPatioHazard, lGuarita, lSub, lVest, lLab, lWestCorr);

// Chuva 3D caindo ao vivo no Pátio Externo atrás da porta de aço!
const PATIO_RAIN_COUNT = 180;
const patioRainPos = new Float32Array(PATIO_RAIN_COUNT * 3);
for (let i = 0; i < PATIO_RAIN_COUNT; i++) {
  patioRainPos[i * 3] = -8.0 + Math.random() * 12.0;
  patioRainPos[i * 3 + 1] = 0.2 + Math.random() * 4.8;
  patioRainPos[i * 3 + 2] = 3.2 + Math.random() * 10.2;
}
const patioRainGeo = new THREE.BufferGeometry();
patioRainGeo.setAttribute('position', new THREE.BufferAttribute(patioRainPos, 3));
const patioRainPoints = new THREE.Points(
  patioRainGeo,
  new THREE.PointsMaterial({ color: 0xaec4db, size: 0.045, transparent: true, opacity: 0.58 })
);
scene.add(patioRainPoints);

const beaconLight = new THREE.PointLight(0x7be3ff, 1.8, 3.2, 1.6);
scene.add(beaconLight);

// Poeira industrial 3D flutuando no cone da lanterna nas 4 salas (vibra sob 18.98 Hz!)
const DUST_COUNT = 115;
const dustPos = new Float32Array(DUST_COUNT * 3);
for (let i = 0; i < DUST_COUNT; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 8.0;
  dustPos[i * 3 + 1] = 0.35 + Math.random() * 2.3;
  dustPos[i * 3 + 2] = 2.4 - Math.random() * 40.5;
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustPoints = new THREE.Points(
  dustGeo,
  new THREE.PointsMaterial({ color: 0xd8d0be, size: 0.032, transparent: true, opacity: 0.34 })
);
scene.add(dustPoints);

// Marcador pixelado no chão quando o usuário toca no piso para andar automaticamente!
const floorTapMarker = new THREE.Mesh(
  new THREE.RingGeometry(0.14, 0.21, 4),
  new THREE.MeshBasicMaterial({ color: 0xc7a055, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
);
floorTapMarker.rotation.x = -Math.PI / 2;
floorTapMarker.rotation.z = Math.PI / 4;
floorTapMarker.position.y = 0.03;
floorTapMarker.visible = false;
scene.add(floorTapMarker);

// V3.2: Lanterna Industrial PS1 de duplo foco (facho principal 18.5m + aura próxima + cone volumétrico + modelo 3D!)
const FLASHLIGHT_BASE_INTENSITY = 9.2;
const FLASHLIGHT_FILL_INTENSITY = 1.45;
const flashlight = new THREE.SpotLight(0xfff1cc, FLASHLIGHT_BASE_INTENSITY, 18.5, Math.PI / 5.2, 0.44, 1.25);
flashlight.position.set(0.18, -0.14, -0.25);
flashlight.target.position.set(0, -0.04, -5.0);
camera.add(flashlight);
camera.add(flashlight.target);

const flashlightFill = new THREE.PointLight(0xffe6b0, FLASHLIGHT_FILL_INTENSITY, 3.6, 1.8);
flashlightFill.position.set(0.20, -0.16, -0.58);
camera.add(flashlightFill);

const handRimLight = new THREE.PointLight(0x8899aa, 0.24, 1.05, 2.0);
handRimLight.position.set(-0.08, 0.08, -0.16);
camera.add(handRimLight);

const playerHandGroup = new THREE.Group();
const torchRig = new THREE.Group();
torchRig.position.set(0.24, -0.22, -0.44);
torchRig.rotation.set(0.03, 0.14, -0.02);
playerHandGroup.add(torchRig);

// Cone volumétrico sutil de poeira iluminada saindo exatamente da lente da lanterna
const torchBeamMat = new THREE.MeshBasicMaterial({
  color: 0xffecc0,
  transparent: true,
  opacity: 0.042,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
});
const torchBeamCone = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.42, 2.2, 10, 1, true), torchBeamMat);
torchBeamCone.rotation.x = Math.PI / 2;
torchBeamCone.position.set(-0.029, 0.004, -1.27);
torchRig.add(torchBeamCone);

let torchLensMesh = null;
let torchSwitchMesh = null;
let torchSwitchRestZ = 0;
let torchClickKick = 0;
let torchPrevYaw = -0.45;
let torchPrevPitch = -0.06;
let torchSwayX = 0;
let torchSwayY = 0;

gltfLoader.load('./assets/models/prop_lanterna_ps1.glb?v=33', (gltf) => {
  const m = gltf.scene;
  m.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    o.material = o.material.clone();
    if (o.material.map) {
      o.material.map.magFilter = THREE.NearestFilter;
      o.material.map.minFilter = THREE.NearestFilter;
      o.material.map.generateMipmaps = false;
      o.material.map.needsUpdate = true;
    }
    if (o.name === 'Torch_Lens') torchLensMesh = o;
    if (o.name === 'Torch_Switch') {
      torchSwitchMesh = o;
      torchSwitchRestZ = o.position.z;
    }
  });
  torchRig.add(m);
  syncFlashlightVisuals(1.0);
});

camera.add(playerHandGroup);
scene.add(camera);

let complexModel = null;
const giantFanPivot = new THREE.Group();
giantFanPivot.position.set(0, 2.0, -38.58);
scene.add(giantFanPivot);
let giantFanBlades = [];
let foilBladeMesh = null;
let breakerLedMesh = null;
let keypadLedMesh = null;
let safeLedMesh = null;
let exitDoorLedMesh = null;
let patioGateLedMesh = null;
let subPowerLedMesh = null;
let smBreakerALever = null;
let smBreakerBLever = null;
let smBreakerARestRot = new THREE.Euler();
let smBreakerBRestRot = new THREE.Euler();
let arTapeBoxMesh = null;
let ventGrateMesh = null;
let doorA4Leaf = null;
let doorArchLeaf = null;
let doorMachLeaf = null;
let doorServA4Leaf = null;
let doorServCBLeaf = null;
let doorServSMLeaf = null;
let doorExitLeaf = null;
let doorPatioWestLeaf = null;
let doorVestDanielLeaf = null;
let doorSubCBLeaf = null;
let doorSubServLeaf = null;
let doorDanLabLeaf = null;
let doorLabArchLeaf = null;
let doorWestSMLeaf = null;
const doorTargets = {
  a4: 0, arch: 0, mach: 0, servA4: 0, servCB: 0, servSM: 0,
  exit: 0, patioWest: 0, vestDaniel: 0, subCB: 0, subServ: 0, danLab: 0, labArch: 0, westSM: 0,
};

const anexoPhoneAnchor = new THREE.Group();
anexoPhoneAnchor.position.set(1.75, 0.865, 0.05);
scene.add(anexoPhoneAnchor);

const consolePhoneAnchor = new THREE.Group();
consolePhoneAnchor.position.set(0.45, 1.06, -34.1);
scene.add(consolePhoneAnchor);

gltfLoader.load('./assets/models/complexo_anexo4_completo.glb?v=40', (gltf) => {
  complexModel = gltf.scene;
  makePS1MaterialsInModel(complexModel);
  let fanHubMesh = null;
  complexModel.traverse((o) => {
    if (o.name === 'A4_Phone' || o.name === 'SM_Phone') o.visible = false;
    if (o.name && o.name.startsWith('SM_FanBlade')) giantFanBlades.push(o);
    if (o.name === 'SM_FanHub') fanHubMesh = o;
    if (o.name === 'A4_FoilBlade') foilBladeMesh = o;
    if (o.name === 'Puz_A4_BreakerLED') {
      if (o.material) o.material = o.material.clone();
      breakerLedMesh = o;
    }
    if (o.name === 'Puz_A4_KeypadLED') {
      if (o.material) o.material = o.material.clone();
      keypadLedMesh = o;
    }
    if (o.name === 'Puz_Dan_SafeLED') {
      if (o.material) o.material = o.material.clone();
      safeLedMesh = o;
    }
    if (o.name === 'Door_A4_Exit_LED') {
      if (o.material) o.material = o.material.clone();
      exitDoorLedMesh = o;
      setMeshTint(exitDoorLedMesh, 0x42e868, 0x28b84c);
    }
    if (o.name === 'Patio_Gate_LED') {
      if (o.material) o.material = o.material.clone();
      patioGateLedMesh = o;
      setMeshTint(
        patioGateLedMesh,
        state.puzzles.patioGateUnlocked ? 0x42e868 : 0xf2281e,
        state.puzzles.patioGateUnlocked ? 0x28b84c : 0xd42218
      );
    }
    if (o.name === 'Sub_PowerLED') {
      if (o.material) o.material = o.material.clone();
      subPowerLedMesh = o;
      setMeshTint(
        subPowerLedMesh,
        state.puzzles.corridorPowerOff ? 0xf2281e : 0x42e868,
        state.puzzles.corridorPowerOff ? 0xd42218 : 0x28b84c
      );
    }
    if (o.name === 'Puz_SM_BreakerA_Lever') {
      if (o.material) o.material = o.material.clone();
      smBreakerALever = o;
      smBreakerARestRot.copy(o.rotation);
    }
    if (o.name === 'Puz_SM_BreakerB_Lever') {
      if (o.material) o.material = o.material.clone();
      smBreakerBLever = o;
      smBreakerBRestRot.copy(o.rotation);
    }
    if (o.name === 'Puz_AR_TapeBox') arTapeBoxMesh = o;
    if (o.name === 'Vent_Grate_Daniel') ventGrateMesh = o;
    if (o.name === 'Door_A4_to_CB_Leaf') doorA4Leaf = o;
    if (o.name === 'Door_CB_to_Arch_Leaf') doorArchLeaf = o;
    if (o.name === 'Door_AR_to_Mach_Leaf') doorMachLeaf = o;
    if (o.name === 'Door_Serv_A4_Leaf') doorServA4Leaf = o;
    if (o.name === 'Door_Serv_CB_Leaf') doorServCBLeaf = o;
    if (o.name === 'Door_Serv_SM_Leaf') doorServSMLeaf = o;
    if (o.name === 'Door_A4_Exit_Leaf') doorExitLeaf = o;
    if (o.name === 'Door_Patio_West_Leaf') doorPatioWestLeaf = o;
    if (o.name === 'Door_Vest_Daniel_Leaf') doorVestDanielLeaf = o;
    if (o.name === 'Door_Sub_CB_Leaf') doorSubCBLeaf = o;
    if (o.name === 'Door_Sub_Serv_Leaf') doorSubServLeaf = o;
    if (o.name === 'Door_Dan_Lab_Leaf') doorDanLabLeaf = o;
    if (o.name === 'Door_Lab_Arch_Leaf') doorLabArchLeaf = o;
    if (o.name === 'Door_West_SM_Leaf') doorWestSMLeaf = o;
  });
  scene.add(complexModel);
  scene.updateMatrixWorld(true);
  if (fanHubMesh) giantFanPivot.attach(fanHubMesh);
  giantFanBlades.forEach((b) => giantFanPivot.attach(b));
});

gltfLoader.load('./assets/models/prop_celular_retro.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  const cHome = gltf.scene.clone(true);
  homePhoneGroup.add(cHome);

  const cConsole = gltf.scene.clone(true);
  cConsole.scale.setScalar(1.35);
  cConsole.rotation.set(0, 0.4, 0);
  consolePhoneAnchor.add(cConsole);
});

gltfLoader.load('./assets/models/prop_rotary_phone.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  const pAnexo = gltf.scene.clone(true);
  pAnexo.rotation.y = -Math.PI / 2;
  anexoPhoneAnchor.add(pAnexo);
});

// ======================================================
// 7. 26 PONTOS INTERATIVOS (4 PUZZLES DEDUTIVOS + TODOS OS MÓVEIS EXAMINÁVEIS!)
// ======================================================
const interactables = [];
const worldTargets = {};

function addStoryTrigger(id, label, pos, size, maxDist = 3.2, visibleMesh = null, standPos = null) {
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
  obj.userData.standPos = standPos || [pos[0], pos[2]];
  scene.add(obj);
  interactables.push(obj);
  worldTargets[id] = obj;
  return obj;
}

// --- SALA 1: ANEXO 4 (11 pontos interativos — mesa, diapasão, crachá, bancada, ventilador, quadro, teclado...) ---
const anexoNotebook = new THREE.Mesh(
  new THREE.BoxGeometry(0.42, 0.06, 0.48),
  new THREE.MeshBasicMaterial({ map: texNote })
);
anexoNotebook.rotation.y = 0.28;
addStoryTrigger('anexo_notebook', 'LIVRO DE OCORRÊNCIAS (DANIEL)', [1.45, 0.89, -0.18], [0.50, 0.30, 0.50], 3.4, anexoNotebook, [0.35, -0.25]);

const texDanielBadge = loadPS1Tex('./assets/textures_ps1/portrait_daniel.png');
const danielDeskBadge = new THREE.Mesh(
  new THREE.BoxGeometry(0.20, 0.025, 0.20),
  new THREE.MeshBasicMaterial({ map: texDanielBadge })
);
danielDeskBadge.rotation.y = -0.22;
addStoryTrigger('anexo_badge', 'CRACHÁ DE DANIEL NA MESA', [1.22, 0.88, 0.28], [0.34, 0.18, 0.34], 3.3, danielDeskBadge, [0.35, 0.35]);

// Haste de Calibração / Diapasão metálico vibrando na morsa (A4_FoilBlade / A4_FoilVice)
addStoryTrigger('anexo_rod', 'HASTE METÁLICA VIBRANDO (DIAPASÃO)', [2.35, 1.18, 0.0], [0.46, 0.72, 0.46], 3.5, null, [0.45, 0.75]);

// Fusível 30A brilhando na bancada de ferramentas (Parede Oeste do Anexo 4)
const fuseMesh = new THREE.Mesh(
  new THREE.CylinderGeometry(0.04, 0.04, 0.18, 8),
  new THREE.MeshStandardMaterial({ color: 0xe6b84c, emissive: 0x805510, roughness: 0.7 })
);
fuseMesh.rotation.z = Math.PI / 2;
addStoryTrigger('anexo_fuse', 'FUSÍVEL INDUSTRIAL 30A', [-2.55, 0.82, -0.58], [0.46, 0.38, 0.46], 3.3, fuseMesh, [-1.75, -0.58]);

// Quadro de disjuntores & Teclado eletrônico ao lado da porta do Corredor B
addStoryTrigger('anexo_breaker', 'QUADRO DE DISJUNTORES (SEM FUSÍVEL)', [-1.22, 1.48, -2.92], [0.68, 0.88, 0.48], 3.3, null, [-1.15, -2.05]);
addStoryTrigger('anexo_keypad', 'TECLADO ELETRÔNICO (CORREDOR B)', [0.86, 1.34, -2.92], [0.52, 0.58, 0.48], 3.3, null, [0.78, -2.05]);
addStoryTrigger('anexo_locked_door', 'PORTA DO CORREDOR B (TRANCADA)', [0.0, 1.25, -3.02], [1.1, 2.0, 0.36], 3.3, null, [0.0, -2.05]);
addStoryTrigger('anexo_phone', 'TELEFONE FIXO DO ANEXO 4', [1.75, 0.98, 0.05], [0.42, 0.32, 0.42], 3.3, null, [0.35, 0.05]);

// Props examináveis do Anexo 4 (todos respondem com fala coerente do Lucas!)
addStoryTrigger('anexo_wall_fan', 'INTERRUPTOR DO VENTILADOR (PAREDE)', [-2.88, 1.24, 0.0], [0.42, 0.52, 0.46], 3.3, null, [-1.95, 0.0]);
addStoryTrigger('anexo_toolbox', 'CAIXA DE FERRAMENTAS', [-2.68, 0.92, -1.18], [0.52, 0.36, 0.42], 3.3, null, [-1.75, -1.15]);
addStoryTrigger('anexo_lamp', 'ABAJUR DA MESA', [1.15, 1.24, 0.0], [0.24, 0.32, 0.24], 3.1, null, [0.35, 0.0]);
addStoryTrigger('anexo_chair', 'CADEIRA DO ANEXO 4', [0.62, 0.52, 0.09], [0.54, 0.72, 0.54], 3.0, null, [-0.15, 0.35]);
addStoryTrigger('anexo_exit_door', 'PORTA DE AÇO — PÁTIO EXTERNO', [0.0, 1.25, 3.05], [1.3, 2.18, 0.35], 3.3, null, [0.0, 1.85]);

// --- SALA 2: CORREDOR B & SALA DE DESCANSO DE DANIEL (9 pontos interativos!) ---
addStoryTrigger('corridor_sign', 'PLACA DO SETOR ACÚSTICO', [1.18, 1.48, -7.8], [0.32, 0.55, 0.85], 3.2, null, [0.2, -7.8]);

const danielPage = new THREE.Mesh(
  new THREE.BoxGeometry(0.32, 0.025, 0.42),
  new THREE.MeshBasicMaterial({ map: texNote })
);
danielPage.rotation.y = -0.22;
addStoryTrigger('daniel_note', 'PÁGINA ARRANCADA DE DANIEL', [-5.70, 0.774, -13.15], [0.44, 0.24, 0.44], 3.4, danielPage, [-4.55, -13.12]);
addStoryTrigger('daniel_radio', 'RÁDIO ANALÓGICO DE DANIEL', [-5.58, 0.88, -13.48], [0.44, 0.34, 0.44], 3.4, null, [-4.55, -13.52]);
addStoryTrigger('daniel_board', 'PÔSTER ACÚSTICO NA PAREDE', [-5.55, 1.56, -15.26], [0.82, 0.76, 0.36], 3.4, null, [-5.25, -14.25]);
addStoryTrigger('daniel_locker', 'ARMÁRIO DE VESTIÁRIO (DANIEL)', [-4.25, 1.12, -11.58], [1.18, 1.95, 0.62], 3.4, null, [-4.25, -12.35]);
addStoryTrigger('daniel_safe', 'COFRE DE CHAVES (TRANCADO)', [-4.20, 1.42, -15.20], [0.64, 0.72, 0.48], 3.4, null, [-4.20, -14.25]);
addStoryTrigger('daniel_clock', 'RELÓGIO PARADO (01:48)', [-7.40, 1.88, -13.30], [0.35, 0.42, 0.58], 3.6, null, [-4.75, -13.30]);
addStoryTrigger('daniel_mug', 'CANECA DE CAFÉ', [-6.08, 0.82, -13.10], [0.28, 0.26, 0.28], 3.4, null, [-4.65, -13.05]);
addStoryTrigger('daniel_chair', 'CADEIRA DE DANIEL', [-5.11, 0.52, -13.29], [0.52, 0.72, 0.52], 3.0, null, [-4.35, -13.29]);
addStoryTrigger('archive_door_lock', 'PORTA DO ARQUIVO (TRANCADA)', [0.0, 1.32, -20.95], [1.25, 2.0, 0.48], 3.4, null, [0.0, -19.8]);

// --- SALA 3: ARQUIVO ANALÓGICO (6 pontos interativos!) ---
addStoryTrigger('archive_vhs_box', 'CAIXA COM FITA VHS #04 (OESTE)', [-1.95, 1.25, -25.80], [0.78, 0.68, 0.78], 3.5, null, [-1.35, -25.80]);
addStoryTrigger('archive_dossier', 'PASTA CONFIDENCIAL (1998-B)', [1.95, 1.25, -23.40], [0.78, 0.68, 0.78], 3.5, null, [1.30, -23.40]);
addStoryTrigger('archive_old_tapes', 'FITAS ANTIGAS (1996-1997)', [-2.05, 1.25, -23.20], [0.76, 0.72, 0.76], 3.4, null, [-1.35, -23.20]);
addStoryTrigger('archive_crt', 'VIDEOCASSETE / MONITOR CRT', [1.35, 1.05, -26.65], [0.98, 0.78, 0.78], 3.6, null, [0.55, -25.55]);
addStoryTrigger('archive_chair', 'CADEIRA DO MONITOR', [1.22, 0.52, -26.04], [0.52, 0.72, 0.52], 3.0, null, [0.20, -25.80]);
addStoryTrigger('archive_mach_door', 'PORTA DA SALA DAS MÁQUINAS', [0.0, 1.32, -29.95], [1.25, 2.0, 0.48], 3.4, null, [0.0, -28.85]);

// --- SALA 4: SALA DAS MÁQUINAS (5 pontos interativos!) ---
addStoryTrigger('sm_breaker_a', 'DISJUNTOR DE FASE A (OESTE)', [-4.22, 1.48, -35.0], [0.68, 0.98, 0.88], 3.6, null, [-3.15, -35.0]);
addStoryTrigger('sm_breaker_b', 'DISJUNTOR DE FASE B (LESTE)', [4.22, 1.48, -35.0], [0.68, 0.98, 0.88], 3.6, null, [3.15, -35.0]);
addStoryTrigger('final_console', 'CONSOLE DA TURBINA / CELULAR', [0.0, 1.15, -34.1], [1.9, 0.68, 0.95], 3.8, null, [0.0, -32.65]);
addStoryTrigger('sm_turbine', 'TURBINA GIGANTE DE EXAUSTÃO', [0.0, 1.75, -38.15], [2.4, 2.2, 0.9], 4.0, null, [0.0, -36.55]);
addStoryTrigger('sm_pipes', 'TUBULAÇÃO VIBRANDO', [-4.15, 1.35, -32.2], [0.55, 1.2, 1.2], 3.4, null, [-3.15, -32.2]);

// --- V2.0 ATALHOS EM LOOP (DUTO AGACHADO + 3 PORTAS DO CORREDOR DE SERVIÇO LESTE) ---
addStoryTrigger('vent_grate', 'GRADE DE VENTILAÇÃO (PARAFUSADA)', [-3.10, 0.72, -15.48], [1.10, 1.32, 0.30], 3.3, null, [-3.10, -14.50]);
addStoryTrigger('serv_door_a4', 'PORTA DE SERVIÇO (FERROLHO)', [3.04, 1.25, -1.80], [0.36, 2.0, 1.15], 3.3, null, [2.25, -1.80]);
addStoryTrigger('serv_door_cb', 'PORTA DE SERVIÇO LESTE (FERROLHO)', [1.54, 1.25, -11.50], [0.36, 2.0, 1.15], 3.3, null, [0.85, -11.50]);
addStoryTrigger('serv_door_sm', 'PORTA DE SERVIÇO (MÁQUINAS)', [4.52, 1.25, -31.80], [0.36, 2.0, 1.15], 3.4, null, [5.15, -31.80]);

// --- V2.0 ESCONDERIJOS FUNCIONAIS (4 PONTOS COM FRESTA & ESPIAR 360°) ---
// Obs: o 2º esconderijo é o próprio 'daniel_locker' na Sala de Daniel!
addStoryTrigger('hide_a4_desk', 'ESCONDER DEBAIXO DA MESA', [1.12, 0.36, -0.22], [0.72, 0.54, 0.82], 3.2, null, [0.25, -0.25]);
addStoryTrigger('hide_ar_shelf', 'ESCONDER ATRÁS DAS ESTANTES', [-2.12, 0.92, -28.00], [0.72, 1.45, 0.96], 3.2, null, [-1.50, -28.00]);
addStoryTrigger('hide_serv_locker', 'ESCONDER NO ARMÁRIO DE SERVIÇO', [5.80, 1.05, -17.50], [0.66, 1.98, 0.98], 3.2, null, [5.12, -17.50]);

// --- V2.5 ROTA DE FUGA #2: CHAVE DO CARRO DE DANIEL + RELÉ DO PORTÃO (NO CORREDOR DE SERVIÇO LESTE!) ---
const carKeyMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.14, 0.20, 0.05),
  new THREE.MeshStandardMaterial({ color: 0xe6be56, emissive: 0x6b4c10, roughness: 0.85 })
);
applyPS1Shader(carKeyMesh.material);
addStoryTrigger('serv_patio_key', 'CHAVE DO CARRO DE DANIEL (GANCHO)', [6.08, 1.18, -6.50], [0.36, 0.44, 0.52], 3.2, carKeyMesh, [5.15, -6.50]);

const patioRelayBox = new THREE.Group();
const relayBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.16, 0.42, 0.32),
  new THREE.MeshStandardMaterial({ color: 0x2c3034, roughness: 1.0 })
);
applyPS1Shader(relayBody.material);
const patioRelayLedMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.06, 0.08, 0.08),
  new THREE.MeshStandardMaterial({ color: 0xf2281e, emissive: 0xd42218, roughness: 0.7 })
);
patioRelayLedMesh.position.set(-0.09, 0.12, 0);
patioRelayBox.add(relayBody, patioRelayLedMesh);
addStoryTrigger('serv_gate_relay', 'RELÉ DO PORTÃO DO PÁTIO (TRAVADO)', [6.10, 1.42, -25.00], [0.42, 0.62, 0.58], 3.2, patioRelayBox, [5.15, -25.00]);

// --- V4.0 NOVAS ÁREAS (PÁTIO EXTERNO, GUARITA, SUBESTAÇÃO, VESTIÁRIO, CABINE AUDIOMETRIA, CORREDOR NORTE-OESTE) ---
addStoryTrigger('patio_daniel_car', 'CARRO DE DANIEL (PISCA-ALERTA)', [1.85, 1.05, 9.55], [1.9, 1.4, 4.2], 3.8, null, [0.15, 9.55]);
addStoryTrigger('patio_street_gate', 'PORTÃO DA RUA (TRAVADO)', [0.0, 1.45, 13.30], [3.4, 2.6, 0.4], 3.5, null, [0.0, 12.10]);
addStoryTrigger('guarita_logbook', 'CADERNO DA PORTARIA (00:15)', [-7.10, 0.98, 10.90], [0.55, 0.35, 0.70], 3.2, null, [-5.90, 10.90]);
addStoryTrigger('hide_guarita_desk', 'ESCONDER SOB BALCÃO DA GUARITA', [-7.10, 0.45, 11.70], [0.75, 0.75, 0.85], 3.0, null, [-5.90, 11.70]);
addStoryTrigger('door_patio_west', 'PORTA LATERAL — VESTIÁRIO', [-5.20, 1.25, 3.10], [1.2, 2.15, 0.38], 3.3, null, [-5.20, 4.15]);
addStoryTrigger('door_vest_daniel', 'PORTA VESTIÁRIO ↔ SALA DE DANIEL', [-5.20, 1.25, -11.20], [1.2, 2.15, 0.38], 3.3, null, [-5.20, -10.15]);
addStoryTrigger('hide_vest_stall', 'ESCONDER NA CABINE DO VESTIÁRIO', [-6.45, 1.15, -4.00], [0.95, 1.90, 1.10], 3.2, null, [-5.30, -4.00]);
addStoryTrigger('vest_note', 'BILHETE NO ARMÁRIO DO VESTIÁRIO', [-3.68, 1.32, -8.80], [0.55, 0.75, 1.20], 3.2, null, [-4.55, -8.80]);
addStoryTrigger('door_sub_cb', 'PORTA SUBESTAÇÃO (CORREDOR B)', [1.60, 1.25, -7.00], [0.38, 2.15, 1.2], 3.3, null, [0.75, -7.00]);
addStoryTrigger('door_sub_serv', 'PORTA SUBESTAÇÃO (SERVIÇO)', [4.60, 1.25, -7.00], [0.38, 2.15, 1.2], 3.3, null, [3.95, -7.00]);
addStoryTrigger('sub_power_switch', 'CHAVE GERAL DE LUZ (CORREDOR B)', [3.10, 1.45, -10.50], [0.75, 0.90, 0.40], 3.2, null, [3.10, -9.95]);
addStoryTrigger('door_dan_lab', 'PORTA CABINE DE AUDIOMETRIA', [-5.80, 1.25, -15.40], [1.2, 2.15, 0.38], 3.3, null, [-5.80, -14.40]);
addStoryTrigger('door_lab_arch', 'PORTA LABORATÓRIO ↔ ARQUIVO', [-4.00, 1.25, -22.80], [0.38, 2.15, 1.2], 3.3, null, [-4.85, -22.80]);
addStoryTrigger('lab_audio_report', 'RELATÓRIO DE AUDIOMETRIA (1998)', [-6.68, 0.96, -19.25], [0.65, 0.45, 0.60], 3.2, null, [-5.90, -18.25]);
addStoryTrigger('lab_decoy_btn', 'BOTÃO DE PULSO ACÚSTICO (ISCA)', [-6.12, 0.92, -19.25], [0.42, 0.38, 0.42], 3.2, null, [-5.55, -18.25]);
addStoryTrigger('hide_west_locker', 'ARMÁRIO DO CORREDOR NORTE-OESTE', [-7.15, 1.15, -29.00], [0.68, 1.95, 1.00], 3.2, null, [-6.25, -29.00]);
addStoryTrigger('door_west_sm', 'PORTA NORTE-OESTE ↔ MÁQUINAS', [-4.50, 1.25, -33.00], [0.38, 2.15, 1.2], 3.3, null, [-5.45, -33.00]);

const HIDE_SPOTS = {
  hide_a4_desk: {
    id: 'hide_a4_desk',
    label: 'DEBAIXO DA MESA (ANEXO 4)',
    camPos: [1.32, 0.54, -0.34],
    baseYaw: 0.32,
    exitPos: [0.25, -0.25],
  },
  daniel_locker: {
    id: 'daniel_locker',
    label: 'ARMÁRIO DE DANIEL',
    camPos: [-4.25, 1.36, -11.68],
    baseYaw: 0.0,
    exitPos: [-4.25, -12.35],
  },
  hide_ar_shelf: {
    id: 'hide_ar_shelf',
    label: 'ESTANTES DO ARQUIVO',
    camPos: [-2.42, 0.96, -28.00],
    baseYaw: -Math.PI / 2,
    exitPos: [-1.50, -28.00],
  },
  hide_serv_locker: {
    id: 'hide_serv_locker',
    label: 'ARMÁRIO DO CORREDOR DE SERVIÇO',
    camPos: [5.72, 1.38, -17.50],
    baseYaw: Math.PI / 2,
    exitPos: [5.12, -17.50],
  },
  hide_guarita_desk: {
    id: 'hide_guarita_desk',
    label: 'BALCÃO DA GUARITA (PÁTIO)',
    camPos: [-7.05, 0.56, 11.40],
    baseYaw: -Math.PI / 2,
    exitPos: [-5.85, 11.40],
  },
  hide_vest_stall: {
    id: 'hide_vest_stall',
    label: 'CABINE DO VESTIÁRIO',
    camPos: [-6.75, 1.18, -4.00],
    baseYaw: -Math.PI / 2,
    exitPos: [-5.30, -4.00],
  },
  hide_west_locker: {
    id: 'hide_west_locker',
    label: 'ARMÁRIO NORTE-OESTE',
    camPos: [-7.04, 1.38, -29.00],
    baseYaw: -Math.PI / 2,
    exitPos: [-6.15, -29.00],
  },
};

// ======================================================
// 8. A PRESENÇA (CORPO 3D + ROSTO 2D QUE TROCA DE EXPRESSÃO POR ATO!)
// ======================================================
const figure = new THREE.Group();
figure.visible = false;
scene.add(figure);

const texFaceBlank = loadPS1Tex('./assets/textures_ps1/face_blank_ps1.png');
const texFaceStare = loadPS1Tex('./assets/textures_ps1/portrait_presenca.png');
const texFaceHorror = loadPS1Tex('./assets/textures_ps1/face_horror_ps1.png');

const figureFaceMat = new THREE.MeshBasicMaterial({ map: texFaceBlank });
const figureFacePlane = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.28), figureFaceMat);
figureFacePlane.position.set(0, 1.90, 0.17);
figure.add(figureFacePlane);

function setFigureFace(mode) {
  if (mode === 'blank') figureFaceMat.map = texFaceBlank;
  else if (mode === 'stare') figureFaceMat.map = texFaceStare;
  else figureFaceMat.map = texFaceHorror;
  figureFaceMat.needsUpdate = true;
}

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
// 9. COLISÃO LIMPA EM CIRCUITO FECHADO (4 SALAS + DUTO AGACHADO + CORREDOR DE SERVIÇO LESTE!)
// ======================================================
function isInVentDuct(x, z) {
  return x >= -3.60 && x <= -2.60 && z <= -15.10 && z >= -21.35;
}

function isWalkable(x, z, crouched = state.crouched) {
  const p = state.puzzles;
  // 1) Anexo 4
  if (x >= -2.55 && x <= 2.65 && z >= -2.75 && z <= 2.65) {
    if (x > 0.58 && z > -0.62 && z < 0.62) return false;
    return true;
  }
  // Vão Porta de Aço Anexo 4 -> Pátio Externo (V4.0!)
  if (p.exitDoorOpen && Math.abs(x) <= 0.48 && z >= 2.55 && z <= 3.55) return true;

  // 7) PÁTIO EXTERNO CHUVOSO + GUARITA DA PORTARIA (V4.0!)
  if ((p.exitDoorOpen || p.patioWestOpen) && x >= -7.85 && x <= 3.85 && z >= 3.35 && z <= 13.15) {
    // Carro do Daniel estacionado no pátio (X=[0.75..2.95], Z=[7.25..11.85])
    if (x > 0.75 && x < 2.95 && z > 7.25 && z < 11.85) return false;
    // Poste de luz do pátio
    if (x > -2.65 && x < -1.95 && z > 9.45 && z < 10.15) return false;
    // Paredes e balcão da Guarita (permite entrar pela porta Leste em Z=[10.45..11.35] e caminhar no interior!)
    if (x < -4.35 && z > 8.95 && z < 12.85) {
      if (x >= -6.60 && x <= -4.85 && z >= 9.55 && z <= 12.25) return true;
      if (x >= -4.95 && x <= -4.25 && z >= 10.45 && z <= 11.35) return true;
      return false;
    }
    return true;
  }

  // Vão Porta Lateral Pátio <-> Vestiário Oeste (V4.0!)
  if (p.patioWestOpen && x >= -5.65 && x <= -4.75 && z >= 2.65 && z <= 3.55) return true;

  // 9) VESTIÁRIO & BANHEIROS DOS TÉCNICOS — ALA OESTE SUL (V4.0!)
  if ((p.patioWestOpen || p.vestDanielOpen) && x >= -7.25 && x <= -3.55 && z >= -10.95 && z <= 2.85) {
    // Cabines de banheiro (parede oeste)
    if (x < -5.82 && z > -7.25 && z < -0.75) return false;
    // Balcão de pias (parede leste)
    if (x > -4.05 && z > -5.95 && z < -2.05) return false;
    // Armários do vestiário (parede leste norte)
    if (x > -4.05 && z > -10.10 && z < -7.50) return false;
    // Banco de madeira sul
    if (x > -5.20 && x < -4.30 && z > -2.30 && z < 0.70) return false;
    return true;
  }

  // Vão Vestiário <-> Sala de Daniel (V4.0!)
  if (p.vestDanielOpen && x >= -5.65 && x <= -4.75 && z >= -11.95 && z <= -10.85) return true;

  // Porta Anexo 4 -> Corredor B (SÓ abre depois do Fusível + Código 0148!)
  if (p.corridorUnlocked && Math.abs(x) <= 0.48 && z >= -3.4 && z <= -2.7) return true;

  // 2) Corredor B
  if ((p.corridorUnlocked || p.servCBOpen || p.subCBOpen || p.vestDanielOpen) && x >= -1.18 && x <= 1.18 && z >= -20.8 && z <= -3.2) return true;

  // 8) SUBESTAÇÃO ELÉTRICA LESTE (VÃO ENTRE CORREDOR B E SERVIÇO — V4.0!)
  if (p.subCBOpen && x >= 1.05 && x <= 2.05 && z >= -7.42 && z <= -6.58) return true;
  if (p.subServOpen && x >= 4.15 && x <= 4.95 && z >= -7.42 && z <= -6.58) return true;
  if ((p.subCBOpen || p.subServOpen) && x >= 1.90 && x <= 4.30 && z >= -10.45 && z <= -3.45) {
    // 2 Transformadores centrais com corredor livre 360° em volta para driblar!
    if (x > 2.42 && x < 3.78 && z > -5.65 && z < -4.15) return false;
    if (x > 2.42 && x < 3.78 && z > -9.85 && z < -8.35) return false;
    return true;
  }

  // Porta Corredor B -> Sala de Descanso de Daniel
  if ((p.corridorUnlocked || p.servCBOpen || p.vestDanielOpen) && x >= -2.0 && x <= -1.15 && z >= -13.85 && z <= -12.75) return true;

  // 2b) Sala de Descanso de Daniel
  if ((p.corridorUnlocked || p.servCBOpen || p.vestDanielOpen || p.danLabOpen) && x >= -7.1 && x <= -1.95 && z >= -14.95 && z <= -11.9) {
    if (x < -5.0 && z > -13.85 && z < -12.75) return false;
    return true;
  }

  // Vão Sala de Daniel <-> Cabine de Audiometria (V4.0!)
  if (p.danLabOpen && x >= -6.25 && x <= -5.35 && z >= -15.80 && z <= -14.80) return true;

  // 10) CABINE DE AUDIOMETRIA / LABORATÓRIO 1998 — ALA OESTE NORTE (V4.0!)
  if ((p.danLabOpen || p.labArchOpen || p.westSMOpen) && x >= -7.25 && x <= -4.35 && z >= -24.55 && z <= -15.65) {
    // Divisória de vidro espelhado + mesa de audiometria (deixa passagem larga em X=[-5.25..-4.35]!)
    if (x < -5.30 && z > -20.15 && z < -18.75) return false;
    // Cadeira de teste na câmara isolada
    if (x > -7.05 && x < -6.05 && z > -21.95 && z < -20.95) return false;
    return true;
  }

  // Vão Cabine de Audiometria <-> Arquivo Analógico (V4.0!)
  if (p.labArchOpen && x >= -4.55 && x <= -3.35 && z >= -23.25 && z <= -22.35) return true;

  // 11) CORREDOR TÉCNICO NORTE-OESTE (CABINE <-> SALA DAS MÁQUINAS — V4.0!)
  if ((p.danLabOpen || p.labArchOpen || p.westSMOpen) && x >= -7.25 && x <= -4.85 && z >= -34.15 && z <= -24.35) {
    // Armário Esconderijo #7 (Hide_West_Locker em X=-7.24, Z=-29.00)
    if (x < -6.68 && z > -29.65 && z < -28.35) return false;
    return true;
  }
  // Vão Corredor Norte-Oeste <-> Sala das Máquinas (V4.0!)
  if (p.westSMOpen && x >= -5.05 && x <= -3.85 && z >= -33.42 && z <= -32.58) return true;

  // ATALHO 1 (V2.0): Duto de Ventilação (Sala de Daniel <-> Arquivo, EXIGE AGACHADO + GRADE ABERTA!)
  if (p.ventOpen && crouched && x >= -3.45 && x <= -2.75 && z >= -21.65 && z <= -14.85) return true;

  // Porta Corredor B -> Arquivo Analógico (SÓ abre com a Chave do Arquivo!)
  if (p.archiveUnlocked && Math.abs(x) <= 0.48 && z >= -21.5 && z <= -20.75) return true;

  // 3) Arquivo Analógico (acessível pela porta principal, Duto OU Cabine de Audiometria!)
  if ((p.archiveUnlocked || p.ventOpen || p.labArchOpen) && x >= -3.5 && x <= 3.5 && z >= -29.8 && z <= -21.4) {
    // Estantes Leste + Estantes Oeste (deixa vão livre em Z=[-23.45..-22.1] na oeste para sair da porta do Laboratório!)
    if (x > 1.90 && z < -22.2 && z > -29.2) return false;
    if (x < -1.90 && z < -23.55 && z > -29.2) return false;
    if (x > 0.35 && x < 2.25 && z > -27.4 && z < -26.2) return false;
    return true;
  }

  // Porta Arquivo -> Sala das Máquinas (SÓ abre após assistir a Fita VHS #04!)
  if (p.vhsWatched && Math.abs(x) <= 0.48 && z >= -30.5 && z <= -29.75) return true;

  // 4) Sala das Máquinas
  if ((p.vhsWatched || p.servSMOpen || p.westSMOpen) && x >= -4.0 && x <= 4.0 && z >= -37.8 && z <= -30.4) {
    if (Math.abs(x) < 1.15 && z > -34.7 && z < -33.5) return false;
    return true;
  }

  // ATALHO 2 (V2.0): Corredor de Serviço Leste (circuito fechado 360°!)
  const inServOpen = p.servCBOpen || p.servA4Open || p.servSMOpen || p.subServOpen;
  if (inServOpen && x >= 4.78 && x <= 6.02 && z >= -32.28 && z <= -1.32) {
    // Bloqueia o corpo físico do Armário Esconderijo #4 (Hide_Serv_Locker em X=5.88, Z=-17.50)
    if (x > 5.42 && z > -18.12 && z < -16.88) return false;
    return true;
  }
  // Ramo Sul (Anexo 4 <-> Corredor de Serviço)
  if (inServOpen && x >= 3.42 && x <= 4.88 && z >= -2.18 && z <= -1.42) return true;
  if (p.servA4Open && x >= 2.55 && x <= 3.50 && z >= -2.18 && z <= -1.42) return true;
  // Ramo Médio (Corredor B <-> Corredor de Serviço)
  if (inServOpen && x >= 1.92 && x <= 4.88 && z >= -11.88 && z <= -11.12) return true;
  if (p.servCBOpen && x >= 1.08 && x <= 2.00 && z >= -11.88 && z <= -11.12) return true;
  // Ramo Norte (Sala das Máquinas <-> Corredor de Serviço)
  if (p.servSMOpen && x >= 3.90 && x <= 4.88 && z >= -32.18 && z <= -31.42) return true;

  return false;
}

function getRoomLabel(z, x) {
  if (z > 3.1) {
    if (x < -4.5 && z > 9.0 && z < 12.7) return 'GUARITA DO PÁTIO';
    return 'PÁTIO EXTERNO';
  }
  if (x > 4.55 || (x > 2.75 && z < -1.15 && z > -2.5) || (x > 1.35 && z < -10.8 && z > -12.2)) {
    return 'CORREDOR DE SERVIÇO';
  }
  if (x > 1.65 && x <= 4.55 && z <= -3.1 && z >= -10.8) return 'SUBESTAÇÃO';
  if (x < -3.2 && z <= 3.1 && z >= -11.2) return 'VESTIÁRIO OESTE';
  if (x < -4.05 && z <= -15.4 && z >= -24.8) return 'CABINE AUDIOMETRIA';
  if (x < -4.55 && z < -24.8 && z >= -34.5) return 'CORREDOR NORTE-OESTE';
  if (x < -2.4 && x >= -3.8 && z <= -15.1 && z >= -21.3) return 'DUTO DE VENTILAÇÃO';
  if (z > -3.1) return 'ANEXO 4';
  if (z > -21.1) return x < -1.8 ? 'SALA DE DANIEL' : 'CORREDOR B';
  if (z > -30.1) return 'ARQUIVO 1998';
  return 'SALA DAS MÁQUINAS';
}

// ======================================================
// 9B. GRAFO DE NAVEGAÇÃO V4.0 — 11 ÁREAS & 3 LOOPS FECHADOS (40 NÓS 100% CONEXOS!)
// ======================================================
const NAV_NODES = {
  // Anexo 4
  a4_center:    { x: -0.35, z: 1.20,   room: 'ANEXO 4', adj: ['a4_north', 'a4_south'] },
  a4_south:     { x: 0.0,   z: 2.25,   room: 'ANEXO 4', adj: ['a4_center', 'patio_n'] },
  a4_north:     { x: -0.15, z: -2.05,  room: 'ANEXO 4', adj: ['a4_center', 'a4_east', 'cb_start'] },
  a4_east:      { x: 2.25,  z: -1.80,  room: 'ANEXO 4', adj: ['a4_north', 'serv_s'] },
  // Pátio Externo + Guarita (V4.0)
  patio_n:      { x: 0.0,   z: 4.30,   room: 'PÁTIO EXTERNO', adj: ['a4_south', 'patio_w', 'patio_mid'] },
  patio_w:      { x: -5.20, z: 4.30,   room: 'PÁTIO EXTERNO', adj: ['patio_n', 'vest_s', 'patio_sw'] },
  patio_mid:    { x: -0.40, z: 9.55,   room: 'PÁTIO EXTERNO', adj: ['patio_n', 'patio_gate', 'patio_sw'] },
  patio_sw:     { x: -3.60, z: 10.90,  room: 'PÁTIO EXTERNO', adj: ['patio_w', 'patio_mid', 'guarita_in'] },
  patio_gate:   { x: 0.0,   z: 12.10,  room: 'PÁTIO EXTERNO', adj: ['patio_mid'] },
  guarita_in:   { x: -5.70, z: 10.90,  room: 'GUARITA DO PÁTIO', adj: ['patio_sw'] },
  // Vestiário Oeste (V4.0)
  vest_s:       { x: -5.20, z: 2.00,   room: 'VESTIÁRIO OESTE', adj: ['patio_w', 'vest_mid'] },
  vest_mid:     { x: -5.00, z: -4.00,  room: 'VESTIÁRIO OESTE', adj: ['vest_s', 'vest_n'] },
  vest_n:       { x: -5.20, z: -10.10, room: 'VESTIÁRIO OESTE', adj: ['vest_mid', 'dan_sw'] },
  // Corredor B
  cb_start:     { x: 0.0,   z: -3.80,  room: 'CORREDOR B', adj: ['a4_north', 'cb_sub'] },
  cb_sub:       { x: 0.60,  z: -7.00,  room: 'CORREDOR B', adj: ['cb_start', 'cb_east', 'sub_w'] },
  cb_east:      { x: 0.75,  z: -11.50, room: 'CORREDOR B', adj: ['cb_sub', 'cb_mid', 'serv_m'] },
  cb_mid:       { x: 0.0,   z: -13.30, room: 'CORREDOR B', adj: ['cb_east', 'cb_end', 'dan_door'] },
  cb_end:       { x: 0.0,   z: -19.80, room: 'CORREDOR B', adj: ['cb_mid', 'ar_entry'] },
  // Subestação Leste (V4.0)
  sub_w:        { x: 2.15,  z: -7.00,  room: 'SUBESTAÇÃO', adj: ['cb_sub', 'sub_e', 'sub_n'] },
  sub_e:        { x: 4.05,  z: -7.00,  room: 'SUBESTAÇÃO', adj: ['sub_w', 'serv_sub', 'sub_n'] },
  sub_n:        { x: 3.10,  z: -10.05, room: 'SUBESTAÇÃO', adj: ['sub_w', 'sub_e'] },
  // Sala de Daniel
  dan_door:     { x: -2.40, z: -13.30, room: 'SALA DE DANIEL', adj: ['cb_mid', 'dan_mid'] },
  dan_mid:      { x: -4.25, z: -13.30, room: 'SALA DE DANIEL', adj: ['dan_door', 'dan_vent', 'dan_sw', 'dan_nw'] },
  dan_sw:       { x: -5.20, z: -12.30, room: 'SALA DE DANIEL', adj: ['dan_mid', 'vest_n'] },
  dan_nw:       { x: -5.80, z: -14.40, room: 'SALA DE DANIEL', adj: ['dan_mid', 'lab_s'] },
  dan_vent:     { x: -3.10, z: -14.50, room: 'SALA DE DANIEL', adj: ['dan_mid', 'vent_mid'] },
  // Cabine de Audiometria + Corredor Técnico Norte-Oeste (V4.0)
  lab_s:        { x: -5.80, z: -16.40, room: 'CABINE AUDIOMETRIA', adj: ['dan_nw', 'lab_pass'] },
  lab_pass:     { x: -4.80, z: -19.50, room: 'CABINE AUDIOMETRIA', adj: ['lab_s', 'lab_n'] },
  lab_n:        { x: -4.85, z: -22.80, room: 'CABINE AUDIOMETRIA', adj: ['lab_pass', 'ar_west', 'west_s'] },
  west_s:       { x: -5.80, z: -25.40, room: 'CORREDOR NORTE-OESTE', adj: ['lab_n', 'west_mid'] },
  west_mid:     { x: -5.80, z: -29.00, room: 'CORREDOR NORTE-OESTE', adj: ['west_s', 'west_n'] },
  west_n:       { x: -5.50, z: -33.00, room: 'CORREDOR NORTE-OESTE', adj: ['west_mid', 'sm_west_door'] },
  // Duto + Arquivo Analógico
  vent_mid:     { x: -3.10, z: -18.25, room: 'DUTO DE VENTILAÇÃO', adj: ['dan_vent', 'ar_vent'] },
  ar_vent:      { x: -3.10, z: -21.75, room: 'ARQUIVO 1998', adj: ['vent_mid', 'ar_entry', 'ar_west'] },
  ar_west:      { x: -2.80, z: -22.80, room: 'ARQUIVO 1998', adj: ['lab_n', 'ar_vent', 'ar_entry'] },
  ar_entry:     { x: 0.0,   z: -22.10, room: 'ARQUIVO 1998', adj: ['cb_end', 'ar_vent', 'ar_west', 'ar_mid'] },
  ar_mid:       { x: -0.55, z: -25.40, room: 'ARQUIVO 1998', adj: ['ar_entry', 'ar_south'] },
  ar_south:     { x: -0.20, z: -28.80, room: 'ARQUIVO 1998', adj: ['ar_mid', 'sm_entry'] },
  // Sala das Máquinas (3 acessos independentes!)
  sm_entry:     { x: 0.0,   z: -31.80, room: 'SALA DAS MÁQUINAS', adj: ['ar_south', 'sm_west_door', 'sm_west', 'sm_east', 'sm_east_door'] },
  sm_west_door: { x: -3.45, z: -33.00, room: 'SALA DAS MÁQUINAS', adj: ['west_n', 'sm_entry', 'sm_west'] },
  sm_east_door: { x: 3.55,  z: -31.80, room: 'SALA DAS MÁQUINAS', adj: ['sm_entry', 'sm_east', 'serv_n'] },
  sm_west:      { x: -2.90, z: -35.00, room: 'SALA DAS MÁQUINAS', adj: ['sm_entry', 'sm_west_door', 'sm_back'] },
  sm_east:      { x: 2.90,  z: -35.00, room: 'SALA DAS MÁQUINAS', adj: ['sm_entry', 'sm_east_door', 'sm_back'] },
  sm_back:      { x: 0.0,   z: -36.60, room: 'SALA DAS MÁQUINAS', adj: ['sm_west', 'sm_east'] },
  // Corredor de Serviço Leste
  serv_s:       { x: 5.15,  z: -1.80,  room: 'CORREDOR DE SERVIÇO', adj: ['a4_east', 'serv_sub'] },
  serv_sub:     { x: 5.15,  z: -7.00,  room: 'CORREDOR DE SERVIÇO', adj: ['serv_s', 'sub_e', 'serv_m'] },
  serv_m:       { x: 5.15,  z: -11.50, room: 'CORREDOR DE SERVIÇO', adj: ['cb_east', 'serv_sub', 'serv_n'] },
  serv_n:       { x: 5.15,  z: -31.80, room: 'CORREDOR DE SERVIÇO', adj: ['serv_m', 'sm_east_door'] },
};

function canCrossNavEdge(a, b) {
  const pair = `${a}|${b}`;
  if (pair === 'a4_south|patio_n' || pair === 'patio_n|a4_south') return state.puzzles.exitDoorOpen;
  if (pair === 'patio_w|vest_s' || pair === 'vest_s|patio_w') return state.puzzles.patioWestOpen;
  if (pair === 'vest_n|dan_sw' || pair === 'dan_sw|vest_n') return state.puzzles.vestDanielOpen;
  if (pair === 'cb_sub|sub_w' || pair === 'sub_w|cb_sub') return state.puzzles.subCBOpen;
  if (pair === 'sub_e|serv_sub' || pair === 'serv_sub|sub_e') return state.puzzles.subServOpen;
  if (pair === 'dan_nw|lab_s' || pair === 'lab_s|dan_nw') return state.puzzles.danLabOpen;
  if (pair === 'lab_n|ar_west' || pair === 'ar_west|lab_n') return state.puzzles.labArchOpen;
  if (pair === 'west_n|sm_west_door' || pair === 'sm_west_door|west_n') return state.puzzles.westSMOpen;
  if (pair === 'a4_north|cb_start' || pair === 'cb_start|a4_north') return state.puzzles.corridorUnlocked;
  if (pair === 'cb_end|ar_entry' || pair === 'ar_entry|cb_end') return state.puzzles.archiveUnlocked;
  if (pair === 'ar_south|sm_entry' || pair === 'sm_entry|ar_south') return state.puzzles.vhsWatched;
  if (pair === 'dan_vent|vent_mid' || pair === 'vent_mid|dan_vent' || pair === 'vent_mid|ar_vent' || pair === 'ar_vent|vent_mid') {
    return state.puzzles.ventOpen;
  }
  if (pair === 'a4_east|serv_s' || pair === 'serv_s|a4_east') return state.puzzles.servA4Open;
  if (pair === 'cb_east|serv_m' || pair === 'serv_m|cb_east') return state.puzzles.servCBOpen;
  if (pair === 'serv_n|sm_east_door' || pair === 'sm_east_door|serv_n') return state.puzzles.servSMOpen;
  return true;
}

function isSegmentClear(x1, z1, x2, z2, allowCrouch = state.crouched) {
  const steps = Math.max(4, Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 0.25));
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    if (!isWalkable(x1 + (x2 - x1) * f, z1 + (z2 - z1) * f, allowCrouch)) return false;
  }
  return true;
}

function nearestNavNode(x, z) {
  const room = getRoomLabel(z, x);
  let bestKey = null;
  let bestD = Infinity;
  for (const [k, n] of Object.entries(NAV_NODES)) {
    if (n.room !== room) continue;
    const d = Math.hypot(n.x - x, n.z - z);
    if (d < bestD) {
      bestD = d;
      bestKey = k;
    }
  }
  if (bestKey) return bestKey;
  for (const [k, n] of Object.entries(NAV_NODES)) {
    const d = Math.hypot(n.x - x, n.z - z);
    if (d < bestD) {
      bestD = d;
      bestKey = k;
    }
  }
  return bestKey;
}

function computeWalkPath(fromX, fromZ, toX, toZ) {
  if (!isWalkable(toX, toZ, true)) return null;
  if (getRoomLabel(fromZ, fromX) === getRoomLabel(toZ, toX) && isSegmentClear(fromX, fromZ, toX, toZ, true)) {
    return [{ x: toX, z: toZ }];
  }
  const startKey = nearestNavNode(fromX, fromZ);
  const goalKey = nearestNavNode(toX, toZ);
  if (!startKey || !goalKey) return null;

  const queue = [[startKey]];
  const visited = new Set([startKey]);
  let nodePath = null;
  while (queue.length > 0) {
    const cur = queue.shift();
    const last = cur[cur.length - 1];
    if (last === goalKey) {
      nodePath = cur;
      break;
    }
    for (const nxt of NAV_NODES[last].adj) {
      if (!visited.has(nxt) && canCrossNavEdge(last, nxt)) {
        visited.add(nxt);
        queue.push([...cur, nxt]);
      }
    }
  }
  if (!nodePath) return null;

  const pts = [];
  nodePath.forEach((k) => {
    const n = NAV_NODES[k];
    if (Math.hypot(n.x - fromX, n.z - fromZ) > 0.45) {
      pts.push({ x: n.x, z: n.z });
    }
  });
  pts.push({ x: toX, z: toZ });
  return pts;
}

function updateAutoWalkUI() {
  if (ui.btnAutowalk) ui.btnAutowalk.classList.toggle('walking', autoWalk.active);
  if (ui.btnAutowalkLabel) ui.btnAutowalkLabel.textContent = autoWalk.active ? 'PARAR' : 'IR';
  if (ui.autowalkPill) {
    if (autoWalk.active) {
      ui.autowalkPill.textContent = autoWalk.label ? `INDO: ${autoWalk.label} (TOQUE P/ PARAR)` : 'CAMINHANDO... TOQUE P/ PARAR';
      ui.autowalkPill.classList.remove('hidden');
    } else {
      ui.autowalkPill.classList.add('hidden');
    }
  }
}

function cancelAutoWalk() {
  if (!autoWalk.active) return;
  autoWalk.active = false;
  autoWalk.waypoints = [];
  autoWalk.targetObj = null;
  autoWalk.interactOnArrive = false;
  autoWalk.label = '';
  updateAutoWalkUI();
}

function walkToObject(obj, interactOnArrive = true) {
  if (!obj || !obj.visible) return;
  const sp = obj.userData.standPos || [obj.position.x, obj.position.z];
  const distNow = Math.hypot(player.pos.x - obj.position.x, player.pos.z - obj.position.z);
  const id = obj.userData.interactId || '';
  const isTwoSidedDoor = id === 'serv_door_a4' || id === 'serv_door_cb' || id === 'serv_door_sm';
  const sameRoom = getRoomLabel(player.pos.z, player.pos.x) === getRoomLabel(sp[1], sp[0]);
  if (distNow <= (obj.userData.maxDist || 3.2) && (isTwoSidedDoor || (sameRoom && isSegmentClear(player.pos.x, player.pos.z, sp[0], sp[1], true)))) {
    cancelAutoWalk();
    faceWorldTarget(obj.position);
    if (interactOnArrive) interactWith(obj);
    return;
  }
  const path = computeWalkPath(player.pos.x, player.pos.z, sp[0], sp[1]);
  if (!path) {
    audio.playErrorBuzz();
    showSubtitle('LUCAS', 'A passagem até ali ainda está trancada.', 3.2);
    return;
  }
  autoWalk.active = true;
  autoWalk.waypoints = path;
  autoWalk.targetObj = obj;
  autoWalk.interactOnArrive = interactOnArrive;
  autoWalk.label = obj.userData.label || 'OBJETIVO';
  updateAutoWalkUI();
}

function walkToPoint(x, z) {
  const path = computeWalkPath(player.pos.x, player.pos.z, x, z);
  if (!path) return;
  autoWalk.active = true;
  autoWalk.waypoints = path;
  autoWalk.targetObj = null;
  autoWalk.interactOnArrive = false;
  autoWalk.label = 'AVANÇANDO';
  floorTapMarker.position.set(x, 0.03, z);
  floorTapMarker.visible = true;
  state.floorTapTimer = 0.75;
  updateAutoWalkUI();
}

function faceWorldTarget(pos) {
  const dx = pos.x - player.pos.x;
  const dy = pos.y - player.pos.y;
  const dz = pos.z - player.pos.z;
  const horiz = Math.max(0.01, Math.hypot(dx, dz));
  player.yaw = Math.atan2(-dx, -dz);
  player.pitch = Math.max(-0.85, Math.min(0.65, Math.atan2(dy, horiz)));
}

// ======================================================
// 10. BÚSSOLA DIRECIONAL + FAROL GUIA (APONTANDO PRO PASSO ATUAL DO PUZZLE!)
// ======================================================
const targetWorldPos = new THREE.Vector3();
function getCurrentGoalObject() {
  const p = state.puzzles;
  if (!p.readAnexoBook) return worldTargets.anexo_notebook;
  if (!p.readBadge) return worldTargets.anexo_badge;
  if (!p.hasFuse) return worldTargets.anexo_fuse;
  if (!p.fuseInstalled) return worldTargets.anexo_breaker;
  if (!p.corridorUnlocked) return worldTargets.anexo_keypad;
  if (!p.readDanielPage) return worldTargets.daniel_note;
  if (!p.readDanielBoard) return worldTargets.daniel_board;
  if (!p.radioSolved) return worldTargets.daniel_radio;
  if (!p.checkedLockerAfterRadio && !p.hasArchiveKey) return worldTargets.daniel_locker;
  if (!p.hasArchiveKey) return worldTargets.daniel_safe;
  if (!p.archiveUnlocked) return worldTargets.archive_door_lock;
  if (!p.hasVhsTape && !p.readArchiveDossier) return worldTargets.archive_dossier;
  if (!p.hasVhsTape) return worldTargets.archive_vhs_box;
  if (!p.vhsWatched) return worldTargets.archive_crt;
  if (!p.breakerA) return worldTargets.sm_breaker_a;
  if (!p.breakerB) return worldTargets.sm_breaker_b;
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
  if (settings.hudStyle === 'full') {
    if (Math.abs(diff) < 0.38) label = `À FRENTE · ${dist.toFixed(1)}m`;
    else if (Math.abs(diff) > 2.35) label = `ATRÁS · ${dist.toFixed(1)}m`;
    else if (diff > 0) label = `ESQUERDA · ${dist.toFixed(1)}m`;
    else label = `DIREITA · ${dist.toFixed(1)}m`;
  } else {
    label = `(${dist.toFixed(1)}m)`;
  }
  ui.directionGuide.textContent = label;
}

// ======================================================
// 11. MISTÉRIO PROGRESSIVO — LUCAS NÃO SABE O SEGREDO NO INÍCIO!
// ======================================================
const homeCallLines = [
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'CELULAR • SINAL FRACO', text: 'Lucas?! Ainda bem que você atendeu... Desculpa ligar às duas da manhã.' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'NO QUARTO', text: 'Sr. Henrique? São 01:48... Aconteceu alguma coisa no Bloco C?' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'CELULAR • SINAL FRACO', text: 'É o vigia da noite, o Daniel. Faz quarenta minutos que ele não responde no rádio nem no telefone interno.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'CELULAR • SINAL FRACO', text: 'Na última vez que falou comigo, disse que um zumbido grave na parede do Anexo 4 estava dando dor de cabeça e calafrio... e depois a linha ficou muda.' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'NO QUARTO', text: 'Um zumbido na parede? Deve ser algum motor velho ou exaustor em curto. Por que o senhor não mandou a polícia olhar?' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'ESTÁTICA NA LINHA', text: 'Eu... não posso colocar gente de fora lá dentro hoje, Lucas. O Bloco C guarda arquivos antigos que são sigilosos.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'SINAL CAINDO...', text: 'Você é o único técnico de manutenção de confiança. Vai até o Anexo 4, confere o quadro elétrico, vê o caderno do Daniel e— [CHIADO FORTE]' },
  {
    who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'LINHA CAIU (TU... TU...)',
    text: 'Alô?! Sr. Henrique?! ...Que ruído foi esse?! Caiu a ligação. Duas da manhã e eu tendo que ir nesse prédio velho.',
    onStart: () => {
      audio.playSfx('entity_whisper_stinger', 0.25);
      audio.startBusyToneLoop();
      homeCellGlow.color.setHex(0xff3228);
    },
  },
];

// MONÓLOGO NO CARRO 3D SOB A CHUVA (COM RELÂMPAGO + SILHUETA NO ACOSTAMENTO!)
const driveTransitionLines = [
  { who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'LUCAS (DIRIGINDO)', tag: '01:58 • ESTRADA CHUVOSA', text: 'Chovendo desse jeito às duas da manhã... Por que eu nunca consigo dizer não pro Sr. Henrique?' },
  {
    who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'LUCAS (DIRIGINDO)', tag: '02:06 • RELÂMPAGO NA ESTRADA',
    text: 'Espera... que susto! Nesse clarão do raio pareceu alguém parado ali no acostamento sob a chuva... Devo estar vendo coisa pelo cansaço.',
    onStart: () => {
      state.driveLightningFlash = 0.55;
      driveRoadFigure.visible = true;
      driveRoadFigure.position.set(-2.35, 0, -16.5);
      audio.playSfx('thunder_distant', 0.72);
      triggerFlash(0.28);
    },
  },
  {
    who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'LUCAS (CHEGANDO)', tag: '02:14 • PÁTIO DO BLOCO C',
    text: 'Cheguei no Bloco C... Olha ali na frente, o carro do Daniel tá parado no pátio com o pisca-alerta ligado! Vou estacionar e entrar pelo Anexo 4.',
    onStart: () => {
      driveRoadFigure.visible = false;
      blocoCApproach.visible = true;
      blocoCApproach.position.set(0, 0, -23.5);
      state.driveBraking = true;
      state.driveStopped = false;
      audio.playSfx('car_brake_stop', 0.88);
    },
  },
];

// FITA VHS #04 NO ARQUIVO — SÓ AQUI A VERDADE SOBRE 18.98 Hz ATRAINDO A ENTIDADE É REVELADA!
const archiveTapeLines = [
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'FITA VHS #04 — RELATÓRIO SIGILOSO (1998)', tag: 'MONITOR CRT', text: '[CHIADO MAGNÉTICO] Experimento acústico Bloco C. A turbina da Sala das Máquinas foi calibrada exatamente em 18.98 Hz.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'FITA VHS #04 — SR. HENRIQUE', tag: 'MONITOR CRT', text: 'Confirmamos a hipótese de Coventry: o infrassom faz o olho humano vibrar... mas descobrimos algo que o relatório público omitiu.' },
  { who: 'supervisor', isPhone: true, voice: 'daniel', portrait: 'daniel', speaker: 'GRAVAÇÃO SOBREPOSTA — DANIEL (01:26)', tag: 'FITA REESCRITA', text: 'Lucas, se você achou esta fita... a frequência NÃO é só uma alucinação! Toda vez que o medidor bate 18.98 Hz, a vibração ATRAI alguma coisa pra dentro do prédio!' },
  { who: 'supervisor', isPhone: true, voice: 'daniel', portrait: 'daniel', speaker: 'GRAVAÇÃO SOBREPOSTA — DANIEL (01:26)', tag: 'FITA REESCRITA', text: 'Eu consegui abrir a Sala das Máquinas, mas a turbina tem dois disjuntores de fase. Se eu desligar os dois, a frequência zera... mas o barulho do corte vai chamar aquilo direto pra sala!' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'ARQUIVO', text: 'Então o Henrique mentiu desde o começo... e o Daniel foi sozinho até a Sala das Máquinas! A trava magnética acabou de abrir!' },
];

const finalCallLines = [
  { who: 'supervisor', isPhone: true, voice: 'presenca', portrait: 'lucas', speaker: 'SEU CELULAR — "LUCAS (01:48)"', tag: 'CHAMADA • ATRASO 1.0s', text: 'Não atende... A frequência de 18.98 Hz só serviu de chamariz... agora que ficou em silêncio, ela já está dentro da sala com você...' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'SALA DAS MÁQUINAS', text: 'Essa... essa é a minha própria voz do outro lado da linha?!' },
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
  if (typeInterval) clearTimeout(typeInterval);
  const line = activeScript[idx];
  if (line.onStart) line.onStart();

  ui.puppetSpeaker.textContent = line.speaker;
  ui.puppetLineTag.textContent = line.tag || 'LINHA ANALÓGICA';
  ui.puppetDialogue.classList.toggle('player-turn', line.who === 'player');
  if (ui.puppetPortrait) ui.puppetPortrait.src = resolvePortrait(line.speaker, line.portrait);
  if (ui.puppetPortraitWrap) ui.puppetPortraitWrap.classList.add('talking');
  ui.puppetText.textContent = '';
  ui.puppetNextHint.classList.add('hidden');
  waitingForAdvance = false;

  const words = line.text.split(' ');
  const voiceProfile = line.voice || (line.who === 'player' ? 'lucas' : 'henrique');
  const isPhone = line.isPhone !== undefined ? line.isPhone : line.who !== 'player';
  let count = 0;

  const stepWord = () => {
    if (count < words.length) {
      const w = words[count];
      ui.puppetText.textContent += (count > 0 ? ' ' : '') + w;
      audio.speakUncannyWord(w, voiceProfile, count, words.length, line.text, isPhone);
      const waitMs = audio.estimateWordMs(w);
      count++;
      typeInterval = setTimeout(stepWord, waitMs);
    } else {
      typeInterval = null;
      waitingForAdvance = true;
      if (ui.puppetPortraitWrap) ui.puppetPortraitWrap.classList.remove('talking');
      ui.puppetNextHint.classList.remove('hidden');
    }
  };
  stepWord();
}

function advanceScript() {
  if (!['home_call', 'drive_transition', 'crt_tape', 'final_call'].includes(state.mode)) return;
  if (!waitingForAdvance) {
    if (typeInterval) clearTimeout(typeInterval);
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

// Transição cinematográfica real: Quarto (desliga telefone) -> Fade + SFX passos/porta/motor -> Carro 3D!
function transitionBedroomToCar() {
  state.mode = 'foley_fade';
  audio.stopBusyToneLoop();
  audio.playClick(420); // Lucas encerra a chamada caída!
  ui.sceneFadeText.textContent = '01:55 • SAINDO DE CASA SOB A CHUVA...';
  ui.sceneFade.classList.remove('hidden');
  requestAnimationFrame(() => ui.sceneFade.classList.add('active'));

  // Toca foley coerente: passos na madeira -> porta batendo -> porta do carro -> ignição pegando!
  audio.playSfx('car_transition_seq', 0.85);
  audio.setRainVolume(0.14);

  setTimeout(() => {
    ui.sceneFadeText.textContent = '01:58 • A CAMINHO DO BLOCO C';
  }, 1500);

  setTimeout(() => {
    state.mode = 'drive_transition';
    state.driveTimer = 0;
    state.driveSpeed = 1.0;
    state.driveBraking = false;
    state.driveStopped = false;
    blocoCApproach.visible = false;
    blocoCApproach.position.z = -42;
    if (ui.homeRecStamp) ui.homeRecStamp.innerHTML = '<span class="dot blink"></span> REC &nbsp; 01:58';
    if (ui.homeLocStamp) ui.homeLocStamp.textContent = 'CARRO • ESTRADA';
    audio.startCarEngineLoop();
    audio.playMusicTrack('bedroom', 0.18);

    ui.sceneFade.classList.remove('active');
    setTimeout(() => ui.sceneFade.classList.add('hidden'), 850);

    startTypewriterScript(driveTransitionLines, () => {
      // Chegou no pátio -> desliga carro, bate porta, abre dossiê!
      state.mode = 'foley_fade';
      audio.stopCarEngineLoop();
      audio.playSfx('door_close', 0.78);
      ui.sceneFadeText.textContent = '02:14 • BLOCO C — PÁTIO INTERNO';
      ui.sceneFade.classList.remove('hidden');
      requestAnimationFrame(() => ui.sceneFade.classList.add('active'));
      setTimeout(() => {
        state.mode = 'briefing';
        ui.sceneFade.classList.remove('active');
        setTimeout(() => ui.sceneFade.classList.add('hidden'), 650);
        ui.briefingScreen.classList.remove('hidden');
        audio.playAntigravityNotify();
        audio.setMusicVolume(0.09);
      }, 1350);
    });
  }, 3100);
}

function startHomePrologue() {
  state.mode = 'home_approach';
  state.homeTimer = 0;
  state.homeRingStarted = false;
  state.homeLightningDone = false;
  state.phoneRinging = false;
  playerHandGroup.visible = false;
  flashlight.intensity = 0;
  flashlightFill.intensity = 0;
  torchBeamCone.visible = false;

  homePhoneGroup.position.copy(homeCellRestPos);
  homePhoneGroup.rotation.copy(homeCellRestRot);
  homeCellGlow.color.setHex(0x64ff52);

  if (ui.homeRecStamp) ui.homeRecStamp.innerHTML = '<span class="dot blink"></span> REC &nbsp; 01:48';
  if (ui.homeLocStamp) ui.homeLocStamp.textContent = 'QUARTO • LUCAS';

  ui.titleScreen.classList.add('hidden');
  ui.homeHud.classList.remove('hidden');
  ui.homeAnswerDock.classList.add('hidden');
  ui.puppetDialogue.classList.add('hidden');
  if (ui.eyelidsOverlay) ui.eyelidsOverlay.classList.remove('hidden', 'half-open', 'open');

  audio.setRainVolume(0.12);
  audio.playMusicTrack('bedroom', 0.18);
  audio.setDreadFrequency(0.0);
}

ui.answerHomePhoneBtn.addEventListener('click', () => {
  if (state.mode !== 'home_approach') return;
  state.mode = 'home_call';
  state.phoneRinging = false;
  audio.stopRingLoop();
  audio.playClick(880);
  if (ui.eyelidsOverlay) ui.eyelidsOverlay.classList.add('hidden');
  startTypewriterScript(homeCallLines, transitionBedroomToCar);
});

ui.puppetDialogue.addEventListener('click', (e) => {
  e.stopPropagation();
  advanceScript();
});
// Permite tocar em qualquer ponto da tela durante diálogos cinematográficos para avançar sem caçar o botão!
ui.homeHud.addEventListener('click', (e) => {
  if (e.target.closest('button')) return;
  if (['home_call', 'drive_transition', 'crt_tape', 'final_call'].includes(state.mode)) {
    advanceScript();
  }
});

// ======================================================
// 11B. UI INTERATIVA DOS PUZZLES: TECLADO NUMÉRICO + SINTONIZADOR DE RÁDIO!
// ======================================================
let keypadConfig = { code: '0148', len: 4, input: '', onSuccess: null };

function openKeypad(subtitle, title, hint, code, onSuccess) {
  cancelAutoWalk();
  state.mode = 'keypad';
  keypadConfig = { code, len: code.length, input: '', onSuccess };
  ui.keypadSubtitle.textContent = subtitle;
  ui.keypadTitle.textContent = title;
  ui.keypadHint.textContent = hint;
  ui.keypadDisplay.classList.remove('error');
  renderKeypadDisplay();
  ui.keypadModal.classList.remove('hidden');
  audio.playClick(620);
}

function renderKeypadDisplay() {
  let out = '';
  for (let i = 0; i < keypadConfig.len; i++) {
    out += (keypadConfig.input[i] || '_') + (i < keypadConfig.len - 1 ? ' ' : '');
  }
  ui.keypadDisplay.textContent = out;
}

ui.keypadGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.kp-key');
  if (!btn || state.mode !== 'keypad') return;
  const k = btn.dataset.k;
  audio.playKeypadTone(k);
  ui.keypadDisplay.classList.remove('error');

  if (k === 'CLR') {
    keypadConfig.input = '';
    renderKeypadDisplay();
    return;
  }
  if (k === 'OK') {
    if (keypadConfig.input === keypadConfig.code) {
      ui.keypadModal.classList.add('hidden');
      state.mode = 'playing';
      const cb = keypadConfig.onSuccess;
      keypadConfig.onSuccess = null;
      if (cb) cb();
    } else {
      audio.playErrorBuzz();
      alertStalker(player.pos.x, player.pos.z, 0.92);
      ui.keypadDisplay.classList.add('error');
      keypadConfig.input = '';
      setTimeout(() => {
        ui.keypadDisplay.classList.remove('error');
        renderKeypadDisplay();
      }, 420);
    }
    return;
  }
  if (keypadConfig.input.length < keypadConfig.len) {
    keypadConfig.input += k;
    renderKeypadDisplay();
  }
});

ui.keypadCloseBtn.addEventListener('click', () => {
  ui.keypadModal.classList.add('hidden');
  audio.playClick(420);
  state.mode = 'playing';
});

// PUZZLE 2: SINTONIZADOR ANALÓGICO DO RÁDIO DE DANIEL (Alvo: 89.4 MHz!)
let radioLockTimer = null;
function openRadioPuzzle() {
  cancelAutoWalk();
  state.mode = 'radio';
  ui.radioSlider.value = '854';
  ui.radioFreqVal.textContent = '85.4';
  ui.radioSignalBar.style.width = '10%';
  ui.radioSignalBar.style.background = '#b54534';
  ui.radioStatus.textContent = 'ESTÁTICA PESADA... ARRASTE O DIAL';
  ui.radioModal.classList.remove('hidden');
  audio.startRadioStatic();
  audio.setDreadFrequency(0.28);
}

function closeRadioPuzzle() {
  if (radioLockTimer) {
    clearTimeout(radioLockTimer);
    radioLockTimer = null;
  }
  audio.stopRadioStatic();
  audio.setDreadFrequency(0.0);
  ui.radioModal.classList.add('hidden');
  state.mode = 'playing';
}

ui.radioSlider.addEventListener('input', () => {
  if (state.mode !== 'radio') return;
  const val = Number(ui.radioSlider.value) / 10;
  ui.radioFreqVal.textContent = val.toFixed(1);
  const dist = Math.abs(val - 89.4);
  const closeness = Math.max(0, 1 - dist / 4.2);
  ui.radioSignalBar.style.width = `${Math.round(8 + closeness * 92)}%`;

  // Quanto mais perto de 89.4 MHz, mais a estática limpa e MAIS o 18.98 Hz pulsa atraindo a entidade!
  audio.setRadioStaticLevel(1.0 - closeness * 0.72);
  audio.setDreadFrequency(0.2 + closeness * 0.72);

  if (dist <= 0.3) {
    ui.radioSignalBar.style.background = '#7eb87a';
    ui.radioStatus.textContent = 'SINAL TRAVADO! MANTENHA EM 89.4 MHz...';
    if (!radioLockTimer) {
      radioLockTimer = setTimeout(() => {
        radioLockTimer = null;
        if (state.mode !== 'radio') return;
        state.puzzles.radioSolved = true;
        state.puzzles.hasPortableRadio = true;
        state.freqDiscovered = true; // AGORA Lucas descobre o número 18.98 Hz e leva o rádio portátil de Antifase!
        closeRadioPuzzle();
        updateAntiPhaseBtnUI();
        audio.playStinger();
        audio.triggerHaptics([80, 40, 160], 200);
        triggerFlash(0.35);
        state.cameraShake = 0.28;
        // A frequência atraiu A Presença até a entrada da Sala de Daniel no corredor (expressão 2: Olhar Fixo) e desperta a IA!
        figure.visible = true;
        setFigureFace('stare');
        figure.position.set(-0.95, 0.0, -13.3);
        stalker.active = true;
        stalker.node = 'cb_mid';
        stalker.mode = 'STALK';
        stalker.moveCooldown = 4.2;
        addCaseNote('Rádio Portátil (Antifase -18.98 Hz)', 'Peguei o rádio de Daniel! Além da gravação ("código do cofre no armário"), posso ativar RÁDIO (tecla R) para alinhar em 180° e cancelar a onda de 18.98 Hz por interferência destrutiva.');
        updateObjectiveUI();
        showToast('OBTIDO: RÁDIO ANTIFASE (-18.98 Hz)');
        showSubtitle('RÁDIO — VOZ DE DANIEL', '[ESTÁTICA] ...18.98 Hz atrai aquilo! Leve o rádio — gire em ANTIFASE (botão RÁDIO / R) para repelir a presença. Código do cofre no meu armário!', 8.2, 'daniel');
      }, 950);
    }
  } else {
    if (radioLockTimer) {
      clearTimeout(radioLockTimer);
      radioLockTimer = null;
    }
    ui.radioSignalBar.style.background = closeness > 0.65 ? '#c7a055' : '#b54534';
    ui.radioStatus.textContent = closeness > 0.65 ? 'VOZ ABAFADA NA ESTÁTICA... QUASE LÁ!' : 'ESTÁTICA PESADA...';
  }
});

ui.radioCloseBtn.addEventListener('click', closeRadioPuzzle);

// ======================================================
// 12. CONTROLES (TOQUE DIRETO NOS OBJETOS + AUTO-WALK + 1 MÃO + PC)
// ======================================================
const keys = {};
let lookDragging = false;
let lookTouchId = null;
let lastLookX = 0;
let lastLookY = 0;
let tapStartX = 0;
let tapStartY = 0;
let tapStartTime = 0;
let tapMoved = false;
const moveStick = { x: 0, y: 0, activeId: null, originX: 0, originY: 0 };
const tapRaycaster = new THREE.Raycaster();
const tapNDC = new THREE.Vector2();
const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const floorHit = new THREE.Vector3();
const projVec = new THREE.Vector3();

function handleCanvasTap(clientX, clientY) {
  if (state.mode !== 'playing' || state.hiding) return;
  const rect = ui.canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  tapNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  tapNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  tapRaycaster.setFromCamera(tapNDC, camera);

  // 1) Raycast direto nos 26 objetos interativos
  const hits = tapRaycaster.intersectObjects(interactables, false);
  let picked = null;
  for (const h of hits) {
    if (!h.object.visible) continue;
    if (h.distance <= 11.5) {
      picked = h.object;
      break;
    }
  }

  // 2) Tolerância amigável para toque com dedo no celular (pega objetos pequenos até ~8° do toque)
  if (!picked) {
    const myRoom = getRoomLabel(player.pos.z, player.pos.x);
    let bestScore = Infinity;
    for (const obj of interactables) {
      if (!obj.visible) continue;
      const sp = obj.userData.standPos || [obj.position.x, obj.position.z];
      const objRoom = getRoomLabel(sp[1], sp[0]);
      const dist = camera.position.distanceTo(obj.position);
      if (dist > 9.5) continue;
      if (objRoom !== myRoom && dist > 4.2) continue;
      projVec.copy(obj.position).project(camera);
      if (projVec.z > 1.0) continue; // Atrás da câmera
      const ndcDist = Math.hypot(projVec.x - tapNDC.x, projVec.y - tapNDC.y);
      if (ndcDist < 0.16 && ndcDist + dist * 0.01 < bestScore) {
        bestScore = ndcDist + dist * 0.01;
        picked = obj;
      }
    }
  }

  if (picked) {
    audio.playClick(640);
    walkToObject(picked, true);
    return;
  }

  // 3) Se tocou no chão/corredor vazio: caminha automaticamente até o ponto tocado!
  if (tapRaycaster.ray.intersectPlane(floorPlane, floorHit)) {
    const d = Math.hypot(floorHit.x - player.pos.x, floorHit.z - player.pos.z);
    if (d >= 0.7 && d <= 14.0 && isWalkable(floorHit.x, floorHit.z)) {
      walkToPoint(floorHit.x, floorHit.z);
    }
  }
}

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (['home_call', 'drive_transition', 'crt_tape', 'final_call'].includes(state.mode) && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE')) {
    advanceScript();
    return;
  }
  if (state.mode === 'settings' && e.code === 'Escape') {
    closeSettingsModal();
    return;
  }
  if (state.mode !== 'playing') return;
  if (e.code === 'Escape' && !state.hiding && !antiPhase.open) {
    openSettingsModal();
    return;
  }
  if (e.code === 'KeyR') {
    toggleAntiPhaseTuner();
    return;
  }
  if (antiPhase.open && e.code === 'Escape') {
    closeAntiPhaseTuner();
    return;
  }
  if (state.hiding) {
    if (e.code === 'KeyE' || e.code === 'KeyC' || e.code === 'Space' || e.code === 'Escape') exitHideSpot();
    if (e.code === 'KeyF') toggleFlashlight();
    return;
  }
  if (e.code === 'KeyC' || e.code === 'ControlLeft') {
    toggleCrouch();
    return;
  }
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    cancelAutoWalk();
  }
  if (e.code === 'KeyE' && !antiPhase.open) interact();
  if (e.code === 'KeyF') toggleFlashlight();
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; });

ui.canvas.addEventListener('mousedown', (e) => {
  if (state.mode !== 'playing') return;
  lookDragging = true;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
  tapStartX = e.clientX;
  tapStartY = e.clientY;
  tapStartTime = performance.now();
  tapMoved = false;
});
window.addEventListener('mouseup', (e) => {
  if (lookDragging && !tapMoved && performance.now() - tapStartTime < 360) {
    handleCanvasTap(e.clientX, e.clientY);
  }
  lookDragging = false;
});
window.addEventListener('mousemove', (e) => {
  if (state.mode !== 'playing' || !lookDragging) return;
  const dx = e.clientX - lastLookX;
  const dy = e.clientY - lastLookY;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
  if (Math.hypot(e.clientX - tapStartX, e.clientY - tapStartY) > 8) tapMoved = true;
  const sens = (settings.sensitivity || 100) / 100;
  player.yaw -= dx * 0.0052 * sens;
  player.pitch = Math.max(-1.05, Math.min(1.05, player.pitch - dy * 0.0044 * sens));
});

ui.joystickZone.addEventListener('touchstart', (e) => {
  cancelAutoWalk();
  const t = e.changedTouches[0];
  moveStick.activeId = t.identifier;
  const r = ui.joystickZone.getBoundingClientRect();
  moveStick.originX = r.left + r.width / 2;
  moveStick.originY = r.top + r.height / 2;
  updateStick(t.clientX, t.clientY);
  e.preventDefault();
}, { passive: false });

// Suporte adicional a mouse/stylus no joystick (além de multi-touch mobile!)
let mouseStickActive = false;
ui.joystickZone.addEventListener('mousedown', (e) => {
  if (state.mode !== 'playing' || state.hiding) return;
  cancelAutoWalk();
  mouseStickActive = true;
  const r = ui.joystickZone.getBoundingClientRect();
  moveStick.originX = r.left + r.width / 2;
  moveStick.originY = r.top + r.height / 2;
  updateStick(e.clientX, e.clientY);
  e.stopPropagation();
});
window.addEventListener('mousemove', (e) => {
  if (!mouseStickActive) return;
  updateStick(e.clientX, e.clientY);
});
window.addEventListener('mouseup', () => {
  if (!mouseStickActive) return;
  mouseStickActive = false;
  moveStick.x = 0;
  moveStick.y = 0;
  ui.joystickKnob.style.transform = 'translate(0, 0)';
});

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
      if (Math.hypot(t.clientX - tapStartX, t.clientY - tapStartY) > 10) tapMoved = true;
      const sens = (settings.sensitivity || 100) / 100;
      player.yaw -= dx * 0.0068 * sens;
      player.pitch = Math.max(-1.05, Math.min(1.05, player.pitch - dy * 0.0055 * sens));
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
      if (!tapMoved && performance.now() - tapStartTime < 380) {
        handleCanvasTap(t.clientX, t.clientY);
      }
      lookTouchId = null;
    }
  }
});

ui.canvas.addEventListener('touchstart', (e) => {
  if (state.mode !== 'playing') return;
  for (const t of e.changedTouches) {
    if (lookTouchId === null && t.identifier !== moveStick.activeId) {
      lookTouchId = t.identifier;
      lastLookX = t.clientX;
      lastLookY = t.clientY;
      tapStartX = t.clientX;
      tapStartY = t.clientY;
      tapStartTime = performance.now();
      tapMoved = false;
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

if (ui.btnAutowalk) {
  ui.btnAutowalk.addEventListener('click', () => {
    if (state.mode !== 'playing') return;
    if (autoWalk.active) {
      cancelAutoWalk();
      audio.playClick(420);
      return;
    }
    const goal = getCurrentGoalObject();
    if (goal) {
      audio.playClick(680);
      walkToObject(goal, true);
    }
  });
}
if (ui.autowalkPill) {
  ui.autowalkPill.addEventListener('click', () => {
    cancelAutoWalk();
    audio.playClick(420);
  });
}
if (ui.promptPill) {
  ui.promptPill.addEventListener('click', () => {
    if (state.mode === 'playing' && state.activeTarget) interactWith(state.activeTarget);
  });
}
// Helper de toque instantâneo mobile + clique desktop (evita botão ignorar toque quando o polegar desliza 2px!)
function bindTap(el, fn) {
  if (!el) return;
  let lastTap = 0;
  const run = (e) => {
    const now = performance.now();
    if (now - lastTap < 220) return;
    lastTap = now;
    e.stopPropagation();
    fn(e);
  };
  el.addEventListener('touchend', (e) => {
    e.preventDefault();
    run(e);
  }, { passive: false });
  el.addEventListener('click', run);
}

bindTap(ui.btnInteract, () => {
  if (state.mode !== 'playing') return;
  if (state.hiding) exitHideSpot();
  else interact();
});
bindTap(ui.btnFlashlight, () => { if (state.mode === 'playing') toggleFlashlight(); });
bindTap(ui.btnCrouch, () => {
  if (state.mode !== 'playing') return;
  if (state.hiding) exitHideSpot();
  else toggleCrouch();
});
bindTap(ui.btnExitHide, () => {
  if (state.mode === 'playing' && state.hiding) exitHideSpot();
});

// ======================================================
// 12B. MECÂNICAS V2.0: AGACHAR (DUTO) & ESCONDERIJOS COM FRESTA
// ======================================================
function updateCrouchUI() {
  if (ui.btnCrouch) ui.btnCrouch.classList.toggle('active', state.crouched);
  if (ui.btnCrouchLabel) ui.btnCrouchLabel.textContent = state.crouched ? 'LEVANTAR' : 'AGACHAR';
}

function toggleCrouch(forceVal = null) {
  if (state.hiding) return;
  const next = forceVal === null ? !state.crouched : !!forceVal;
  if (!next && isInVentDuct(player.pos.x, player.pos.z)) {
    audio.playSfx('metal_tap', 0.55);
    showToast('TETO BAIXO NO DUTO — PERMANEÇA AGACHADO');
    return;
  }
  if (next === state.crouched) return;
  state.crouched = next;
  updateCrouchUI();
  audio.playClick(state.crouched ? 310 : 480);
}

function enterHideSpot(spot) {
  if (!spot || state.hiding) return;
  cancelAutoWalk();
  closeAntiPhaseTuner();
  state.hiding = true;
  state.activeHideSpot = spot;
  if (state.flashlightOn) {
    state.flashlightOn = false;
    syncFlashlightVisuals(0);
  }
  player.yaw = spot.baseYaw;
  player.pitch = -0.04;
  // Memória de Esconderijo da IA Contra-Vigilante!
  if (stalker.active && figure.visible) {
    const fDist = figure.position.distanceTo(player.pos);
    if (stalker.lastHideSpotId === spot.id && fDist < 12.0) {
      stalker.hideRepeats++;
      if (stalker.hideRepeats >= 1) {
        showToast('ELA RECONHECEU ESSE ESCONDERIJO...');
      }
    } else {
      stalker.hideRepeats = 0;
    }
    stalker.lastHideSpotId = spot.id;
  }
  if (ui.hud) ui.hud.classList.add('hiding-active');
  if (ui.hideOverlay) ui.hideOverlay.classList.remove('hidden');
  if (ui.hideHudBar) ui.hideHudBar.classList.remove('hidden');
  if (ui.hideStatusText) ui.hideStatusText.textContent = `ESCONDIDO: ${spot.label}`;
  if (ui.touchControls) ui.touchControls.classList.add('hidden');
  if (ui.crosshair) ui.crosshair.classList.add('hidden');
  if (ui.promptPill) ui.promptPill.classList.add('hidden');
  audio.playSfx('door_close', 0.72);
  showToast('ESCONDIDO — TOQUE EM LEVANTAR / SAIR');
}

function exitHideSpot() {
  if (!state.hiding || !state.activeHideSpot) return;
  const spot = state.activeHideSpot;
  state.hiding = false;
  state.activeHideSpot = null;
  state.crouched = false;
  state.eyeHeight = 1.52;
  updateCrouchUI();
  player.pos.set(spot.exitPos[0], 1.52, spot.exitPos[1]);
  if (ui.hud) ui.hud.classList.remove('hiding-active');
  if (ui.hideOverlay) ui.hideOverlay.classList.add('hidden');
  if (ui.hideHudBar) ui.hideHudBar.classList.add('hidden');
  if (ui.touchControls) ui.touchControls.classList.remove('hidden');
  if (ui.crosshair) ui.crosshair.classList.remove('hidden');
  audio.playDoorOpen();
}

// ======================================================
// 12C. V2.5 SISTEMAS AUTORAIS: DERIVA DE FASE + ANTIFASE (-18.98 Hz) + IA CONTRA-VIGILANTE 3D HRTF
// ======================================================
const PHASE_NAMES = {
  1: 'FASE I',
  2: 'FASE II • ECO',
  3: 'FASE III • RESSONÂNCIA',
  4: 'FASE IV • COLAPSO',
};

function updatePhaseUI() {
  if (!ui.phaseBadge) return;
  const lv = Math.max(1, Math.min(4, state.phaseLevel || 1));
  ui.phaseBadge.textContent = PHASE_NAMES[lv];
  ui.phaseBadge.className = `phase-badge phase-${lv}`;
}

function triggerPhaseDrift(reasonText) {
  if (settings.monster !== 'on') return;
  cancelAutoWalk();
  closeAntiPhaseTuner();
  if (state.hiding) exitHideSpot();

  if (state.phaseLevel >= 4) {
    finishGame('D');
    return;
  }
  state.phaseLevel++;
  state.eyePressure = 0.18;
  state.cameraShake = 0.65;
  state.gaslightTimer = 3.2;
  state.gaslightRoomText = '01:48 — ATRÁS DE VOCÊ';
  updatePhaseUI();
  audio.playStinger();
  audio.triggerHaptics([120, 60, 260, 80, 180], 100);
  triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 240);
  triggerFlash(0.55);

  // Recuo tático contínuo no mesmo prédio (SEM tela de "Dia 2"!) + A Presença recua 12s!
  const safeFallback = state.puzzles.vhsWatched && player.pos.z < -28.0
    ? { x: 0.0, z: -31.8 }
    : state.puzzles.corridorUnlocked
    ? { x: 0.0, z: -6.2 }
    : { x: -0.6, z: 1.85 };
  if (isWalkable(safeFallback.x, safeFallback.z, false)) {
    player.pos.set(safeFallback.x, state.eyeHeight, safeFallback.z);
  }
  stalker.mode = 'RECOIL';
  stalker.recoilTimer = 12.0;
  const farNode = pickFarthestUnlockedNode(player.pos.x, player.pos.z);
  if (farNode && NAV_NODES[farNode]) {
    stalker.node = farNode;
    figure.position.set(NAV_NODES[farNode].x, 0, NAV_NODES[farNode].z);
  }

  const driftMessages = {
    2: 'DERIVA DE FASE II (ECO): O prédio começou a repetir seus próprios passos e sua voz em salas vazias...',
    3: 'DERIVA DE FASE III (RESSONÂNCIA): A geometria das paredes vibra sob 18.98 Hz. Use o RÁDIO em Antifase ou os esconderijos!',
    4: 'DERIVA DE FASE IV (COLAPSO): Limite sensorial crítico! Mais um encontro e você não sairá mais das 01:48.',
  };
  addCaseNote(`Deriva de Fase ${state.phaseLevel}`, driftMessages[state.phaseLevel]);
  saveCheckpoint();
  showToast(`DESLOCAMENTO DE FASE — ${PHASE_NAMES[state.phaseLevel]}`);
  showSubtitle('LUCAS', reasonText || driftMessages[state.phaseLevel], 6.4);
}

// --- RÁDIO PORTÁTIL DE ANTIFASE (-18.98 Hz — INTERFERÊNCIA DESTRUTIVA REAL AO VIVO!) ---
const antiPhase = {
  open: false,
  targetDeg: 140,
  playerDeg: 40,
  lockProgress: 0, // 0..1 (1.05s alinhado = disparo de Vácuo!)
  cooldown: 0,
  screechCooldown: 0,
};

function updateAntiPhaseBtnUI() {
  if (!ui.btnRadio) return;
  const has = !!state.puzzles.hasPortableRadio;
  ui.btnRadio.classList.toggle('hidden', !has);
  if (!has) return;
  const cooling = antiPhase.cooldown > 0.1;
  ui.btnRadio.classList.toggle('cooling', cooling);
  const fDist = figure.visible ? figure.position.distanceTo(player.pos) : 99;
  ui.btnRadio.classList.toggle('ready-alert', !cooling && fDist < 10.5 && stalker.mode !== 'RECOIL');
  if (ui.btnRadioLabel) {
    ui.btnRadioLabel.textContent = cooling ? `${Math.ceil(antiPhase.cooldown)}s` : antiPhase.open ? 'FECHAR' : 'RÁDIO';
  }
}

function openAntiPhaseTuner() {
  if (!state.puzzles.hasPortableRadio || state.mode !== 'playing') return;
  if (antiPhase.cooldown > 0.1) {
    audio.playErrorBuzz();
    showToast(`CAPACITOR DO RÁDIO CARREGANDO (${Math.ceil(antiPhase.cooldown)}s)`);
    return;
  }
  antiPhase.open = true;
  antiPhase.targetDeg = Math.floor(Math.random() * 360);
  antiPhase.playerDeg = (antiPhase.targetDeg + 65 + Math.floor(Math.random() * 90)) % 360;
  antiPhase.lockProgress = 0;
  if (ui.antiphaseSlider) ui.antiphaseSlider.value = String(antiPhase.playerDeg);
  if (ui.hud) ui.hud.classList.add('antiphase-active');
  if (ui.antiphaseHud) ui.antiphaseHud.classList.remove('hidden');
  audio.startRadioStatic();
  audio.playClick(720);
  updateAntiPhaseBtnUI();
}

function closeAntiPhaseTuner() {
  if (!antiPhase.open) return;
  antiPhase.open = false;
  antiPhase.lockProgress = 0;
  if (ui.hud) ui.hud.classList.remove('antiphase-active');
  if (ui.antiphaseHud) ui.antiphaseHud.classList.add('hidden');
  audio.stopRadioStatic();
  updateAntiPhaseBtnUI();
}

function toggleAntiPhaseTuner() {
  if (antiPhase.open) closeAntiPhaseTuner();
  else openAntiPhaseTuner();
}

function fireAntiPhaseBurst() {
  closeAntiPhaseTuner();
  antiPhase.cooldown = 18.0;
  state.vacuumTimer = 2.4;
  state.eyePressure = 0;
  state.cameraShake = 0.25;
  audio.playAntiPhaseVacuum();
  audio.triggerHaptics([45, 35, 130], 100);
  triggerFlash(0.42);
  if (stalker.active) {
    stalker.mode = 'RECOIL';
    stalker.recoilTimer = 16.0;
    const farNode = pickFarthestUnlockedNode(player.pos.x, player.pos.z);
    if (farNode && NAV_NODES[farNode]) {
      stalker.node = farNode;
      figure.position.set(NAV_NODES[farNode].x, 0, NAV_NODES[farNode].z);
    }
    figure.visible = false;
  }
  updateAntiPhaseBtnUI();
  showToast('VÁCUO DE ANTIFASE (-18.98 Hz) — PRESENÇA REPELIDA!');
  showSubtitle('LUCAS', 'A onda se cancelou em silêncio absoluto! Ela recuou pros fundos do prédio — tenho alguns segundos pra agir!', 5.2);
}

function updateAntiPhaseHUD(dt, now) {
  if (antiPhase.cooldown > 0) {
    antiPhase.cooldown = Math.max(0, antiPhase.cooldown - dt);
  }
  if (antiPhase.screechCooldown > 0) antiPhase.screechCooldown -= dt;
  updateAntiPhaseBtnUI();
  if (!antiPhase.open) return;

  // A fase alvo deriva lentamente sob 18.98 Hz (mais rápido em Fases altas!)
  const driftRate = 9.0 + (state.phaseLevel - 1) * 4.5;
  antiPhase.targetDeg = (antiPhase.targetDeg + dt * driftRate) % 360;
  if (keys.KeyQ) {
    antiPhase.playerDeg = (antiPhase.playerDeg - dt * 160 + 360) % 360;
    if (ui.antiphaseSlider) ui.antiphaseSlider.value = String(Math.round(antiPhase.playerDeg));
  }
  if (keys.KeyE && !state.hiding) {
    antiPhase.playerDeg = (antiPhase.playerDeg + dt * 160) % 360;
    if (ui.antiphaseSlider) ui.antiphaseSlider.value = String(Math.round(antiPhase.playerDeg));
  }

  const idealAnti = (antiPhase.targetDeg + 180) % 360;
  let err = Math.abs(antiPhase.playerDeg - idealAnti);
  if (err > 180) err = 360 - err;
  const closeness = Math.max(0, 1 - err / 95);
  audio.setRadioStaticLevel(Math.max(0.05, 1.0 - closeness * 0.88));

  if (err <= 22) {
    antiPhase.lockProgress = Math.min(1, antiPhase.lockProgress + dt / 1.05);
    if (ui.antiphaseStatus) ui.antiphaseStatus.textContent = 'INTERFERÊNCIA DESTRUTIVA! MANTENHA...';
    if (antiPhase.lockProgress >= 1.0) {
      fireAntiPhaseBurst();
      return;
    }
  } else {
    antiPhase.lockProgress = Math.max(0, antiPhase.lockProgress - dt * 0.55);
    if (ui.antiphaseStatus) {
      ui.antiphaseStatus.textContent = err > 110 ? 'FASE CONSTRUTIVA! (AMPLIFICANDO SINAL!)' : 'GIRE O DIAL ATÉ ACHATAR A ONDA (180°)';
    }
    if (err > 135 && antiPhase.screechCooldown <= 0) {
      antiPhase.screechCooldown = 3.2;
      alertStalker(player.pos.x, player.pos.z, 0.88);
    }
  }

  if (ui.antiphaseDeg) ui.antiphaseDeg.textContent = `${Math.round(antiPhase.playerDeg)}°`;
  if (ui.antiphaseLockFill) ui.antiphaseLockFill.style.width = `${Math.round(antiPhase.lockProgress * 100)}%`;

  // Desenho ao vivo das 3 ondas: 18.98 Hz (vermelha), Antifase do Jogador (ciano) e Resultante (verde achatada!)
  if (ui.antiphaseCanvas) {
    const c = ui.antiphaseCanvas.getContext('2d');
    const w = ui.antiphaseCanvas.width;
    const h = ui.antiphaseCanvas.height;
    const mid = h * 0.5;
    c.fillStyle = '#040706';
    c.fillRect(0, 0, w, h);
    const tRad = (antiPhase.targetDeg * Math.PI) / 180;
    const pRad = (antiPhase.playerDeg * Math.PI) / 180;
    const phaseShift = now * 0.008;

    const drawWave = (color, fn, lw = 1.5) => {
      c.strokeStyle = color;
      c.lineWidth = lw;
      c.beginPath();
      for (let x = 0; x < w; x += 3) {
        const a = x * 0.095 + phaseShift;
        const y = mid + fn(a) * (h * 0.34);
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    };
    drawWave('rgba(217, 100, 79, 0.72)', (a) => Math.sin(a + tRad), 1.5);
    drawWave('rgba(110, 224, 200, 0.72)', (a) => Math.sin(a + pRad), 1.5);
    drawWave(err <= 22 ? '#7cffc2' : '#e6c373', (a) => 0.55 * (Math.sin(a + tRad) + Math.sin(a + pRad)), 2.2);
  }
}

if (ui.btnRadio) {
  ui.btnRadio.addEventListener('click', () => toggleAntiPhaseTuner());
}
if (ui.antiphaseCloseBtn) {
  ui.antiphaseCloseBtn.addEventListener('click', () => closeAntiPhaseTuner());
}
if (ui.antiphaseSlider) {
  ui.antiphaseSlider.addEventListener('input', () => {
    antiPhase.playerDeg = Number(ui.antiphaseSlider.value);
  });
}

// --- IA CONTRA-VIGILANTE NOS 23 NÓS DO LOOP 360° + MIMETISMO ACÚSTICO 3D HRTF ---
const stalker = {
  active: false,
  mode: 'DORMANT', // DORMANT | PATROL | INVESTIGATE | STALK | RECOIL
  node: 'cb_end',
  targetNode: null,
  moveCooldown: 4.5,
  recoilTimer: 0,
  mimicCooldown: 18.0,
  tapCooldown: 4.0,
  lastNoiseNode: null,
  lastHideSpotId: null,
  hideRepeats: 0,
  heardAlertTimer: 0,
};

function getUnlockedNavNodes() {
  const start = nearestNavNode(player.pos.x, player.pos.z) || 'a4_center';
  const visited = new Set([start]);
  const q = [start];
  while (q.length > 0) {
    const cur = q.shift();
    for (const nxt of (NAV_NODES[cur]?.adj || [])) {
      if (!visited.has(nxt) && canCrossNavEdge(cur, nxt)) {
        visited.add(nxt);
        q.push(nxt);
      }
    }
  }
  return [...visited];
}

function pickFarthestUnlockedNode(fromX, fromZ) {
  const unlocked = getUnlockedNavNodes();
  let best = unlocked[0] || 'cb_end';
  let bestD = -1;
  for (const k of unlocked) {
    const n = NAV_NODES[k];
    if (!n) continue;
    const d = Math.hypot(n.x - fromX, n.z - fromZ);
    if (d > bestD) {
      bestD = d;
      best = k;
    }
  }
  return best;
}

function bfsNextNode(startKey, goalKey) {
  if (startKey === goalKey) return goalKey;
  const q = [[startKey]];
  const visited = new Set([startKey]);
  while (q.length > 0) {
    const path = q.shift();
    const last = path[path.length - 1];
    if (last === goalKey) return path[1] || goalKey;
    for (const nxt of (NAV_NODES[last]?.adj || [])) {
      if (!visited.has(nxt) && canCrossNavEdge(last, nxt)) {
        visited.add(nxt);
        q.push([...path, nxt]);
      }
    }
  }
  return null;
}

function alertStalker(x, z, loudness = 0.7) {
  if (!stalker.active || stalker.mode === 'RECOIL') return;
  const dist = Math.hypot(figure.position.x - x, figure.position.z - z);
  const hearRange = 7.0 + loudness * 16.0 + (state.phaseLevel - 1) * 3.0;
  if (dist <= hearRange) {
    stalker.lastNoiseNode = nearestNavNode(x, z);
    stalker.mode = loudness >= 0.8 ? 'STALK' : 'INVESTIGATE';
    stalker.heardAlertTimer = 10.0;
  }
}

function updateStalkerAI(dt, now, lookingAtFig) {
  // V4.0: Opção para desativar o monstro e explorar/testar todos os puzzles e áreas com calma!
  if (settings.monster !== 'on') {
    stalker.active = false;
    figure.visible = false;
    return 0;
  }
  // Desperta assim que o susto do Corredor B acontece (ou após rádio/disjuntores!)
  if (!stalker.active && state.puzzles.corridorUnlocked && state.corridorScareDone && !(state.puzzles.breakerA && state.puzzles.breakerB)) {
    stalker.active = true;
    stalker.mode = 'PATROL';
    stalker.node = pickFarthestUnlockedNode(player.pos.x, player.pos.z);
    if (NAV_NODES[stalker.node]) {
      figure.position.set(NAV_NODES[stalker.node].x, 0, NAV_NODES[stalker.node].z);
    }
    figure.visible = true;
  }
  if (!stalker.active) return 0;

  // Se a turbina já foi desligada (0.00 Hz), entra em modo silêncio aguardando o celular final
  if (state.puzzles.breakerA && state.puzzles.breakerB) {
    figure.visible = true;
    setFigureFace('stare');
    return 0;
  }

  if (stalker.mode === 'RECOIL') {
    stalker.recoilTimer -= dt;
    if (stalker.recoilTimer <= 0) {
      stalker.mode = 'PATROL';
      figure.visible = true;
      setFigureFace('blank');
    }
    return 0;
  }

  if (stalker.heardAlertTimer > 0) stalker.heardAlertTimer -= dt;
  const fDist = figure.position.distanceTo(player.pos);
  const myRoom = getRoomLabel(player.pos.z, player.pos.x);
  const figRoom = getRoomLabel(figure.position.z, figure.position.x);
  const occluded = myRoom !== figRoom;

  // Troca dinâmica do rosto 2D conforme a proximidade (Blank -> Olhar Fixo -> Distorcido!)
  if (fDist < 4.5 || state.phaseLevel >= 3) setFigureFace('horror');
  else if (fDist < 9.5) setFigureFace('stare');
  else setFigureFace('blank');

  // Háptica mobile sutil sincronizada quando ela está próxima atrás de uma parede ou corredor!
  if (fDist < 8.5 && !state.hiding) {
    const gap = Math.max(700, Math.round(fDist * 260));
    audio.triggerHaptics(fDist < 4.0 ? [55, 45, 95] : [30], gap);
  }

  // Mimetismo Acústico 3D HRTF (Fase II+ ou quando patrulhando): projeta passos ou a voz abafada de Lucas de outra sala!
  stalker.mimicCooldown -= dt;
  if (stalker.mimicCooldown <= 0 && (state.phaseLevel >= 2 || state.puzzles.radioSolved) && fDist > 4.2) {
    stalker.mimicCooldown = Math.max(15, 28 - state.phaseLevel * 3.5) + Math.random() * 10;
    const unlocked = getUnlockedNavNodes().filter((k) => {
      const n = NAV_NODES[k];
      return n && Math.hypot(n.x - player.pos.x, n.z - player.pos.z) > 4.5 && Math.hypot(n.x - player.pos.x, n.z - player.pos.z) < 16.0;
    });
    if (unlocked.length > 0) {
      const decoyKey = unlocked[Math.floor(Math.random() * unlocked.length)];
      const dn = NAV_NODES[decoyKey];
      const decoyPos = new THREE.Vector3(dn.x, 1.45, dn.z);
      const decoyOcc = getRoomLabel(dn.z, dn.x) !== myRoom;
      if (Math.random() < 0.55) {
        audio.playMimeticVoice3D(decoyPos, decoyOcc);
      } else {
        audio.playSpatial3D('step_tile_1', decoyPos, 0.65, decoyOcc);
        setTimeout(() => audio.playSpatial3D('step_tile_2', decoyPos, 0.55, decoyOcc), 380);
      }
    }
  }

  // REGRA DE OURO DO TERROR: A Presença NUNCA caminha diante dos seus olhos!
  // Se você está olhando diretamente para ela (e na mesma sala), ela congela imóvel!
  if (lookingAtFig && !occluded) {
    stalker.moveCooldown = Math.max(stalker.moveCooldown, 1.4);
  } else {
    stalker.moveCooldown -= dt;
    if (stalker.moveCooldown <= 0) {
      const baseStepDelay = Math.max(1.85, 4.4 - (state.phaseLevel - 1) * 0.65 - (state.puzzles.vhsWatched ? 0.55 : 0));
      stalker.moveCooldown = baseStepDelay;

      const playerNode = nearestNavNode(player.pos.x, player.pos.z);
      let nextNode = null;

      if (state.hiding) {
        // Se você se escondeu com lanterna apagada e NÃO repetiu esconderijo, ela perde você e patrulha para longe!
        if (!state.flashlightOn && stalker.hideRepeats === 0) {
          const adj = (NAV_NODES[stalker.node]?.adj || []).filter((k) => canCrossNavEdge(stalker.node, k) && k !== playerNode);
          nextNode = adj.length ? adj[Math.floor(Math.random() * adj.length)] : stalker.node;
          stalker.mode = 'PATROL';
        } else {
          // Lanterna acesa no armário OU esconderijo repetido -> ela bate no metal do lado de fora!
          audio.playSpatial3D('metal_tap', figure.position, 0.78, occluded);
          nextNode = bfsNextNode(stalker.node, playerNode);
        }
      } else {
        // V3.2 Furtividade Real: Lanterna ACESA denuncia Lucas a até 13.5m; APAGADA + AGACHADO cai para 5.2m!
        const sightRange = state.flashlightOn ? 13.5 : (state.crouched ? 5.2 : 7.8);
        if (stalker.mode === 'STALK' || stalker.heardAlertTimer > 0 || fDist < sightRange) {
          const goal = stalker.lastNoiseNode || playerNode;
          nextNode = bfsNextNode(stalker.node, goal);
          if (stalker.node === goal) stalker.lastNoiseNode = null;
        } else {
          const adj = (NAV_NODES[stalker.node]?.adj || []).filter((k) => canCrossNavEdge(stalker.node, k));
          if (adj.length) nextNode = adj[Math.floor(Math.random() * adj.length)];
        }
      }

      if (nextNode && NAV_NODES[nextNode]) {
        // Evita materializar direto dentro do cone de visão aberto do jogador
        const cand = NAV_NODES[nextNode];
        const toCand = new THREE.Vector3(cand.x - camera.position.x, 0, cand.z - camera.position.z).normalize();
        const camFwd = new THREE.Vector3();
        camera.getWorldDirection(camFwd);
        const sameRoomCand = getRoomLabel(cand.z, cand.x) === myRoom;
        if (!(sameRoomCand && camFwd.dot(toCand) > 0.78 && Math.hypot(cand.x - player.pos.x, cand.z - player.pos.z) > 2.8)) {
          stalker.node = nextNode;
          figure.position.set(cand.x, 0, cand.z);
          figure.visible = true;
          const stepKey = Math.random() < 0.5 ? 'step_tile_1' : 'metal_tap';
          audio.playSpatial3D(stepKey, figure.position, 0.62, getRoomLabel(cand.z, cand.x) !== myRoom);
        }
      }
    }
  }

  // Se alcançar Lucas fora de esconderijo -> DESLOCAMENTO DE FASE (sem "Dia 2"!)
  if (!state.hiding && !occluded && fDist < 1.85) {
    triggerPhaseDrift();
    return 1.0;
  }

  // Retorna intensidade de proximidade (0..1) para a música em 3 camadas e Shader PS1!
  return Math.max(0, Math.min(1, (13.5 - fDist) / 11.0));
}

// ======================================================
// 13. INTERAÇÕES DOS 4 PUZZLES REAIS
// ======================================================
const raycaster = new THREE.Raycaster();
const centerNDC = new THREE.Vector2(0, 0);

const DECOR_IDS = new Set(['anexo_lamp', 'anexo_chair', 'daniel_chair', 'archive_chair', 'archive_old_tapes', 'sm_pipes']);

function updateTarget() {
  raycaster.setFromCamera(centerNDC, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  const valid = [];
  for (const h of hits) {
    if (!h.object.visible) continue;
    if (h.distance <= (h.object.userData.maxDist || 3.3)) {
      valid.push(h);
    }
  }
  let best = valid.length ? valid[0].object : null;
  // Prioridade tática: se um item decorativo (ex: abajur/cadeira) estiver logo à frente de um item de puzzle/história no mesmo raio, prioriza o item de história!
  if (valid.length > 1 && DECOR_IDS.has(valid[0].object.userData.interactId)) {
    const firstDist = valid[0].distance;
    const priorityHit = valid.find((h) => !DECOR_IDS.has(h.object.userData.interactId) && h.distance - firstDist <= 0.85);
    if (priorityHit) best = priorityHit.object;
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

function syncFlashlightVisuals(flickerMul = 1.0) {
  const on = state.flashlightOn && !state.hiding && state.mode === 'playing';
  const batFactor = state.battery <= 15 ? 0.55 : state.battery <= 30 ? 0.82 : 1.0;
  const eff = on ? Math.max(0, flickerMul) * batFactor : 0;
  flashlight.intensity = FLASHLIGHT_BASE_INTENSITY * eff;
  flashlightFill.intensity = FLASHLIGHT_FILL_INTENSITY * eff;
  torchBeamCone.visible = eff > 0.08;
  torchBeamMat.opacity = 0.046 * eff;
  if (torchLensMesh && torchLensMesh.material) {
    torchLensMesh.material.color.setHex(eff > 0.08 ? 0xfff3cc : 0x1d2224);
    if (torchLensMesh.material.emissive) {
      torchLensMesh.material.emissive.setHex(eff > 0.08 ? 0xffe49a : 0x000000);
      torchLensMesh.material.emissiveIntensity = eff * 2.4;
    }
  }
  if (torchSwitchMesh) {
    torchSwitchMesh.position.z = torchSwitchRestZ + (state.flashlightOn ? -0.008 : 0.003);
  }
  if (ui.btnFlashlight) {
    ui.btnFlashlight.classList.toggle('active', state.flashlightOn);
  }
}

function toggleFlashlight() {
  if (state.battery <= 0 && !state.flashlightOn) {
    showToast('SEM BATERIA!');
    audio.playClick(260);
    return;
  }
  state.flashlightOn = !state.flashlightOn;
  torchClickKick = 1.0;
  syncFlashlightVisuals(1.0);
  audio.playClick(state.flashlightOn ? 820 : 460);
}

function setMeshTint(mesh, colorHex, emissiveHex) {
  if (!mesh || !mesh.material) return;
  const m = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  if (m.color) m.color.setHex(colorHex);
  if (m.emissive) m.emissive.setHex(emissiveHex);
}

function setMeshGreen(mesh) {
  setMeshTint(mesh, 0x42e868, 0x28b84c);
}

function interact() {
  interactWith(state.activeTarget);
}

function interactWith(t) {
  if (!t) return;
  cancelAutoWalk();
  const id = t.userData.interactId;
  const p = state.puzzles;

  // --- ATO 1: ANEXO 4 (LIVRO -> CRACHÁ 0148 -> FUSÍVEL -> QUADRO -> TECLADO + HASTE/DIAPASÃO & MÓVEIS) ---
  if (id === 'anexo_notebook') {
    const text =
      '00:40 — Prendi a haste de calibração acústica (tipo um diapasão fino) na morsa da mesa pra testar se eu estava ficando louco. Ela começou a vibrar e zumbir sozinha contra o ferro — sem vento nenhum.\n\n' +
      'Quando tentei sair pro Corredor B, o fusível do quadro elétrico estourou e a tranca apagou. Deixei um fusível 30A reserva na bancada de ferramentas (parede oeste).\n\n' +
      'Se alguém vier atrás de mim: anotei o novo PIN da porta do Corredor B no verso do meu CRACHÁ aqui na mesa. Fui pra minha Sala de Descanso.';
    addCaseNote('Livro de Ocorrências (00:40)', 'O fusível do quadro estourou (reserva na bancada oeste). O PIN do Corredor B está anotado no verso do crachá de Daniel na mesa.');
    openDocument('ANEXO 4 — 00:40', 'LIVRO DE OCORRÊNCIAS', text, () => {
      if (!p.readAnexoBook) {
        p.readAnexoBook = true;
        updateObjectiveUI();
        showSubtitle('LUCAS', 'O Daniel deixou a senha anotada atrás do crachá aqui na mesa, e o fusível reserva tá na bancada oeste...', 6.2);
      }
    });
    return;
  }

  if (id === 'anexo_badge') {
    audio.playSfx('metal_tap', 0.72);
    const text =
      'CRACHÁ FUNCIONAL — BLOCO C\nNome: Daniel Ferreira (Vigia Noturno)\n\n' +
      'VERSO RABISCADO A CANETA VERMELHA:\n"PIN CORREDOR B: 0148 — a hora exata em que o relógio lá atrás parou quando o zumbido ficou mais forte."';
    addCaseNote('Crachá de Daniel (PIN: 0148)', 'Verso do crachá: PIN da porta do Corredor B é 0148 — a mesma hora em que o celular tocou em casa.');
    openDocument('CRACHÁ — VERSO', 'ANOTAÇÃO DE DANIEL', text, () => {
      if (!p.readBadge) {
        p.readBadge = true;
        updateObjectiveUI();
        showToast('PISTA: PIN 0148');
        showSubtitle('LUCAS', '0148... Espera: 01:48 foi a hora exata em que meu celular tocou em casa! Que coisa esquisita... vou pegar o fusível na bancada.', 6.8);
      }
    });
    return;
  }

  if (id === 'anexo_rod') {
    audio.playSfx('metal_tap', 0.78);
    audio.setRodHumVolume(0.72);
    state.cameraShake = 0.14;
    const text =
      'HASTE DE CALIBRAÇÃO ACÚSTICA (DIAPASÃO DE TESTE)\n\n' +
      'Uma lâmina fina de aço presa numa morsa pesada — usada em laboratórios como diapasão para detectar vibrações invisíveis no ar.\n\n' +
      'Ela está oscilando rápido e batendo na base metálica com um zumbido contínuo, mesmo com a sala fechada e sem corrente de ar. O som que faz ela vibrar parece grave demais pro ouvido... só dá pra sentir pressão nos olhos e no estômago.';
    addCaseNote('Haste / Diapasão na Mesa', 'Lâmina de calibração acústica vibrando sozinha na morsa sem vento — algo invisível está fazendo o ar inteiro do prédio oscilar.');
    openDocument('ANEXO 4 — BANCADA', 'HASTE METÁLICA VIBRANDO', text, () => {
      markSecretClue('rod', 'DIAPASÃO NA MESA');
      showSubtitle('LUCAS', 'Isso parece um diapasão gigante preso na morsa... dá pra ouvir o ferro zumbindo forte aqui perto, mas não tem vento nenhum!', 6.4);
    });
    return;
  }

  if (id === 'anexo_wall_fan') {
    audio.playSfx('breaker_clank', 0.84);
    if (!state.anexoFanStopped) {
      state.anexoFanStopped = true;
      state.cameraShake = 0.12;
      addCaseNote('Ventilador do Anexo 4', 'Desliguei o ventilador da parede, mas a haste/diapasão na mesa não parou de vibrar. A fonte da vibração vem de outra sala lá no fundo.');
      markSecretClue('wallFan', 'VENTILADOR NÃO É A FONTE');
      showSubtitle('LUCAS', 'Desliguei o ventilador da parede... e a haste de metal na mesa não parou de tremer nem um segundo! Essa vibração tá vindo lá dos fundos do prédio!', 6.6);
    } else {
      showSubtitle('LUCAS', 'O ventilador da parede já tá desligado, mas o ar aqui dentro continua pulsando.', 4.6);
    }
    return;
  }

  if (id === 'anexo_locked_door') {
    if (p.corridorUnlocked) return;
    audio.playSfx('metal_tap', 0.72);
    audio.playErrorBuzz();
    if (!p.fuseInstalled) {
      showSubtitle('LUCAS', 'A porta do Corredor B está travada eletronicamente. O teclado do lado direito tá apagado — preciso consertar o quadro elétrico primeiro.', 5.8);
    } else {
      showSubtitle('LUCAS', 'A tranca ainda tá fechada. Preciso digitar o PIN no teclado eletrônico ao lado da porta.', 4.8);
    }
    return;
  }

  if (id === 'anexo_fuse') {
    if (p.hasFuse) return;
    p.hasFuse = true;
    fuseMesh.visible = false;
    audio.playSfx('key_unlock', 0.72);
    updateObjectiveUI();
    showToast('OBTIDO: FUSÍVEL 30A');
    showSubtitle('LUCAS', 'Peguei o fusível 30A. Agora vou encaixar no quadro de disjuntores ao lado da porta.', 5.2);
    return;
  }

  if (id === 'anexo_breaker') {
    if (p.fuseInstalled) {
      audio.playSfx('metal_tap', 0.55);
      showSubtitle('LUCAS', 'O quadro elétrico já está energizado. Só falta digitar o PIN 0148 no teclado da porta.', 4.5);
      return;
    }
    if (!p.hasFuse) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O soquete principal está queimado. Preciso de um fusível 30A reserva na bancada de ferramentas.', 5.0);
      return;
    }
    p.fuseInstalled = true;
    audio.playSfx('breaker_clank', 0.88);
    triggerFlash(0.32);
    state.cameraShake = 0.22;
    setMeshGreen(breakerLedMesh);
    worldTargets.anexo_breaker.userData.label = 'QUADRO ENERGIZADO (OK)';
    // Tensão imediata: luz pisca e passos pesados ecoam do outro lado da porta!
    lAnexo.intensity = 0.6;
    setTimeout(() => {
      lAnexo.intensity = 3.8;
      audio.playSfx('step_tile_1', 0.62);
      setTimeout(() => audio.playSfx('step_tile_2', 0.52), 360);
    }, 320);
    updateObjectiveUI();
    showToast('ENERGIA RESTAURADA NA TRANCA');
    showSubtitle('LUCAS', 'O teclado acendeu... espera — eu acabei de ouvir passos do outro lado dessa porta?! Quem tá aí?!', 6.0);
    return;
  }

  if (id === 'anexo_keypad') {
    if (p.corridorUnlocked) {
      showSubtitle('LUCAS', 'A porta do Corredor B já está destravada.', 3.5);
      return;
    }
    if (!p.fuseInstalled) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O teclado está morto, sem energia. Preciso consertar o quadro de disjuntores primeiro.', 5.0);
      return;
    }
    openKeypad('TRANCA ELETRÔNICA — CORREDOR B', 'DIGITE O PIN', p.readBadge ? 'PIN rabiscado atrás do crachá de Daniel: 0148.' : 'Verifique o crachá de Daniel na mesa.', '0148', () => {
      p.corridorUnlocked = true;
      doorTargets.a4 = 1.42; // Animação suave da porta abrindo na dobradiça!
      worldTargets.anexo_locked_door.visible = false;
      audio.playSfx('key_unlock', 0.82);
      setTimeout(() => audio.playDoorOpen(), 220);
      setMeshGreen(keypadLedMesh);
      figure.visible = true;
      setFigureFace('blank'); // 1ª aparição: SEM ROSTO no fundo do Corredor B!
      figure.position.set(0.0, 0.0, -14.8);
      audio.playMusicTrack('corridor', 0.16);
      updateObjectiveUI();
      showToast('CORREDOR B DESTRAVADO');
      showSubtitle('LUCAS', 'Destravou! A porta abriu para o Corredor B... que ar gelado saindo lá de dentro.', 5.5);
    });
    return;
  }

  if (id === 'anexo_phone') {
    audio.playClick(360);
    showSubtitle('TELEFONE DO ANEXO 4', '[LINHA MUDA] Apenas estática pesada e uma vibração grave ecoando lá dos fundos.', 4.8, 'presenca');
    return;
  }

  if (id === 'anexo_toolbox') {
    if (!p.hasScrewdriver) {
      p.hasScrewdriver = true;
      audio.playSfx('key_unlock', 0.78);
      renderInventoryBar();
      addCaseNote('Chave de Fenda (Anexo 4)', 'Peguei uma chave de fenda longa na caixa de ferramentas — serve para soltar grades de ventilação ou painéis parafusados.');
      saveCheckpoint();
      showToast('OBTIDO: CHAVE DE FENDA');
      showSubtitle('LUCAS', 'Achei uma chave de fenda longa aqui dentro! Pode servir pra abrir alguma grade de ventilação ou painel lá na frente.', 5.6);
    } else {
      audio.playSfx('metal_tap', 0.55);
      showSubtitle('LUCAS', 'Já peguei a chave de fenda. O resto é só chave enferrujada e fita velha.', 4.4);
    }
    return;
  }

  if (id === 'hide_a4_desk') {
    enterHideSpot(HIDE_SPOTS.hide_a4_desk);
    showSubtitle('LUCAS', 'Me enfiei debaixo da mesa do Anexo 4... daqui dá pra vigiar a porta sem ser visto.', 4.2);
    return;
  }

  if (id === 'serv_door_a4') {
    if (p.servA4Open) return;
    if (player.pos.x > 3.1) {
      p.servA4Open = true;
      doorTargets.servA4 = -1.42;
      worldTargets.serv_door_a4.visible = false;
      audio.playSfx('key_unlock', 0.82);
      setTimeout(() => audio.playDoorOpen(), 200);
      addCaseNote('Atalho Leste (Anexo 4)', 'Destranquei o ferrolho da porta de serviço do Anexo 4. Agora o corredor leste liga o prédio em círculo.');
      saveCheckpoint();
      showToast('ATALHO ABERTO: ANEXO 4 ↔ SERVIÇO');
      showSubtitle('LUCAS', 'Abri o ferrolho por fora! Agora tenho um caminho alternativo direto pro Anexo 4 se precisar fugir!', 5.6);
    } else {
      audio.playSfx('metal_tap', 0.7);
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Trancada com ferrolho pelo outro lado. Parece dar num corredor de serviço paralelo — preciso abrir vindo de lá.', 5.4);
    }
    return;
  }

  if (id === 'serv_door_cb') {
    if (p.servCBOpen) return;
    p.servCBOpen = true;
    doorTargets.servCB = -1.42;
    worldTargets.serv_door_cb.visible = false;
    audio.playSfx('key_unlock', 0.78);
    setTimeout(() => audio.playDoorOpen(), 200);
    alertStalker(player.pos.x, player.pos.z, 0.78);
    addCaseNote('Corredor de Serviço Leste', 'Abri a porta de serviço no meio do Corredor B — corredor estreito que contorna o complexo inteiro e possui um armário esconderijo.');
    saveCheckpoint();
    showToast('CORREDOR DE SERVIÇO LESTE ABERTO');
    showSubtitle('LUCAS', 'Um corredor de serviço paralelo! Dá pra contornar o prédio inteiro por aqui e tem até um armário pra me esconder.', 5.8);
    return;
  }

  if (id === 'serv_door_sm') {
    if (p.servSMOpen) return;
    if (p.vhsWatched || player.pos.x < 4.4) {
      p.servSMOpen = true;
      doorTargets.servSM = 1.42;
      worldTargets.serv_door_sm.visible = false;
      audio.playSfx('key_unlock', 0.85);
      setTimeout(() => audio.playDoorOpen(), 220);
      addCaseNote('Circuito Completo (360°)', 'Porta de serviço da Sala das Máquinas destravada! Todo o Bloco C agora pode ser percorrido em loop contínuo.');
      saveCheckpoint();
      showToast('LOOP 360° COMPLETO: SERVIÇO ↔ MÁQUINAS');
      showSubtitle('LUCAS', 'A porta de serviço da Sala das Máquinas abriu! Agora posso dar a volta no prédio inteiro sem ficar encurralado.', 5.8);
    } else {
      audio.playSfx('metal_tap', 0.72);
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Essa porta dá na Sala das Máquinas, mas a trava magnética tá travada. Preciso liberar o terminal lá no Arquivo primeiro.', 5.6);
    }
    return;
  }

  if (id === 'hide_serv_locker') {
    enterHideSpot(HIDE_SPOTS.hide_serv_locker);
    showSubtitle('LUCAS', 'Entrei no armário metálico do corredor de serviço. Respiração baixa...', 4.0);
    return;
  }

  if (id === 'serv_patio_key') {
    if (p.hasCarKey) return;
    p.hasCarKey = true;
    carKeyMesh.visible = false;
    worldTargets.serv_patio_key.visible = false;
    audio.playSfx('key_unlock', 0.82);
    const text =
      'BILHETE PRESO AO CHAVEIRO DO CARRO (DANIEL)\n\n' +
      '"Se você está lendo isso no Corredor de Serviço, a turbina já piorou. Meu carro está ligado no pátio esperando.\n\n' +
      'Se não quiser descer até a Sala das Máquinas: puxe o RELÉ DO PORTÃO DO PÁTIO mais ao fundo deste corredor (cuidado: o estalo chama aquilo!) e volte correndo pela porta de entrada do Anexo 4!"';
    addCaseNote('Rota Alternativa: Chave do Carro', 'Peguei a chave do carro de Daniel! Posso puxar o Relé do Portão neste Corredor de Serviço e escapar pela porta do Anexo 4 (Final E), ou seguir até a Sala das Máquinas.');
    renderInventoryBar();
    saveCheckpoint();
    openDocument('CORREDOR DE SERVIÇO', 'CHAVE DO CARRO DE DANIEL', text, () => {
      showToast('OBTIDO: CHAVE DO CARRO (ROTA DE FUGA #2)');
      showSubtitle('LUCAS', 'A chave do carro do Daniel! Se eu puxar o relé do portão lá no fundo desse corredor, consigo escapar vivo pelo Anexo 4!', 6.4);
    });
    return;
  }

  if (id === 'serv_gate_relay') {
    if (p.patioGateUnlocked) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'O relé do portão já está liberado! A saída no Anexo 4 está aberta.', 4.6);
      return;
    }
    p.patioGateUnlocked = true;
    setMeshGreen(patioRelayLedMesh);
    setMeshGreen(exitDoorLedMesh);
    setMeshGreen(patioGateLedMesh);
    worldTargets.serv_gate_relay.userData.label = 'RELÉ DO PORTÃO (LIBERADO)';
    worldTargets.patio_street_gate.userData.label = 'PORTÃO DA RUA (LIBERADO)';
    audio.playSfx('breaker_clank', 0.94);
    audio.triggerHaptics([90, 40, 150], 100);
    triggerFlash(0.32);
    state.cameraShake = 0.28;
    // Barulho alto do relé alerta imediatamente a IA Contra-Vigilante!
    alertStalker(player.pos.x, player.pos.z, 1.0);
    addCaseNote('Portão do Pátio Liberado', 'Puxei o relé no Corredor de Serviço — a saída do Anexo 4 está destravada, mas o barulho ecoou pelo prédio inteiro!');
    saveCheckpoint();
    showToast('PORTÃO DO PÁTIO DESTRAVADO — BARULHO DETECTADO!');
    showSubtitle('LUCAS', 'O portão do Anexo 4 destravou com um estalo alto! Droga, isso ecoou no prédio todo — se eu tiver a chave do carro, posso correr pro Anexo 4 agora!', 6.6);
    return;
  }

  if (id === 'vent_grate') {
    if (p.ventOpen) return;
    if (!p.hasScrewdriver) {
      audio.playSfx('metal_tap', 0.72);
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Grade de ventilação baixa presa por quatro parafusos de fenda. Acho que vi uma chave de fenda na caixa de ferramentas lá no Anexo 4!', 6.0);
      return;
    }
    p.ventOpen = true;
    if (ventGrateMesh) ventGrateMesh.visible = false;
    worldTargets.vent_grate.visible = false;
    audio.playSfx('metal_tap', 0.85);
    setTimeout(() => audio.playDoorOpen(), 220);
    renderInventoryBar();
    addCaseNote('Duto de Ventilação (Sala de Daniel ↔ Arquivo)', 'Soltei a grade com a chave de fenda. O duto tem teto baixo (1,38m) e exige AGACHAR para cruzar direto até o Arquivo Analógico.');
    saveCheckpoint();
    showToast('DUTO ABERTO — USE AGACHAR (C) PARA ENTRAR');
    showSubtitle('LUCAS', 'Soltei os parafusos! Esse duto liga direto ao Arquivo Analógico... mas é bem baixo, preciso AGACHAR pra atravessar!', 6.2);
    return;
  }

  if (id === 'hide_ar_shelf') {
    enterHideSpot(HIDE_SPOTS.hide_ar_shelf);
    showSubtitle('LUCAS', 'Agachado atrás das estantes pesadas do Arquivo... dá pra ver o corredor entre os arquivos.', 4.4);
    return;
  }

  if (id === 'anexo_lamp') {
    audio.playSfx('metal_tap', 0.5);
    showSubtitle('LUCAS', 'A cúpula do abajur tá tremendo de leve junto com a mesa. Melhor não mexer nisso agora.', 4.6);
    return;
  }

  if (id === 'anexo_chair') {
    audio.playSfx('metal_tap', 0.45);
    showSubtitle('LUCAS', 'A cadeira tá empurrada de qualquer jeito, como se o Daniel tivesse levantado correndo. Nada útil aqui.', 4.8);
    return;
  }

  if (id === 'anexo_exit_door') {
    if (!p.exitDoorOpen) {
      p.exitDoorOpen = true;
      doorTargets.exit = 1.48;
      worldTargets.anexo_exit_door.visible = false;
      audio.playDoorOpen();
      saveCheckpoint();
      showToast('PORTA DE AÇO ABERTA — PÁTIO EXTERNO');
      showSubtitle('LUCAS', 'Empurrei a barra antipânico! Dá pra sair pro Pátio Externo na chuva — o carro do Daniel está ali fora com o pisca-alerta ligado!', 6.2);
    }
    return;
  }

  // --- V4.0 INTERAÇÕES DAS 5 NOVAS ÁREAS (PÁTIO, GUARITA, SUBESTAÇÃO, VESTIÁRIO, AUDIOMETRIA, NORTE-OESTE) ---
  if (id === 'patio_daniel_car') {
    if (p.hasCarKey && p.patioGateUnlocked) {
      audio.playDoorOpen();
      audio.playSfx('car_engine_loop', 0.72);
      triggerFlash(0.55);
      finishGame('E');
      return;
    }
    audio.playSfx('door_close', 0.65);
    if (p.hasCarKey && !p.patioGateUnlocked) {
      showSubtitle('LUCAS', 'Estou com a chave do carro do Daniel, mas o Portão da Rua ainda está trancado! Preciso puxar o Relé do Portão lá no Corredor de Serviço Leste.', 6.2);
    } else if (!p.hasCarKey && p.patioGateUnlocked) {
      showSubtitle('LUCAS', 'O portão da rua já abriu, mas o carro tá sem chave! O Daniel deve ter deixado a chave pendurada no Corredor de Serviço.', 5.8);
    } else {
      showSubtitle('LUCAS', 'O carro do Daniel ainda tá morno com o pisca-alerta ligado... mas está trancado sem a chave, e o portão da rua tá travado pelo relé.', 6.0);
    }
    return;
  }

  if (id === 'patio_street_gate') {
    audio.playSfx('metal_tap', 0.72);
    if (p.patioGateUnlocked) {
      showSubtitle('LUCAS', 'A trava magnética do portão tá verde! Se eu pegar a chave do carro do Daniel, consigo fugir daqui agora!', 5.6);
    } else {
      showSubtitle('LUCAS', 'Portão metálico da rua bloqueado por trava magnética (LED vermelho). O relé que libera esse portão fica no Corredor de Serviço Leste.', 6.0);
    }
    return;
  }

  if (id === 'guarita_logbook') {
    const text =
      'REGISTRO DA PORTARIA — 14 NOV 1998\n\n' +
      '23:55 — Turno anterior saiu. Nenhuma outra entrada registrada após a meia-noite.\n' +
      '00:15 — Vigia Daniel trancou o portão principal após ouvir passos vindos do Vestiário Oeste.\n\n' +
      'OBS. DE MANUTENÇÃO: A porta lateral externa no muro norte do pátio leva direto ao Vestiário dos Técnicos — um acesso alternativo ao Bloco C sem passar pelo Corredor B.';
    addCaseNote('Caderno da Portaria (00:15)', 'Ninguém entrou depois da meia-noite. A porta lateral do Pátio dá acesso ao Vestiário Oeste e à Sala de Daniel.');
    openDocument('GUARITA DO PÁTIO — 00:15', 'CADERNO DA PORTARIA', text, () => {
      showSubtitle('LUCAS', 'Essa porta lateral aqui no pátio entra direto no Vestiário Oeste... é uma segunda rota inteira pro prédio!', 5.6);
    });
    return;
  }

  if (id === 'hide_guarita_desk') {
    enterHideSpot(HIDE_SPOTS.hide_guarita_desk);
    showSubtitle('LUCAS', 'Escondido sob o balcão da Guarita... dá pra ver o pátio inteiro na chuva.', 4.2);
    return;
  }

  if (id === 'door_patio_west') {
    if (p.patioWestOpen) return;
    p.patioWestOpen = true;
    doorTargets.patioWest = 1.42;
    worldTargets.door_patio_west.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('ACESSO ABERTO: PÁTIO ↔ VESTIÁRIO OESTE');
    showSubtitle('LUCAS', 'A porta lateral do Vestiário abriu! Dá pra atravessar por aqui até a Sala de Daniel por fora do Corredor B.', 5.4);
    return;
  }

  if (id === 'door_vest_daniel') {
    if (p.vestDanielOpen) return;
    p.vestDanielOpen = true;
    doorTargets.vestDaniel = 1.42;
    worldTargets.door_vest_daniel.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('LOOP OESTE ABERTO: VESTIÁRIO ↔ SALA DE DANIEL');
    showSubtitle('LUCAS', 'Essa porta sai direto na Sala de Descanso do Daniel! Agora tenho rota de fuga pelo lado oeste também.', 5.4);
    return;
  }

  if (id === 'hide_vest_stall') {
    enterHideSpot(HIDE_SPOTS.hide_vest_stall);
    showSubtitle('LUCAS', 'Trancado dentro da cabine do vestiário... respiração baixa.', 4.0);
    return;
  }

  if (id === 'vest_note') {
    const text =
      'BILHETE ENFIADO NO ARMÁRIO (TÉCNICO ANTERIOR)\n\n' +
      '"Não confie no Sr. Henrique. Ele lacrou a Cabine de Audiometria logo ao norte da Sala de Descanso, mas os equipamentos ainda zumbem de madrugada.\n\n' +
      'Se precisar distrair o que fica rondando os corredores, o botão de pulso acústico na mesa da Cabine dispara um eco forte em outra sala."';
    addCaseNote('Bilhete do Vestiário', 'Existe uma Cabine de Audiometria secreta ao norte da Sala de Daniel com um botão de isca acústica.');
    openDocument('VESTIÁRIO OESTE', 'BILHETE DO TURNO ANTERIOR', text, () => {
      showSubtitle('LUCAS', 'Uma Cabine de Audiometria escondida ao norte da sala do Daniel... preciso conferir esse laboratório!', 5.4);
    });
    return;
  }

  if (id === 'door_sub_cb') {
    if (p.subCBOpen) return;
    p.subCBOpen = true;
    doorTargets.subCB = -1.42;
    worldTargets.door_sub_cb.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('SUBESTAÇÃO ELÉTRICA ABERTA');
    showSubtitle('LUCAS', 'Subestação dos transformadores... espaço bom pra dar a volta se algo me perseguir no Corredor B!', 5.4);
    return;
  }

  if (id === 'door_sub_serv') {
    if (p.subServOpen) return;
    p.subServOpen = true;
    doorTargets.subServ = -1.42;
    worldTargets.door_sub_serv.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('ATALHO ABERTO: SUBESTAÇÃO ↔ SERVIÇO');
    showSubtitle('LUCAS', 'Destravei a porta da Subestação pro Corredor de Serviço Leste!', 4.8);
    return;
  }

  if (id === 'sub_power_switch') {
    p.corridorPowerOff = !p.corridorPowerOff;
    audio.playSfx('breaker_clank', 0.88);
    setMeshTint(subPowerLedMesh, p.corridorPowerOff ? 0xf2281e : 0x42e868, p.corridorPowerOff ? 0xd42218 : 0x28b84c);
    worldTargets.sub_power_switch.userData.label = p.corridorPowerOff ? 'RELIGAR LUZ DO CORREDOR B' : 'CORTAR LUZ DO CORREDOR B';
    showToast(p.corridorPowerOff ? 'ILUMINAÇÃO DO CORREDOR B CORTADA' : 'ILUMINAÇÃO DO CORREDOR B RELIGADA');
    showSubtitle('LUCAS', p.corridorPowerOff ? 'Cortei as fluorescentes do Corredor B — agora só a minha lanterna ilumina ali.' : 'Religuei a iluminação do Corredor B.', 4.6);
    saveCheckpoint();
    return;
  }

  if (id === 'door_dan_lab') {
    if (p.danLabOpen) return;
    p.danLabOpen = true;
    doorTargets.danLab = 1.42;
    worldTargets.door_dan_lab.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('CABINE DE AUDIOMETRIA ABERTA');
    showSubtitle('LUCAS', 'Uma câmara de audiometria com vidro espelhado! Era aqui que faziam os testes de 18.98 Hz em 1998...', 5.6);
    return;
  }

  if (id === 'door_lab_arch') {
    if (p.labArchOpen) return;
    p.labArchOpen = true;
    doorTargets.labArch = 1.42;
    worldTargets.door_lab_arch.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('ROTA OESTE ABERTA: LABORATÓRIO ↔ ARQUIVO');
    showSubtitle('LUCAS', 'A porta do laboratório sai direto no Arquivo Analógico! Nem precisa passar pelo ponto cego do Corredor B.', 5.4);
    return;
  }

  if (id === 'lab_audio_report') {
    const text =
      'RELATÓRIO DE AUDIOMETRIA — PROJETO COVENTRY / BLOCO C (1998)\n\n' +
      'TESTE #14 — Exposição controlada a 18.98 Hz (ressonância do globo ocular humano).\n' +
      'RESULTADO: 100% dos técnicos relataram calafrios imediatos, sensação de presença imóvel no canto do olho e vibração metálica sem vento.\n\n' +
      'DIRETRIZ CONFIDENCIAL (SR. HENRIQUE): Manter a turbina do subsolo ligada durante a noite para "estudos contínuos". Nenhuma menção à polícia.';
    addCaseNote('Relatório de Audiometria (1998)', 'Prova documental de que o Sr. Henrique mantinha a turbina de 18.98 Hz ativa de propósito para testar o efeito nos vigias.');
    state.secretClues.dossier = true;
    openDocument('CABINE DE AUDIOMETRIA — 1998', 'RELATÓRIO SECRETO', text, () => {
      showSubtitle('LUCAS', 'O Sr. Henrique sabia de tudo desde 1998... usaram o Daniel e os outros vigias como cobaias nessa frequência!', 6.0);
    });
    return;
  }

  if (id === 'lab_decoy_btn') {
    audio.playClick(920);
    audio.playSfx('metal_tap', 0.92);
    alertStalker(-4.25, -13.30, 1.0);
    showToast('PULSO ACÚSTICO DISPARADO NA SALA DE DANIEL!');
    showSubtitle('LUCAS', 'Disparei um pulso de isca pelos alto-falantes da Sala de Daniel — se houver algo por perto, vai investigar lá!', 5.4);
    return;
  }

  if (id === 'hide_west_locker') {
    enterHideSpot(HIDE_SPOTS.hide_west_locker);
    showSubtitle('LUCAS', 'Escondido no armário do Corredor Norte-Oeste...', 4.0);
    return;
  }

  if (id === 'door_west_sm') {
    if (p.westSMOpen) return;
    p.westSMOpen = true;
    doorTargets.westSM = 1.42;
    worldTargets.door_west_sm.visible = false;
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('3º ACESSO ABERTO: NORTE-OESTE ↔ MÁQUINAS');
    showSubtitle('LUCAS', 'Abri a porta oeste da Sala das Máquinas! Agora tenho três saídas independentes lá dentro.', 5.4);
    return;
  }

  // --- ATO 2: CORREDOR B & SALA DE DANIEL (PÁGINA -> PÔSTER 89.4 MHz -> RÁDIO 18.98 Hz -> ARMÁRIO 372 -> COFRE) ---
  if (id === 'corridor_sign') {
    audio.playSfx('metal_tap', 0.55);
    showSubtitle('LUCAS', '"Bloco C — Setor Acústico. Acesso restrito desde 1998." O Sr. Henrique disse que era só arquivo velho...', 5.6);
    return;
  }

  if (id === 'daniel_note') {
    const text =
      '01:12 — O Sr. Henrique mentiu pra mim. Isso NÃO é falha elétrica.\n\n' +
      'Mexendo nos relatórios antigos, descobri que o prédio emite uma frequência específica. Quanto mais forte ela fica, mais rápido "aquilo" aparece no corredor.\n\n' +
      'Gravei o que descobri numa faixa limpa do meu rádio velho. Circulei a frequência exata em vermelho no PÔSTER ACÚSTICO ali na parede — sintonize rápido, porque o sinal atrai aquilo até a porta.';
    addCaseNote('Página de Daniel (01:12)', 'Sr. Henrique mentiu. Olhe a frequência circulada no Pôster Acústico da parede para sintonizar o rádio de Daniel.');
    openDocument('SALA DE DANIEL — 01:12', 'PÁGINA ARRANCADA', text, () => {
      if (!p.readDanielPage) {
        p.readDanielPage = true;
        updateObjectiveUI();
        showSubtitle('LUCAS', 'Ele anotou a frequência do rádio no pôster colado na parede! Vou dar uma olhada ali.', 5.8);
      }
    });
    return;
  }

  if (id === 'daniel_board') {
    audio.playSfx('paper_rustle', 0.72);
    const text =
      'ESQUEMA DE ONDAS ACÚSTICAS (ANOTAÇÕES DE DANIEL)\n\n' +
      'Rabiscado em vermelho: "Abaixo de 20 Hz o ouvido humano não escuta — só os olhos e o peito sentem."\n\n' +
      'CIRCULADO NO CANTO INFERIOR:\n"FAIXA LIMPA DO RÁDIO: 89.4 MHz"';
    addCaseNote('Pôster Acústico (89.4 MHz)', 'Frequência do rádio circulada por Daniel: 89.4 MHz. Anotação sobre infrassom abaixo de 20 Hz.');
    openDocument('PAREDE — SALA DE DANIEL', 'PÔSTER ACÚSTICO', text, () => {
      if (!p.readDanielBoard) {
        p.readDanielBoard = true;
        updateObjectiveUI();
        showToast('PISTA: RÁDIO EM 89.4 MHz');
        showSubtitle('LUCAS', '89.4 MHz! Agora vou sintonizar o rádio na mesa do Daniel nessa frequência.', 5.4);
      }
    });
    return;
  }

  if (id === 'daniel_radio') {
    if (p.radioSolved) {
      showSubtitle('LUCAS', 'Já ouvi a gravação em 89.4 MHz — o Daniel escondeu o código do cofre dentro do armário de vestiário.', 5.2);
      return;
    }
    openRadioPuzzle();
    return;
  }

  if (id === 'daniel_locker') {
    if (p.radioSolved && !p.checkedLockerAfterRadio) {
      audio.playDoorOpen();
      const text =
        'ARMÁRIO DE VESTIÁRIO — PORTA INTERNA\n\n' +
        'Colada com fita crepe atrás do gancho do casaco:\n"COFRE DE CHAVES (ARQUIVO): 3 - 7 - 2\nNão deixe o Henrique apagar a Fita #04."';
      addCaseNote('Armário de Daniel (Cofre: 372)', 'Etiqueta colada por dentro do armário: código do cofre de chaves é 372.');
      openDocument('ARMÁRIO — PORTA INTERNA', 'ETIQUETA ESCONDIDA', text, () => {
        if (!p.checkedLockerAfterRadio) {
          p.checkedLockerAfterRadio = true;
          worldTargets.daniel_locker.userData.label = 'ARMÁRIO DE DANIEL (ESCONDER)';
          updateObjectiveUI();
          showToast('CÓDIGO DO COFRE: 372');
          showSubtitle('LUCAS', 'Achei! 3-7-2! Agora vou abrir o cofre na parede — e posso me esconder aqui dentro se precisar!', 5.8);
        }
      });
      return;
    }
    enterHideSpot(HIDE_SPOTS.daniel_locker);
    showSubtitle('LUCAS', p.radioSolved ? 'Escondido dentro do armário do Daniel... dá pra espiar pela fresta da porta.' : 'Entrei no armário do Daniel — bom lugar pra me esconder se algo entrar na sala.', 4.6);
    return;
  }

  if (id === 'daniel_safe') {
    if (p.hasArchiveKey) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'O cofre já está vazio. Estou com a Chave do Arquivo.', 3.8);
      return;
    }
    if (!p.radioSolved) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Cofre trancado com senha de 3 dígitos. Melhor investigar a mesa e o rádio do Daniel primeiro.', 5.0);
      return;
    }
    openKeypad('COFRE DE CHAVES — SALA DE DANIEL', 'CÓDIGO DO COFRE', p.checkedLockerAfterRadio ? 'Código achado no armário: 372.' : 'Verifique dentro do armário de vestiário.', '372', () => {
      p.hasArchiveKey = true;
      p.checkedLockerAfterRadio = true;
      audio.playSfx('key_unlock', 0.85);
      setMeshGreen(safeLedMesh);
      figure.visible = false; // A entidade some do vão da porta criando paranoia!
      addCaseNote('Chave do Arquivo', 'Peguei a chave dentro do cofre de Daniel. Agora posso abrir o Arquivo Analógico no fim do Corredor B.');
      updateObjectiveUI();
      showToast('OBTIDO: CHAVE DO ARQUIVO');
      showSubtitle('LUCAS', 'Abriu! Peguei a Chave do Arquivo... espera, a figura sumiu do vão da porta! Tenho que ir pro fim do Corredor B.', 6.2);
    });
    return;
  }

  if (id === 'daniel_clock') {
    audio.playSfx('metal_tap', 0.5);
    markSecretClue('clock', 'RELÓGIO PARADO EM 01:48');
    showSubtitle('LUCAS', 'O relógio digital na parede travou em 01:48... exatamente a hora que meu celular tocou lá em casa.', 5.6);
    return;
  }

  if (id === 'daniel_mug') {
    audio.playSfx('metal_tap', 0.55);
    markSecretClue('mug', 'CAFÉ AINDA MORNO');
    showSubtitle('LUCAS', 'A caneca de café do Daniel ainda tá morna. Ele saiu dessa sala faz poucos minutos...', 5.2);
    return;
  }

  if (id === 'daniel_chair') {
    audio.playSfx('metal_tap', 0.45);
    showSubtitle('LUCAS', 'Só uma cadeira de escritório velha. Nada de útil aqui agora.', 4.0);
    return;
  }

  if (id === 'archive_door_lock') {
    if (p.archiveUnlocked) return;
    if (!p.hasArchiveKey) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'A porta do Arquivo Analógico está trancada a chave. Deve estar na Sala de Descanso do Daniel.', 5.4);
      return;
    }
    p.archiveUnlocked = true;
    doorTargets.arch = 1.42; // Porta do Arquivo gira abrindo na dobradiça!
    worldTargets.archive_door_lock.visible = false;
    audio.playSfx('key_unlock', 0.85);
    setTimeout(() => audio.playDoorOpen(), 240);
    updateObjectiveUI();
    showToast('ARQUIVO ANALÓGICO ABERTO');
    showSubtitle('LUCAS', 'Entrei no Arquivo. O monitor verde está ligado, mas sem fita — vou vasculhar as estantes.', 6.0);
    return;
  }

  // --- ATO 3: ARQUIVO ANALÓGICO (DOSSIÊ -> FITA VHS #04 -> VCR + ESTANTES/MÓVEIS) ---
  if (id === 'archive_dossier') {
    const text =
      'RELATÓRIO INTERNO #1998-B (CONFIDENCIAL — DIRETORIA)\n\n' +
      'Após o estudo de Vic Tandy em Coventry (1998), instalamos uma turbina de ressonância no Bloco C para testes de infrassom em 18.98 Hz.\n\n' +
      'AVISO: Três operadores relataram que a frequência não gera apenas vultos periféricos — ela parece ATRAIR uma presença física que acompanha os passos no escuro.\n\n' +
      'Projeto selado sob ordem de H. Mendes (Sr. Henrique). A gravação principal (FITA VHS #04) foi ocultada na caixa da estante OESTE.';
    addCaseNote('Pasta Confidencial (1998-B)', 'Sr. Henrique selou o projeto de 18.98 Hz porque a frequência atrai uma presença física. A Fita VHS #04 está na caixa da estante oeste.');
    openDocument('ARQUIVO — SIGILOSO', 'DOSSIÊ 1998-B', text, () => {
      markSecretClue('dossier', 'DOSSIÊ 1998-B');
      if (!p.readArchiveDossier) {
        p.readArchiveDossier = true;
        updateObjectiveUI();
        if (!p.hasVhsTape) {
          showSubtitle('LUCAS', 'O Sr. Henrique sabia de tudo desde 1998! O relatório diz que a Fita #04 tá escondida na estante oeste.', 6.2);
        }
      }
    });
    return;
  }

  if (id === 'archive_old_tapes') {
    audio.playSfx('paper_rustle', 0.65);
    showSubtitle('LUCAS', 'Fitas comuns de manutenção de 1996 e 1997... nada disso serve agora. Preciso da Fita VHS #04.', 4.8);
    return;
  }

  if (id === 'archive_chair') {
    audio.playSfx('metal_tap', 0.45);
    showSubtitle('LUCAS', 'A cadeira tá virada pro monitor verde — o Daniel assistiu alguma coisa aqui antes de sair. Nada útil nela.', 5.0);
    return;
  }

  if (id === 'archive_mach_door') {
    if (p.vhsWatched) {
      showSubtitle('LUCAS', 'A trava magnética abriu. A Sala das Máquinas tá logo adiante.', 4.0);
      return;
    }
    audio.playErrorBuzz();
    showSubtitle('LUCAS', 'Porta blindada com trava magnética ligada ao terminal do videocassete. Não dá pra abrir na força agora.', 5.2);
    return;
  }

  if (id === 'archive_vhs_box') {
    if (p.hasVhsTape) return;
    p.hasVhsTape = true;
    p.readArchiveDossier = true;
    if (arTapeBoxMesh) arTapeBoxMesh.visible = false;
    worldTargets.archive_vhs_box.visible = false;
    audio.playSfx('paper_rustle', 0.8);
    updateObjectiveUI();
    showToast('OBTIDO: FITA VHS #04');
    showSubtitle('LUCAS', 'Achei! "FITA #04 — SIGILOSO". Vou colocar no videocassete ao lado do monitor verde.', 5.4);
    return;
  }

  if (id === 'archive_crt') {
    if (!p.hasVhsTape) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O monitor mostra "SEM FITA". Preciso encontrar a Fita VHS #04 nas estantes.', 5.2);
      return;
    }
    if (p.vhsWatched) {
      showSubtitle('LUCAS', 'Já assisti à fita. A porta da Sala das Máquinas está aberta lá atrás.', 4.5);
      return;
    }
    audio.playSfx('vhs_insert', 0.9);
    audio.playMusicTrack('vhs', 0.22);
    state.mode = 'crt_tape';
    ui.hud.classList.add('hidden');
    setTimeout(() => {
      startTypewriterScript(archiveTapeLines, () => {
        state.mode = 'playing';
        ui.hud.classList.remove('hidden');
        p.vhsWatched = true;
        doorTargets.mach = 1.42; // Porta blindada da Sala das Máquinas gira abrindo na dobradiça!
        worldTargets.archive_mach_door.visible = false;
        state.freqDiscovered = true;
        state.tension = 0.82;
        audio.playSfx('breaker_clank', 0.78);
        setTimeout(() => audio.playDoorOpen(), 320);
        audio.playMusicTrack('machines', 0.22);
        addCaseNote('Fita VHS #04 (A Verdade)', '18.98 Hz atrai a Entidade! Daniel entrou na Sala das Máquinas para cortar os 2 disjuntores de fase da turbina.');
        updateObjectiveUI();
        showToast('SALA DAS MÁQUINAS ABERTA');
      });
    }, 650);
    return;
  }

  // --- ATO 4: SALA DAS MÁQUINAS (CORTAR DISJUNTORES A & B + TURBINA & TUBULAÇÃO) ---
  if (id === 'sm_turbine') {
    audio.playSfx('metal_tap', 0.7);
    if (p.breakerA && p.breakerB) {
      showSubtitle('LUCAS', 'A turbina gigante finalmente parou em 0.00 Hz... mas o silêncio aqui dentro parece ainda mais pesado.', 5.6);
    } else {
      showSubtitle('LUCAS', 'É essa turbina que tá gerando os 18.98 Hz! O ar vibra tão forte que dá náusea. Preciso cortar os dois disjuntores nas paredes laterais.', 6.2);
    }
    return;
  }

  if (id === 'sm_pipes') {
    audio.playSfx('metal_tap', 0.62);
    showSubtitle('LUCAS', 'Tubulação de aço gelada vibrando inteira... não tem nenhuma válvula útil aqui, só nos disjuntores.', 5.0);
    return;
  }

  if (id === 'sm_breaker_a') {
    if (p.breakerA) {
      showSubtitle('LUCAS', 'Disjuntor A já está desligado.', 3.2);
      return;
    }
    p.breakerA = true;
    audio.playSfx('breaker_clank', 0.92);
    alertStalker(player.pos.x, player.pos.z, 1.0);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.35;
    setMeshGreen(smBreakerALever);
    if (smBreakerALever) smBreakerALever.rotation.z = 0.5;
    figure.visible = true;
    setFigureFace('horror'); // Expressão 3: Rosto Distorcido no clímax!
    state.figureLookAwayTimer = 0;
    figure.position.set(2.4, 0.0, -36.4);
    lMachRed.intensity = 1.0;
    setTimeout(() => { lMachRed.intensity = 5.5; }, 550);
    checkMachineBreakers();
    return;
  }

  if (id === 'sm_breaker_b') {
    if (p.breakerB) {
      showSubtitle('LUCAS', 'Disjuntor B já está desligado.', 3.2);
      return;
    }
    p.breakerB = true;
    audio.playSfx('breaker_clank', 0.92);
    alertStalker(player.pos.x, player.pos.z, 1.0);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.35;
    setMeshGreen(smBreakerBLever);
    if (smBreakerBLever) smBreakerBLever.rotation.z = -0.5;
    figure.visible = true;
    setFigureFace('horror');
    state.figureLookAwayTimer = 0;
    figure.position.set(-1.7, 0.0, -35.8);
    lMachRed.intensity = 1.0;
    setTimeout(() => { lMachRed.intensity = 5.5; }, 550);
    checkMachineBreakers();
    return;
  }

  if (id === 'final_console') {
    if (!p.breakerA || !p.breakerB) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O console está travado em alta tensão! Preciso desligar os 2 disjuntores de fase nas paredes laterais primeiro!', 5.6);
      return;
    }
    state.phoneRinging = false;
    audio.stopRingLoop();
    audio.playClick(820);
    ui.hud.classList.add('hidden');
    if (!state.finalCallPlayed) {
      state.finalCallPlayed = true;
      state.mode = 'final_call';
      startTypewriterScript(finalCallLines, openChoiceScreen);
    } else {
      openChoiceScreen();
    }
  }
}

function openChoiceScreen() {
  state.mode = 'choice';
  state.eyePressure = 0;
  if (ui.panicVignette) ui.panicVignette.style.opacity = '0';
  const clues = countSecretClues();
  if (ui.choiceCBtn) {
    ui.choiceCBtn.classList.toggle('hidden', clues < 4);
  }
  ui.choiceScreen.classList.remove('hidden');
}

function checkMachineBreakers() {
  const p = state.puzzles;
  updateObjectiveUI();
  if (p.breakerA && p.breakerB) {
    state.targetHz = 0.0;
    state.eyePressure = 0;
    if (ui.panicVignette) ui.panicVignette.style.opacity = '0';
    state.phoneRinging = true;
    audio.startRingLoop();
    showToast('TURBINA PARANDO (0.00 Hz) — CELULAR TOCANDO!');
    showSubtitle('LUCAS', 'Os dois disjuntores caíram... a turbina parou, mas... meu celular está tocando no console?!', 6.2);
  } else {
    showToast('1/2 DISJUNTORES DESLIGADOS — ALGO ENTROU NA SALA!');
    showSubtitle('LUCAS', 'A vibração de 18.98 Hz atraiu aquilo pra dentro! Não encare por muito tempo — corra pro outro disjuntor!', 6.0);
  }
}

function finishGame(ending) {
  cancelAutoWalk();
  closeAntiPhaseTuner();
  clearCheckpoint();
  state.mode = 'ending';
  state.inBuilding = false;
  state.eyePressure = 0;
  stalker.active = false;
  if (ui.panicVignette) ui.panicVignette.style.opacity = '0';
  if (ui.hud) ui.hud.classList.add('hidden');
  audio.stopRingLoop();
  audio.stopRodHum();
  audio.setDynamicLayers(0, 0, false);
  ui.choiceScreen.classList.add('hidden');
  ui.endingScreen.classList.remove('hidden');
  audio.playBriefingChord();

  const clues = countSecretClues();
  const clueHint = clues >= 4 ? `Você coletou ${clues}/5 indícios secretos.` : `Indícios secretos coletados: ${clues}/5 (encontre 4 ou mais para desbloquear o Final C).`;

  if (ending === 'A') {
    audio.setDreadFrequency(0.35);
    triggerScareFrame('./assets/textures_ps1/portrait_presenca.png', 140);
    ui.endingTag.textContent = 'FINAL A — RELATÓRIO ARQUIVADO (1998)';
    ui.endingTitle.textContent = 'O CHAMARIZ DE 18.98 Hz';
    ui.endingText.textContent =
      'Você religou a turbina gigante em 18.98 Hz para mascarar o silêncio. O zumbido preencheu o prédio e a silhueta recuou para as sombras. Sr. Henrique arquivou tudo como "pane de ventilação" e Daniel nunca foi encontrado — mas toda noite às 01:48, seu celular ainda vibra no criado-mudo com a mesma frequência.';
    ui.endingMeta.textContent = `${clueHint} Existem 5 finais possíveis (A, B, C, D e E).`;
  } else if (ending === 'C') {
    audio.setDreadFrequency(0.0);
    triggerFlash(0.45);
    ui.endingTag.textContent = `FINAL C SECRETO — ARQUIVO COMPLETO (${clues}/5 INDÍCIOS)`;
    ui.endingTitle.textContent = 'O DESTINO DE DANIEL';
    ui.endingText.textContent =
      'Ao cruzar o diapasão, o relógio travado em 01:48, o café ainda morno e o Dossiê 1998-B, você encontra a gravação oculta na memória do celular. Daniel não morreu: ele percebeu que o Sr. Henrique chamava sempre um novo técnico às 01:48 para testar o limite humano na sala. Daniel deixou as pistas abertas, escapou pela saída de serviço minutos antes de você chegar e levou a cópia original do dossiê para a imprensa. Na manhã seguinte, o Bloco C foi lacrado definitivamente — e a turbina nunca mais girou.';
    ui.endingMeta.textContent = 'Parabéns! Você desbloqueou o Final C Secreto investigando os indícios ocultos do Bloco C.';
  } else if (ending === 'D') {
    audio.setDreadFrequency(0.45);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 280);
    ui.endingTag.textContent = 'FINAL D — COLAPSO DE FASE (FASE ZERO)';
    ui.endingTitle.textContent = 'O PRÓXIMO VIGIA';
    ui.endingText.textContent =
      'A Deriva de Fase atingiu o colapso total. Seus olhos pararam de distinguir a parede do vulto cinza, e os ecos dos seus próprios passos preencheram o corredor em 18.98 Hz. Na noite seguinte, exatamente às 01:48, um celular toca sobre um criado-mudo do outro lado da cidade — e a voz abafada na linha pedindo ajuda para o próximo técnico é a sua.';
    ui.endingMeta.textContent = 'Dica: use o Rádio em Antifase (-18.98 Hz), o Duto Agachado e os 4 Esconderijos (sem repetir o mesmo) para sobreviver!';
  } else if (ending === 'E') {
    audio.setDreadFrequency(0.0);
    triggerFlash(0.45);
    ui.endingTag.textContent = 'FINAL E — ROTA DE FUGA PELO PÁTIO';
    ui.endingTitle.textContent = 'FUGA NA CHUVA';
    ui.endingText.textContent =
      'Você disparou pelo Corredor de Serviço, atravessou o portão destravado sob a tempestade e deu partida no carro de Daniel. Pelo retrovisor, uma silhueta de dois metros ficou imóvel sob a luz amarela do Anexo 4 enquanto a sirene de 18.98 Hz sumia atrás da chuva. Você escapou vivo — mas o mistério dentro da Sala das Máquinas ainda pulsa no escuro.';
    ui.endingMeta.textContent = `Rota tática alternativa concluída! ${clueHint} Experimente também descer até a Sala das Máquinas para os Finais A, B e C.`;
  } else {
    audio.setDreadFrequency(0.0);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 220);
    ui.endingTag.textContent = 'FINAL B — A VERDADE DO BLOCO C';
    ui.endingTitle.textContent = 'SENSAÇÃO DE PRESENÇA';
    ui.endingText.textContent =
      'No silêncio absoluto de 0.00 Hz, você encarou a Presença e atendeu a chamada. A figura ao lado da turbina parou de tremer. Do outro lado da linha havia apenas a sua própria voz repetida com 1 segundo de atraso. A sala ficou vazia — e na capa do livro de ocorrências que você carregou desde o Anexo 4, o nome do vigia nunca foi Daniel. Sempre foi Lucas.';
    ui.endingMeta.textContent = `${clueHint} Existem 5 finais possíveis (A, B, C, D e E).`;
  }
}

// ======================================================
// 14. RESET, SAVE/RESTORE & EVENTOS DE MENU
// ======================================================
function enterBuildingGameplay(saved = null) {
  cancelAutoWalk();
  state.mode = 'playing';
  state.inBuilding = true;
  state.chapter = saved ? saved.chapter || 1 : 1;
  state.elapsed = saved ? saved.elapsed || 0 : 0;
  state.anexoFanStopped = saved ? !!saved.anexoFanStopped : false;
  state.phoneRinging = false;
  state.corridorScareDone = saved ? !!saved.corridorScareDone : false;
  state.finalCallPlayed = false;
  state.freqDiscovered = saved ? !!saved.freqDiscovered : false;
  state.flashlightOn = true;
  state.battery = 100;
  state.targetHz = 18.98;
  state.displayHz = 18.98;
  state.tension = 0.24;
  state.cameraShake = 0;
  state.eyePressure = 0;
  state.figureLookAwayTimer = 0;
  state.walkBobPhase = 0;
  state.floorTapTimer = 0;
  state.crouched = false;
  state.eyeHeight = 1.52;
  state.hiding = false;
  state.activeHideSpot = null;
  state.ductHintCooldown = 0;
  state.phaseLevel = saved ? Math.max(1, Math.min(4, saved.phaseLevel || 1)) : 1;
  state.gaslightTimer = 0;
  state.gaslightRoomText = '';
  state.vacuumTimer = 0;
  closeAntiPhaseTuner();
  antiPhase.cooldown = 0;
  stalker.active = false;
  stalker.mode = 'DORMANT';
  stalker.node = 'cb_end';
  stalker.moveCooldown = 4.5;
  stalker.recoilTimer = 0;
  stalker.mimicCooldown = 18.0;
  stalker.lastNoiseNode = null;
  stalker.lastHideSpotId = null;
  stalker.hideRepeats = 0;
  stalker.heardAlertTimer = 0;
  updateCrouchUI();
  updatePhaseUI();
  if (ui.hud) ui.hud.classList.remove('hiding-active', 'antiphase-active');
  if (ui.hideOverlay) ui.hideOverlay.classList.add('hidden');
  if (ui.hideHudBar) ui.hideHudBar.classList.add('hidden');
  if (ui.touchControls) ui.touchControls.classList.remove('hidden');
  if (ui.crosshair) ui.crosshair.classList.remove('hidden');
  floorTapMarker.visible = false;
  if (ui.panicVignette) ui.panicVignette.style.opacity = '0';

  state.unlockedNotes = saved && Array.isArray(saved.unlockedNotes) ? [...saved.unlockedNotes] : [];
  Object.keys(state.puzzles).forEach((k) => {
    state.puzzles[k] = saved && saved.puzzles ? !!saved.puzzles[k] : false;
  });
  Object.keys(state.secretClues).forEach((k) => {
    state.secretClues[k] = saved && saved.secretClues ? !!saved.secretClues[k] : false;
  });

  const p = state.puzzles;
  fuseMesh.visible = !p.hasFuse;
  worldTargets.anexo_breaker.userData.label = p.fuseInstalled ? 'QUADRO ENERGIZADO (OK)' : 'QUADRO DE DISJUNTORES (SEM FUSÍVEL)';
  worldTargets.daniel_locker.userData.label = p.checkedLockerAfterRadio ? 'ARMÁRIO DE DANIEL (ESCONDER)' : 'ARMÁRIO DE VESTIÁRIO (DANIEL)';
  worldTargets.anexo_locked_door.visible = !p.corridorUnlocked;
  worldTargets.archive_door_lock.visible = !p.archiveUnlocked;
  worldTargets.archive_vhs_box.visible = !p.hasVhsTape;
  worldTargets.archive_mach_door.visible = !p.vhsWatched;
  worldTargets.vent_grate.visible = !p.ventOpen;
  worldTargets.serv_door_a4.visible = !p.servA4Open;
  worldTargets.serv_door_cb.visible = !p.servCBOpen;
  worldTargets.serv_door_sm.visible = !p.servSMOpen;
  carKeyMesh.visible = !p.hasCarKey;
  worldTargets.serv_patio_key.visible = !p.hasCarKey;
  worldTargets.serv_gate_relay.userData.label = p.patioGateUnlocked ? 'RELÉ DO PORTÃO (LIBERADO)' : 'RELÉ DO PORTÃO DO PÁTIO (TRAVADO)';
  worldTargets.patio_street_gate.userData.label = p.patioGateUnlocked ? 'PORTÃO DA RUA (LIBERADO)' : 'PORTÃO DA RUA (TRAVADO)';
  worldTargets.anexo_exit_door.visible = !p.exitDoorOpen;
  worldTargets.door_patio_west.visible = !p.patioWestOpen;
  worldTargets.door_vest_daniel.visible = !p.vestDanielOpen;
  worldTargets.door_sub_cb.visible = !p.subCBOpen;
  worldTargets.door_sub_serv.visible = !p.subServOpen;
  worldTargets.door_dan_lab.visible = !p.danLabOpen;
  worldTargets.door_lab_arch.visible = !p.labArchOpen;
  worldTargets.door_west_sm.visible = !p.westSMOpen;
  worldTargets.sub_power_switch.userData.label = p.corridorPowerOff ? 'RELIGAR LUZ DO CORREDOR B' : 'CORTAR LUZ DO CORREDOR B';
  setMeshTint(patioRelayLedMesh, p.patioGateUnlocked ? 0x42e868 : 0xf2281e, p.patioGateUnlocked ? 0x28b84c : 0xd42218);
  setMeshTint(patioGateLedMesh, p.patioGateUnlocked ? 0x42e868 : 0xf2281e, p.patioGateUnlocked ? 0x28b84c : 0xd42218);
  setMeshTint(exitDoorLedMesh, 0x42e868, 0x28b84c);
  setMeshTint(subPowerLedMesh, p.corridorPowerOff ? 0xf2281e : 0x42e868, p.corridorPowerOff ? 0xd42218 : 0x28b84c);
  updateAntiPhaseBtnUI();
  if (ventGrateMesh) ventGrateMesh.visible = !p.ventOpen;
  if (arTapeBoxMesh) arTapeBoxMesh.visible = !p.hasVhsTape;

  setMeshTint(breakerLedMesh, p.fuseInstalled ? 0x42e868 : 0xf2281e, p.fuseInstalled ? 0x28b84c : 0xd42218);
  setMeshTint(keypadLedMesh, p.corridorUnlocked ? 0x42e868 : 0xf2281e, p.corridorUnlocked ? 0x28b84c : 0xd42218);
  setMeshTint(safeLedMesh, p.hasArchiveKey ? 0x42e868 : 0xf2b838, p.hasArchiveKey ? 0x28b84c : 0xb88418);
  setMeshTint(smBreakerALever, p.breakerA ? 0x42e868 : 0xf2281e, p.breakerA ? 0x28b84c : 0xd42218);
  setMeshTint(smBreakerBLever, p.breakerB ? 0x42e868 : 0xf2281e, p.breakerB ? 0x28b84c : 0xd42218);
  if (smBreakerALever) {
    smBreakerALever.rotation.copy(smBreakerARestRot);
    if (p.breakerA) smBreakerALever.rotation.z = 0.5;
  }
  if (smBreakerBLever) {
    smBreakerBLever.rotation.copy(smBreakerBRestRot);
    if (p.breakerB) smBreakerBLever.rotation.z = -0.5;
  }
  giantFanPivot.rotation.z = 0;

  // Portas começam fechadas ou já abertas se restauradas do checkpoint!
  doorTargets.a4 = p.corridorUnlocked ? 1.42 : 0;
  doorTargets.arch = p.archiveUnlocked ? 1.42 : 0;
  doorTargets.mach = p.vhsWatched ? 1.42 : 0;
  doorTargets.servA4 = p.servA4Open ? -1.42 : 0;
  doorTargets.servCB = p.servCBOpen ? -1.42 : 0;
  doorTargets.servSM = p.servSMOpen ? 1.42 : 0;
  doorTargets.exit = p.exitDoorOpen ? 1.48 : 0;
  doorTargets.patioWest = p.patioWestOpen ? 1.42 : 0;
  doorTargets.vestDaniel = p.vestDanielOpen ? 1.42 : 0;
  doorTargets.subCB = p.subCBOpen ? -1.42 : 0;
  doorTargets.subServ = p.subServOpen ? -1.42 : 0;
  doorTargets.danLab = p.danLabOpen ? 1.42 : 0;
  doorTargets.labArch = p.labArchOpen ? 1.42 : 0;
  doorTargets.westSM = p.westSMOpen ? 1.42 : 0;
  if (doorA4Leaf) doorA4Leaf.rotation.y = doorTargets.a4;
  if (doorArchLeaf) doorArchLeaf.rotation.y = doorTargets.arch;
  if (doorMachLeaf) doorMachLeaf.rotation.y = doorTargets.mach;
  if (doorServA4Leaf) doorServA4Leaf.rotation.y = doorTargets.servA4;
  if (doorServCBLeaf) doorServCBLeaf.rotation.y = doorTargets.servCB;
  if (doorServSMLeaf) doorServSMLeaf.rotation.y = doorTargets.servSM;
  if (doorExitLeaf) doorExitLeaf.rotation.y = doorTargets.exit;
  if (doorPatioWestLeaf) doorPatioWestLeaf.rotation.y = doorTargets.patioWest;
  if (doorVestDanielLeaf) doorVestDanielLeaf.rotation.y = doorTargets.vestDaniel;
  if (doorSubCBLeaf) doorSubCBLeaf.rotation.y = doorTargets.subCB;
  if (doorSubServLeaf) doorSubServLeaf.rotation.y = doorTargets.subServ;
  if (doorDanLabLeaf) doorDanLabLeaf.rotation.y = doorTargets.danLab;
  if (doorLabArchLeaf) doorLabArchLeaf.rotation.y = doorTargets.labArch;
  if (doorWestSMLeaf) doorWestSMLeaf.rotation.y = doorTargets.westSM;

  audio.stopBusyToneLoop();
  audio.stopCarEngineLoop();
  audio.stopRadioStatic();

  if (state.unlockedNotes.length === 0) {
    addCaseNote('Ligação às 01:48', 'Sr. Henrique ligou dizendo que Daniel sumiu após relatar um zumbido estranho no Anexo 4. A linha caiu antes de terminar.');
  }

  if (saved && Array.isArray(saved.pos) && isWalkable(saved.pos[0], saved.pos[1], true)) {
    const restoreCrouch = isInVentDuct(saved.pos[0], saved.pos[1]);
    state.crouched = restoreCrouch;
    state.eyeHeight = restoreCrouch ? 0.90 : 1.52;
    updateCrouchUI();
    player.pos.set(saved.pos[0], state.eyeHeight, saved.pos[1]);
    player.yaw = typeof saved.yaw === 'number' ? saved.yaw : -0.45;
  } else {
    player.pos.set(-0.6, 1.52, 1.85);
    player.yaw = -0.45;
  }
  player.pitch = -0.06;
  playerHandGroup.visible = true;
  torchPrevYaw = player.yaw;
  torchPrevPitch = player.pitch;
  syncFlashlightVisuals(1.0);
  figure.visible = false;

  if (p.breakerA && p.breakerB) {
    state.targetHz = 0.0;
    state.displayHz = 0.0;
    state.phoneRinging = true;
    audio.startRingLoop();
  }

  updateObjectiveUI();
  ui.subtitleBox.classList.add('hidden');
  ui.toast.classList.add('hidden');
  ui.titleScreen.classList.add('hidden');
  ui.briefingScreen.classList.add('hidden');
  ui.endingScreen.classList.add('hidden');
  ui.hud.classList.remove('hidden');

  const trackKey = p.vhsWatched ? 'machines' : p.corridorUnlocked ? 'corridor' : 'bedroom';
  audio.playMusicTrack(trackKey, 0.16);
  audio.setRainVolume(0.14);
  audio.setDreadFrequency(0.0);
  audio.startRodHum();
  audio.setRodHumVolume(player.pos.z > -3.2 ? 0.28 : 0.0001);

  if (saved) {
    showToast(`CHECKPOINT RESTAURADO — ATO ${state.chapter}/4`);
    showSubtitle('LUCAS', 'Voltando exatamente de onde parei. Vamos continuar investigando o Bloco C.', 4.8);
  } else {
    setTimeout(() => audio.playSfx('door_close', 0.72), 450);
    showSubtitle('LUCAS', 'A porta fechou atrás de mim... Que zumbido metálico é esse vindo daquela haste tremendo na mesa? Use o joystick à esquerda e arraste à direita.', 6.8);
  }
}

if (ui.hudMuteBtn) {
  ui.hudMuteBtn.addEventListener('click', () => {
    if (!audio.initialized) audio.init();
    audio.toggleMute();
  });
}

// ======================================================
// 14B. SISTEMA DE CONFIGURAÇÕES (QUALIDADE PS1, HUD, CONTROLES & ÁUDIO — SALVO EM LOCALSTORAGE!)
// ======================================================
const SETTINGS_KEY = 'hz1898_settings_v1';
const QUALITY_SCALES = { ps1: 0.28, med: 0.36, high: 0.55, ultra: 0.80 };

const settings = {
  quality: 'med',
  vhs: 'low',
  ps1Shader: 'on',
  particles: 'on',
  brightness: 105,
  fov: 66,
  hudStyle: 'clean',
  hudScale: 'md',
  touchMode: 'auto',
  hudOpacity: 82,
  sensitivity: 100,
  monster: 'off',
  volume: 75,
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object') Object.assign(settings, saved);
  } catch (_e) {}
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (_e) {}
}

function syncOptionPills(container, val) {
  if (!container) return;
  container.querySelectorAll('.opt-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.val === String(val));
  });
}

function applySettings() {
  // 1) Qualidade 3D, FOV (Campo de Visão) & Brilho
  RENDER_SCALE = QUALITY_SCALES[settings.quality] || 0.36;
  camera.fov = Math.max(54, Math.min(96, Number(settings.fov) || 66));
  handleResize();
  if (ui.canvas) ui.canvas.style.filter = `brightness(${settings.brightness}%)`;

  // 2) Filtro VHS & Shader PS1 & Partículas 3D
  document.body.classList.toggle('vhs-low', settings.vhs === 'low');
  document.body.classList.toggle('vhs-off', settings.vhs === 'off');
  ps1Uniforms.uDitherStrength.value = settings.ps1Shader === 'on' ? 1.0 : 0.0;
  if (settings.ps1Shader !== 'on') ps1Uniforms.uSnapRes.value.set(4096, 4096);
  dustPoints.visible = settings.particles === 'on';
  driveRainPoints.visible = settings.particles === 'on';
  patioRainPoints.visible = settings.particles === 'on';
  if (settings.monster !== 'on') {
    stalker.active = false;
    if (state.mode !== 'title') figure.visible = false;
    state.eyePressure = 0;
    if (ui.panicVignette) ui.panicVignette.style.opacity = '0';
  }

  // 3) Estilo, Escala, Opacidade e Visibilidade do HUD
  if (ui.hud) {
    ui.hud.classList.toggle('hud-clean', settings.hudStyle === 'clean');
    ui.hud.classList.toggle('hud-immersive', settings.hudStyle === 'immersive');
    ui.hud.classList.toggle('hud-scale-sm', settings.hudScale === 'sm');
    ui.hud.classList.toggle('hud-scale-lg', settings.hudScale === 'lg');
    ui.hud.style.setProperty('--hud-opacity', String((settings.hudOpacity || 82) / 100));

    const isTouchDevice = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth <= 960;
    const hideTouch = settings.touchMode === 'hidden' || (settings.touchMode === 'auto' && !isTouchDevice);
    ui.hud.classList.toggle('touch-hidden', hideTouch);
  }

  // 4) Volume mestre
  if (audio.initialized && audio.master && !audio.muted) {
    const volGain = Math.max(0.0001, (settings.volume / 100) * 0.85);
    audio.master.gain.setTargetAtTime(volGain, audio.ctx.currentTime, 0.05);
  }

  // 5) Sincroniza controles visuais dentro do modal Opções
  syncOptionPills(ui.optQuality, settings.quality);
  syncOptionPills(ui.optVhs, settings.vhs);
  syncOptionPills(ui.optPs1Shader, settings.ps1Shader);
  syncOptionPills(ui.optParticles, settings.particles);
  syncOptionPills(ui.optHud, settings.hudStyle);
  syncOptionPills(ui.optHudScale, settings.hudScale);
  syncOptionPills(ui.optTouch, settings.touchMode);
  syncOptionPills(ui.optMonster, settings.monster);
  if (ui.optBrightness) ui.optBrightness.value = String(settings.brightness);
  if (ui.optBrightnessVal) ui.optBrightnessVal.textContent = `${settings.brightness}%`;
  if (ui.optFov) ui.optFov.value = String(settings.fov);
  if (ui.optFovVal) ui.optFovVal.textContent = `${settings.fov}°`;
  if (ui.optHudOp) ui.optHudOp.value = String(settings.hudOpacity);
  if (ui.optHudOpVal) ui.optHudOpVal.textContent = `${settings.hudOpacity}%`;
  if (ui.optSens) ui.optSens.value = String(settings.sensitivity);
  if (ui.optSensVal) ui.optSensVal.textContent = `${settings.sensitivity}%`;
  if (ui.optVol) ui.optVol.value = String(settings.volume);
  if (ui.optVolVal) ui.optVolVal.textContent = `${settings.volume}%`;
}

let modeBeforeSettings = 'title';
function openSettingsModal() {
  if (state.mode === 'settings') return;
  modeBeforeSettings = state.mode;
  cancelAutoWalk();
  closeAntiPhaseTuner();
  state.mode = 'settings';
  applySettings();
  if (ui.settingsToTitleBtn) {
    ui.settingsToTitleBtn.classList.toggle('hidden', modeBeforeSettings === 'title');
  }
  if (ui.settingsModal) ui.settingsModal.classList.remove('hidden');
  audio.playClick(620);
}

function closeSettingsModal() {
  if (state.mode !== 'settings') return;
  if (ui.settingsModal) ui.settingsModal.classList.add('hidden');
  state.mode = modeBeforeSettings || 'title';
  audio.playClick(460);
}

function returnToTitleMenu() {
  saveCheckpoint();
  cancelAutoWalk();
  closeAntiPhaseTuner();
  if (state.hiding) exitHideSpot();
  audio.stopRingLoop();
  audio.stopRodHum();
  audio.setDynamicLayers(0, 0, false);
  state.mode = 'title';
  state.inBuilding = false;
  if (ui.settingsModal) ui.settingsModal.classList.add('hidden');
  if (ui.hud) ui.hud.classList.add('hidden');
  if (ui.titleScreen) ui.titleScreen.classList.remove('hidden');
  refreshTitleContinueBtn();
  audio.playClick(420);
}

function bindPillGroup(container, key) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.opt-pill');
    if (!btn) return;
    settings[key] = btn.dataset.val;
    saveSettings();
    applySettings();
    audio.playClick(580);
  });
}

bindPillGroup(ui.optQuality, 'quality');
bindPillGroup(ui.optVhs, 'vhs');
bindPillGroup(ui.optPs1Shader, 'ps1Shader');
bindPillGroup(ui.optParticles, 'particles');
bindPillGroup(ui.optHud, 'hudStyle');
bindPillGroup(ui.optHudScale, 'hudScale');
bindPillGroup(ui.optTouch, 'touchMode');
bindPillGroup(ui.optMonster, 'monster');

if (ui.optBrightness) ui.optBrightness.addEventListener('input', () => { settings.brightness = Number(ui.optBrightness.value); saveSettings(); applySettings(); });
if (ui.optFov) ui.optFov.addEventListener('input', () => { settings.fov = Number(ui.optFov.value); saveSettings(); applySettings(); });
if (ui.optHudOp) ui.optHudOp.addEventListener('input', () => { settings.hudOpacity = Number(ui.optHudOp.value); saveSettings(); applySettings(); });
if (ui.optSens) ui.optSens.addEventListener('input', () => { settings.sensitivity = Number(ui.optSens.value); saveSettings(); applySettings(); });
if (ui.optVol) ui.optVol.addEventListener('input', () => { settings.volume = Number(ui.optVol.value); saveSettings(); applySettings(); });

if (ui.titleOptionsBtn) ui.titleOptionsBtn.addEventListener('click', openSettingsModal);
if (ui.hudOptionsBtn) bindTap(ui.hudOptionsBtn, openSettingsModal);
if (ui.settingsCloseBtn) ui.settingsCloseBtn.addEventListener('click', closeSettingsModal);
if (ui.settingsToTitleBtn) ui.settingsToTitleBtn.addEventListener('click', returnToTitleMenu);

ui.audioToggleBtn.addEventListener('click', () => {
  if (!audio.initialized) {
    audio.init();
    applySettings();
    audio.playClick(580);
    audio.setRainVolume(0.09);
    audio.playMusicTrack('menu', 0.24);
    audio.setDreadFrequency(0.24);
    ui.audioToggleLabel.textContent = 'SOM: LIGADO';
    ui.audioToggleBtn.classList.add('active-audio');
  } else {
    audio.toggleMute();
    ui.audioToggleLabel.textContent = audio.muted ? 'SOM: MUDO' : 'SOM: LIGADO';
    ui.audioToggleBtn.classList.toggle('active-audio', !audio.muted);
  }
});

loadSettings();
applySettings();
window.addEventListener('resize', () => {
  if (settings.touchMode === 'auto') applySettings();
});

if (ui.continueBtn) {
  ui.continueBtn.addEventListener('click', () => {
    const saved = loadSavedCheckpoint();
    if (!saved) return;
    audio.init();
    audio.playClick(740);
    triggerFlash(0.32);
    enterBuildingGameplay(saved);
  });
}

ui.startBtn.addEventListener('click', () => {
  clearCheckpoint();
  audio.init();
  audio.playClick(740);
  startHomePrologue();
});

ui.enterAnexoBtn.addEventListener('click', () => {
  audio.playDoorOpen();
  triggerFlash(0.42);
  enterBuildingGameplay(null);
});

ui.choiceABtn.addEventListener('click', () => finishGame('A'));
ui.choiceBBtn.addEventListener('click', () => finishGame('B'));
if (ui.choiceCBtn) ui.choiceCBtn.addEventListener('click', () => finishGame('C'));
ui.restartBtn.addEventListener('click', () => {
  clearCheckpoint();
  triggerFlash(0.35);
  enterBuildingGameplay(null);
});

refreshTitleContinueBtn();

// ======================================================
// 15. LOOP PRINCIPAL
// ======================================================
let lastTime = performance.now();
const forward = new THREE.Vector3();
const right = new THREE.Vector3();
const bedCamLying = new THREE.Vector3(-1.10, 0.78, 1.42);
const bedCamSitting = new THREE.Vector3(-0.62, 1.08, 1.00);
const bedLookCeiling = new THREE.Vector3(-0.55, 2.25, -0.35);
const bedLookPhone = new THREE.Vector3(0.04, 0.80, 1.22);
const tempLook = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (settings.vhs !== 'off') {
    drawVhsNoise(state.mode === 'playing' ? state.tension : 0.22);
  }

  if (state.flashTimer > 0) {
    state.flashTimer -= dt;
    if (state.flashTimer <= 0) ui.flash.style.opacity = '0';
  }

  if (state.mode === 'foley_fade') return;

  // V2.8: TELA INICIAL 3D AO VIVO — Câmera lenta deslizando pelo Corredor B PS1 com poeira, luz piscando e A Presença ao fundo!
  if (state.mode === 'title' || (state.mode === 'settings' && modeBeforeSettings === 'title')) {
    const t = now * 0.001;
    playerHandGroup.visible = false;
    flashlight.intensity = 4.6;
    flashlightFill.intensity = 0;
    torchBeamCone.visible = false;
    const glideZ = -4.8 - ((t * 0.36) % 7.2);
    camera.position.set(Math.sin(t * 0.35) * 0.16, 1.48 + Math.sin(t * 0.9) * 0.018, glideZ);
    camera.lookAt(Math.sin(t * 0.25) * 0.12, 1.38, glideZ - 7.0);
    lCorr2.intensity = Math.sin(now * 0.018) > 0.92 ? 0.25 : 1.55;
    // Silhueta distante no fundo escuro do corredor (aparece e some com a estática!)
    figure.visible = Math.sin(t * 0.42) > -0.35;
    figure.position.set(0.0, 0.0, -17.2);
    figure.lookAt(camera.position.x, 0, camera.position.z);
    setFigureFace('blank');
    if (dustPoints.visible) {
      const dArr = dustGeo.attributes.position.array;
      for (let i = 0; i < DUST_COUNT; i++) {
        dArr[i * 3 + 1] += dt * 0.032;
        if (dArr[i * 3 + 1] > 2.75) dArr[i * 3 + 1] = 0.35;
      }
      dustGeo.attributes.position.needsUpdate = true;
    }
    if (settings.ps1Shader === 'on') ps1Uniforms.uSnapRes.value.set(240, 135);
    renderer.render(scene, camera);
    return;
  }

  // Cena 3D REAL no Carro de Lucas dirigindo sob a chuva até parar diante do carro do Daniel no Bloco C!
  if (state.mode === 'drive_transition') {
    state.driveTimer += dt;
    const t = state.driveTimer;

    if (state.driveBraking) {
      if (blocoCApproach.position.z < -11.4) {
        const rem = Math.max(0, -11.4 - blocoCApproach.position.z);
        state.driveSpeed = Math.max(0.08, Math.min(1.0, rem / 11.0));
        blocoCApproach.position.z += dt * 7.8 * state.driveSpeed;
      } else {
        state.driveSpeed = Math.max(0, state.driveSpeed - dt * 1.6);
        if (state.driveSpeed <= 0.01 && !state.driveStopped) {
          state.driveStopped = true;
          audio.stopCarEngineLoop();
        }
      }
    }

    const spd = state.driveSpeed;
    texCarRoad.offset.y -= dt * 2.4 * spd;
    drivePoles.forEach((p) => {
      p.position.z += dt * 11.5 * spd;
      if (p.position.z > 3.5) p.position.z -= 40.0;
    });
    if (driveRoadFigure.visible) {
      driveRoadFigure.position.z += dt * 11.5 * Math.max(0.2, spd);
      if (driveRoadFigure.position.z > 2.5) driveRoadFigure.visible = false;
    }
    if (blocoCApproach.visible) {
      // Pisca-alerta âmbar do carro do Daniel pulsando na chuva!
      const hazardOn = Math.floor(now / 420) % 2 === 0;
      dHazardMat.color.setHex(hazardOn ? 0xffae22 : 0x3b2208);
      danielHazardLight.intensity = hazardOn ? 5.2 : 0.4;
    }
    if (state.driveLightningFlash > 0) {
      state.driveLightningFlash = Math.max(0, state.driveLightningFlash - dt * 1.4);
      driveLightningLight.intensity = state.driveLightningFlash > 0.25 ? 10.5 : state.driveLightningFlash * 14.0;
    } else {
      driveLightningLight.intensity = 0.0;
    }
    if (carWheelMesh) {
      carWheelMesh.rotation.z = Math.sin(t * 1.1) * 0.08 * spd;
    }
    const wipe = -0.15 + Math.sin(t * 3.8) * 0.55;
    if (carWiperL) carWiperL.rotation.z = wipe;
    if (carWiperR) carWiperR.rotation.z = wipe;

    // Gotas de chuva 3D caindo na frente do para-brisa nos faróis!
    const rPos = driveRainGeo.attributes.position.array;
    for (let i = 0; i < RAIN_COUNT; i++) {
      rPos[i * 3 + 1] -= dt * 7.8;
      rPos[i * 3 + 2] += dt * (4.5 + 8.5 * spd);
      if (rPos[i * 3 + 1] < 0.1 || rPos[i * 3 + 2] > -1.2) {
        rPos[i * 3] = (Math.random() - 0.5) * 6.5;
        rPos[i * 3 + 1] = 3.6 + Math.random() * 1.4;
        rPos[i * 3 + 2] = -2.8 - Math.random() * 13.0;
      }
    }
    driveRainGeo.attributes.position.needsUpdate = true;

    // Câmera no banco do motorista (vibração cessa quando o carro para diante do carro do Daniel!)
    camera.position.set(0.02 + Math.sin(t * 11) * 0.004 * spd, 1.14 + Math.sin(t * 15) * 0.006 * spd, -0.05);
    camera.lookAt(0.06, 0.86, -4.4);
    renderer.render(driveScene, camera);
    return;
  }

  // Cena no Quarto 3D de Lucas
  if (state.mode === 'home_approach' || state.mode === 'home_call' || state.mode === 'briefing') {
    state.homeTimer += dt;
    const t = state.homeTimer;

    if (state.mode === 'home_approach' && !state.homeRingStarted && t >= 0.75) {
      state.homeRingStarted = true;
      state.phoneRinging = true;
      audio.startRingLoop();
    }
    // Relâmpago + trovão distante na janela logo ao acordar (tensão desde o início!)
    if (state.mode === 'home_approach' && !state.homeLightningDone && t >= 2.0) {
      state.homeLightningDone = true;
      homeWindowLight.intensity = 22.0;
      triggerFlash(0.24);
      audio.playSfx('thunder_distant', 0.65);
      setTimeout(() => { homeWindowLight.intensity = 2.6; }, 160);
      setTimeout(() => { homeWindowLight.intensity = 14.0; }, 240);
      setTimeout(() => { homeWindowLight.intensity = 2.6; }, 340);
    }

    if (ui.eyelidsOverlay && state.mode === 'home_approach') {
      if (t >= 1.1 && t < 2.15) ui.eyelidsOverlay.classList.add('half-open');
      else if (t >= 2.15) {
        ui.eyelidsOverlay.classList.remove('half-open');
        ui.eyelidsOverlay.classList.add('open');
      }
    }

    const wakeProgress = Math.max(0, Math.min(1, (t - 1.5) / 3.2));
    const ease = 1 - Math.pow(1 - wakeProgress, 3);
    camera.position.lerpVectors(bedCamLying, bedCamSitting, ease);
    camera.position.y += Math.sin(now * 0.0022) * 0.01;
    tempLook.lerpVectors(bedLookCeiling, bedLookPhone, ease);
    camera.lookAt(tempLook);

    if (state.phoneRinging && state.mode === 'home_approach') {
      homePhoneGroup.position.set(
        homeCellRestPos.x + Math.sin(now * 0.13) * 0.006,
        homeCellRestPos.y,
        homeCellRestPos.z + Math.cos(now * 0.17) * 0.005
      );
      homePhoneGroup.rotation.copy(homeCellRestRot);
      homeCellGlow.intensity = 1.15 + Math.sin(now * 0.018) * 0.65;
    } else if (state.mode === 'home_call') {
      homePhoneGroup.position.lerp(homeCellCallPos, Math.min(1, dt * 4.5));
      homePhoneGroup.rotation.x += (homeCellCallRot.x - homePhoneGroup.rotation.x) * Math.min(1, dt * 5.0);
      homePhoneGroup.rotation.y += (homeCellCallRot.y - homePhoneGroup.rotation.y) * Math.min(1, dt * 5.0);
      homePhoneGroup.rotation.z += (homeCellCallRot.z - homePhoneGroup.rotation.z) * Math.min(1, dt * 5.0);
      homeCellGlow.intensity = 0.85;
    } else {
      homePhoneGroup.position.copy(homeCellRestPos);
      homePhoneGroup.rotation.copy(homeCellRestRot);
      homeCellGlow.intensity = 0.4;
    }

    if (state.mode === 'home_approach' && wakeProgress >= 0.85 && ui.homeAnswerDock.classList.contains('hidden')) {
      ui.homeAnswerDock.classList.remove('hidden');
    }
    homeLampLight.intensity = 3.6 + Math.sin(now * 0.009) * 0.18;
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

  // Transição suave de altura da câmera (Em pé 1.52m <-> Agachado 0.90m p/ Duto de Ventilação!)
  const targetEye = state.crouched ? 0.90 : 1.52;
  state.eyeHeight += (targetEye - state.eyeHeight) * Math.min(1, dt * 8.5);
  player.pos.y = state.eyeHeight;
  if (state.ductHintCooldown > 0) state.ductHintCooldown -= dt;

  let moveX = moveStick.x;
  let moveY = moveStick.y;
  if (keys.KeyW || keys.ArrowUp) moveY -= 1;
  if (keys.KeyS || keys.ArrowDown) moveY += 1;
  if (keys.KeyA || keys.ArrowLeft) moveX -= 1;
  if (keys.KeyD || keys.ArrowRight) moveX += 1;

  const speed = state.crouched ? 1.65 : 2.95;
  forward.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  right.set(Math.cos(player.yaw), 0, -Math.sin(player.yaw));

  let isWalkingNow = false;
  if (!state.hiding && Math.hypot(moveX, moveY) > 0.05) {
    isWalkingNow = true;
    cancelAutoWalk();
    const len = Math.hypot(moveX, moveY);
    const stepX = ((forward.x * -moveY + right.x * moveX) / Math.max(1, len)) * speed * dt;
    const stepZ = ((forward.z * -moveY + right.z * moveX) / Math.max(1, len)) * speed * dt;

    const nextX = player.pos.x + stepX;
    const nextZ = player.pos.z + stepZ;
    const movedX = isWalkable(nextX, player.pos.z);
    if (movedX) player.pos.x = nextX;
    const movedZ = isWalkable(player.pos.x, nextZ);
    if (movedZ) player.pos.z = nextZ;

    // Se tentou entrar no duto aberto estando em pé, avisa para agachar!
    if (!movedZ && state.puzzles.ventOpen && !state.crouched && state.ductHintCooldown <= 0 && isWalkable(player.pos.x, nextZ, true)) {
      state.ductHintCooldown = 2.6;
      showToast('AGACHE (BOTÃO AGACHAR / C) PARA ENTRAR NO DUTO');
    }

    const stepGap = state.crouched ? 620 : 450;
    if (now - state.lastStepTime > stepGap) {
      state.lastStepTime = now;
      audio.playFootstep(state.crouched ? 0.16 : 0.36);
      if (!state.crouched) alertStalker(player.pos.x, player.pos.z, 0.42);
    }
  } else if (!state.hiding && autoWalk.active && autoWalk.waypoints.length > 0) {
    isWalkingNow = true;
    // Auto-Walk suave seguindo o grafo de waypoints (agacha sozinho ao cruzar o Duto!)
    const wp = autoWalk.waypoints[0];
    if (isInVentDuct(wp.x, wp.z) || isInVentDuct(player.pos.x, player.pos.z)) {
      if (!state.crouched) toggleCrouch(true);
    }
    const dx = wp.x - player.pos.x;
    const dz = wp.z - player.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist <= 0.22) {
      autoWalk.waypoints.shift();
      if (autoWalk.waypoints.length === 0) {
        const arrivedObj = autoWalk.targetObj;
        const shouldInteract = autoWalk.interactOnArrive;
        cancelAutoWalk();
        if (arrivedObj) {
          faceWorldTarget(arrivedObj.position);
          if (shouldInteract) interactWith(arrivedObj);
        }
      }
    } else {
      const step = Math.min(dist, (state.crouched ? 2.0 : 2.95) * dt);
      const nx = player.pos.x + (dx / dist) * step;
      const nz = player.pos.z + (dz / dist) * step;
      if (isWalkable(nx, nz)) {
        player.pos.x = nx;
        player.pos.z = nz;
      } else {
        if (isWalkable(nx, player.pos.z)) player.pos.x = nx;
        if (isWalkable(player.pos.x, nz)) player.pos.z = nz;
      }
      if (!lookDragging && lookTouchId === null) {
        const desiredYaw = Math.atan2(-dx, -dz);
        let diffYaw = desiredYaw - player.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        player.yaw += diffYaw * Math.min(1, dt * 6.0);
        player.pitch += (-0.08 - player.pitch) * Math.min(1, dt * 3.5);
      }
      if (now - state.lastStepTime > (state.crouched ? 580 : 440)) {
        state.lastStepTime = now;
        audio.playFootstep(state.crouched ? 0.16 : 0.36);
      }
    }
  }

  // Head-bob orgânico sutil + balanço da lanterna sincronizado com o caminhar!
  if (isWalkingNow) {
    state.walkBobPhase += dt * 9.5;
  } else {
    state.walkBobPhase += dt * 1.4;
  }
  const bobY = isWalkingNow ? Math.sin(state.walkBobPhase) * 0.024 : Math.sin(state.walkBobPhase) * 0.0045;
  // Sway orgânico da mão com a lanterna ao girar câmera + recuo suave ao clicar no botão!
  let dYaw = player.yaw - torchPrevYaw;
  while (dYaw > Math.PI) dYaw -= Math.PI * 2;
  while (dYaw < -Math.PI) dYaw += Math.PI * 2;
  const dPitch = player.pitch - torchPrevPitch;
  torchPrevYaw = player.yaw;
  torchPrevPitch = player.pitch;
  const swayEase = Math.min(1, dt * 10);
  torchSwayX += (Math.max(-0.045, Math.min(0.045, -dYaw * 0.45)) - torchSwayX) * swayEase;
  torchSwayY += (Math.max(-0.035, Math.min(0.035, -dPitch * 0.40)) - torchSwayY) * swayEase;
  if (torchClickKick > 0) torchClickKick = Math.max(0, torchClickKick - dt * 7.5);
  playerHandGroup.visible = !state.hiding;
  playerHandGroup.position.set(
    (isWalkingNow ? Math.cos(state.walkBobPhase * 0.5) * 0.014 : 0) + torchSwayX,
    bobY * 0.65 + torchSwayY - torchClickKick * 0.014,
    torchClickKick * 0.022
  );
  playerHandGroup.rotation.set(
    torchSwayY * 0.6 - torchClickKick * 0.08,
    torchSwayX * 0.85,
    (isWalkingNow ? Math.cos(state.walkBobPhase * 0.5) * 0.03 : 0)
  );

  // Marcador pixelado no chão ao tocar para andar
  if (state.floorTapTimer > 0) {
    state.floorTapTimer -= dt;
    floorTapMarker.material.opacity = Math.max(0, state.floorTapTimer / 0.75);
    floorTapMarker.rotation.z += dt * 2.0;
    if (state.floorTapTimer <= 0) floorTapMarker.visible = false;
  }

  // Susto cinematográfico no Corredor B (só dispara se o Monstro estiver ATIVADO nas Opções!)
  if (settings.monster === 'on' && state.puzzles.corridorUnlocked && !state.corridorScareDone && player.pos.z < -9.2 && Math.abs(player.pos.x) < 1.5) {
    state.corridorScareDone = true;
    state.tension = 0.72;
    lCorr2.intensity = 0.0;
    audio.playStinger();
    triggerFlash(0.32);
    state.cameraShake = 0.24;
    figure.visible = false;
    setTimeout(() => { lCorr2.intensity = state.puzzles.corridorPowerOff ? 0.0 : 1.15; }, 650);
    showSubtitle('LUCAS', 'Quem estava parado ali no meio do corredor?! A luz piscou e sumiu!', 5.2);
  }

  // Controle de luz do Corredor B (respeita a Chave Geral da Subestação!)
  if (state.puzzles.corridorPowerOff) {
    lCorr1.intensity = 0.0;
    lCorr2.intensity = 0.0;
    lCorr3.intensity = 0.0;
  } else {
    lCorr1.intensity = 1.25;
    lCorr3.intensity = 0.45;
    if (state.corridorScareDone || state.puzzles.corridorUnlocked) {
      lCorr2.intensity = Math.sin(now * 0.03) > 0.92 ? 0.18 : 1.15;
    } else {
      lCorr2.intensity = 1.15;
    }
  }

  // Pátio Externo: pisca-alerta do carro do Daniel + chuva 3D + som de chuva mais alto ao sair na tempestade!
  lPatioHazard.intensity = (Math.floor(now / 460) % 2 === 0) ? 2.8 : 0.25;
  if (patioRainPoints.visible) {
    const pArr = patioRainGeo.attributes.position.array;
    for (let i = 0; i < PATIO_RAIN_COUNT; i++) {
      pArr[i * 3 + 1] -= dt * 7.8;
      if (pArr[i * 3 + 1] < 0.05) pArr[i * 3 + 1] = 4.6 + Math.random() * 0.6;
    }
    patioRainGeo.attributes.position.needsUpdate = true;
  }
  audio.setRainVolume(player.pos.z > 3.1 ? 0.46 : 0.14);

  // Haste metálica / diapasão vibrando no Anexo 4 com SOM ESPACIAL REAL por proximidade!
  if (foilBladeMesh) {
    const vibAmp = state.puzzles.breakerA && state.puzzles.breakerB ? 0.0 : 0.075;
    foilBladeMesh.rotation.z = Math.sin(now * 0.08) * vibAmp;
  }
  if (player.pos.z > -3.2 && player.pos.z < 3.2 && player.pos.x > -3.2 && player.pos.x < 3.2 && !(state.puzzles.breakerA && state.puzzles.breakerB)) {
    const dRod = Math.hypot(player.pos.x - 2.35, player.pos.z - 0.0);
    const rodVol = Math.max(0.18, Math.min(0.68, 0.72 - dRod * 0.13));
    audio.setRodHumVolume(rodVol);
  } else {
    audio.setRodHumVolume(0.0001);
  }
  const fanSpeed = state.puzzles.breakerA && state.puzzles.breakerB ? 0.0 : state.puzzles.breakerA || state.puzzles.breakerB ? 0.025 : 0.06;
  if (fanSpeed > 0 && giantFanBlades.length > 0) {
    giantFanPivot.rotation.z += fanSpeed;
  }

  // Animação suave de TODAS as 14 portas hinged do complexo V4.0!
  const doorEase = Math.min(1, dt * 3.2);
  if (doorA4Leaf) doorA4Leaf.rotation.y += (doorTargets.a4 - doorA4Leaf.rotation.y) * doorEase;
  if (doorArchLeaf) doorArchLeaf.rotation.y += (doorTargets.arch - doorArchLeaf.rotation.y) * doorEase;
  if (doorMachLeaf) doorMachLeaf.rotation.y += (doorTargets.mach - doorMachLeaf.rotation.y) * doorEase;
  if (doorServA4Leaf) doorServA4Leaf.rotation.y += (doorTargets.servA4 - doorServA4Leaf.rotation.y) * doorEase;
  if (doorServCBLeaf) doorServCBLeaf.rotation.y += (doorTargets.servCB - doorServCBLeaf.rotation.y) * doorEase;
  if (doorServSMLeaf) doorServSMLeaf.rotation.y += (doorTargets.servSM - doorServSMLeaf.rotation.y) * doorEase;
  if (doorExitLeaf) doorExitLeaf.rotation.y += (doorTargets.exit - doorExitLeaf.rotation.y) * doorEase;
  if (doorPatioWestLeaf) doorPatioWestLeaf.rotation.y += (doorTargets.patioWest - doorPatioWestLeaf.rotation.y) * doorEase;
  if (doorVestDanielLeaf) doorVestDanielLeaf.rotation.y += (doorTargets.vestDaniel - doorVestDanielLeaf.rotation.y) * doorEase;
  if (doorSubCBLeaf) doorSubCBLeaf.rotation.y += (doorTargets.subCB - doorSubCBLeaf.rotation.y) * doorEase;
  if (doorSubServLeaf) doorSubServLeaf.rotation.y += (doorTargets.subServ - doorSubServLeaf.rotation.y) * doorEase;
  if (doorDanLabLeaf) doorDanLabLeaf.rotation.y += (doorTargets.danLab - doorDanLabLeaf.rotation.y) * doorEase;
  if (doorLabArchLeaf) doorLabArchLeaf.rotation.y += (doorTargets.labArch - doorLabArchLeaf.rotation.y) * doorEase;
  if (doorWestSMLeaf) doorWestSMLeaf.rotation.y += (doorTargets.westSM - doorWestSMLeaf.rotation.y) * doorEase;

  if (state.phoneRinging && state.chapter === 4) {
    consolePhoneAnchor.position.x = 0.45 + Math.sin(now * 0.09) * 0.015;
  } else {
    consolePhoneAnchor.position.x = 0.45;
  }

  if (state.cameraShake > 0) state.cameraShake = Math.max(0, state.cameraShake - dt * 0.9);
  const panicJitter = state.eyePressure * 0.04;
  const sx = (Math.random() - 0.5) * (state.cameraShake * 0.08 + panicJitter);
  const sy = (Math.random() - 0.5) * (state.cameraShake * 0.08 + panicJitter);

  if (state.hiding && state.activeHideSpot) {
    const sp = state.activeHideSpot;
    // Limita o espiar pela fresta a +-33° em volta do ângulo base do esconderijo
    let relYaw = player.yaw - sp.baseYaw;
    while (relYaw > Math.PI) relYaw -= Math.PI * 2;
    while (relYaw < -Math.PI) relYaw += Math.PI * 2;
    relYaw = Math.max(-0.58, Math.min(0.58, relYaw));
    player.yaw = sp.baseYaw + relYaw;
    player.pitch = Math.max(-0.35, Math.min(0.35, player.pitch));
    camera.position.set(sp.camPos[0] + sx * 0.3, sp.camPos[1] + Math.sin(now * 0.0022) * 0.008 + sy * 0.3, sp.camPos[2]);
    camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  } else {
    camera.position.set(player.pos.x + sx, player.pos.y + bobY + sy, player.pos.z);
    camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  }

  // V3.2 Bateria estratégica: drena devagar ligada, recarrega lentamente desligada (nunca trava o jogador!)
  if (state.flashlightOn) {
    state.battery = Math.max(10, state.battery - dt * 0.28);
  } else {
    state.battery = Math.min(100, state.battery + dt * 1.8);
  }
  const bars = ui.batteryBars.querySelectorAll('.bar');
  const lit = state.battery > 66 ? 3 : state.battery > 33 ? 2 : 1;
  bars.forEach((b, i) => b.classList.toggle('on', i < lit));
  ui.batteryBars.classList.toggle('low', state.battery <= 25);

  if (figure.visible) figure.lookAt(player.pos.x, 0, player.pos.z);

  // V2.5: Sincroniza áudio espacial 3D HRTF + atualiza IA Contra-Vigilante e Rádio Antifase ao vivo!
  audio.updateListener(camera);
  if (state.vacuumTimer > 0) state.vacuumTimer = Math.max(0, state.vacuumTimer - dt);
  if (state.gaslightTimer > 0) state.gaslightTimer = Math.max(0, state.gaslightTimer - dt);
  updateAntiPhaseHUD(dt, now);

  // Frequência 18.98 Hz + IA Contra-Vigilante nos 23 nós do circuito 360°!
  const lookingAtFig = figure.visible && isFigureInCenterView();
  const stalkerProx = updateStalkerAI(dt, now, lookingAtFig);
  let dreadIntensity = stalkerProx * 0.78;
  if (lookingAtFig) {
    const dist = figure.position.distanceTo(player.pos);
    dreadIntensity = Math.max(dreadIntensity, Math.min(1.0, (9.5 - dist) / 6.5));
  } else if (state.puzzles.vhsWatched && player.pos.z < -30.5 && player.pos.x < 4.5 && !(state.puzzles.breakerA && state.puzzles.breakerB)) {
    dreadIntensity = Math.max(dreadIntensity, 0.72);
  }
  if (state.vacuumTimer > 0) dreadIntensity = 0.0;

  // V3.2 Piscar eletromagnético da lanterna sob 18.98 Hz / proximidade da Presença / bateria baixa!
  let torchFlicker = 1.0;
  if (state.flashlightOn && !state.hiding) {
    if (dreadIntensity > 0.35) {
      const glitchWave = Math.sin(now * 0.062) * Math.sin(now * 0.023);
      if (glitchWave > (0.86 - dreadIntensity * 0.42)) {
        torchFlicker = 0.14 + Math.random() * 0.28;
      }
    } else if (state.battery <= 18 && Math.sin(now * 0.04) > 0.86) {
      torchFlicker = 0.35;
    }
  }
  syncFlashlightVisuals(torchFlicker);

  // Pressão ocular progressiva quando encara de perto ou permanece no pico de 18.98 Hz (recua rápido escondido ou sob Vácuo!)
  const fDistNow = figure.visible ? figure.position.distanceTo(player.pos) : 99;
  const underHighResonance =
    !state.hiding &&
    state.vacuumTimer <= 0 &&
    figure.visible &&
    stalker.mode !== 'RECOIL' &&
    ((lookingAtFig && fDistNow < 6.0) || (player.pos.z < -30.4 && player.pos.x < 4.5 && state.puzzles.breakerA !== state.puzzles.breakerB));

  if (underHighResonance) {
    const rate = lookingAtFig && fDistNow < 4.6 ? 0.20 : fDistNow < 3.4 ? 0.15 : 0.05;
    state.eyePressure = Math.min(1.0, state.eyePressure + dt * rate);
    dreadIntensity = Math.max(dreadIntensity, 0.62 + state.eyePressure * 0.38);
    if (state.eyePressure >= 1.0) {
      triggerPhaseDrift('Meus olhos... a vibração de 18.98 Hz deslocou minha percepção! Preciso usar o Rádio em Antifase ou fugir pelo circuito!');
    }
  } else {
    state.eyePressure = Math.max(0, state.eyePressure - dt * (state.hiding ? 0.95 : 0.52));
  }

  if (ui.panicVignette) {
    const pulse = state.eyePressure > 0.05 ? state.eyePressure * (0.65 + Math.sin(now * 0.016) * 0.28) : 0;
    ui.panicVignette.style.opacity = pulse.toFixed(2);
  }

  // V2.5/V2.8: Shader GPU PS1 reativo à frequência 18.98 Hz (respeita toggle nas Opções!)
  if (settings.ps1Shader === 'on') {
    const jitterFactor = Math.min(1.0, dreadIntensity * 0.65 + (state.phaseLevel - 1) * 0.16);
    const snapW = Math.round(256 - jitterFactor * 124);
    const snapH = Math.round(144 - jitterFactor * 70);
    ps1Uniforms.uSnapRes.value.set(snapW, snapH);
  } else {
    ps1Uniforms.uSnapRes.value.set(4096, 4096);
  }

  // Poeira industrial 3D flutuando devagar (e vibrando sob picos de 18.98 Hz!)
  const dArr = dustGeo.attributes.position.array;
  const vibDust = dreadIntensity > 0.3 ? Math.sin(now * 0.12) * 0.008 * dreadIntensity : 0;
  for (let i = 0; i < DUST_COUNT; i++) {
    dArr[i * 3] += vibDust;
    dArr[i * 3 + 1] += dt * 0.045;
    if (dArr[i * 3 + 1] > 2.75) dArr[i * 3 + 1] = 0.35;
  }
  dustGeo.attributes.position.needsUpdate = true;

  // Música Dinâmica em 3 Camadas + Batimentos Binaurais 18.98 Hz + Vácuo de Antifase!
  audio.setDreadFrequency(dreadIntensity);
  const tensionLayer = Math.max(stalkerProx * 0.85, (state.phaseLevel - 1) * 0.22);
  const chaseLayer = Math.max(0, (stalkerProx - 0.38) / 0.62);
  audio.setDynamicLayers(tensionLayer, chaseLayer, state.vacuumTimer > 0);

  if (ui.hzScope) {
    const sw = ui.hzScope.width || 76;
    const sh = ui.hzScope.height || 20;
    const sc = ui.hzScope.getContext('2d');
    sc.fillStyle = 'rgba(6, 9, 8, 0.92)';
    sc.fillRect(0, 0, sw, sh);
    sc.strokeStyle = state.vacuumTimer > 0 ? '#7cffc2' : dreadIntensity > 0.35 ? '#d9644f' : '#7eb87a';
    sc.lineWidth = 2;
    sc.beginPath();
    const amp = state.vacuumTimer > 0 ? 0.3 : 1.4 + dreadIntensity * (sh * 0.34);
    for (let x = 0; x < sw; x += 2) {
      const y = sh * 0.5 + Math.sin(x * 0.25 + now * (0.008 + dreadIntensity * 0.025)) * amp;
      if (x === 0) sc.moveTo(x, y);
      else sc.lineTo(x, y);
    }
    sc.stroke();
  }

  // Gaslighting sutil de UI em Fase III+ (relógio volta brevemente para 01:48:00 ou sala pisca "ATRÁS DE VOCÊ")
  if (state.phaseLevel >= 3 && state.gaslightTimer <= 0 && Math.random() < dt * 0.055) {
    state.gaslightTimer = 0.95;
    state.gaslightRoomText = Math.random() < 0.5 ? 'ATRÁS DE VOCÊ' : '01:48 — SEM SAÍDA';
  }
  if (state.gaslightTimer > 0) {
    ui.clock.textContent = '01:48:00';
  }

  // Só revela o valor "18.98 Hz" no HUD depois que Lucas descobre a pista no rádio/fita!
  state.displayHz += ((state.vacuumTimer > 0 ? 0.0 : state.targetHz) - state.displayHz) * Math.min(1, dt * 4);
  const currentRoom = state.gaslightTimer > 0 ? state.gaslightRoomText : getRoomLabel(player.pos.z, player.pos.x);
  const hzText = state.vacuumTimer > 0 ? '0.00 Hz' : state.freqDiscovered ? `${state.displayHz.toFixed(2)} Hz` : 'SINAL ???';
  ui.roomName.innerHTML = `${currentRoom} — <span id="hud-hz">${hzText}</span>`;

  if (state.subtitleTimer > 0) {
    state.subtitleTimer -= dt;
    if (state.subtitleTimer <= 0) ui.subtitleBox.classList.add('hidden');
  }
  if (state.toastTimer > 0) {
    state.toastTimer -= dt;
    if (state.toastTimer <= 0) ui.toast.classList.add('hidden');
  }

  updateCompassAndBeacon(now);
  if (!state.hiding) updateTarget();
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
