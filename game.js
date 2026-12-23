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
  homeRecStamp: $('home-rec-stamp'),
  homeLocStamp: $('home-loc-stamp'),
  driveCanvas: $('drive-canvas'),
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
  mode: 'title', // title | home_approach | home_call | drive_transition | briefing | playing | reading | crt_tape | final_call | notes | choice | ending
  chapter: 1,
  elapsed: 0,
  homeTimer: 0,
  driveTimer: 0,
  homeRingStarted: false,
  phoneRinging: false,
  corridorScareDone: false,
  hasDanielNote: false,
  hasArchiveTape: false,
  finalCallPlayed: false,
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
  if (audio.initialized) {
    const up = speaker.toUpperCase();
    const isPhone = up.includes('TELEFONE') || up.includes('HENRIQUE') || up.includes('FITA');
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
    this.rainSrc = null;
    this.dreadGain = null;
    this.musicGain = null;
    this.musicSrc = null;
    this.musicTrackMap = {};
    this.activeTrackKey = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.ringTimer = null;
    this.ringBuffer = null;
    this.ringSource = null;
    this.noiseBuffer = null;
    this.glottalWave = null;
    this.telephoneBus = null;
    this.roomVoiceBus = null;
    this.crusherCurve = null;
    this.initialized = false;
  }

  makeRosenbergGlottalWave() {
    // Onda glótica humana real (Rosenberg pulse): harmônicos decaindo suavemente (-12 dB/oitava)
    // Passada por formantes F1/F2/F3, soa absurdamente como garganta humana abafada (e não synth!)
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
    // 1. Toque real do celular (MyInstants)
    this.ringBuffer = await this.loadAudioFile('./assets/audio/toque_celular.mp3');
    // 2. Chuva suave realista (sem chiado estridente!)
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
    // 3. Carrega as faixas de música MP3 de terror para o menu e cenas!
    const tracks = [
      ['menu', './assets/audio/musicas/01_tema_1898hz_10bit.mp3'],
      ['bedroom', './assets/audio/musicas/02_quarto_chuvoso_silent_ps1.mp3'],
      ['corridor', './assets/audio/musicas/03_corredor_puppet_combo.mp3'],
      ['machines', './assets/audio/musicas/04_sala_maquinas_ressonancia.mp3'],
    ];
    for (const [key, url] of tracks) {
      const buf = await this.loadAudioFile(url);
      if (buf) {
        this.musicTrackMap[key] = buf;
        if (this.activeTrackKey === key && !this.musicSrc) {
          this.playMusicTrack(key, 0.28);
        }
      }
    }
  }

  playMusicTrack(key, volume = 0.28) {
    if (!this.initialized) return;
    this.activeTrackKey = key;
    const buf = this.musicTrackMap[key];
    if (buf) {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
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
    } else {
      // Fallback imediato enquanto o MP3 termina de baixar/decodificar
      this.start10BitHorrorMusic(volume * 0.8);
    }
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

    // Chuva suave inicial (abafada, sem chiado estridente — substituída assim que chuva_suave.mp3 carrega!)
    const bufLen = this.ctx.sampleRate * 3;
    const noiseBuf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.045 * white) / 1.045;
      ch[i] = lastOut * 2.2;
    }
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuf;
    rainSrc.loop = true;
    const rainLp = this.ctx.createBiquadFilter();
    rainLp.type = 'lowpass';
    rainLp.frequency.value = 780;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.09;
    rainSrc.connect(rainLp);
    rainLp.connect(this.rainGain);
    this.rainGain.connect(this.master);
    rainSrc.start();
    this.rainSrc = rainSrc;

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

    // Buffer de ruído + Onda Glótica Rosenberg para síntese de fala humana estranha
    const vLen = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, vLen, this.ctx.sampleRate);
    const vn = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < vLen; i++) {
      vn[i] = Math.random() * 2 - 1;
    }
    this.glottalWave = this.makeRosenbergGlottalWave();

    // Compressor vocal para que os formantes humanos soem altos, claros e inconfundíveis!
    const vocalComp = this.ctx.createDynamicsCompressor();
    vocalComp.threshold.value = -22;
    vocalComp.knee.value = 12;
    vocalComp.ratio.value = 6;
    vocalComp.attack.value = 0.004;
    vocalComp.release.value = 0.08;
    vocalComp.connect(this.master);

    // BARRAMENTO 1: EFEITO DE TELEFONE CELULAR ANOS 90 (nasal 520-2200Hz + pico 1180Hz + overdrive!)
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
    telLp.Q.value = 1.1;
    // Leve saturação de alto-falante de celular antigo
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

    // BARRAMENTO 2: VOZ HUMANA REAL NA SALA / CARRO (SEM efeito de telefone — quente e próxima!)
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

  // Calcula a duração natural de cada palavra em ms para que a voz articule CADA sílaba!
  estimateWordMs(word) {
    const clean = (word || '').toLowerCase().replace(/[^a-zà-ú0-9]/g, '');
    const vCount = Math.max(1, Math.min(4, (clean.match(/[aáàâãeéêiíoóôõuú]+/g) || ['a']).length));
    let ms = 110 + vCount * 68;
    if (/[?!]/.test(word)) ms += 240;
    else if (word.includes('...')) ms += 290;
    else if (/[,.]/.test(word)) ms += 170;
    return ms;
  }

  // ======================================================
  // SINTETIZADOR DE VOZ HUMANA ESTRANHA (TRATO VOCAL ROSENBERG + FORMANTES + ENTONAÇÃO)
  // Cada palavra é articulada sílaba a sílaba com vogais reais, consoantes e entonação!
  // isPhone=true -> efeito de alto-falante de celular anos 90 + estática de linha!
  // isPhone=false -> voz humana abafada próxima na sala/carro (sem filtro de telefone)!
  // ======================================================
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

    // Perfis vocais bem distintos e realistas (frequência de fala masculina/tensa real)
    const profiles = {
      henrique:      { baseF0: 108, fScale: 0.90, noiseMix: 0.36, vibrato: 4.5, echo: 0.0 },
      lucas:         { baseF0: 138, fScale: 1.00, noiseMix: 0.28, vibrato: 3.2, echo: 0.0 },
      lucas_grumble: { baseF0: 128, fScale: 0.97, noiseMix: 0.34, vibrato: 2.6, echo: 0.0 },
      daniel:        { baseF0: 162, fScale: 1.08, noiseMix: 0.48, vibrato: 7.2, echo: 0.035 },
      presenca:      { baseF0: 78,  fScale: 0.74, noiseMix: 0.62, vibrato: 2.0, echo: 0.14 },
    };
    const p = profiles[profile] || profiles.henrique;

    // Formantes reais das vogais do português (F1, F2, F3 em Hz)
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

    // Entonação prosódica forte e clara (ouvível em cada palavra!)
    let wordPitch = 1.0;
    if (isWordQuestion || (isSentenceQuestion && progress > 0.68)) {
      wordPitch = 1.06 + progress * 0.24;
    } else if (isComplaining) {
      // Tom de reclamação/cansaço: começa arrastado e cai no final das palavras!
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

    // Chiado sutil de linha de celular ativado junto com a fala do interlocutor!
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

    // Estalo plosivo inicial (p/b/t/d/k/g) — dá ritmo articulado de palavra falada!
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

      // Inflexão silábica interna (pergunta sobe forte no fim; reclamação/ponto cai!)
      let endSlope = 0.90;
      if (isLastSyl && (isWordQuestion || (isSentenceQuestion && progress > 0.70))) {
        endSlope = 1.34; // Subida inconfundível de pergunta humana!
      } else if (isLastSyl && isUrgent) {
        endSlope = 1.14;
      } else if (isLastSyl && (isTrailing || isComplaining)) {
        endSlope = 0.76; // Queda cansada/resmungada!
      } else if (si === 0 && vowels.length > 1) {
        endSlope = 1.07; // Sílaba tônica sobe antes de cair
      }

      const f0Start = p.baseF0 * wordPitch * (0.95 + Math.random() * 0.10);
      const f0End = Math.max(52, f0Start * endSlope);

      // Fonte 1: Onda glótica Rosenberg (voz humana abafada!) com micro-vibrato orgânico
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

      // Fonte 2: Ruído aspirado de sopro/garganta (causa estranheza de voz-ruído!)
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      const nG = this.ctx.createGain();
      nG.gain.value = p.noiseMix * 0.85;

      // Envelope articulatório da sílaba
      const exc = this.ctx.createGain();
      exc.gain.setValueAtTime(0.001, t0);
      exc.gain.linearRampToValueAtTime(0.68, t0 + 0.014);
      exc.gain.setValueAtTime(0.56, t0 + sylDur * 0.65);
      exc.gain.exponentialRampToValueAtTime(0.001, t0 + sylDur + 0.022);

      glot.connect(glotG);
      glotG.connect(exc);
      nSrc.connect(nG);
      nG.connect(exc);

      // 3 Formantes paralelos COM GANHO COMPENSADO e transição suave de vogal -> próxima vogal!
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

    // Fricativa sibilante ("s/ch/f") realista no final da sílaba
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

  // Som clássico de linha caída ("TU... TU... TU...") quando Sr. Henrique desliga na cara do Lucas!
  playHangupBusyTone() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const st = now + i * 0.42;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 425;
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.18, st + 0.015);
      g.gain.setValueAtTime(0.18, st + 0.21);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.24);
      osc.connect(g);
      g.connect(this.telephoneBus);
      osc.start(st);
      osc.stop(st + 0.26);
    }
  }

  playWordBlip(who = 'supervisor') {
    this.speakUncannyWord('ah', who === 'player' ? 'lucas' : 'henrique', 0, 1, '', who !== 'player');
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

  playCellBuzz() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    // Vibração física do celular na madeira do criado-mudo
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
    // Usa o toque REAL baixado do MyInstants (telefone-15624)!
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
      return;
    }
    // Fallback imediato caso o MP3 ainda esteja terminando de decodificar no primeiro toque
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
// 5. CENA A: QUARTO 3D PS1 DE LUCAS (ACORDANDO NA CAMA + CELULAR RETRÔ!)
// ======================================================
const homeScene = new THREE.Scene();
homeScene.background = new THREE.Color(0x04060b);
homeScene.fog = new THREE.Fog(0x05070c, 2.2, 8.2);

homeScene.add(new THREE.AmbientLight(0x36445c, 0.72));
// Luz quente do abajur sobre o criado-mudo (Blender 0.26, -1.38, 1.18 -> Three 0.26, 1.18, +1.38)
const homeLampLight = new THREE.PointLight(0xffcb6e, 3.8, 7.0, 1.5);
homeLampLight.position.set(0.26, 1.18, 1.38);
homeScene.add(homeLampLight);
// Luz azul fria da chuva na janela (Blender -0.65, +1.75, 1.65 -> Three -0.65, 1.65, -1.75)
const homeWindowLight = new THREE.PointLight(0x4f7ec0, 2.6, 7.2, 1.4);
homeWindowLight.position.set(-0.65, 1.65, -1.75);
homeScene.add(homeWindowLight);
// Brilho verde fosforescente do visor LCD do celular retrô pulsando quando toca!
const homeCellGlow = new THREE.PointLight(0x64ff52, 0.9, 2.2, 1.8);
homeCellGlow.position.set(-0.06, 0.80, 1.18);
homeScene.add(homeCellGlow);

// Carrega o quarto completo modelado no Blender (com texturas exclusivas!)
gltfLoader.load('./assets/models/quarto_lucas.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  homeScene.add(gltf.scene);
});

// Celular Retrô anos 90 (prop_celular_retro.glb) sobre o criado-mudo — ORIENTAÇÃO 100% CORRETA!
// No Three.js: -Z = antena/visor (topo), +Z = teclado (base), +Y = frente da tela!
const homePhoneGroup = new THREE.Group();
homePhoneGroup.rotation.order = 'YXZ';
const homeCellRestPos = new THREE.Vector3(-0.06, 0.695, 1.18);
const homeCellHandPos = new THREE.Vector3(-0.20, 0.93, 1.14);
const homeCellRestRot = new THREE.Euler(0.0, -Math.PI / 2 - 0.22, 0.0, 'YXZ');
const homeCellHandRot = new THREE.Euler(Math.PI / 2 - 0.14, -Math.PI / 2 + 0.22, 0.0, 'YXZ');
homePhoneGroup.position.copy(homeCellRestPos);
homePhoneGroup.rotation.copy(homeCellRestRot);
homeScene.add(homePhoneGroup);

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

// Carrega o CELULAR RETRÔ (prop_celular_retro.glb) no quarto de Lucas E no console final da Sala das Máquinas!
gltfLoader.load('./assets/models/prop_celular_retro.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  const cHome = gltf.scene.clone(true);
  homePhoneGroup.add(cHome);

  const cConsole = gltf.scene.clone(true);
  cConsole.scale.setScalar(1.35);
  cConsole.rotation.set(0, 0.4, 0);
  consolePhoneAnchor.add(cConsole);
});

// Mantém o telefone fixo retrô de disco apenas no Anexo 4 (escritório antigo de 1998)
gltfLoader.load('./assets/models/prop_rotary_phone.glb', (gltf) => {
  makePS1MaterialsInModel(gltf.scene);
  const pAnexo = gltf.scene.clone(true);
  pAnexo.rotation.y = -Math.PI / 2;
  anexoPhoneAnchor.add(pAnexo);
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
// 11. HISTÓRIA ENRIQUECIDA — DIÁLOGOS COM VOZ-RUÍDO HUMANA (EFEITO TELEFONE vs SALA!)
// ======================================================
const homeCallLines = [
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'CELULAR • SINAL FRACO', text: 'Lucas?! Graças a Deus você atendeu... Desculpa te acordar às duas da manhã.' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'NO QUARTO', text: 'Sr. Henrique? Que horas são... 01:48? Aconteceu alguma coisa no Bloco C?' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'CELULAR • SINAL FRACO', text: 'É o Daniel, o vigia da noite. Ele sumiu dentro do prédio há quase quarenta minutos.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'CELULAR • SINAL FRACO', text: 'Na última ligação dele, a voz tremia. Disse que o ar do Anexo 4 ficou pesado, a lâmina de metal na bancada vibra sozinha... e um vulto cinza de dois metros fica parado no canto do olho.' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'NO QUARTO', text: 'Espera... lâmina vibrando e vulto periférico?! Isso é ressonância de infrassom em 18.98 Hz, igual ao caso real de Coventry! Por que o senhor não chamou a polícia?' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'ESTÁTICA NA LINHA', text: 'Eu... não posso chamar a polícia agora, Lucas. A Sala das Máquinas do Bloco C ainda guarda um experimento acústico de 1998 que não pode vazar.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'SR. HENRIQUE — DIRETOR', tag: 'ESTÁTICA NA LINHA', text: 'Você é o único técnico de acústica em quem eu confio. Vai até o Anexo 4, lê o caderno de ocorrências que o Daniel deixou na mesa e confere se o exaustor gigante está ligado.' },
  { who: 'supervisor', isPhone: true, voice: 'presenca', portrait: 'presenca', speaker: 'LINHA CORTANDO...', tag: 'INTERFERÊNCIA 18.98 Hz', text: '[CHIADO] ...Lucas... por que você desligou o ventilador...?' },
];

// TRANSIÇÃO PÓS-LIGAÇÃO: Lucas reclamando sozinho a caminho do Bloco C sob a chuva! (SEM efeito de telefone!)
const driveTransitionLines = [
  { who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'LUCAS (SOZINHO)', tag: '01:50 • LINHA CAIU', text: 'Alô?! Sr. Henrique...? Desligou na minha cara... Ótimo.' },
  { who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'LUCAS (NO CARRO)', tag: '01:58 • A CAMINHO DO BLOCO C', text: 'Duas da manhã, caindo o mundo lá fora, e eu saindo da cama quente pra ir resolver pepino num prédio caindo aos pedaços...' },
  { who: 'player', isPhone: false, voice: 'lucas_grumble', portrait: 'lucas', speaker: 'LUCAS (NO CARRO)', tag: '02:06 • ESTRADA CHUVOSA', text: 'Por que eu nunca sei dizer não pro Sr. Henrique? "Só confere o exaustor, Lucas"... Como se um ventilador fizesse o Daniel sumir do nada.' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'LUCAS (CHEGANDO)', tag: '02:14 • PÁTIO DO BLOCO C', text: 'Cheguei. O carro do Daniel ainda tá aqui no pátio... e a luz do Anexo 4 tá acesa. Quanto antes eu entrar, antes eu volto pra casa.' },
];

const archiveTapeLines = [
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'FITA VHS #04 — RELATÓRIO (1998)', tag: 'MONITOR CRT', text: '[CHIADO MAGNÉTICO] Arquivo confidencial do Bloco C. Registro acústico número quatro: frequência fixa de 18.98 Hz.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'FITA VHS #04 — SR. HENRIQUE', tag: 'MONITOR CRT', text: 'A turbina industrial da Sala das Máquinas nunca foi para ventilação. Ela mantém uma onda contínua que mascara o eco anecoico da câmara.' },
  { who: 'supervisor', isPhone: true, voice: 'daniel', portrait: 'daniel', speaker: 'GRAVAÇÃO SOBREPOSTA — DANIEL (01:26)', tag: 'FITA REESCRITA', text: 'Se alguém achar esta fita... eu achei que desligar a turbina ia acabar com o vulto! Mas quando o medidor caiu para 0.00 Hz, o silêncio ficou pior...' },
  { who: 'supervisor', isPhone: true, voice: 'presenca', portrait: 'presenca', speaker: 'FITA VHS #04 — ALERTA 0.00 Hz', tag: 'DISTORÇÃO', text: 'Em 0.00 Hz, o atraso sensório-motor da sala faz o cérebro humano descolar o próprio reflexo e projetar uma Presença parada logo atrás de você.' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'NA SALA', text: 'Meu Deus... o Daniel desligou a turbina lá na Sala das Máquinas! A última porta acabou de destravar — preciso ir até lá agora!' },
];

const finalCallLines = [
  { who: 'supervisor', isPhone: true, voice: 'presenca', portrait: 'lucas', speaker: 'SEU CELULAR — "LUCAS (01:48)"', tag: 'CHAMADA • ATRASO 1.0s', text: 'Não atende... Não importa o que você escute na estática... não desliga a turbina...' },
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
  const voiceProfile = line.voice || (line.who === 'player' ? 'lucas' : 'henrique');
  const isPhone = line.isPhone !== undefined ? line.isPhone : line.who !== 'player';
  let count = 0;

  // Ritmo dinâmico palavra por palavra — sincroniza 1:1 com a articulação silábica e entonação!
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
  if (state.mode !== 'home_call' && state.mode !== 'drive_transition' && state.mode !== 'crt_tape' && state.mode !== 'final_call') return;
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
    if (ui.driveCanvas) ui.driveCanvas.classList.add('hidden');
    const cb = scriptOnFinish;
    scriptOnFinish = null;
    if (cb) cb();
  }
}

// ======================================================
// TRANSIÇÃO CINEMATOGRÁFICA: LUCAS DIRIGINDO NA CHUVA ATÉ O BLOCO C!
// ======================================================
const driveCtx = ui.driveCanvas ? ui.driveCanvas.getContext('2d') : null;
if (ui.driveCanvas) {
  ui.driveCanvas.width = 180;
  ui.driveCanvas.height = 320;
}
const rainDrops = Array.from({ length: 48 }, () => ({
  x: Math.random() * 180,
  y: Math.random() * 210,
  spd: 1.4 + Math.random() * 2.8,
  len: 4 + Math.random() * 8,
}));

function drawDriveScene(t) {
  if (!driveCtx) return;
  const w = 180;
  const h = 320;
  // Céu noturno chuvoso + silhueta de árvores/prédio
  driveCtx.fillStyle = '#05080f';
  driveCtx.fillRect(0, 0, w, h);

  // Faróis iluminando a estrada molhada em perspectiva PS1
  const horizon = 138;
  driveCtx.fillStyle = '#090e16';
  driveCtx.fillRect(0, horizon, w, h - horizon);

  // Postes de luz âmbar passando devagar na lateral!
  const lampCycle = (t * 0.65) % 1;
  const lx = 90 + (lampCycle * lampCycle) * 115;
  const ly = horizon - 8 - lampCycle * 36;
  const glowR = 8 + lampCycle * 28;
  const grad = driveCtx.createRadialGradient(lx, ly, 1, lx, ly, glowR);
  grad.addColorStop(0, 'rgba(255, 198, 92, 0.72)');
  grad.addColorStop(1, 'rgba(255, 198, 92, 0)');
  driveCtx.fillStyle = grad;
  driveCtx.fillRect(0, 0, w, horizon + 20);

  // Faixas molhadas da estrada correndo
  driveCtx.fillStyle = '#18202c';
  driveCtx.beginPath();
  driveCtx.moveTo(76, horizon);
  driveCtx.lineTo(104, horizon);
  driveCtx.lineTo(175, 224);
  driveCtx.lineTo(5, 224);
  driveCtx.closePath();
  driveCtx.fill();

  // Cone dos faróis no asfalto
  const hl = driveCtx.createLinearGradient(90, 224, 90, horizon + 6);
  hl.addColorStop(0, 'rgba(255, 232, 165, 0.28)');
  hl.addColorStop(1, 'rgba(255, 232, 165, 0.02)');
  driveCtx.fillStyle = hl;
  driveCtx.beginPath();
  driveCtx.moveTo(22, 224);
  driveCtx.lineTo(158, 224);
  driveCtx.lineTo(116, horizon + 8);
  driveCtx.lineTo(64, horizon + 8);
  driveCtx.closePath();
  driveCtx.fill();

  // Faixa tracejada central correndo
  driveCtx.fillStyle = 'rgba(224, 184, 76, 0.55)';
  for (let i = 0; i < 4; i++) {
    const p = ((t * 1.15 + i * 0.25) % 1);
    const y0 = horizon + p * p * 84;
    const dh = 4 + p * 12;
    driveCtx.fillRect(88 - p * 1.5, y0, 3 + p * 3, dh);
  }

  // Gotas de chuva escorrendo no para-brisa
  driveCtx.strokeStyle = 'rgba(165, 200, 240, 0.45)';
  driveCtx.lineWidth = 1;
  rainDrops.forEach((d) => {
    d.y += d.spd;
    if (d.y > 224) {
      d.y = -6;
      d.x = Math.random() * w;
    }
    driveCtx.beginPath();
    driveCtx.moveTo(d.x, d.y);
    driveCtx.lineTo(d.x - 1, d.y + d.len);
    driveCtx.stroke();
  });

  // Limpador de para-brisa varrendo suavemente
  const wipeAng = -0.35 + Math.sin(t * 2.1) * 0.85;
  driveCtx.strokeStyle = '#0c1016';
  driveCtx.lineWidth = 4;
  driveCtx.beginPath();
  driveCtx.moveTo(46, 226);
  driveCtx.lineTo(46 + Math.sin(wipeAng) * 98, 226 - Math.cos(wipeAng) * 98);
  driveCtx.stroke();

  // Painel escuro do carro anos 90 + topo do volante
  driveCtx.fillStyle = '#07090c';
  driveCtx.fillRect(0, 222, w, h - 222);
  driveCtx.strokeStyle = '#1b222c';
  driveCtx.lineWidth = 2;
  driveCtx.beginPath();
  driveCtx.moveTo(0, 222);
  driveCtx.lineTo(w, 222);
  driveCtx.stroke();
  // Mostrador verde fraco do painel
  driveCtx.fillStyle = 'rgba(92, 214, 115, 0.35)';
  driveCtx.fillRect(28, 232, 42, 12);
  driveCtx.fillStyle = 'rgba(224, 184, 76, 0.45)';
  driveCtx.fillRect(114, 234, 24, 8);
}

function startDriveTransition() {
  state.mode = 'drive_transition';
  state.driveTimer = 0;
  audio.playHangupBusyTone();
  audio.setRainVolume(0.15);
  audio.playMusicTrack('bedroom', 0.22);

  if (ui.homeRecStamp) ui.homeRecStamp.innerHTML = '<span class="dot blink"></span> REC &nbsp; 01:58';
  if (ui.homeLocStamp) ui.homeLocStamp.textContent = 'ESTRADA • BLOCO C';
  if (ui.driveCanvas) ui.driveCanvas.classList.remove('hidden');

  startTypewriterScript(driveTransitionLines, () => {
    state.mode = 'briefing';
    if (ui.driveCanvas) ui.driveCanvas.classList.add('hidden');
    ui.briefingScreen.classList.remove('hidden');
    audio.playAntigravityNotify();
    audio.setMusicVolume(0.10);
  });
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

  if (ui.homeRecStamp) ui.homeRecStamp.innerHTML = '<span class="dot blink"></span> REC &nbsp; 01:48';
  if (ui.homeLocStamp) ui.homeLocStamp.textContent = 'QUARTO • LUCAS';
  if (ui.driveCanvas) ui.driveCanvas.classList.add('hidden');

  ui.titleScreen.classList.add('hidden');
  ui.homeHud.classList.remove('hidden');
  ui.homeAnswerDock.classList.add('hidden');
  ui.puppetDialogue.classList.add('hidden');

  // Começa com os olhos fechados (dormindo na cama às 01:48!)
  if (ui.eyelidsOverlay) {
    ui.eyelidsOverlay.classList.remove('hidden', 'half-open', 'open');
  }

  audio.setRainVolume(0.13);
  audio.playMusicTrack('bedroom', 0.20);
  audio.setDreadFrequency(0.0);
}

ui.answerHomePhoneBtn.addEventListener('click', () => {
  if (state.mode !== 'home_approach') return;
  state.mode = 'home_call';
  state.phoneRinging = false;
  audio.stopRingLoop();
  audio.playClick(880);
  if (ui.eyelidsOverlay) ui.eyelidsOverlay.classList.add('hidden');
  startTypewriterScript(homeCallLines, () => {
    // Após o telefone desligar na cara, Lucas sai sob a chuva reclamando sozinho até o Bloco C!
    startDriveTransition();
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
  if ((state.mode === 'home_call' || state.mode === 'drive_transition' || state.mode === 'crt_tape' || state.mode === 'final_call') && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE')) {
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
      '00:40 — O ar no Anexo 4 ficou denso de repente. Sinto uma pressão atrás dos olhos e um calafrio constante no peito.\n\n' +
      'A haste de metal na bancada começou a vibrar sozinha em 18.98 Hz. Sempre que foco a visão na mesa, juro que vejo um homem cinza alto parado na porta — mas quando viro o rosto, ele some.\n\n' +
      'O zumbido NÃO vem desta sala. Ele ecoa do fundo do Corredor B. Fui até a minha Sala de Descanso (à esquerda no corredor) pegar o cartão do Arquivo para ver o que ligaram lá atrás.';
    addCaseNote('Caderno de Daniel (00:40)', 'A haste vibra em 18.98 Hz e um vulto aparece na visão periférica. O som vem do fundo do Corredor B; Daniel foi até a Sala de Descanso à esquerda.');
    openDocument('ANEXO 4 • 00:40', 'CADERNO DE DANIEL', text, () => {
      if (state.chapter === 1) {
        audio.playDoorCreak();
        setChapterGoal(2, 'SIGA PELO CORREDOR B ATÉ A SALA DE DANIEL');
        // Coloca a Criatura parada no fundo do Corredor B esperando você sair!
        figure.visible = true;
        figure.position.set(0.0, 0.0, -14.8);
        showToast('CORREDOR B LIBERADO');
        showSubtitle('LUCAS', 'A porta para o Corredor B destravou sozinha... Vou até a sala de descanso do Daniel.', 5.8);
      }
    });
    return;
  }

  if (id === 'anexo_phone') {
    audio.playClick(360);
    showSubtitle('TELEFONE DO ANEXO 4', '[ESTÁTICA] ...por que você ainda está aí, Lucas? Não devia ter vindo...', 4.8, 'presenca');
    return;
  }

  // CENA 2: PÁGINA ARRANCADA NA SALA DE DESCANSO DE DANIEL
  if (id === 'daniel_note') {
    const text =
      '01:12 — Não existe nenhum invasor no Bloco C.\n\n' +
      'O rádio velho daqui só toca estática branca (Efeito Ganzfeld), mas meu cérebro começou a montar passos e sussurros dentro do chiado — sempre com 1 segundo de atraso depois que eu paro de andar.\n\n' +
      'Até o relógio daqui travou em 01:48. Deixei a Fita Confidencial #04 de 1998 rodando no Monitor Verde do Arquivo Analógico, no fim do Corredor B. Assista antes de abrir a Sala das Máquinas.';
    addCaseNote('Página de Daniel (01:12)', 'Efeito Ganzfeld + atraso de 1 segundo nos passos. Relógio travou em 01:48. A Fita #04 está no Monitor CRT do Arquivo.');
    openDocument('SALA DE DANIEL • 01:12', 'PÁGINA ARRANCADA', text, () => {
      if (state.chapter === 2) {
        state.hasDanielNote = true;
        audio.playDoorCreak();
        setChapterGoal(3, 'VÁ AO ARQUIVO ANALÓGICO (FIM DO CORREDOR)');
        showToast('ARQUIVO ANALÓGICO DESTRAVADO');
        showSubtitle('LUCAS', '01:48 de novo... A mesma hora que meu celular tocou em casa! Preciso assistir à fita no Arquivo.', 6.0);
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

  // CENA 4: CONSOLE FINAL / CELULAR TOCANDO NA SALA DAS MÁQUINAS
  if (id === 'final_console') {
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
  state.finalCallPlayed = false;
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
  audio.setRainVolume(0.06);
  audio.setDreadFrequency(0.0);
  showSubtitle('LUCAS', 'Entrei no Anexo 4. O caderno do Daniel está aberto ali na mesa à direita.', 5.8);
}

ui.audioToggleBtn.addEventListener('click', () => {
  audio.init();
  audio.playClick(580);
  audio.setRainVolume(0.11);
  audio.playMusicTrack('menu', 0.28);
  audio.setDreadFrequency(0.32);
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
// Coordenadas da câmera acordando DEITADO NA CAMA -> SENTANDO -> OLHANDO PARA O CELULAR RETRÔ (01:48)!
// (Blender -> Three.js: X_t=X_b, Y_t=Z_b, Z_t=-Y_b)
const bedCamLying = new THREE.Vector3(-1.10, 0.78, 1.42);     // Olhos no travesseiro olhando pro teto/janela
const bedCamSitting = new THREE.Vector3(-0.60, 1.05, 1.02);   // Sentando na beira da cama olhando pro criado-mudo!
const bedLookCeiling = new THREE.Vector3(-0.55, 2.25, -0.35); // Teto + janela chuvosa ao abrir os olhos
const bedLookPhone = new THREE.Vector3(0.02, 0.76, 1.20);     // Celular verde + relógio 01:48 + abajur!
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

  // Transição cinematográfica: dirigindo sob a chuva até o Bloco C reclamando sozinho!
  if (state.mode === 'drive_transition') {
    state.driveTimer += dt;
    drawDriveScene(state.driveTimer);
    return;
  }

  // Cena no Quarto de Lucas: acordando na cama com o toque real do celular!
  if (state.mode === 'home_approach' || state.mode === 'home_call' || state.mode === 'briefing') {
    state.homeTimer += dt;
    const t = state.homeTimer;

    // 0.75s: O celular começa a tocar o toque real do MyInstants no criado-mudo!
    if (state.mode === 'home_approach' && !state.homeRingStarted && t >= 0.75) {
      state.homeRingStarted = true;
      state.phoneRinging = true;
      audio.startRingLoop();
    }

    // Coreografia das pálpebras (0.0-1.1s dormindo -> 1.1s entreabre -> 2.15s abre totalmente!)
    if (ui.eyelidsOverlay && state.mode === 'home_approach') {
      if (t >= 1.1 && t < 2.15) {
        ui.eyelidsOverlay.classList.add('half-open');
      } else if (t >= 2.15) {
        ui.eyelidsOverlay.classList.remove('half-open');
        ui.eyelidsOverlay.classList.add('open');
      }
    }

    // 0.0-1.5s: Deitado olhando pro teto; 1.5s-4.7s: Senta na cama e vira a cabeça pro celular tocando!
    const wakeProgress = Math.max(0, Math.min(1, (t - 1.5) / 3.2));
    const ease = 1 - Math.pow(1 - wakeProgress, 3);
    camera.position.lerpVectors(bedCamLying, bedCamSitting, ease);
    camera.position.y += Math.sin(now * 0.0022) * 0.011;
    tempLook.lerpVectors(bedLookCeiling, bedLookPhone, ease);
    camera.lookAt(tempLook);

    // Vibração física do celular retrô na madeira + orientação 100% EM PÉ ao atender!
    if (state.phoneRinging && state.mode === 'home_approach') {
      homePhoneGroup.position.set(
        homeCellRestPos.x + Math.sin(now * 0.13) * 0.006,
        homeCellRestPos.y,
        homeCellRestPos.z + Math.cos(now * 0.17) * 0.005
      );
      homePhoneGroup.rotation.copy(homeCellRestRot);
      homeCellGlow.intensity = 1.2 + Math.sin(now * 0.018) * 0.75;
    } else if (state.mode === 'home_call') {
      // Ao atender, Lucas ergue o celular EM PÉ (antena pra cima, visor virado pro jogador!)
      homePhoneGroup.position.lerp(homeCellHandPos, Math.min(1, dt * 4.5));
      homePhoneGroup.rotation.x += (homeCellHandRot.x - homePhoneGroup.rotation.x) * Math.min(1, dt * 5.0);
      homePhoneGroup.rotation.y += (homeCellHandRot.y - homePhoneGroup.rotation.y) * Math.min(1, dt * 5.0);
      homePhoneGroup.rotation.z += (homeCellHandRot.z - homePhoneGroup.rotation.z) * Math.min(1, dt * 5.0);
      homeCellGlow.position.copy(homePhoneGroup.position).add(new THREE.Vector3(-0.08, 0.05, 0));
      homeCellGlow.intensity = 0.85;
    } else {
      homePhoneGroup.position.copy(homeCellRestPos);
      homePhoneGroup.rotation.copy(homeCellRestRot);
      homeCellGlow.intensity = 0.45;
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
