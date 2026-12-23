import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ======================================================
// 1. UI & ESTADO GLOBAL (V8: MISTÉRIO PROGRESSIVO + 4 PUZZLES + CARRO 3D + SFX REAIS)
// ======================================================
const $ = (id) => document.getElementById(id);

const ui = {
  stage: $('stage'),
  canvas: $('game-canvas'),
  vhsCanvas: $('vhs-canvas'),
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
  notesModal: $('notes-modal'),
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

const state = {
  mode: 'title', // title | home_approach | home_call | foley_fade | drive_transition | briefing | playing | reading | keypad | radio | crt_tape | final_call | notes | choice | ending
  chapter: 1,
  elapsed: 0,
  homeTimer: 0,
  driveTimer: 0,
  homeRingStarted: false,
  phoneRinging: false,
  corridorScareDone: false,
  finalCallPlayed: false,
  freqDiscovered: false, // Lucas NÃO sabe o que é 18.98 Hz até investigar o rádio/fita!
  flashlightOn: true,
  battery: 100,
  targetHz: 18.98,
  displayHz: 18.98,
  tension: 0.20,
  lastStepTime: 0,
  subtitleTimer: 0,
  toastTimer: 0,
  flashTimer: 0,
  cameraShake: 0,
  activeTarget: null,
  audioEnabled: false,
  unlockedNotes: [],
  onDocClose: null,
  puzzles: {
    readAnexoBook: false,
    hasFuse: false,
    fuseInstalled: false,
    corridorUnlocked: false,
    readDanielPage: false,
    radioSolved: false,
    hasArchiveKey: false,
    archiveUnlocked: false,
    hasVhsTape: false,
    vhsWatched: false,
    breakerA: false,
    breakerB: false,
  },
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
    txt = 'LEIA O LIVRO DE OCORRÊNCIAS NA MESA DO ANEXO 4';
  } else if (!p.hasFuse) {
    act = 1;
    txt = 'PEGUE O FUSÍVEL 30A NA BANCADA DE FERRAMENTAS (OESTE)';
  } else if (!p.fuseInstalled) {
    act = 1;
    txt = 'INSTALE O FUSÍVEL NO QUADRO ELÉTRICO AO LADO DA PORTA';
  } else if (!p.corridorUnlocked) {
    act = 1;
    txt = 'DIGITE O PIN (0148) NO TECLADO DA PORTA DO CORREDOR B';
  } else if (!p.readDanielPage) {
    act = 2;
    txt = 'ENTRE NA SALA DE DESCANSO DE DANIEL (ESQUERDA NO CORREDOR B)';
  } else if (!p.radioSolved) {
    act = 2;
    txt = 'SINTONIZE O RÁDIO DE DANIEL EM 89.4 MHz PARA OUVIR A PISTA';
  } else if (!p.hasArchiveKey) {
    act = 2;
    txt = 'ABRA O COFRE NA PAREDE (372) PARA PEGAR A CHAVE DO ARQUIVO';
  } else if (!p.archiveUnlocked) {
    act = 2;
    txt = 'DESTRANQUE A PORTA DO ARQUIVO NO FIM DO CORREDOR B';
  } else if (!p.hasVhsTape) {
    act = 3;
    txt = 'PROCURE A FITA VHS #04 NAS ESTANTES DO ARQUIVO';
  } else if (!p.vhsWatched) {
    act = 3;
    txt = 'INSIRA A FITA VHS #04 NO VIDEOCASSETE (MONITOR CRT)';
  } else if (!p.breakerA || !p.breakerB) {
    act = 4;
    const rem = (!p.breakerA && !p.breakerB) ? 'OS 2 DISJUNTORES (OESTE E LESTE)' : !p.breakerA ? 'O DISJUNTOR A (OESTE)' : 'O DISJUNTOR B (LESTE)';
    txt = `SALA DAS MÁQUINAS: DESLIGUE ${rem}`;
  } else {
    act = 4;
    txt = 'ATENDA SEU CELULAR NO CONSOLE CENTRAL';
  }
  state.chapter = act;
  ui.objectiveStep.textContent = `ATO ${act}/4`;
  ui.objective.textContent = txt;
  renderInventoryBar();
}

function renderInventoryBar() {
  if (!ui.inventoryBar) return;
  const items = [];
  if (state.puzzles.hasFuse && !state.puzzles.fuseInstalled) {
    items.push({ ico: './assets/ui_ps1/ico_fuse.png', label: 'FUSÍVEL 30A' });
  }
  if (state.puzzles.hasArchiveKey && !state.puzzles.archiveUnlocked) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CHAVE ARQUIVO' });
  }
  if (state.puzzles.hasVhsTape && !state.puzzles.vhsWatched) {
    items.push({ ico: './assets/ui_ps1/ico_vhs.png', label: 'FITA VHS #04' });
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
  state.mode = 'notes';
  audio.playSfx('paper_rustle', 0.65);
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
    this.stepIdx = 0;
    this.noiseBuffer = null;
    this.glottalWave = null;
    this.telephoneBus = null;
    this.roomVoiceBus = null;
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
    };
    await Promise.all(
      Object.entries(sfxUrls).map(async ([k, u]) => {
        const b = await this.loadAudioFile(u);
        if (b) this.sfxMap[k] = b;
      })
    );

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
    oscSub.connect(lpDread);
    oscHarm.connect(lpDread);
    oscSub.start();
    oscHarm.start();

    // Canal de música
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.0001;
    this.musicGain.connect(this.master);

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
    vocalComp.connect(this.master);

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
    ui.audioToggleBtn.classList.add('active-audio');
    ui.audioToggleLabel.textContent = 'SOM 10-BIT E CHUVA: LIGADO';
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

  playAntigravityNotify() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    [{ f: 587.33, t: 0.0, d: 0.32 }, { f: 880.0, t: 0.11, d: 0.55 }].forEach(({ f, t, d }) => {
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

  playKeypadTone(key) {
    if (!this.initialized) return;
    const map = { '1': 697, '2': 770, '3': 852, '4': 941, '5': 1020, '6': 1100, '7': 1209, '8': 1336, '9': 1477, '0': 640, CLR: 310, OK: 1620 };
    const f = map[key] || 780;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = f;
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playErrorBuzz() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 145;
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playClick(pitch = 620) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.06);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.08);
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
    g.connect(this.master);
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

  playFootstep() {
    if (!this.initialized) return;
    const keys = ['step_tile_1', 'step_tile_2', 'step_tile_3'];
    const k = keys[this.stepIdx % keys.length];
    this.stepIdx++;
    if (this.sfxMap[k]) {
      this.playSfx(k, 0.36);
      return;
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95 + Math.random() * 25, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(g);
    g.connect(this.master);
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
      g.connect(this.master);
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
}

const audio = new HorrorAudio();

// ======================================================
// 4. RENDERER THREE.JS (VERTICAL PIXELADO PS1)
// ======================================================
const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: false, powerPreference: 'low-power' });
renderer.setPixelRatio(1);

const camera = new THREE.PerspectiveCamera(72, 9 / 16, 0.06, 55);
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

// Silhueta 3D do Bloco C se aproximando nos faróis no final da viagem!
const blocoCApproach = new THREE.Group();
const bcBody = new THREE.Mesh(
  new THREE.BoxGeometry(12.0, 6.2, 5.0),
  new THREE.MeshStandardMaterial({ color: 0x1b2024, roughness: 1 })
);
bcBody.position.set(0.25, 3.1, 0);
const bcWin = new THREE.Mesh(
  new THREE.PlaneGeometry(1.8, 1.1),
  new THREE.MeshBasicMaterial({ color: 0xffd070 })
);
bcWin.position.set(2.2, 2.2, 2.52);
blocoCApproach.add(bcBody, bcWin);
blocoCApproach.position.set(0, 0, -45);
blocoCApproach.visible = false;
driveScene.add(blocoCApproach);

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

const ambient = new THREE.AmbientLight(0x28323d, 0.48);
scene.add(ambient);

const lAnexo = new THREE.PointLight(0xffcb66, 3.8, 8.5, 1.6);
lAnexo.position.set(1.15, 1.4, 0.0);
scene.add(lAnexo);

const lCorr1 = new THREE.PointLight(0x7ca6dc, 3.0, 9.0, 1.6);
lCorr1.position.set(0, 2.55, -6.2);
const lCorr2 = new THREE.PointLight(0x7ca6dc, 3.0, 9.0, 1.6);
lCorr2.position.set(0, 2.55, -11.5);
const lCorr3 = new THREE.PointLight(0x7ca6dc, 2.8, 9.0, 1.6);
lCorr3.position.set(0, 2.55, -17.2);
const lDaniel = new THREE.PointLight(0xcab77b, 2.6, 7.5, 1.6);
lDaniel.position.set(-5.2, 2.3, -13.3);
scene.add(lCorr1, lCorr2, lCorr3, lDaniel);

const lArchive = new THREE.PointLight(0x4be69c, 3.6, 9.5, 1.5);
lArchive.position.set(1.15, 1.35, -26.0);
const lArchiveTop = new THREE.PointLight(0x527468, 1.6, 9.0, 1.7);
lArchiveTop.position.set(0, 2.6, -24.5);
scene.add(lArchive, lArchiveTop);

const lMachRed = new THREE.PointLight(0xff2c24, 5.5, 12.0, 1.4);
lMachRed.position.set(0, 3.45, -37.2);
const lMachConsole = new THREE.PointLight(0x648fc4, 2.2, 7.5, 1.6);
lMachConsole.position.set(0, 1.85, -34.1);
scene.add(lMachRed, lMachConsole);

const beaconLight = new THREE.PointLight(0x7be3ff, 1.8, 3.2, 1.6);
scene.add(beaconLight);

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

let complexModel = null;
const giantFanPivot = new THREE.Group();
giantFanPivot.position.set(0, 2.0, -38.58);
scene.add(giantFanPivot);
let giantFanBlades = [];
let foilBladeMesh = null;
let breakerLedMesh = null;
let keypadLedMesh = null;
let safeLedMesh = null;
let smBreakerALever = null;
let smBreakerBLever = null;
let smBreakerARestRot = new THREE.Euler();
let smBreakerBRestRot = new THREE.Euler();
let arTapeBoxMesh = null;

const anexoPhoneAnchor = new THREE.Group();
anexoPhoneAnchor.position.set(1.75, 0.865, 0.05);
scene.add(anexoPhoneAnchor);

const consolePhoneAnchor = new THREE.Group();
consolePhoneAnchor.position.set(0.45, 1.06, -34.1);
scene.add(consolePhoneAnchor);

gltfLoader.load('./assets/models/complexo_anexo4_completo.glb', (gltf) => {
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
// 7. PONTOS INTERATIVOS DOS 4 PUZZLES (TODOS POSICIONADOS DE FORMA COERENTE!)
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

// --- SALA 1: ANEXO 4 ---
const anexoNotebook = new THREE.Mesh(
  new THREE.BoxGeometry(0.32, 0.025, 0.42),
  new THREE.MeshBasicMaterial({ map: texNote })
);
anexoNotebook.rotation.y = 0.28;
addStoryTrigger('anexo_notebook', 'LER LIVRO DE OCORRÊNCIAS (DANIEL)', [1.45, 0.88, -0.18], [0.4, 0.2, 0.4], 3.2, anexoNotebook);

const texDanielBadge = loadPS1Tex('./assets/textures_ps1/portrait_daniel.png');
const danielDeskBadge = new THREE.Mesh(
  new THREE.PlaneGeometry(0.18, 0.18),
  new THREE.MeshBasicMaterial({ map: texDanielBadge })
);
danielDeskBadge.rotation.x = -Math.PI / 2;
danielDeskBadge.rotation.z = -0.22;
danielDeskBadge.position.set(1.22, 0.878, 0.22);
scene.add(danielDeskBadge);

// Fusível 30A brilhando na bancada de ferramentas (Parede Oeste do Anexo 4)
const fuseMesh = new THREE.Mesh(
  new THREE.CylinderGeometry(0.04, 0.04, 0.18, 8),
  new THREE.MeshStandardMaterial({ color: 0xe6b84c, emissive: 0x805510, roughness: 0.7 })
);
fuseMesh.rotation.z = Math.PI / 2;
addStoryTrigger('anexo_fuse', 'PEGAR FUSÍVEL INDUSTRIAL 30A', [-2.55, 0.82, -0.58], [0.42, 0.35, 0.42], 3.2, fuseMesh);

// Quadro de disjuntores & Teclado eletrônico ao lado da porta do Corredor B
addStoryTrigger('anexo_breaker', 'QUADRO DE DISJUNTORES (SEM FUSÍVEL)', [-1.22, 1.48, -2.92], [0.65, 0.85, 0.45], 3.2);
addStoryTrigger('anexo_keypad', 'TECLADO ELETRÔNICO (CORREDOR B)', [0.86, 1.34, -2.92], [0.48, 0.55, 0.45], 3.2);
addStoryTrigger('anexo_phone', 'TELEFONE DO ANEXO 4', [1.75, 0.98, 0.05], [0.42, 0.32, 0.42], 3.2);

// --- SALA 2: CORREDOR B & SALA DE DESCANSO DE DANIEL ---
const danielPage = new THREE.Mesh(
  new THREE.BoxGeometry(0.32, 0.025, 0.42),
  new THREE.MeshBasicMaterial({ map: texNote })
);
danielPage.rotation.y = -0.3;
addStoryTrigger('daniel_note', 'LER PÁGINA ARRANCADA DE DANIEL', [-5.62, 0.78, -13.02], [0.42, 0.25, 0.42], 3.4, danielPage);
addStoryTrigger('daniel_radio', 'SINTONIZAR RÁDIO ANALÓGICO', [-5.55, 0.94, -13.62], [0.42, 0.36, 0.42], 3.4);
addStoryTrigger('daniel_safe', 'COFRE DE CHAVES (TRANCADO)', [-4.20, 1.42, -15.20], [0.62, 0.68, 0.48], 3.4);
addStoryTrigger('archive_door_lock', 'PORTA DO ARQUIVO (TRANCADA)', [0.0, 1.32, -20.95], [1.25, 2.0, 0.48], 3.4);

// --- SALA 3: ARQUIVO ANALÓGICO ---
addStoryTrigger('archive_vhs_box', 'PEGAR FITA VHS #04 (ESTANTE OESTE)', [-1.95, 1.25, -25.80], [0.75, 0.65, 0.75], 3.4);
addStoryTrigger('archive_dossier', 'LER PASTA CONFIDENCIAL (1998)', [1.95, 1.25, -23.40], [0.75, 0.65, 0.75], 3.4);
addStoryTrigger('archive_crt', 'VIDEOCASSETE / MONITOR CRT', [1.35, 1.05, -26.65], [0.95, 0.75, 0.75], 3.6);

// --- SALA 4: SALA DAS MÁQUINAS ---
addStoryTrigger('sm_breaker_a', 'DESLIGAR DISJUNTOR DE FASE A', [-4.22, 1.48, -35.0], [0.65, 0.95, 0.85], 3.5);
addStoryTrigger('sm_breaker_b', 'DESLIGAR DISJUNTOR DE FASE B', [4.22, 1.48, -35.0], [0.65, 0.95, 0.85], 3.5);
addStoryTrigger('final_console', 'CONSOLE DA TURBINA / CELULAR', [0.0, 1.15, -34.1], [1.9, 0.65, 0.95], 3.8);

// ======================================================
// 8. A PRESENÇA (ATRAÍDA PELOS PICOS DE 18.98 Hz!)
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
// 9. COLISÃO LIMPA DAS 5 ZONAS (DESBLOQUEADAS PELOS PUZZLES REAIS!)
// ======================================================
function isWalkable(x, z) {
  const p = state.puzzles;
  // 1) Anexo 4
  if (x >= -2.55 && x <= 2.65 && z >= -2.75 && z <= 2.65) {
    if (x > 0.58 && z > -0.62 && z < 0.62) return false;
    return true;
  }
  // Porta Anexo 4 -> Corredor B (SÓ abre depois do Fusível + Código 0148!)
  if (p.corridorUnlocked && Math.abs(x) <= 0.48 && z >= -3.4 && z <= -2.7) return true;

  // 2) Corredor B
  if (p.corridorUnlocked && x >= -1.18 && x <= 1.18 && z >= -20.8 && z <= -3.2) return true;

  // Porta Corredor B -> Sala de Descanso de Daniel
  if (p.corridorUnlocked && x >= -2.0 && x <= -1.15 && z >= -13.85 && z <= -12.75) return true;

  // 2b) Sala de Descanso de Daniel
  if (p.corridorUnlocked && x >= -7.1 && x <= -1.95 && z >= -14.95 && z <= -11.9) {
    if (x < -5.0 && z > -13.85 && z < -12.75) return false;
    return true;
  }

  // Porta Corredor B -> Arquivo Analógico (SÓ abre com a Chave do Arquivo!)
  if (p.archiveUnlocked && Math.abs(x) <= 0.48 && z >= -21.5 && z <= -20.75) return true;

  // 3) Arquivo Analógico
  if (p.archiveUnlocked && x >= -3.5 && x <= 3.5 && z >= -29.8 && z <= -21.4) {
    if (Math.abs(x) > 1.90 && z < -22.2 && z > -29.2) return false;
    if (x > 0.35 && x < 2.25 && z > -27.4 && z < -26.2) return false;
    return true;
  }

  // Porta Arquivo -> Sala das Máquinas (SÓ abre após assistir a Fita VHS #04!)
  if (p.vhsWatched && Math.abs(x) <= 0.48 && z >= -30.5 && z <= -29.75) return true;

  // 4) Sala das Máquinas
  if (p.vhsWatched && x >= -4.0 && x <= 4.0 && z >= -37.8 && z <= -30.4) {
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
// 10. BÚSSOLA DIRECIONAL + FAROL GUIA (APONTANDO PRO PASSO ATUAL DO PUZZLE!)
// ======================================================
const targetWorldPos = new THREE.Vector3();
function getCurrentGoalObject() {
  const p = state.puzzles;
  if (!p.readAnexoBook) return worldTargets.anexo_notebook;
  if (!p.hasFuse) return worldTargets.anexo_fuse;
  if (!p.fuseInstalled) return worldTargets.anexo_breaker;
  if (!p.corridorUnlocked) return worldTargets.anexo_keypad;
  if (!p.readDanielPage) return worldTargets.daniel_note;
  if (!p.radioSolved) return worldTargets.daniel_radio;
  if (!p.hasArchiveKey) return worldTargets.daniel_safe;
  if (!p.archiveUnlocked) return worldTargets.archive_door_lock;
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
  if (Math.abs(diff) < 0.38) label = `À FRENTE — ${dist.toFixed(1)}m`;
  else if (Math.abs(diff) > 2.35) label = `ATRÁS DE VOCÊ — ${dist.toFixed(1)}m`;
  else if (diff > 0) label = `VIRE À ESQUERDA — ${dist.toFixed(1)}m`;
  else label = `VIRE À DIREITA — ${dist.toFixed(1)}m`;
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
    text: 'Alô?! Sr. Henrique?! ...Caiu a ligação. Que beleza... duas da manhã e eu tendo que atravessar a cidade por causa de um barulho num prédio velho.',
    onStart: () => {
      audio.startBusyToneLoop();
      homeCellGlow.color.setHex(0xff3228);
    },
  },
];

// MONÓLOGO NO CARRO 3D SOB A CHUVA (SEM EFEITO DE TELEFONE!)
const driveTransitionLines = [
  { who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'LUCAS (DIRIGINDO)', tag: '01:58 • ESTRADA CHUVOSA', text: 'Chovendo desse jeito às duas da manhã... Por que eu nunca consigo dizer não pro Sr. Henrique?' },
  { who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'LUCAS (DIRIGINDO)', tag: '02:06 • A CAMINHO DO BLOCO C', text: '"Assunto sigiloso", "só confere o quadro elétrico"... E cadê o Daniel? Ele nunca abandonaria o posto sem avisar ninguém.' },
  {
    who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'LUCAS (CHEGANDO)', tag: '02:14 • PÁTIO DO BLOCO C',
    text: 'Cheguei no Bloco C. O carro do Daniel ainda tá parado aqui fora... e a luz do Anexo 4 tá acesa. Vamos resolver logo isso e voltar pra cama.',
    onStart: () => { blocoCApproach.visible = true; },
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
  state.phoneRinging = false;
  playerHandGroup.visible = false;
  flashlight.intensity = 0;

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

ui.puppetDialogue.addEventListener('click', advanceScript);

// ======================================================
// 11B. UI INTERATIVA DOS PUZZLES: TECLADO NUMÉRICO + SINTONIZADOR DE RÁDIO!
// ======================================================
let keypadConfig = { code: '0148', len: 4, input: '', onSuccess: null };

function openKeypad(subtitle, title, hint, code, onSuccess) {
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
        state.freqDiscovered = true; // AGORA Lucas descobre o número 18.98 Hz!
        closeRadioPuzzle();
        audio.playStinger();
        triggerFlash(0.35);
        state.cameraShake = 0.28;
        // A frequência atraiu A Presença até a entrada da Sala de Daniel no corredor!
        figure.visible = true;
        figure.position.set(-0.95, 0.0, -13.3);
        addCaseNote('Rádio em 89.4 MHz (Pista de Daniel)', 'Gravação oculta na estática: "A frequência 18.98 Hz está ATRAINDO aquilo! O código do cofre de chaves é 3-7-2."');
        updateObjectiveUI();
        showToast('SINAL DECODIFICADO: COFRE 372');
        showSubtitle('RÁDIO — VOZ DE DANIEL', '[ESTÁTICA] ...18.98 Hz atrai aquilo pra porta! O código do cofre na parede é 3-7-2... pegue a chave do Arquivo!', 7.5, 'daniel');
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
  if (['home_call', 'drive_transition', 'crt_tape', 'final_call'].includes(state.mode) && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE')) {
    advanceScript();
    return;
  }
  if (state.mode !== 'playing') return;
  if (e.code === 'KeyE') interact();
  if (e.code === 'KeyF') toggleFlashlight();
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; });

ui.canvas.addEventListener('mousedown', (e) => {
  if (state.mode !== 'playing') return;
  lookDragging = true;
  lastLookX = e.clientX;
  lastLookY = e.clientY;
});
window.addEventListener('mouseup', () => { lookDragging = false; });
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

ui.btnInteract.addEventListener('click', () => { if (state.mode === 'playing') interact(); });
ui.btnFlashlight.addEventListener('click', () => { if (state.mode === 'playing') toggleFlashlight(); });

// ======================================================
// 13. INTERAÇÕES DOS 4 PUZZLES REAIS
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
  const t = state.activeTarget;
  if (!t) return;
  const id = t.userData.interactId;
  const p = state.puzzles;

  // --- ATO 1: ANEXO 4 (PUZZLE DO FUSÍVEL + TECLADO 0148) ---
  if (id === 'anexo_notebook') {
    const text =
      '00:40 — O zumbido nas paredes ficou insuportável. A haste de metal na bancada começou a tremer sozinha e juro que vi um vulto alto parado no canto do olho.\n\n' +
      'Quando tentei sair pro Corredor B, o fusível do quadro elétrico estourou e a tranca apagou. Deixei um fusível 30A reserva na bancada de ferramentas (parede oeste).\n\n' +
      'Se alguém do plantão vier atrás de mim: o PIN da porta do Corredor B é 0148. Fui pra minha Sala de Descanso investigar de onde vem essa vibração.';
    addCaseNote('Livro de Ocorrências (00:40)', 'O fusível do quadro estourou. Fusível reserva na bancada oeste. PIN da porta do Corredor B: 0148.');
    openDocument('ANEXO 4 • 00:40', 'LIVRO DE OCORRÊNCIAS', text, () => {
      if (!p.readAnexoBook) {
        p.readAnexoBook = true;
        updateObjectiveUI();
        showSubtitle('LUCAS', 'O fusível do quadro estourou e apagou a tranca... Preciso pegar o fusível reserva na bancada de ferramentas ali atrás.', 6.2);
      }
    });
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
      showSubtitle('LUCAS', 'O quadro elétrico já está energizado. Só falta digitar o PIN 0148 no teclado da porta.', 4.5);
      return;
    }
    if (!p.hasFuse) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O soquete principal está queimado. Preciso de um fusível 30A reserva na bancada de ferramentas.', 5.0);
      return;
    }
    p.fuseInstalled = true;
    audio.playSfx('breaker_clank', 0.85);
    triggerFlash(0.28);
    setMeshGreen(breakerLedMesh);
    worldTargets.anexo_breaker.userData.label = 'QUADRO ENERGIZADO (OK)';
    updateObjectiveUI();
    showToast('ENERGIA RESTAURADA NA TRANCA');
    showSubtitle('LUCAS', 'Beleza! O teclado da porta acendeu. Agora vou digitar o código 0148.', 5.2);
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
    openKeypad('TRANCA ELETRÔNICA • CORREDOR B', 'DIGITE O PIN', 'Código anotado por Daniel no livro de ocorrências.', '0148', () => {
      p.corridorUnlocked = true;
      audio.playSfx('key_unlock', 0.82);
      setTimeout(() => audio.playDoorOpen(), 240);
      setMeshGreen(keypadLedMesh);
      figure.visible = true;
      figure.position.set(0.0, 0.0, -14.8);
      audio.playMusicTrack('corridor', 0.14);
      updateObjectiveUI();
      showToast('CORREDOR B DESTRAVADO!');
      showSubtitle('LUCAS', 'Destravou! A porta abriu para o Corredor B... que corredor gelado.', 5.5);
    });
    return;
  }

  if (id === 'anexo_phone') {
    audio.playClick(360);
    showSubtitle('TELEFONE DO ANEXO 4', '[LINHA MUDA] Apenas estática pesada e uma vibração grave ecoando lá dos fundos.', 4.4, 'presenca');
    return;
  }

  // --- ATO 2: CORREDOR B & SALA DE DANIEL (RÁDIO 89.4 MHz + COFRE 372 + CHAVE DO ARQUIVO) ---
  if (id === 'daniel_note') {
    const text =
      '01:12 — O Sr. Henrique mentiu pra mim. Isso NÃO é falha elétrica.\n\n' +
      'Mexendo nos relatórios antigos, descobri que o prédio emite uma frequência específica. Quanto mais forte ela fica, mais rápido "aquilo" aparece no corredor.\n\n' +
      'Gravei o número da frequência e o código do cofre de chaves numa faixa limpa do meu rádio velho: 89.4 MHz. Sintonize rápido — o sinal atrai aquilo até a porta.';
    addCaseNote('Página de Daniel (01:12)', 'Sr. Henrique mentiu. Sintonize o rádio da mesa em 89.4 MHz para descobrir o código do cofre de chaves.');
    openDocument('SALA DE DANIEL • 01:12', 'PÁGINA ARRANCADA', text, () => {
      if (!p.readDanielPage) {
        p.readDanielPage = true;
        updateObjectiveUI();
        showSubtitle('LUCAS', 'O Daniel estava investigando isso por conta própria... Vou sintonizar o rádio na mesa em 89.4 MHz.', 5.8);
      }
    });
    return;
  }

  if (id === 'daniel_radio') {
    if (p.radioSolved) {
      showSubtitle('LUCAS', 'Já peguei o código no rádio: 372. O cofre de chaves está na parede ao lado.', 4.8);
      return;
    }
    openRadioPuzzle();
    return;
  }

  if (id === 'daniel_safe') {
    if (p.hasArchiveKey) {
      showSubtitle('LUCAS', 'O cofre já está vazio. Estou com a Chave do Arquivo.', 3.8);
      return;
    }
    if (!p.radioSolved) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Cofre trancado com código de 3 dígitos. Preciso sintonizar o rádio do Daniel primeiro.', 5.0);
      return;
    }
    openKeypad('COFRE DE CHAVES • SALA DE DANIEL', 'CÓDIGO DO COFRE', 'Código transmitido na frequência 89.4 MHz do rádio.', '372', () => {
      p.hasArchiveKey = true;
      audio.playSfx('key_unlock', 0.85);
      setMeshGreen(safeLedMesh);
      figure.visible = false; // A entidade some do vão da porta criando paranoia!
      addCaseNote('Chave do Arquivo', 'Peguei a chave dentro do cofre de Daniel. Agora posso abrir o Arquivo Analógico no fim do Corredor B.');
      updateObjectiveUI();
      showToast('OBTIDO: CHAVE DO ARQUIVO');
      showSubtitle('LUCAS', 'Abriu! Peguei a Chave do Arquivo. Agora tenho que voltar pro Corredor B e ir até a porta do fundo.', 5.8);
    });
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
    worldTargets.archive_door_lock.visible = false;
    audio.playSfx('key_unlock', 0.85);
    setTimeout(() => audio.playDoorOpen(), 260);
    updateObjectiveUI();
    showToast('ARQUIVO ANALÓGICO ABERTO');
    showSubtitle('LUCAS', 'Entrei no Arquivo. O monitor verde está ligado, mas sem fita — vou procurar a Fita VHS #04 nas estantes.', 6.0);
    return;
  }

  // --- ATO 3: ARQUIVO ANALÓGICO (ENCONTRAR FITA VHS #04 + INSERIR NO VCR) ---
  if (id === 'archive_dossier') {
    const text =
      'RELATÓRIO INTERNO #1998-B (CONFIDENCIAL — DIRETORIA)\n\n' +
      'Após o estudo de Vic Tandy em Coventry (1998), instalamos uma turbina de ressonância no Bloco C para testes de infrassom em 18.98 Hz.\n\n' +
      'AVISO: Três operadores relataram que a frequência não gera apenas vultos periféricos — ela parece ATRAIR uma presença física que acompanha os passos no escuro. Projeto selado sob ordem de H. Mendes (Sr. Henrique).';
    addCaseNote('Pasta Confidencial (1998)', 'Sr. Henrique selou o projeto de 18.98 Hz após operadores relatarem que a frequência atrai uma entidade física.');
    openDocument('ARQUIVO • SIGILOSO', 'DOSSIÊ 1998-B', text);
    return;
  }

  if (id === 'archive_vhs_box') {
    if (p.hasVhsTape) return;
    p.hasVhsTape = true;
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
      showSubtitle('LUCAS', 'O monitor mostra "SEM FITA". Preciso encontrar a Fita VHS #04 nas estantes da esquerda.', 5.2);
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
        state.freqDiscovered = true;
        state.tension = 0.82;
        audio.playSfx('breaker_clank', 0.78);
        setTimeout(() => audio.playDoorOpen(), 320);
        audio.playMusicTrack('machines', 0.22);
        addCaseNote('Fita VHS #04 (A Verdade)', '18.98 Hz atrai a Entidade! Daniel entrou na Sala das Máquinas para cortar os 2 disjuntores de fase da turbina.');
        updateObjectiveUI();
        showToast('SALA DAS MÁQUINAS ABERTA!');
      });
    }, 650);
    return;
  }

  // --- ATO 4: SALA DAS MÁQUINAS (CORTAR DISJUNTORES A & B ENQUANTO 18.98 Hz ATRAI A PRESENÇA!) ---
  if (id === 'sm_breaker_a') {
    if (p.breakerA) return;
    p.breakerA = true;
    audio.playSfx('breaker_clank', 0.92);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.35;
    setMeshGreen(smBreakerALever);
    if (smBreakerALever) smBreakerALever.rotation.z = 0.5;
    // O pico do corte ATRAI A Presença para dentro da Sala das Máquinas!
    figure.visible = true;
    figure.position.set(2.4, 0.0, -36.4);
    lMachRed.intensity = 1.0;
    setTimeout(() => { lMachRed.intensity = 5.5; }, 550);
    checkMachineBreakers();
    return;
  }

  if (id === 'sm_breaker_b') {
    if (p.breakerB) return;
    p.breakerB = true;
    audio.playSfx('breaker_clank', 0.92);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.35;
    setMeshGreen(smBreakerBLever);
    if (smBreakerBLever) smBreakerBLever.rotation.z = -0.5;
    figure.visible = true;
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
      startTypewriterScript(finalCallLines, () => {
        state.mode = 'choice';
        ui.choiceScreen.classList.remove('hidden');
      });
    } else {
      state.mode = 'choice';
      ui.choiceScreen.classList.remove('hidden');
    }
  }
}

function checkMachineBreakers() {
  const p = state.puzzles;
  updateObjectiveUI();
  if (p.breakerA && p.breakerB) {
    state.targetHz = 0.0;
    state.phoneRinging = true;
    audio.startRingLoop();
    showToast('TURBINA PARANDO (0.00 Hz) — CELULAR TOCANDO!');
    showSubtitle('LUCAS', 'Os dois disjuntores caíram... a turbina parou, mas... meu celular está tocando no console?!', 6.2);
  } else {
    showToast('1/2 DISJUNTORES DESLIGADOS — ALGO ENTROU NA SALA!');
    showSubtitle('LUCAS', 'A vibração de 18.98 Hz atraiu aquilo pra dentro! Preciso correr e desligar o outro disjuntor!', 5.8);
  }
}

function finishGame(ending) {
  state.mode = 'ending';
  audio.stopRingLoop();
  ui.choiceScreen.classList.add('hidden');
  ui.endingScreen.classList.remove('hidden');
  audio.playAntigravityNotify();

  if (ending === 'A') {
    audio.setDreadFrequency(0.35);
    triggerScareFrame('./assets/textures_ps1/portrait_presenca.png', 140);
    ui.endingTag.textContent = 'FINAL A — RELATÓRIO ARQUIVADO (1998)';
    ui.endingTitle.textContent = 'O CHAMARIZ DE 18.98 Hz';
    ui.endingText.textContent =
      'Você religou a turbina gigante em 18.98 Hz para mascarar o silêncio. O zumbido preencheu o prédio e a silhueta recuou para as sombras. Sr. Henrique arquivou tudo como "pane de ventilação" e Daniel nunca foi encontrado — mas toda noite às 01:48, seu celular ainda vibra no criado-mudo com a mesma frequência.';
    ui.endingMeta.textContent = 'Jogue novamente e escolha "Atender em Silêncio (0.00 Hz)" para ver o Final B.';
  } else {
    audio.setDreadFrequency(0.0);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 220);
    ui.endingTag.textContent = 'FINAL B — A VERDADE DO BLOCO C';
    ui.endingTitle.textContent = 'SENSAÇÃO DE PRESENÇA';
    ui.endingText.textContent =
      'No silêncio absoluto de 0.00 Hz, você encarou a Presença e atendeu a chamada. A figura ao lado da turbina parou de tremer. Do outro lado da linha havia apenas a sua própria voz repetida com 1 segundo de atraso. A sala ficou vazia — e na capa do livro de ocorrências que você carregou desde o Anexo 4, o nome do vigia nunca foi Daniel. Sempre foi Lucas.';
    ui.endingMeta.textContent = 'Jogue novamente e escolha "Religar a Turbina" para ver o Final A.';
  }
}

// ======================================================
// 14. RESET & EVENTOS DE MENU
// ======================================================
function enterBuildingGameplay() {
  state.mode = 'playing';
  state.chapter = 1;
  state.elapsed = 0;
  state.phoneRinging = false;
  state.corridorScareDone = false;
  state.finalCallPlayed = false;
  state.freqDiscovered = false;
  state.flashlightOn = true;
  state.battery = 100;
  state.targetHz = 18.98;
  state.displayHz = 18.98;
  state.tension = 0.20;
  state.cameraShake = 0;
  state.unlockedNotes = [];
  Object.keys(state.puzzles).forEach((k) => { state.puzzles[k] = false; });

  fuseMesh.visible = true;
  worldTargets.anexo_breaker.userData.label = 'QUADRO DE DISJUNTORES (SEM FUSÍVEL)';
  worldTargets.archive_door_lock.visible = true;
  worldTargets.archive_vhs_box.visible = true;
  if (arTapeBoxMesh) arTapeBoxMesh.visible = true;

  setMeshTint(breakerLedMesh, 0xf2281e, 0xd42218);
  setMeshTint(keypadLedMesh, 0xf2281e, 0xd42218);
  setMeshTint(safeLedMesh, 0xf2b838, 0xb88418);
  setMeshTint(smBreakerALever, 0xf2281e, 0xd42218);
  setMeshTint(smBreakerBLever, 0xf2281e, 0xd42218);
  if (smBreakerALever) smBreakerALever.rotation.copy(smBreakerARestRot);
  if (smBreakerBLever) smBreakerBLever.rotation.copy(smBreakerBRestRot);
  giantFanPivot.rotation.z = 0;

  audio.stopBusyToneLoop();
  audio.stopCarEngineLoop();
  audio.stopRadioStatic();

  addCaseNote('Ligação às 01:48', 'Sr. Henrique ligou dizendo que Daniel sumiu após relatar um zumbido estranho no Anexo 4. A linha caiu antes de terminar.');

  player.pos.set(-0.6, 1.52, 1.85);
  player.yaw = -0.45;
  player.pitch = -0.06;
  playerHandGroup.visible = true;
  flashlight.intensity = 3.8;
  figure.visible = false;

  updateObjectiveUI();
  ui.subtitleBox.classList.add('hidden');
  ui.toast.classList.add('hidden');
  ui.briefingScreen.classList.add('hidden');
  ui.endingScreen.classList.add('hidden');
  ui.hud.classList.remove('hidden');

  audio.setMusicVolume(0.0001);
  audio.setRainVolume(0.05);
  audio.setDreadFrequency(0.0);
  showSubtitle('LUCAS', 'Entrei no Anexo 4. Que zumbido estranho nas paredes... O livro de ocorrências do Daniel está ali na mesa.', 6.0);
}

ui.audioToggleBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(580);
  audio.setRainVolume(0.09);
  audio.playMusicTrack('menu', 0.26);
  audio.setDreadFrequency(0.28);
});

ui.startBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(740);
  startHomePrologue();
});

ui.enterAnexoBtn.addEventListener('click', () => {
  audio.playDoorOpen();
  triggerFlash(0.42);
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
const bedCamLying = new THREE.Vector3(-1.10, 0.78, 1.42);
const bedCamSitting = new THREE.Vector3(-0.62, 1.08, 1.00);
const bedLookCeiling = new THREE.Vector3(-0.55, 2.25, -0.35);
const bedLookPhone = new THREE.Vector3(0.04, 0.80, 1.22);
const tempLook = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  drawVhsNoise(state.mode === 'playing' ? state.tension : 0.22);

  if (state.flashTimer > 0) {
    state.flashTimer -= dt;
    if (state.flashTimer <= 0) ui.flash.style.opacity = '0';
  }

  if (state.mode === 'title' || state.mode === 'foley_fade') return;

  // Cena 3D REAL no Carro de Lucas dirigindo sob a chuva até o Bloco C!
  if (state.mode === 'drive_transition') {
    state.driveTimer += dt;
    const t = state.driveTimer;
    texCarRoad.offset.y -= dt * 2.4;
    drivePoles.forEach((p) => {
      p.position.z += dt * 11.5;
      if (p.position.z > 3.5) p.position.z -= 40.0;
    });
    if (blocoCApproach.visible && blocoCApproach.position.z < -12.5) {
      blocoCApproach.position.z += dt * 6.5;
    }
    if (carWheelMesh) {
      carWheelMesh.rotation.z = Math.sin(t * 1.1) * 0.08;
    }
    const wipe = -0.15 + Math.sin(t * 3.8) * 0.55;
    if (carWiperL) carWiperL.rotation.z = wipe;
    if (carWiperR) carWiperR.rotation.z = wipe;

    // Câmera no banco do motorista com leve vibração real do asfalto!
    camera.position.set(0.02 + Math.sin(t * 11) * 0.004, 1.14 + Math.sin(t * 15) * 0.006, -0.05);
    camera.lookAt(0.14, 0.88, -4.2);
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
    const stepX = ((forward.x * -moveY + right.x * moveX) / Math.max(1, len)) * speed * dt;
    const stepZ = ((forward.z * -moveY + right.z * moveX) / Math.max(1, len)) * speed * dt;

    if (isWalkable(player.pos.x + stepX, player.pos.z)) player.pos.x += stepX;
    if (isWalkable(player.pos.x, player.pos.z + stepZ)) player.pos.z += stepZ;

    if (now - state.lastStepTime > 470) {
      state.lastStepTime = now;
      audio.playFootstep();
    }
  }

  // Susto cinematográfico no Corredor B
  if (state.puzzles.corridorUnlocked && !state.corridorScareDone && player.pos.z < -9.2) {
    state.corridorScareDone = true;
    state.tension = 0.72;
    lCorr2.intensity = 0.0;
    audio.playStinger();
    triggerFlash(0.32);
    state.cameraShake = 0.24;
    figure.visible = false;
    setTimeout(() => { lCorr2.intensity = 3.0; }, 650);
    showSubtitle('LUCAS', 'Quem estava parado ali no meio do corredor?! A luz piscou e sumiu!', 5.2);
  }

  if (state.corridorScareDone || state.puzzles.corridorUnlocked) {
    lCorr2.intensity = Math.sin(now * 0.03) > 0.94 ? 0.5 : 3.0;
  }

  // Haste metálica vibrando no Anexo 4 + turbina gigante girando no eixo real até desligar os 2 disjuntores!
  if (foilBladeMesh) foilBladeMesh.rotation.z = Math.sin(now * 0.06) * 0.06;
  const fanSpeed = state.puzzles.breakerA && state.puzzles.breakerB ? 0.0 : state.puzzles.breakerA || state.puzzles.breakerB ? 0.025 : 0.06;
  if (fanSpeed > 0 && giantFanBlades.length > 0) {
    giantFanPivot.rotation.z += fanSpeed;
  }

  if (state.phoneRinging && state.chapter === 4) {
    consolePhoneAnchor.position.x = 0.45 + Math.sin(now * 0.09) * 0.015;
  } else {
    consolePhoneAnchor.position.x = 0.45;
  }

  if (state.cameraShake > 0) state.cameraShake = Math.max(0, state.cameraShake - dt * 0.9);
  const sx = (Math.random() - 0.5) * state.cameraShake * 0.08;
  const sy = (Math.random() - 0.5) * state.cameraShake * 0.08;
  camera.position.set(player.pos.x + sx, player.pos.y + sy, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

  if (state.flashlightOn) state.battery = Math.max(12, state.battery - dt * 0.35);
  const bars = ui.batteryBars.querySelectorAll('.bar');
  const lit = state.battery > 66 ? 3 : state.battery > 33 ? 2 : 1;
  bars.forEach((b, i) => b.classList.toggle('on', i < lit));
  ui.batteryBars.classList.toggle('low', state.battery <= 25);

  if (figure.visible) figure.lookAt(player.pos.x, 0, player.pos.z);

  // Frequência 18.98 Hz entra APENAS nos momentos de medo / aproximação da entidade!
  let dreadIntensity = 0.0;
  if (figure.visible && isFigureInCenterView()) {
    const dist = figure.position.distanceTo(player.pos);
    dreadIntensity = Math.max(0.45, Math.min(1.0, (9.0 - dist) / 6.5));
  } else if (state.puzzles.vhsWatched && player.pos.z < -30.5 && !(state.puzzles.breakerA && state.puzzles.breakerB)) {
    dreadIntensity = 0.72;
  }
  audio.setDreadFrequency(dreadIntensity);

  if (ui.hzScope) {
    const sc = ui.hzScope.getContext('2d');
    sc.fillStyle = 'rgba(6, 9, 8, 0.92)';
    sc.fillRect(0, 0, 84, 22);
    sc.strokeStyle = dreadIntensity > 0.35 ? '#d9644f' : '#7eb87a';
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

  // Só revela o valor "18.98 Hz" no HUD depois que Lucas descobre a pista no rádio/fita!
  state.displayHz += (state.targetHz - state.displayHz) * Math.min(1, dt * 3);
  const currentRoom = getRoomLabel(player.pos.z, player.pos.x);
  const hzText = state.freqDiscovered ? `${state.displayHz.toFixed(2)} Hz` : 'SINAL ???';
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
  updateTarget();
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
