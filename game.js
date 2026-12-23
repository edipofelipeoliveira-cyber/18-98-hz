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
  mapBtn: $('map-btn'),
  mapModal: $('map-modal'),
  mapCloseBtn: $('map-close-btn'),
  mapCanvas: $('map-2d-canvas'),
  mapRoomReadout: $('map-room-readout'),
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
  optGodMode: $('opt-godmode'),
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
    // Passo 1 & 2: Pátio -> Guarita -> Porta Principal
    hasPortariaKey: false,
    mainDoorOpen: false,
    hasMap: false,
    // Passo 3: Hall & Vestiário (2 Fusíveis 30A + Crachá 0148 + Corredor B)
    readAnexoBook: false,
    readBadge: false,
    hasFuse1: false,
    hasFuse2: false,
    hasScrewdriver: false,
    fusesInstalled: 0,
    corridorUnlocked: false,
    // Passo 4: Sala de Daniel (Rádio 89.4 MHz + Armário 372 + Cofre -> Cartão Bloqueado)
    readDanielPage: false,
    readDanielBoard: false,
    radioSolved: false,
    hasPortableRadio: false,
    checkedLockerAfterRadio: false,
    hasBlockedCard: false,
    // Passo 5: Enfermaria -> Cabine de Audiometria (Revalidar Cartão -> Arquivo!)
    cardValidated: false,
    archiveUnlocked: false,
    // Passo 6: Arquivo (Fita VHS #04) -> Sala CFTV (Videocassete -> Subestação!)
    readArchiveDossier: false,
    hasVhsTape: false,
    vhsWatched: false,
    // Passo 7: Oficina (Volante da Válvula) -> Subestação (Despressurizar -> Sala das Máquinas!)
    hasValveWheel: false,
    valveClosed: false,
    // Passo 8: Sala das Máquinas (Disjuntores A & B -> Silêncio 0.00 Hz -> Celular Final)
    breakerA: false,
    breakerB: false,
    // Sala Secreta: Cofre Acústico 1998 (Puzzle Difícil 3 Fragmentos: 18 + 98 + 48 = 189848!)
    vaultClue1: false,
    vaultClue2: false,
    vaultClue3: false,
    vaultUnlocked: false,
    vaultMasterTaken: false,
    // 2 Câmaras Secretas Camufladas na Parede (Sem Porta! Puzzle Oculto de 5 Passos + Revelação em Aberto!)
    secStep1: false,
    secStep2: false,
    secStep3: false,
    secStep4: false,
    secWallAOpen: false,
    hasResKey: false,
    secWallBOpen: false,
    secTruthFound: false,
    // Rota de Fuga #2 (Carro de Daniel no Pátio — Final E)
    hasCarKey: false,
    patioGateUnlocked: false,
    // Portas de interligação do Mega Complexo V5.0 & Luz do Corredor B
    corridorPowerOff: false,
    hallWestOpen: false,
    hallEastOpen: false,
    patioWestOpen: false,
    vestInfirmOpen: false,
    infirmDanielOpen: false,
    infirmNorthOpen: false,
    cbDanielOpen: false,
    cbEastOpen: false,
    labArchOpen: false,
    labWestOpen: false,
    archCftvOpen: false,
    archMachCorOpen: false,
    cftvOfficeOpen: false,
    cftvSubOpen: false,
    esOfficeOpen: false,
    officeNorthOpen: false,
    subNorthOpen: false,
    machSouthOpen: false,
    machWestOpen: false,
    machEastOpen: false,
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
  let step = 1;
  let txt = '';
  if (!p.hasPortariaKey) {
    step = 1;
    txt = 'Pegar Chave da Portaria (Guarita no Pátio)';
  } else if (!p.mainDoorOpen) {
    step = 2;
    txt = 'Destrancar Porta Principal do Bloco C';
  } else if (!p.hasFuse1) {
    step = 3;
    txt = 'Fusível #1 (Caixa Vermelha no Hall)';
  } else if (!p.hasFuse2) {
    step = 3;
    txt = 'Fusível #2 (Armários do Vestiário Oeste)';
  } else if ((p.fusesInstalled || 0) < 2) {
    step = 3;
    txt = `Instalar Fusíveis no Quadro do Hall (${p.fusesInstalled || 0}/2)`;
  } else if (!p.readBadge) {
    step = 3;
    txt = 'Ler Crachá de Daniel na mesa (PIN)';
  } else if (!p.corridorUnlocked) {
    step = 3;
    txt = 'Digitar PIN 0148 no Corredor B';
  } else if (!p.radioSolved) {
    step = 4;
    txt = 'Sintonizar Rádio na Sala de Daniel (89.4 MHz)';
  } else if (!p.checkedLockerAfterRadio && !p.hasBlockedCard) {
    step = 4;
    txt = 'Ver código do Cofre no Armário de Daniel';
  } else if (!p.hasBlockedCard) {
    step = 4;
    txt = 'Abrir Cofre 372 (Cartão Magnético)';
  } else if (!p.cardValidated) {
    step = 5;
    txt = 'Revalidar Cartão na Cabine de Audiometria';
  } else if (!p.archiveUnlocked && !p.labArchOpen) {
    step = 5;
    txt = 'Destrancar Arquivo Analógico com Cartão';
  } else if (!p.hasVhsTape) {
    step = 6;
    txt = 'Pegar Fita VHS #04 no Arquivo';
  } else if (!p.vhsWatched) {
    step = 6;
    txt = 'Assistir Fita VHS #04 na Sala CFTV';
  } else if (!p.hasValveWheel) {
    step = 7;
    txt = 'Pegar Volante da Válvula na Oficina Leste';
  } else if (!p.valveClosed) {
    step = 7;
    txt = 'Fechar Válvula de Pressão na Subestação';
  } else if (!p.breakerA || !p.breakerB) {
    step = 8;
    const rem = (!p.breakerA && !p.breakerB) ? 'Disjuntores A e B' : !p.breakerA ? 'Disjuntor A (Oeste)' : 'Disjuntor B (Leste)';
    txt = `Cortar ${rem} na Sala das Máquinas`;
  } else {
    step = 8;
    txt = 'Atender Celular no Console Central';
  }
  state.chapter = step;
  if (ui.objectiveStep) ui.objectiveStep.textContent = `PASSO ${step}/8`;
  if (ui.objective) ui.objective.textContent = txt;
  renderInventoryBar();
  if (state.inBuilding && state.mode !== 'ending' && state.mode !== 'title') {
    saveCheckpoint();
  }
}

const SAVE_KEY = 'hz1898_save_v50';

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
      v: 50,
      chapter: state.chapter,
      phaseLevel: state.phaseLevel,
      elapsed: Math.floor(state.elapsed),
      freqDiscovered: state.freqDiscovered,
      anexoFanStopped: state.anexoFanStopped,
      corridorScareDone: state.corridorScareDone,
      puzzles: { ...state.puzzles },
      secretClues: { ...state.secretClues },
      unlockedNotes: state.unlockedNotes.slice(0, 32),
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
    if (!data || data.v !== 50 || !data.puzzles) return null;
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
    if (ui.continueBtnLabel) ui.continueBtnLabel.textContent = `CONTINUAR (PASSO ${saved.chapter || 1}/8)`;
    if (ui.startBtnLabel) ui.startBtnLabel.textContent = 'NOVO JOGO';
  } else if (ui.continueBtn) {
    ui.continueBtn.classList.add('hidden');
    if (ui.startBtnLabel) ui.startBtnLabel.textContent = 'INICIAR JOGO';
  }
}

function renderInventoryBar() {
  if (!ui.inventoryBar) return;
  const p = state.puzzles;
  const items = [];
  if (p.hasPortariaKey && !p.mainDoorOpen) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CHAVE PORTARIA' });
  }
  const ownedFuses = (p.hasFuse1 ? 1 : 0) + (p.hasFuse2 ? 1 : 0);
  const unplacedFuses = Math.max(0, ownedFuses - (p.fusesInstalled || 0));
  if (unplacedFuses > 0) {
    items.push({ ico: './assets/ui_ps1/ico_fuse.png', label: `FUSÍVEL 30A (x${unplacedFuses})` });
  }
  if (p.hasBlockedCard && !p.cardValidated) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CARTÃO (BLOQ.)' });
  } else if (p.cardValidated && !p.archiveUnlocked && !p.labArchOpen) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'CARTÃO ATIVO' });
  }
  if (p.hasVhsTape && !p.vhsWatched) {
    items.push({ ico: './assets/ui_ps1/ico_vhs.png', label: 'FITA VHS #04' });
  }
  if (p.hasValveWheel && !p.valveClosed) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'VOLANTE VÁLVULA' });
  }
  if (p.hasResKey && !p.secWallBOpen) {
    items.push({ ico: './assets/ui_ps1/ico_key.png', label: 'PINO ESTRUTURAL' });
  }
  if (p.hasCarKey) {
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
    const r1 = p.mainDoorOpen ? 'HALL' : 'PÁTIO';
    const r2 = p.corridorUnlocked ? 'CORR. B' : '---';
    const r3 = p.cardValidated ? 'ARQUIVO' : '---';
    const r4 = p.vhsWatched ? 'CFTV/SUB' : '---';
    const r5 = p.valveClosed ? 'MÁQUINAS' : '---';
    ui.notesProgress.innerHTML = `<span>${r1} / ${r2} / ${r3} / ${r4} / ${r5}</span><span>PASSO ${state.chapter}/8 • INDÍCIOS: ${countSecretClues()}/5</span>`;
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
// 1B. MAPA 2D DE CIMA COLETÁVEL (PLANTA DO BLOCO C + RABISCOS DE DANIEL + POSIÇÃO AO VIVO!)
// ======================================================
function updateMapBtnUI() {
  if (ui.mapBtn) ui.mapBtn.classList.toggle('hidden', !state.puzzles.hasMap);
}

function draw2DMap() {
  const cv = ui.mapCanvas;
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  const p = state.puzzles;

  // Mapeamento horizontal widescreen:
  // Mundo Z in [+16.5 (Sul / Pátio) .. -63.0 (Norte / Cofre Secreto)] -> Tela X [30 .. W-30]
  // Mundo X in [-18.5 (Oeste) .. +17.5 (Leste)] -> Tela Y [26 .. H-26]
  const toSX = (z) => 30 + ((16.5 - z) / 79.5) * (W - 60);
  const toSY = (x) => 26 + ((x + 18.5) / 36.0) * (H - 52);

  // Fundo papel envelhecido 1998 + grade técnica sutil
  ctx.fillStyle = '#1b1812';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#252119';
  ctx.fillRect(10, 10, W - 20, H - 20);

  ctx.strokeStyle = 'rgba(186, 168, 128, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = 20; gx < W - 15; gx += 24) {
    ctx.beginPath(); ctx.moveTo(gx, 12); ctx.lineTo(gx, H - 12); ctx.stroke();
  }
  for (let gy = 20; gy < H - 15; gy += 24) {
    ctx.beginPath(); ctx.moveTo(12, gy); ctx.lineTo(W - 12, gy); ctx.stroke();
  }

  // Lista de todas as 15 salas & corredores de ligação (Three.js x0, x1, z0, z1)
  const rooms = [
    // Corredores primeiro (fundo mais escuro)
    { x0: -10.0, x1: -5.0,  z0: -1.4,  z1: 1.4,   fill: '#2c271e' },
    { x0: -15.4, x1: -12.6, z0: -11.0, z1: -5.0,  fill: '#2c271e' },
    { x0: -15.4, x1: -12.6, z0: -26.0, z1: -19.0, fill: '#2c271e' },
    { x0: -3.6,  x1: -1.6,  z0: -16.4, z1: -13.6, fill: '#2c271e' },
    { x0: -9.0,  x1: -5.5,  z0: -31.9, z1: -29.1, fill: '#2c271e' },
    { x0: 5.5,   x1: 9.0,   z0: -30.4, z1: -27.6, fill: '#2c271e' },
    { x0: 5.0,   x1: 14.4,  z0: -1.4,  z1: 1.4,   fill: '#2c271e' },
    { x0: 11.6,  x1: 14.4,  z0: -11.0, z1: -1.4,  fill: '#2c271e' },
    { x0: 1.6,   x1: 9.0,   z0: -16.4, z1: -13.6, fill: '#2c271e' },
    { x0: 11.6,  x1: 14.4,  z0: -25.0, z1: -19.0, fill: '#2c271e' },
    { x0: 11.6,  x1: 14.4,  z0: -36.0, z1: -33.0, fill: '#2c271e' },
    { x0: -1.6,  x1: 1.6,   z0: -42.0, z1: -34.0, fill: '#2c271e' },
    { x0: -15.4, x1: -12.6, z0: -49.4, z1: -35.0, fill: '#2c271e' },
    { x0: -12.6, x1: -7.0,  z0: -49.4, z1: -46.6, fill: '#2c271e' },
    { x0: 11.6,  x1: 14.4,  z0: -49.4, z1: -44.0, fill: '#2c271e' },
    { x0: 7.0,   x1: 11.6,  z0: -49.4, z1: -46.6, fill: '#2c271e' },
    // Salas principais
    { name: 'PÁTIO',       x0: -16.0, x1: 12.0,  z0: 4.0,   z1: 16.0,  fill: '#23292c' },
    { name: 'GUARITA',     x0: -15.2, x1: -10.6, z0: 10.6,  z1: 15.2,  fill: '#343026' },
    { name: 'HALL ANEXO4', x0: -5.0,  x1: 5.0,   z0: -4.0,  z1: 4.0,   fill: '#3c3426' },
    { name: 'VESTIÁRIO',   x0: -18.0, x1: -10.0, z0: -5.0,  z1: 4.0,   fill: '#2d3534' },
    { name: 'ENFERMARIA',  x0: -18.0, x1: -10.0, z0: -19.0, z1: -11.0, fill: '#2c3936' },
    { name: 'CORR. B',     x0: -1.6,  x1: 1.6,   z0: -24.0, z1: -4.0,  fill: '#2b323b' },
    { name: 'DANIEL',      x0: -10.0, x1: -3.6,  z0: -19.0, z1: -11.0, fill: '#3c3227' },
    { name: 'AUDIOMETRIA', x0: -18.0, x1: -9.0,  z0: -35.0, z1: -26.0, fill: '#27383a' },
    { name: 'ARQUIVO',     x0: -5.5,  x1: 5.5,   z0: -34.0, z1: -24.0, fill: '#363327' },
    { name: 'SALA CFTV',   x0: 9.0,   x1: 17.0,  z0: -33.0, z1: -25.0, fill: '#263638' },
    { name: 'OFICINA',     x0: 9.0,   x1: 17.0,  z0: -19.0, z1: -11.0, fill: '#3a3026' },
    { name: 'SUBESTAÇÃO',  x0: 9.0,   x1: 17.0,  z0: -44.0, z1: -36.0, fill: '#3a2d24' },
    { name: 'MÁQUINAS',    x0: -7.0,  x1: 7.0,   z0: -54.0, z1: -42.0, fill: '#3f2622' },
    { name: p.vaultUnlocked ? 'COFRE 1998' : '???', x0: -4.5, x1: 5.6, z0: -62.5, z1: -54.0, fill: p.vaultUnlocked ? '#36212c' : '#211c18', secret: !p.vaultUnlocked },
  ];
  // As 2 Câmaras Secretas camufladas na parede SÓ aparecem no Mapa 2D depois que o jogador descobre e abre cada parede falsa!
  if (p.secWallAOpen) {
    rooms.push({ name: 'OCULTA I', x0: -6.0, x1: -1.6, z0: -8.4, z1: -4.6, fill: '#3d1c22', secret: true });
  }
  if (p.secWallBOpen) {
    rooms.push({ name: 'TURNO #07', x0: 1.6, x1: 6.2, z0: -21.0, z1: -17.0, fill: '#3d1c22', secret: true });
  }

  rooms.forEach((r) => {
    const rx = toSX(r.z1);
    const rw = toSX(r.z0) - rx;
    const ry = toSY(r.x0);
    const rh = toSY(r.x1) - ry;
    ctx.fillStyle = r.fill;
    ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = r.secret ? 'rgba(204, 72, 62, 0.65)' : '#b8a888';
    ctx.lineWidth = r.name ? 1.5 : 1.0;
    if (r.secret) ctx.setLineDash([4, 3]);
    else ctx.setLineDash([]);
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.setLineDash([]);
    if (r.name) {
      ctx.fillStyle = r.secret ? '#d45848' : '#dfd4ba';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(r.name, rx + rw * 0.5, ry + rh * 0.5 + 3);
    }
  });

  // Portas principais (VERDE = aberta, VERMELHA = trancada)
  const doors2d = [
    [0, 4.0, p.mainDoorOpen],
    [0, -4.0, p.corridorUnlocked],
    [0, -24.0, p.archiveUnlocked],
    [-9.0, -30.5, p.labArchOpen],
    [13.0, -33.0, p.cftvSubOpen],
    [0, -42.0, p.machSouthOpen],
    [4.2, -54.0, p.vaultUnlocked],
  ];
  doors2d.forEach(([dx, dz, open]) => {
    ctx.fillStyle = open ? '#5ee68a' : '#e04236';
    ctx.fillRect(toSX(dz) - 3, toSY(dx) - 3, 6, 6);
  });

  // RABISCOS ENIGMÁTICOS DE DANIEL A CANETA VERMELHA (fazem sentido ao longo da investigação!)
  ctx.save();
  ctx.fillStyle = 'rgba(224, 74, 58, 0.88)';
  ctx.font = 'italic 9px Georgia, serif';
  ctx.textAlign = 'left';
  const scribbles = [
    [11.0,  -9.0, '00:15 - ninguém entrou'],
    [ 1.5,   5.4, '01:48? o ferro treme'],
    [-2.5, -17.8, '30A no armário'],
    [-14.0,  2.2, 'NÃO OLHE P/ TRÁS'],
    [-16.2, -9.8, '89.4 / 372'],
    [-16.5, -17.8, 'frag.I: 18?'],
    [-33.5, -17.6, 'eles ouvem (98)'],
    [-28.5, -4.8, 'fita 04'],
    [-27.5, 16.5, 'congela se olhar'],
    [-16.5, 16.4, 'tirei o volante'],
    [-58.8,  6.2, p.vaultUnlocked ? 'SALA ZERO ABERTA!' : 'cofre: __ __ 48?'],
  ];
  scribbles.forEach(([sz, sx, txt]) => {
    ctx.fillText(txt, toSX(sz), toSY(sx));
  });
  ctx.restore();

  // Objetivo atual (círculo âmbar)
  const goal = getCurrentGoalObject();
  if (goal) {
    const gx = toSX(goal.position.z);
    const gy = toSY(goal.position.x);
    ctx.strokeStyle = '#f2be4c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(gx, gy, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#f2be4c';
    ctx.beginPath();
    ctx.arc(gx, gy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Jogador (seta verde mostrando posição exata e para onde Lucas está olhando!)
  const px = toSX(player.pos.z);
  const py = toSY(player.pos.x);
  // Forward em Three.js: (-sin(yaw), -cos(yaw)) -> em tela: dSX = +cos(yaw), dSY = -sin(yaw)
  const ang = Math.atan2(-Math.sin(player.yaw), Math.cos(player.yaw));
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(ang);
  ctx.fillStyle = '#6cff9b';
  ctx.strokeStyle = '#08120c';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.lineTo(-6, -5.5);
  ctx.lineTo(-3, 0);
  ctx.lineTo(-6, 5.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Bússola simples N / S / O / L
  ctx.fillStyle = '#9c8f78';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('← SUL (PÁTIO)     NORTE (MÁQUINAS / COFRE) →', 18, H - 14);
  if (ui.mapRoomReadout) {
    ui.mapRoomReadout.textContent = `VOCÊ ESTÁ EM: ${getRoomLabel(player.pos.z, player.pos.x)}`;
  }
}

function openMapModal() {
  if (!state.puzzles.hasMap) {
    audio.playErrorBuzz();
    showToast('VOCÊ AINDA NÃO ENCONTROU A PLANTA DO BLOCO C');
    return;
  }
  if (state.mode !== 'playing') return;
  cancelAutoWalk();
  closeAntiPhaseTuner();
  state.mode = 'map';
  draw2DMap();
  if (ui.mapModal) ui.mapModal.classList.remove('hidden');
  audio.playSfx('paper_rustle', 0.72);
}

function closeMapModal() {
  if (state.mode !== 'map') return;
  if (ui.mapModal) ui.mapModal.classList.add('hidden');
  audio.playSfx('paper_rustle', 0.5);
  state.mode = 'playing';
}

if (ui.mapBtn) bindTap(ui.mapBtn, openMapModal);
if (ui.mapCloseBtn) ui.mapCloseBtn.addEventListener('click', closeMapModal);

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
// 6. CENA B: MEGA COMPLEXO V5.0 (15 SALAS + 12 CORREDORES + COFRE SECRETO 1998!)
// ======================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040608);
scene.fog = new THREE.Fog(0x050709, 2.8, 16.5);

const player = {
  pos: new THREE.Vector3(-2.4, 1.52, 10.2),
  yaw: 0.05,
  pitch: -0.05,
};

const ambient = new THREE.AmbientLight(0x222c38, 0.14);
scene.add(ambient);

// Iluminação V5.0 em todas as 15 salas + pátio chuvoso + Cofre Secreto 1998!
const lPatioLampA = new THREE.PointLight(0xffcf82, 2.7, 13.5, 1.4);
lPatioLampA.position.set(-0.78, 3.55, 11.5);
const lPatioLampB = new THREE.PointLight(0xffcf82, 2.5, 13.5, 1.4);
lPatioLampB.position.set(9.42, 3.55, 7.2);
const lPatioHazard = new THREE.PointLight(0xff8c1a, 3.0, 7.8, 1.5);
lPatioHazard.position.set(5.2, 1.15, 10.2);
const lLucasCar = new THREE.PointLight(0xffe5aa, 2.0, 7.5, 1.6);
lLucasCar.position.set(-4.2, 0.85, 7.2);
const lGuarita = new THREE.PointLight(0x74c2a8, 1.5, 6.4, 1.6);
lGuarita.position.set(-12.9, 2.35, 12.9);

const lAnexo = new THREE.PointLight(0xffcb66, 2.4, 9.8, 1.5);
lAnexo.position.set(1.6, 2.35, 0.2);
const lHallWest = new THREE.PointLight(0x96a8bc, 1.35, 8.0, 1.6);
lHallWest.position.set(-3.2, 2.45, -2.0);

const lVest = new THREE.PointLight(0x88b4b8, 1.55, 9.6, 1.6);
lVest.position.set(-14.0, 2.55, -0.5);
const lInfirm = new THREE.PointLight(0x90d0c2, 1.65, 9.6, 1.6);
lInfirm.position.set(-14.0, 2.55, -15.0);

const lCorr1 = new THREE.PointLight(0x7ca6dc, 1.45, 8.5, 1.6);
lCorr1.position.set(0.0, 2.75, -7.5);
const lCorr2 = new THREE.PointLight(0x7ca6dc, 1.35, 8.5, 1.6);
lCorr2.position.set(0.0, 2.75, -14.5);
const lCorr3 = new THREE.PointLight(0x7ca6dc, 0.95, 8.5, 1.6);
lCorr3.position.set(0.0, 2.75, -21.0);

const lDaniel = new THREE.PointLight(0xd6be7c, 1.75, 8.5, 1.6);
lDaniel.position.set(-6.8, 2.50, -15.0);
const lLab = new THREE.PointLight(0x56d8b0, 1.75, 10.2, 1.6);
lLab.position.set(-13.5, 2.65, -30.5);
const lArchive = new THREE.PointLight(0x76c89c, 1.75, 11.2, 1.6);
lArchive.position.set(0.0, 2.65, -29.0);
const lCftv = new THREE.PointLight(0x4ee6c0, 1.90, 9.8, 1.6);
lCftv.position.set(13.4, 2.55, -29.0);
const lOffice = new THREE.PointLight(0xd99452, 1.65, 9.8, 1.6);
lOffice.position.set(13.0, 2.60, -15.0);
const lSub = new THREE.PointLight(0xe08240, 1.65, 9.8, 1.6);
lSub.position.set(13.0, 2.85, -40.0);

const lMachRed = new THREE.PointLight(0xff2c24, 4.6, 15.5, 1.4);
lMachRed.position.set(0.0, 4.2, -52.0);
const lMachConsole = new THREE.PointLight(0x648fc4, 1.85, 10.5, 1.6);
lMachConsole.position.set(0.0, 2.4, -47.2);
const lVault = new THREE.PointLight(0x52e0d0, 2.1, 10.5, 1.5);
lVault.position.set(0.5, 2.75, -58.5);
const lSecA = new THREE.PointLight(0xe88b48, 1.6, 6.2, 1.6);
lSecA.position.set(-3.8, 2.25, -6.5);
const lSecB = new THREE.PointLight(0xd93838, 1.8, 6.6, 1.6);
lSecB.position.set(3.8, 2.25, -19.0);

scene.add(
  lPatioLampA, lPatioLampB, lPatioHazard, lLucasCar, lGuarita,
  lAnexo, lHallWest, lVest, lInfirm,
  lCorr1, lCorr2, lCorr3, lDaniel, lLab, lArchive, lCftv, lOffice, lSub,
  lMachRed, lMachConsole, lVault, lSecA, lSecB
);

// Chuva 3D caindo ao vivo em todo o Pátio Externo V5.0 (28m x 12m)!
const PATIO_RAIN_COUNT = 260;
const patioRainPos = new Float32Array(PATIO_RAIN_COUNT * 3);
for (let i = 0; i < PATIO_RAIN_COUNT; i++) {
  patioRainPos[i * 3] = -16.0 + Math.random() * 28.0;
  patioRainPos[i * 3 + 1] = 0.2 + Math.random() * 5.0;
  patioRainPos[i * 3 + 2] = 4.0 + Math.random() * 12.0;
}
const patioRainGeo = new THREE.BufferGeometry();
patioRainGeo.setAttribute('position', new THREE.BufferAttribute(patioRainPos, 3));
const patioRainPoints = new THREE.Points(
  patioRainGeo,
  new THREE.PointsMaterial({ color: 0xaec4db, size: 0.048, transparent: true, opacity: 0.62 })
);
scene.add(patioRainPoints);

const beaconLight = new THREE.PointLight(0x7be3ff, 1.8, 3.2, 1.6);
scene.add(beaconLight);

// Poeira industrial 3D flutuando no interior do complexo (vibra sob 18.98 Hz!)
const DUST_COUNT = 150;
const dustPos = new Float32Array(DUST_COUNT * 3);
for (let i = 0; i < DUST_COUNT; i++) {
  dustPos[i * 3] = -17.0 + Math.random() * 34.0;
  dustPos[i * 3 + 1] = 0.35 + Math.random() * 2.4;
  dustPos[i * 3 + 2] = 3.8 - Math.random() * 64.0;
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

// V5.0: Lanterna PS1 PURA low-res (SEM MÃO/BRAÇO!) + duplo foco 18.5m + cone volumétrico!
const FLASHLIGHT_BASE_INTENSITY = 9.4;
const FLASHLIGHT_FILL_INTENSITY = 1.5;
const flashlight = new THREE.SpotLight(0xfff1cc, FLASHLIGHT_BASE_INTENSITY, 19.0, Math.PI / 5.2, 0.44, 1.22);
flashlight.position.set(0.18, -0.14, -0.25);
flashlight.target.position.set(0, -0.04, -5.0);
camera.add(flashlight);
camera.add(flashlight.target);

const flashlightFill = new THREE.PointLight(0xffe6b0, FLASHLIGHT_FILL_INTENSITY, 3.8, 1.8);
flashlightFill.position.set(0.20, -0.16, -0.58);
camera.add(flashlightFill);

const handRimLight = new THREE.PointLight(0x8899aa, 0.28, 1.05, 2.0);
handRimLight.position.set(-0.08, 0.08, -0.16);
camera.add(handRimLight);

const playerHandGroup = new THREE.Group();
const torchRig = new THREE.Group();
torchRig.position.set(0.24, -0.22, -0.42);
torchRig.rotation.set(0.03, 0.14, -0.02);
playerHandGroup.add(torchRig);

// Cone volumétrico sutil de poeira iluminada saindo exatamente da lente da lanterna pura PS1
const torchBeamMat = new THREE.MeshBasicMaterial({
  color: 0xffecc0,
  transparent: true,
  opacity: 0.042,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
});
const torchBeamCone = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.42, 2.2, 10, 1, true), torchBeamMat);
torchBeamCone.rotation.x = Math.PI / 2;
torchBeamCone.position.set(0.0, 0.0, -1.26);
torchRig.add(torchBeamCone);

let torchLensMesh = null;
let torchSwitchMesh = null;
let torchSwitchRestZ = 0;
let torchClickKick = 0;
let torchPrevYaw = 0.05;
let torchPrevPitch = -0.05;
let torchSwayX = 0;
let torchSwayY = 0;

gltfLoader.load('./assets/models/prop_lanterna_ps1.glb?v=50', (gltf) => {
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
giantFanPivot.position.set(0, 2.40, -53.42);
scene.add(giantFanPivot);
let giantFanBlades = [];
let foilBladeMesh = null;
let mainDoorLedMesh = null;
let patioGateLedMesh = null;
let breakerLed1Mesh = null;
let breakerLed2Mesh = null;
let keypadLedMesh = null;
let safeLedMesh = null;
let labCardLedMesh = null;
let cftvVcrLedMesh = null;
let subValveLedMesh = null;
let subPowerLedMesh = null;
let subGateLedMesh = null;
let vaultLedMesh = null;
let vaultMasterTapeMesh = null;
let secWallAPanel = null;
let secWallBPanel = null;
let secAResKeyMesh = null;
let secBTape07Mesh = null;
let smBreakerALever = null;
let smBreakerBLever = null;
let smBreakerARestRot = new THREE.Euler();
let smBreakerBRestRot = new THREE.Euler();
let arTapeBoxMesh = null;
let valveWheelMeshes = [];

// Todas as 24 portas hinged do Mega Complexo V5.0 (incluindo Porta Blindada do Cofre Secreto 1998!)
const DOOR_NODE_MAP = {
  Door_Main_Entry_Leaf: 'mainEntry',
  Door_Hall_CorrB_Leaf: 'hallCorrB',
  Door_Hall_WestLink_Leaf: 'hallWest',
  Door_Hall_EastLink_Leaf: 'hallEast',
  Door_Patio_West_Leaf: 'patioWest',
  Door_Vest_Infirm_Leaf: 'vestInfirm',
  Door_Infirm_Daniel_Leaf: 'infirmDaniel',
  Door_Infirm_North_Leaf: 'infirmNorth',
  Door_CB_Daniel_Leaf: 'cbDaniel',
  Door_CB_EastLink_Leaf: 'cbEast',
  Door_CB_Archive_Leaf: 'cbArchive',
  Door_Lab_ArchLink_Leaf: 'labArch',
  Door_Lab_WestCorr_Leaf: 'labWest',
  Door_Arch_CFTV_Leaf: 'archCftv',
  Door_Arch_MachCor_Leaf: 'archMachCor',
  Door_CFTV_Office_Leaf: 'cftvOffice',
  Door_CFTV_Sub_Leaf: 'cftvSub',
  Door_ES_Office_Leaf: 'esOffice',
  Door_Office_North_Leaf: 'officeNorth',
  Door_Sub_North_Leaf: 'subNorth',
  Door_Mach_South_Leaf: 'machSouth',
  Door_Mach_West_Leaf: 'machWest',
  Door_Mach_East_Leaf: 'machEast',
  Door_Secret_Vault_Leaf: 'secretVault',
};
const doorLeaves = {};
const doorTargets = {};
Object.values(DOOR_NODE_MAP).forEach((k) => { doorTargets[k] = 0; });

const anexoPhoneAnchor = new THREE.Group();
anexoPhoneAnchor.position.set(3.25, 0.855, 0.55);
scene.add(anexoPhoneAnchor);

const consolePhoneAnchor = new THREE.Group();
consolePhoneAnchor.position.set(0.45, 1.06, -48.0);
scene.add(consolePhoneAnchor);

gltfLoader.load('./assets/models/complexo_anexo4_completo.glb?v=50', (gltf) => {
  complexModel = gltf.scene;
  makePS1MaterialsInModel(complexModel);
  let fanHubMesh = null;
  complexModel.traverse((o) => {
    if (o.name && o.name.startsWith('SM_FanBlade')) giantFanBlades.push(o);
    if (o.name === 'SM_FanHub') fanHubMesh = o;
    if (o.name === 'A4_FoilBlade') foilBladeMesh = o;
    if (o.name === 'Door_Main_LED') { if (o.material) o.material = o.material.clone(); mainDoorLedMesh = o; }
    if (o.name === 'Patio_Gate_LED') { if (o.material) o.material = o.material.clone(); patioGateLedMesh = o; }
    if (o.name === 'Puz_A4_BreakerLED1') { if (o.material) o.material = o.material.clone(); breakerLed1Mesh = o; }
    if (o.name === 'Puz_A4_BreakerLED2') { if (o.material) o.material = o.material.clone(); breakerLed2Mesh = o; }
    if (o.name === 'Puz_A4_KeypadLED') { if (o.material) o.material = o.material.clone(); keypadLedMesh = o; }
    if (o.name === 'Dan_SafeLED') { if (o.material) o.material = o.material.clone(); safeLedMesh = o; }
    if (o.name === 'Lab_CardLED') { if (o.material) o.material = o.material.clone(); labCardLedMesh = o; }
    if (o.name === 'Puz_AR_TapeBox') arTapeBoxMesh = o;
    if (o.name === 'Puz_CFTV_VCRLED') { if (o.material) o.material = o.material.clone(); cftvVcrLedMesh = o; }
    if (o.name === 'Puz_Off_ValveWheel' || o.name === 'Puz_Off_WheelBar1' || o.name === 'Puz_Off_WheelBar2') {
      valveWheelMeshes.push(o);
    }
    if (o.name === 'Sub_ValveLED') { if (o.material) o.material = o.material.clone(); subValveLedMesh = o; }
    if (o.name === 'Sub_PowerLED') { if (o.material) o.material = o.material.clone(); subPowerLedMesh = o; }
    if (o.name === 'Sub_GateLED') { if (o.material) o.material = o.material.clone(); subGateLedMesh = o; }
    if (o.name === 'Puz_SM_VaultLED') { if (o.material) o.material = o.material.clone(); vaultLedMesh = o; }
    if (o.name === 'Vault_MasterTape') vaultMasterTapeMesh = o;
    if (o.name === 'SecWall_A_Panel') secWallAPanel = o;
    if (o.name === 'SecWall_B_Panel') secWallBPanel = o;
    if (o.name === 'SecA_ResKey') secAResKeyMesh = o;
    if (o.name === 'SecB_Tape07') secBTape07Mesh = o;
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
    if (o.name && DOOR_NODE_MAP[o.name]) {
      doorLeaves[DOOR_NODE_MAP[o.name]] = o;
    }
  });
  scene.add(complexModel);
  scene.updateMatrixWorld(true);
  if (fanHubMesh) giantFanPivot.attach(fanHubMesh);
  giantFanBlades.forEach((b) => giantFanPivot.attach(b));
  syncComplexVisualState();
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
// 7. 71 PONTOS INTERATIVOS V5.0 (8 PASSOS LINEARES + MAPA COLETÁVEL + COFRE SECRETO 1998!)
// ======================================================
const interactables = [];
const worldTargets = {};

function addStoryTrigger(id, label, pos, size, maxDist = 3.4, visibleMesh = null, standPos = null) {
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

// --- 1 & 2. PÁTIO EXTERNO CHUVOSO + GUARITA DA PORTARIA ---
addStoryTrigger('patio_lucas_car', 'SEU CARRO (LUCAS)', [-4.2, 1.0, 10.2], [2.0, 1.4, 4.3], 3.8, null, [-2.4, 10.2]);
addStoryTrigger('patio_daniel_car', 'CARRO DE DANIEL (PISCA-ALERTA)', [5.2, 1.0, 10.2], [2.0, 1.4, 4.3], 3.8, null, [3.5, 10.2]);
addStoryTrigger('patio_street_gate', 'PORTÃO DA RUA (TRAVADO)', [0.0, 1.5, 15.8], [4.0, 2.8, 0.5], 3.6, null, [0.0, 14.4]);

const portariaKeyMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.18, 0.04, 0.08),
  new THREE.MeshStandardMaterial({ color: 0xf2c850, emissive: 0x805a10, roughness: 0.7 })
);
applyPS1Shader(portariaKeyMesh.material);
addStoryTrigger('guarita_key', 'CHAVE DA PORTARIA (BLOCO C)', [-13.85, 0.89, 12.25], [0.42, 0.25, 0.42], 3.4, portariaKeyMesh, [-12.7, 12.25]);
addStoryTrigger('guarita_logbook', 'CADERNO DA PORTARIA (00:15)', [-13.85, 0.89, 13.55], [0.55, 0.35, 0.65], 3.4, null, [-12.7, 13.55]);
addStoryTrigger('hide_guarita_desk', 'ESCONDER SOB BALCÃO DA GUARITA', [-13.7, 0.45, 11.4], [0.75, 0.75, 0.85], 3.2, null, [-12.7, 11.6]);
addStoryTrigger('anexo_exit_door', 'PORTA PRINCIPAL — BLOCO C (TRANCADA)', [0.0, 1.25, 4.0], [1.35, 2.2, 0.4], 3.4, null, [0.0, 5.2]);
addStoryTrigger('door_patio_west', 'PORTA LATERAL — VESTIÁRIO', [-14.0, 1.25, 4.0], [1.3, 2.2, 0.4], 3.4, null, [-14.0, 5.2]);

// --- 3. HALL / ANEXO 4 (10m x 8m — PLANTA 2D COLETÁVEL + CAIXA VERMELHA + QUADRO 2 FUSÍVEIS!) ---
const hallMapMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.46, 0.03, 0.36),
  new THREE.MeshStandardMaterial({ color: 0xe6d6a8, emissive: 0x3b3018, roughness: 0.9 })
);
hallMapMesh.rotation.y = -0.18;
applyPS1Shader(hallMapMesh.material);
addStoryTrigger('hall_map_blueprint', 'PLANTA DO BLOCO C (MAPA 2D)', [2.85, 0.87, -0.05], [0.55, 0.25, 0.45], 3.4, hallMapMesh, [1.25, -0.05]);

const anexoNotebook = new THREE.Mesh(
  new THREE.BoxGeometry(0.42, 0.06, 0.48),
  new THREE.MeshBasicMaterial({ map: texNote })
);
anexoNotebook.rotation.y = 0.28;
addStoryTrigger('anexo_notebook', 'LIVRO DE OCORRÊNCIAS (DANIEL)', [2.55, 0.88, 0.28], [0.50, 0.30, 0.50], 3.4, anexoNotebook, [1.25, 0.28]);

const texDanielBadge = loadPS1Tex('./assets/textures_ps1/portrait_daniel.png');
const danielDeskBadge = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.025, 0.22),
  new THREE.MeshBasicMaterial({ map: texDanielBadge })
);
danielDeskBadge.rotation.y = -0.22;
addStoryTrigger('anexo_badge', 'CRACHÁ DE DANIEL NA MESA', [2.15, 0.87, 0.65], [0.36, 0.20, 0.36], 3.4, danielDeskBadge, [1.25, 0.65]);

addStoryTrigger('anexo_rod', 'HASTE METÁLICA VIBRANDO (DIAPASÃO)', [3.65, 1.15, 0.40], [0.46, 0.72, 0.46], 3.5, null, [3.65, -0.75]);
addStoryTrigger('anexo_phone', 'TELEFONE FIXO DO ANEXO 4', [3.25, 0.96, 0.55], [0.42, 0.32, 0.42], 3.4, null, [3.25, 1.55]);
addStoryTrigger('anexo_toolbox', 'CAIXA DE FERRAMENTAS VERMELHA', [-3.70, 1.02, -2.50], [0.70, 0.46, 0.48], 3.4, null, [-3.70, -1.35]);
addStoryTrigger('anexo_breaker', 'QUADRO ELÉTRICO (0/2 FUSÍVEIS)', [-1.80, 1.48, -3.86], [0.82, 0.96, 0.48], 3.4, null, [-1.80, -2.75]);
addStoryTrigger('anexo_keypad', 'TECLADO ELETRÔNICO (CORREDOR B)', [1.15, 1.38, -3.88], [0.52, 0.60, 0.48], 3.4, null, [1.15, -2.75]);
addStoryTrigger('anexo_locked_door', 'PORTA DO CORREDOR B (TRANCADA)', [0.0, 1.25, -4.0], [1.3, 2.2, 0.42], 3.4, null, [0.0, -2.85]);
addStoryTrigger('door_hall_west', 'PORTA ALA OESTE (VESTIÁRIO)', [-5.0, 1.25, 0.0], [0.42, 2.2, 1.3], 3.4, null, [-3.9, 0.0]);
addStoryTrigger('door_hall_east', 'PORTA ALA LESTE (OFICINA)', [5.0, 1.25, 0.0], [0.42, 2.2, 1.3], 3.4, null, [4.25, 0.0]);
addStoryTrigger('hide_a4_desk', 'ESCONDER DEBAIXO DA MESA', [2.8, 0.40, 0.40], [0.90, 0.55, 0.85], 3.4, null, [1.25, 0.40]);
addStoryTrigger('anexo_lamp', 'ABAJUR DA MESA', [2.25, 1.15, 0.75], [0.30, 0.40, 0.30], 3.2, null, [1.25, 0.75]);

// --- 4 & 5. VESTIÁRIO OESTE (FUSÍVEL #2!) + ENFERMARIA (FRAGMENTO I: 18!) ---
const fuse2Mesh = new THREE.Mesh(
  new THREE.CylinderGeometry(0.045, 0.045, 0.20, 8),
  new THREE.MeshStandardMaterial({ color: 0xf2c24c, emissive: 0x8a5c12, roughness: 0.7 })
);
fuse2Mesh.rotation.x = Math.PI / 2;
applyPS1Shader(fuse2Mesh.material);
addStoryTrigger('vest_fuse2', 'FUSÍVEL #2 30A (ARMÁRIO VESTIÁRIO)', [-10.80, 1.15, -2.80], [0.55, 0.55, 0.75], 3.4, fuse2Mesh, [-11.8, -2.80]);
addStoryTrigger('vest_note', 'BILHETE NO ARMÁRIO DO VESTIÁRIO', [-10.42, 1.20, -1.60], [0.55, 0.75, 0.90], 3.4, null, [-11.8, -1.60]);
addStoryTrigger('hide_vest_stall', 'ESCONDER NA CABINE DO VESTIÁRIO', [-16.6, 1.15, -1.0], [0.95, 1.9, 1.1], 3.4, null, [-15.4, -1.0]);
addStoryTrigger('door_vest_infirm', 'PORTA VESTIÁRIO ↔ ENFERMARIA', [-14.0, 1.25, -11.0], [1.3, 2.2, 0.42], 3.4, null, [-14.0, -9.8]);
addStoryTrigger('infirm_report', 'LAUDO CLÍNICO 1998 (ENFERMARIA)', [-11.4, 0.88, -17.6], [0.85, 0.45, 0.75], 3.4, null, [-11.4, -16.4]);
addStoryTrigger('hide_infirm_bed', 'ESCONDER SOB A MACA (ENFERMARIA)', [-16.6, 0.35, -13.0], [1.4, 0.6, 0.9], 3.4, null, [-14.8, -13.0]);
addStoryTrigger('door_infirm_daniel', 'PORTA ENFERMARIA ↔ SALA DE DANIEL', [-10.0, 1.25, -15.0], [0.42, 2.2, 1.3], 3.4, null, [-11.2, -15.0]);
addStoryTrigger('door_infirm_north', 'PORTA CORREDOR OESTE (AUDIOMETRIA)', [-14.0, 1.25, -19.0], [1.3, 2.2, 0.42], 3.4, null, [-14.0, -17.8]);

// --- 6 & 7. CORREDOR CENTRAL B (20m) & SALA DE DANIEL ---
addStoryTrigger('corridor_sign', 'PLACA DO SETOR ACÚSTICO', [1.42, 1.55, -8.0], [0.38, 0.65, 0.85], 3.4, null, [0.2, -8.0]);
addStoryTrigger('door_cb_daniel', 'PORTA SALA DE DANIEL', [-1.6, 1.25, -15.0], [0.42, 2.2, 1.3], 3.4, null, [-0.4, -15.0]);
addStoryTrigger('door_cb_east', 'PORTA CORREDOR LESTE (OFICINA)', [1.6, 1.25, -15.0], [0.42, 2.2, 1.3], 3.4, null, [0.4, -15.0]);
addStoryTrigger('archive_door_lock', 'PORTA DO ARQUIVO (CARTÃO MAGNÉTICO)', [0.0, 1.25, -24.0], [1.3, 2.2, 0.45], 3.4, null, [0.0, -22.8]);

const danielPage = new THREE.Mesh(
  new THREE.BoxGeometry(0.34, 0.025, 0.42),
  new THREE.MeshBasicMaterial({ map: texNote })
);
danielPage.rotation.y = -0.22;
addStoryTrigger('daniel_note', 'PÁGINA ARRANCADA DE DANIEL', [-7.65, 0.85, -17.80], [0.48, 0.25, 0.48], 3.4, danielPage, [-7.65, -16.5]);
addStoryTrigger('daniel_radio', 'RÁDIO ANALÓGICO DE DANIEL', [-6.60, 0.96, -17.85], [0.55, 0.36, 0.42], 3.4, null, [-6.60, -16.5]);
addStoryTrigger('daniel_board', 'PÔSTER ACÚSTICO NA PAREDE', [-7.20, 1.65, -18.88], [1.05, 0.82, 0.35], 3.6, null, [-7.20, -16.5]);
addStoryTrigger('daniel_locker', 'ARMÁRIO DE VESTIÁRIO (DANIEL)', [-4.10, 1.15, -12.10], [0.78, 2.0, 1.25], 3.4, null, [-5.25, -12.10]);
addStoryTrigger('daniel_safe', 'COFRE DE CARTÃO (SENHA 3 DÍGITOS)', [-4.40, 1.42, -18.75], [0.68, 0.72, 0.48], 3.4, null, [-4.40, -17.45]);
addStoryTrigger('daniel_fridge', 'FRIGOBAR / CANECA DE CAFÉ MORNA', [-9.40, 1.0, -17.90], [0.75, 1.35, 0.75], 3.4, null, [-8.55, -16.65]);

// --- 8. CABINE DE AUDIOMETRIA 1998 (REVALIDAR CARTÃO + FRAGMENTO II: 98!) ---
addStoryTrigger('lab_card_terminal', 'TERMINAL DE VALIDAÇÃO DE CARTÃO', [-16.20, 1.06, -30.0], [0.68, 0.56, 0.56], 3.4, null, [-16.20, -28.6]);
addStoryTrigger('lab_audio_report', 'RELATÓRIO DE AUDIOMETRIA (1998)', [-15.20, 0.90, -30.0], [0.65, 0.42, 0.55], 3.4, null, [-15.20, -28.6]);
addStoryTrigger('lab_decoy_btn', 'BOTÃO DE PULSO ACÚSTICO (ISCA)', [-14.20, 0.90, -30.0], [0.46, 0.36, 0.46], 3.4, null, [-14.20, -28.6]);
addStoryTrigger('door_lab_arch', 'PORTA LABORATÓRIO ↔ ARQUIVO', [-9.0, 1.25, -30.5], [0.42, 2.2, 1.3], 3.4, null, [-10.2, -30.5]);
addStoryTrigger('door_lab_west', 'PORTA CORREDOR TÉCNICO NORTE-OESTE', [-14.0, 1.25, -35.0], [1.3, 2.2, 0.42], 3.4, null, [-14.0, -33.8]);

// --- 9. ARQUIVO ANALÓGICO 1998 (FITA VHS #04 + DOSSIÊ FRAGMENTO III: 48!) ---
addStoryTrigger('archive_vhs_box', 'FITA VHS #04 — SIGILOSO (MESA)', [0.35, 0.90, -29.10], [0.55, 0.32, 0.45], 3.5, null, [0.35, -27.7]);
addStoryTrigger('archive_dossier', 'DOSSIÊ CONFIDENCIAL 1998-B (ESTANTE)', [-3.20, 1.25, -26.0], [1.2, 0.95, 0.95], 3.5, null, [-3.20, -27.2]);
addStoryTrigger('hide_ar_shelf', 'ESCONDER ATRÁS DAS ESTANTES', [-3.20, 0.95, -32.6], [1.0, 1.4, 0.8], 3.4, null, [-3.20, -33.1]);
addStoryTrigger('door_arch_cftv', 'PORTA ARQUIVO ↔ SALA CFTV', [5.5, 1.25, -29.0], [0.42, 2.2, 1.3], 3.4, null, [4.3, -29.0]);
addStoryTrigger('archive_mach_door', 'PORTA CORREDOR MÁQUINAS (PRESSURIZADA)', [0.0, 1.25, -34.0], [1.3, 2.2, 0.45], 3.4, null, [0.0, -32.8]);

// --- 10. SALA DE MONITORAMENTO CFTV (ASSISTIR VHS #04!) ---
addStoryTrigger('cftv_vcr', 'VIDEOCASSETE / MONITORES CFTV', [15.45, 0.98, -29.0], [0.85, 0.65, 1.1], 3.5, null, [14.0, -29.0]);
addStoryTrigger('door_cftv_office', 'PORTA CFTV ↔ OFICINA LESTE', [13.0, 1.25, -25.0], [1.3, 2.2, 0.42], 3.4, null, [13.0, -26.2]);
addStoryTrigger('door_cftv_sub', 'PORTA CFTV ↔ SUBESTAÇÃO (TRANCADA)', [13.0, 1.25, -33.0], [1.3, 2.2, 0.42], 3.4, null, [13.0, -31.8]);

// --- 11. OFICINA DE MANUTENÇÃO LESTE (VOLANTE DA VÁLVULA + CHAVE DO CARRO!) ---
addStoryTrigger('office_valve_wheel', 'VOLANTE / MANIVELA DA VÁLVULA', [16.1, 0.96, -16.0], [0.65, 0.35, 0.65], 3.5, null, [14.6, -16.0]);
addStoryTrigger('office_toolbox', 'CAIXA DE FERRAMENTAS (OFICINA)', [16.1, 1.02, -13.6], [0.65, 0.42, 0.48], 3.5, null, [14.6, -13.6]);

const carKeyMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.14, 0.20, 0.05),
  new THREE.MeshStandardMaterial({ color: 0xe6be56, emissive: 0x6b4c10, roughness: 0.85 })
);
applyPS1Shader(carKeyMesh.material);
addStoryTrigger('serv_patio_key', 'CHAVE DO CARRO DE DANIEL (QUADRO)', [10.5, 1.48, -11.20], [0.55, 0.55, 0.35], 3.4, carKeyMesh, [11.9, -12.0]);
addStoryTrigger('door_es_office', 'PORTA CORREDOR SUL-LESTE ↔ OFICINA', [13.0, 1.25, -11.0], [1.3, 2.2, 0.42], 3.4, null, [13.0, -12.2]);
addStoryTrigger('door_office_north', 'PORTA OFICINA ↔ CORREDOR CFTV', [13.0, 1.25, -19.0], [1.3, 2.2, 0.42], 3.4, null, [13.0, -17.8]);

// --- 12. SUBESTAÇÃO ELÉTRICA (VÁLVULA DE PRESSÃO + CHAVE GERAL + RELÉ PORTÃO!) ---
addStoryTrigger('sub_pressure_valve', 'VÁLVULA DE PRESSÃO (SEM VOLANTE)', [9.35, 1.32, -40.0], [0.55, 0.72, 0.68], 3.5, null, [10.65, -40.0]);
addStoryTrigger('sub_power_switch', 'CHAVE GERAL DE LUZ (CORREDOR B)', [16.82, 1.48, -38.4], [0.45, 0.92, 0.80], 3.4, null, [15.75, -38.4]);
addStoryTrigger('serv_gate_relay', 'RELÉ DO PORTÃO DO PÁTIO (TRAVADO)', [16.82, 1.48, -41.6], [0.45, 0.85, 0.75], 3.4, null, [15.75, -41.6]);
addStoryTrigger('hide_sub_locker', 'ESCONDER NO ARMÁRIO DA SUBESTAÇÃO', [9.42, 1.15, -43.2], [0.75, 2.0, 1.1], 3.4, null, [10.6, -43.2]);
addStoryTrigger('door_sub_north', 'PORTA SUBESTAÇÃO ↔ NORTE-LESTE', [13.0, 1.25, -44.0], [1.3, 2.2, 0.42], 3.4, null, [13.0, -42.8]);

// --- 13 & 14. SALA DAS MÁQUINAS (3 ENTRADAS + DISJUNTORES A & B + CONSOLE + PORTA DO COFRE!) ---
addStoryTrigger('door_mach_south', 'PORTA BLINDADA SUL — MÁQUINAS', [0.0, 1.25, -42.0], [1.4, 2.3, 0.45], 3.4, null, [0.0, -40.8]);
addStoryTrigger('door_mach_west', 'PORTA BLINDADA OESTE — MÁQUINAS', [-7.0, 1.25, -48.0], [0.45, 2.2, 1.3], 3.4, null, [-8.2, -48.0]);
addStoryTrigger('door_mach_east', 'PORTA BLINDADA LESTE — MÁQUINAS', [7.0, 1.25, -48.0], [0.45, 2.2, 1.3], 3.4, null, [8.2, -48.0]);
addStoryTrigger('sm_breaker_a', 'DISJUNTOR DE FASE A (OESTE)', [-6.64, 1.55, -51.0], [0.68, 1.05, 0.92], 3.6, null, [-5.4, -51.0]);
addStoryTrigger('sm_breaker_b', 'DISJUNTOR DE FASE B (LESTE)', [6.64, 1.55, -51.0], [0.68, 1.05, 0.92], 3.6, null, [5.4, -51.0]);
addStoryTrigger('final_console', 'CONSOLE DA TURBINA / CELULAR', [0.0, 1.15, -48.0], [2.4, 0.9, 1.2], 3.8, null, [0.0, -46.4]);
addStoryTrigger('sm_turbine', 'TURBINA GIGANTE DE 18.98 Hz', [0.0, 2.20, -53.3], [3.6, 3.0, 0.9], 4.2, null, [0.0, -51.5]);

// --- 15. SALA SECRETA: COFRE ACÚSTICO 1998 ("SALA ZERO") ATRÁS DA SALA DAS MÁQUINAS! ---
addStoryTrigger('vault_keypad', 'COFRE SECRETO 1998 (CIFRA 6 DÍGITOS)', [4.75, 1.38, -53.85], [1.65, 2.1, 0.55], 3.6, null, [4.2, -52.4]);
addStoryTrigger('vault_master_tape', 'FITA MATRIZ ZERO & OSCILADOR 1998', [0.5, 1.22, -58.5], [1.55, 0.95, 1.55], 3.6, null, [0.5, -56.9]);
addStoryTrigger('vault_daniel_bag', 'MOCHILA E RELÓGIO DE DANIEL (01:48)', [-0.85, 1.06, -61.4], [0.75, 0.65, 0.65], 3.4, null, [-0.85, -60.1]);
addStoryTrigger('vault_monitor', 'TERMINAL PANORÂMICO — PROJETO COVENTRY', [0.5, 1.10, -61.5], [0.90, 0.72, 0.65], 3.4, null, [0.5, -60.1]);

// --- 16 & 17. PUZZLE OCULTO DE 5 PASSOS & 2 CÂMARAS SECRETAS CAMUFLADAS NA PAREDE (SEM PORTA VISÍVEL!) ---
addStoryTrigger('sec_step2_sink', 'REGISTRO OCULTO DAS PIAS (VESTIÁRIO)', [-10.42, 0.90, 2.30], [0.72, 0.55, 1.60], 3.4, null, [-11.6, 2.30]);
addStoryTrigger('sec_step3_medcab', 'ARMÁRIO DE REMÉDIOS (ENFERMARIA)', [-10.45, 1.35, -12.60], [0.65, 1.85, 1.55], 3.4, null, [-11.6, -12.60]);
addStoryTrigger('sec_step4_chair', 'CADEIRA DE TESTES (CÂMARA ISOLADA)', [-15.40, 0.72, -32.80], [0.75, 1.05, 0.75], 3.4, null, [-14.2, -32.80]);
addStoryTrigger('sec_cam1_mural', 'MURAL DOS 6 VIGIAS APAGADOS (1995-1998)', [-5.80, 1.62, -6.50], [0.35, 1.25, 1.90], 3.5, null, [-3.90, -6.50]);
addStoryTrigger('sec_cam1_key', 'PINO DE RESSONÂNCIA ESTRUTURAL', [-5.05, 0.90, -7.00], [0.52, 0.36, 0.52], 3.5, null, [-3.90, -7.00]);
addStoryTrigger('sec_step5_rack', 'RACK DE SERVIDORES OCULTO (CFTV)', [10.20, 1.25, -32.20], [0.95, 2.15, 1.25], 3.5, null, [11.5, -32.20]);
addStoryTrigger('sec_cam2_truth', 'MONITOR & FITA "LUCAS — TURNO #07"', [5.10, 1.05, -19.00], [0.95, 0.85, 2.10], 3.5, null, [3.95, -19.00]);

const HIDE_SPOTS = {
  hide_guarita_desk: {
    id: 'hide_guarita_desk',
    label: 'BALCÃO DA GUARITA (PÁTIO)',
    camPos: [-13.5, 0.56, 11.7],
    baseYaw: -Math.PI / 2,
    exitPos: [-12.7, 11.6],
  },
  hide_a4_desk: {
    id: 'hide_a4_desk',
    label: 'DEBAIXO DA MESA (HALL)',
    camPos: [2.6, 0.54, 0.4],
    baseYaw: Math.PI / 2,
    exitPos: [1.25, 0.40],
  },
  hide_vest_stall: {
    id: 'hide_vest_stall',
    label: 'CABINE DO VESTIÁRIO',
    camPos: [-17.0, 1.18, -1.0],
    baseYaw: -Math.PI / 2,
    exitPos: [-15.4, -1.0],
  },
  hide_infirm_bed: {
    id: 'hide_infirm_bed',
    label: 'DEBAIXO DA MACA (ENFERMARIA)',
    camPos: [-16.4, 0.46, -13.0],
    baseYaw: -Math.PI / 2,
    exitPos: [-14.8, -13.0],
  },
  daniel_locker: {
    id: 'daniel_locker',
    label: 'ARMÁRIO DE DANIEL',
    camPos: [-4.25, 1.38, -12.1],
    baseYaw: Math.PI / 2,
    exitPos: [-5.25, -12.1],
  },
  hide_ar_shelf: {
    id: 'hide_ar_shelf',
    label: 'ESTANTES DO ARQUIVO',
    camPos: [-3.2, 0.96, -32.8],
    baseYaw: 0.0,
    exitPos: [-3.2, -33.1],
  },
  hide_sub_locker: {
    id: 'hide_sub_locker',
    label: 'ARMÁRIO DA SUBESTAÇÃO',
    camPos: [9.55, 1.38, -43.2],
    baseYaw: -Math.PI / 2,
    exitPos: [10.6, -43.2],
  },
};

// ======================================================
// 8. A PRESENÇA (CORPO 3D + ROSTO 2D QUE TROCA DE EXPRESSÃO!)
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
// 9. COLISÃO LIMPA V5.0 — 15 SALAS + 12 CORREDORES + COFRE SECRETO 1998!
// ======================================================
function isInVentDuct(_x, _z) {
  return false;
}

function isWalkable(x, z, _crouched = state.crouched) {
  const p = state.puzzles;

  // 1 & 2) Pátio Externo + Guarita da Portaria
  if (x >= -15.65 && x <= 11.65 && z >= 4.35 && z <= 15.65) {
    if (x > -5.25 && x < -3.15 && z > 7.90 && z < 12.50) return false; // LucasCar
    if (x > 4.15 && x < 6.25 && z > 7.90 && z < 12.50) return false;   // DanielCar
    if (x > -1.35 && x < -0.65 && z > 11.15 && z < 11.85) return false; // Poste A
    if (x > 8.85 && x < 9.55 && z > 6.85 && z < 7.55) return false;     // Poste B
    // Guarita (interior acessível pelo vão Leste aberto em Z=[12.4..13.4])
    if (x < -10.35 && z > 10.35 && z < 15.45) {
      if (x >= -13.45 && x <= -10.85 && z >= 10.90 && z <= 14.90) return true;
      if (x >= -11.05 && x <= -10.25 && z >= 12.40 && z <= 13.40) return true;
      return false;
    }
    return true;
  }

  // Vão Porta Principal Pátio <-> Hall
  if (p.mainDoorOpen && Math.abs(x) <= 0.50 && z >= 3.55 && z <= 4.45) return true;

  // 3) Hall / Anexo 4 (10m x 8m)
  if (x >= -4.65 && x <= 4.65 && z >= -3.65 && z <= 3.65) {
    if (x > 1.60 && x < 4.00 && z > -0.30 && z < 1.10) return false;  // A4_Desk
    if (x < -2.65 && z > -3.10 && z < -1.90) return false;            // A4_ToolBench
    if (x < -2.35 && z > 2.25) return false;                          // Hall_Sofa
    if (x > 3.95 && z < -1.85) return false;                          // Hall_Cabinet
    return true;
  }

  // Corredor Sul-Oeste (Hall <-> Vestiário)
  if (p.hallWestOpen && x >= -5.45 && x <= -4.55 && Math.abs(z) <= 0.50) return true;
  if (x >= -9.65 && x <= -5.25 && z >= -1.05 && z <= 1.05) return true;
  if (x >= -10.45 && x <= -9.55 && Math.abs(z) <= 0.50) return true; // Vão aberto pro Vestiário

  // Porta Lateral Pátio <-> Vestiário
  if (p.patioWestOpen && x >= -14.50 && x <= -13.50 && z >= 3.55 && z <= 4.45) return true;

  // 4) Vestiário & Banheiros (8m x 9m)
  if (x >= -17.65 && x <= -10.35 && z >= -4.65 && z <= 3.65) {
    if (x < -16.05 && z > -4.20 && z < 2.20) return false; // Cabines
    if (x > -10.90 && z > 0.80 && z < 3.80) return false;  // Pias
    if (x > -10.90 && z > -4.60 && z < -1.00) return false; // Armários
    if (x > -14.00 && x < -13.20 && z > 0.05 && z < 3.15) return false;   // Banco 1
    if (x > -14.00 && x < -13.20 && z > -3.75 && z < -0.65) return false; // Banco 2
    return true;
  }

  // Corredor Oeste-Médio (Vestiário <-> Enfermaria)
  if (x >= -15.05 && x <= -12.95 && z >= -10.65 && z <= -4.55) return true;
  if (p.vestInfirmOpen && x >= -14.50 && x <= -13.50 && z >= -11.45 && z <= -10.55) return true;

  // 5) Enfermaria (8m x 8m)
  if (x >= -17.65 && x <= -10.35 && z >= -18.65 && z <= -11.35) {
    if (x < -15.35 && z > -13.65 && z < -12.35) return false; // Maca Sul
    if (x < -15.35 && z > -17.65 && z < -16.35) return false; // Maca Norte
    if (x < -15.15 && z > -15.25 && z < -14.75) return false; // Cortina
    if (x > -12.40 && x < -10.40 && z < -16.95) return false; // Mesa Médica
    if (x > -10.95 && z > -13.60 && z < -11.60) return false; // Armário Remédios
    return true;
  }

  // Porta Enfermaria <-> Sala de Daniel
  if (p.infirmDanielOpen && x >= -10.45 && x <= -9.55 && z >= -15.50 && z <= -14.50) return true;

  // Porta Hall <-> Corredor Central B
  if (p.corridorUnlocked && Math.abs(x) <= 0.50 && z >= -4.45 && z <= -3.55) return true;

  // 6) Corredor Central B (20m comprido!)
  if (x >= -1.20 && x <= 1.20 && z >= -23.65 && z <= -4.35) return true;

  // 16) CÂMARA OCULTA I (Parede Falsa Oeste no Corredor B em Z=-6.4 — SEM PORTA VISÍVEL!)
  if (p.secWallAOpen && x >= -2.05 && x <= -1.15 && z >= -6.95 && z <= -5.85) return true;
  if (x >= -5.65 && x <= -1.95 && z >= -8.05 && z <= -4.95) {
    if (x < -4.35 && z > -7.85 && z < -5.15) return false; // SecA_Desk
    if (x > -2.95 && x < -1.85 && z < -7.15) return false; // SecA_Files
    return true;
  }

  // 17) CÂMARA OCULTA II (Parede Falsa Leste no Corredor B em Z=-18.6 — SEM PORTA VISÍVEL!)
  if (p.secWallBOpen && x >= 1.15 && x <= 2.05 && z >= -19.15 && z <= -18.05) return true;
  if (x >= 1.95 && x <= 5.85 && z >= -20.65 && z <= -17.35) {
    if (x > 4.40 && z > -20.55 && z < -17.45) return false; // SecB_Desk
    if (x > 2.65 && x < 4.55 && z < -19.95) return false;  // SecB_Cab
    return true;
  }

  // Porta Corredor B <-> LinkDan <-> Sala de Daniel
  if (p.cbDanielOpen && x >= -2.05 && x <= -1.15 && z >= -15.50 && z <= -14.50) return true;
  if (x >= -4.05 && x <= -1.55 && z >= -16.05 && z <= -13.95) return true;

  // 7) Sala de Descanso de Daniel (6.4m x 8m)
  if (x >= -9.65 && x <= -3.95 && z >= -18.65 && z <= -11.35) {
    if (x > -8.50 && x < -5.90 && z < -17.10) return false; // Mesa
    if (x > -9.65 && x < -7.15 && z > -12.70) return false; // Beliche
    if (x < -8.85 && z < -17.35) return false;              // Frigobar
    if (x > -4.65 && z > -12.90) return false;              // Armário
    return true;
  }

  // Corredor Oeste-Norte (Enfermaria <-> Cabine Audiometria)
  if (p.infirmNorthOpen && x >= -14.50 && x <= -13.50 && z >= -19.45 && z <= -18.55) return true;
  if (x >= -15.05 && x <= -12.95 && z >= -26.45 && z <= -19.35) return true;

  // 8) Cabine de Audiometria 1998 (9m x 9m)
  if (x >= -17.65 && x <= -9.35 && z >= -34.65 && z <= -26.35) {
    if (x < -12.25 && z > -31.15 && z < -29.35) return false; // Vidro + Console
    if (x > -15.85 && x < -14.95 && z > -33.25 && z < -32.35) return false; // Cadeira Teste
    if (x < -16.85 && z > -29.90 && z < -26.85) return false; // Racks
    return true;
  }

  // Corredor Lab <-> Arquivo
  if (p.labArchOpen && x >= -9.45 && x <= -8.55 && z >= -31.00 && z <= -30.00) return true;
  if (x >= -9.05 && x <= -5.05 && z >= -31.55 && z <= -29.45) return true;

  // Porta Corredor B <-> Arquivo
  if (p.archiveUnlocked && Math.abs(x) <= 0.50 && z >= -24.45 && z <= -23.55) return true;

  // 9) Arquivo Analógico 1998 (11m x 10m)
  if (x >= -5.15 && x <= 5.15 && z >= -33.65 && z <= -24.35) {
    if (x > -4.55 && x < -1.85 && z > -26.60 && z < -25.40) return false;
    if (x > 1.85 && x < 4.55 && z > -26.60 && z < -25.40) return false;
    if (x > -4.55 && x < -1.85 && z > -32.40 && z < -31.20) return false;
    if (x > 1.85 && x < 4.55 && z > -32.40 && z < -31.20) return false;
    if (x > -1.20 && x < 1.20 && z > -29.75 && z < -28.25) return false; // Mesa Central
    if (x < -3.95 && z > -25.65) return false;                           // Caixas Canto
    return true;
  }

  // Corredor Arquivo <-> Sala CFTV
  if (p.archCftvOpen && x >= 5.05 && x <= 5.95 && z >= -29.50 && z <= -28.50) return true;
  if (x >= 5.45 && x <= 9.45 && z >= -30.05 && z <= -27.95) return true;

  // 10) Sala de Monitoramento CFTV (8m x 8m)
  if (x >= 9.35 && x <= 16.65 && z >= -32.65 && z <= -25.35) {
    if (x > 14.80 && z > -31.40 && z < -26.60) return false; // Bancada Monitores
    if (x < 10.85 && (z < -31.40 || z > -26.60)) return false; // Racks
    return true;
  }

  // Ala Leste Sul: LinkSE + LinkES + LinkCE + Oficina + LinkOC
  if (p.hallEastOpen && x >= 4.55 && x <= 5.45 && Math.abs(z) <= 0.50) return true;
  if (x >= 5.35 && x <= 14.05 && z >= -1.05 && z <= 1.05) return true;    // LinkSE
  if (x >= 11.95 && x <= 14.05 && z >= -10.65 && z <= -0.95) return true; // LinkES
  if (p.esOfficeOpen && x >= 12.50 && x <= 13.50 && z >= -11.45 && z <= -10.55) return true;
  if (p.cbEastOpen && x >= 1.15 && x <= 2.05 && z >= -15.50 && z <= -14.50) return true;
  if (x >= 1.95 && x <= 9.45 && z >= -16.05 && z <= -13.95) return true;  // LinkCE

  // 11) Oficina de Manutenção (8m x 8m)
  if (x >= 9.35 && x <= 16.65 && z >= -18.65 && z <= -11.35) {
    if (x > 15.30 && z > -17.30 && z < -12.70) return false; // Bancada Leste
    if (x > 14.05 && z < -17.80) return false;               // Prateleira Norte
    if (Math.hypot(x - 10.2, z + 12.2) < 0.56) return false;
    if (Math.hypot(x - 11.1, z + 12.2) < 0.56) return false;
    if (Math.hypot(x - 10.2, z + 17.8) < 0.56) return false;
    return true;
  }

  // Corredor Oficina <-> CFTV
  if (p.officeNorthOpen && x >= 12.50 && x <= 13.50 && z >= -19.45 && z <= -18.55) return true;
  if (x >= 11.95 && x <= 14.05 && z >= -24.65 && z <= -19.35) return true;
  if (p.cftvOfficeOpen && x >= 12.50 && x <= 13.50 && z >= -25.45 && z <= -24.55) return true;

  // Corredor CFTV <-> Subestação
  if (p.cftvSubOpen && x >= 12.50 && x <= 13.50 && z >= -33.45 && z <= -32.55) return true;
  if (x >= 11.95 && x <= 14.05 && z >= -36.45 && z <= -33.35) return true;

  // 12) Subestação Elétrica (8m x 8m)
  if (x >= 9.35 && x <= 16.65 && z >= -43.65 && z <= -36.35) {
    if (Math.abs(x - 11.1) < 0.72 && Math.abs(z + 38.3) < 0.72) return false;
    if (Math.abs(x - 14.9) < 0.72 && Math.abs(z + 38.3) < 0.72) return false;
    if (Math.abs(x - 11.1) < 0.72 && Math.abs(z + 41.7) < 0.72) return false;
    if (Math.abs(x - 14.9) < 0.72 && Math.abs(z + 41.7) < 0.72) return false;
    if (x < 9.95 && z < -42.45) return false; // Armário esconderijo
    return true;
  }

  // 13) 3 Corredores de Acesso à Sala das Máquinas
  // Central
  if (p.archMachCorOpen && Math.abs(x) <= 0.50 && z >= -34.45 && z <= -33.55) return true;
  if (x >= -1.20 && x <= 1.20 && z >= -41.65 && z <= -34.35) return true;
  if (p.machSouthOpen && Math.abs(x) <= 0.55 && z >= -42.45 && z <= -41.55) return true;
  // Norte-Oeste
  if (p.labWestOpen && x >= -14.50 && x <= -13.50 && z >= -35.45 && z <= -34.55) return true;
  if (x >= -15.05 && x <= -12.95 && z >= -49.05 && z <= -35.35) return true;
  if (x >= -13.05 && x <= -7.35 && z >= -49.05 && z <= -46.95) return true;
  if (p.machWestOpen && x >= -7.45 && x <= -6.55 && z >= -48.50 && z <= -47.50) return true;
  // Norte-Leste
  if (p.subNorthOpen && x >= 12.50 && x <= 13.50 && z >= -44.45 && z <= -43.55) return true;
  if (x >= 11.95 && x <= 14.05 && z >= -49.05 && z <= -44.35) return true;
  if (x >= 7.35 && x <= 12.05 && z >= -49.05 && z <= -46.95) return true;
  if (p.machEastOpen && x >= 6.55 && x <= 7.45 && z >= -48.50 && z <= -47.50) return true;

  // 14) Sala das Máquinas (14m x 12m)
  if (x >= -6.60 && x <= 6.60 && z >= -53.10 && z <= -42.35) {
    if (Math.abs(x) < 1.45 && z > -48.85 && z < -47.15) return false; // Console Central
    if (Math.hypot(Math.abs(x) - 4.4, z + 45.2) < 0.52) return false;
    if (Math.hypot(Math.abs(x) - 4.4, z + 51.2) < 0.52) return false;
    return true;
  }

  // 15) SALA SECRETA: COFRE ACÚSTICO 1998 ("SALA ZERO") ATRÁS DA SALA DAS MÁQUINAS!
  if (p.vaultUnlocked && x >= 3.65 && x <= 4.75 && z >= -54.45 && z <= -53.05) return true;
  if (x >= -4.15 && x <= 5.25 && z >= -62.15 && z <= -54.35) {
    if (x > -0.45 && x < 1.45 && z > -59.55 && z < -57.65) return false; // Pedestal Oscilador
    if (x < -3.15) return false;                                         // Estantes Oeste
    if (x > -1.45 && x < 2.45 && z < -60.90) return false;               // Mesa Norte
    if (x > 4.45 && z < -57.35 && z > -60.65) return false;              // Cofre Leste
    return true;
  }

  return false;
}

function getRoomLabel(z, x) {
  if (z < -54.0) return 'COFRE SECRETO 1998';
  if (z > 4.0) {
    if (x < -10.5 && z > 10.5 && z < 15.3) return 'GUARITA DO PÁTIO';
    return 'PÁTIO EXTERNO';
  }
  if (z >= -4.0 && z <= 4.0 && x >= -5.0 && x <= 5.0) return 'HALL / ANEXO 4';
  if (x < -10.0 && z >= -5.0 && z <= 4.0) return 'VESTIÁRIO OESTE';
  if (x < -10.0 && z >= -19.0 && z <= -11.0) return 'ENFERMARIA';
  if (x < -9.0 && z >= -35.0 && z <= -26.0) return 'CABINE AUDIOMETRIA';
  if (x >= -10.0 && x <= -3.6 && z >= -19.0 && z <= -11.0) return 'SALA DE DANIEL';
  if (x >= -1.6 && x <= 1.6 && z >= -24.0 && z < -4.0) return 'CORREDOR CENTRAL B';
  if (x >= -6.0 && x < -1.6 && z >= -8.4 && z <= -4.6) return 'CÂMARA OCULTA I';
  if (x > 1.6 && x <= 6.2 && z >= -21.0 && z <= -17.0) return 'CÂMARA OCULTA II';
  if (x >= -5.5 && x <= 5.5 && z >= -34.0 && z < -24.0) return 'ARQUIVO 1998';
  if (x >= 9.0 && z >= -19.0 && z <= -11.0) return 'OFICINA LESTE';
  if (x >= 9.0 && z >= -33.0 && z <= -25.0) return 'SALA CFTV';
  if (x >= 9.0 && z >= -44.0 && z <= -36.0) return 'SUBESTAÇÃO';
  if (x >= -7.0 && x <= 7.0 && z >= -54.0 && z <= -42.0) return 'SALA DAS MÁQUINAS';
  return 'CORREDOR DE LIGAÇÃO';
}

// ======================================================
// 9B. GRAFO DE NAVEGAÇÃO V5.0 — 15 SALAS & 12 CORREDORES (54 NÓS 100% CONEXOS!)
// ======================================================
const NAV_NODES = {
  // Pátio + Guarita
  patio_spawn:   { x: -2.4,  z: 10.2,  room: 'PÁTIO EXTERNO', adj: ['patio_mid', 'patio_south'] },
  patio_south:   { x: -2.4,  z: 13.6,  room: 'PÁTIO EXTERNO', adj: ['patio_spawn', 'patio_gate', 'patio_w_path'] },
  patio_mid:     { x: 0.0,   z: 6.2,   room: 'PÁTIO EXTERNO', adj: ['patio_spawn', 'patio_dan', 'patio_nw', 'hall_s'] },
  patio_dan:     { x: 3.5,   z: 10.2,  room: 'PÁTIO EXTERNO', adj: ['patio_mid'] },
  patio_gate:    { x: 0.0,   z: 14.2,  room: 'PÁTIO EXTERNO', adj: ['patio_south'] },
  patio_nw:      { x: -8.5,  z: 6.2,   room: 'PÁTIO EXTERNO', adj: ['patio_mid', 'patio_w', 'patio_w_path'] },
  patio_w:       { x: -14.0, z: 6.2,   room: 'PÁTIO EXTERNO', adj: ['patio_nw', 'vest_s'] },
  patio_w_path:  { x: -8.5,  z: 12.9,  room: 'PÁTIO EXTERNO', adj: ['patio_south', 'patio_nw', 'guarita_in'] },
  guarita_in:    { x: -12.5, z: 12.9,  room: 'GUARITA DO PÁTIO', adj: ['patio_w_path'] },
  // Hall / Anexo 4
  hall_s:        { x: 0.0,   z: 2.5,   room: 'HALL / ANEXO 4', adj: ['patio_mid', 'hall_c'] },
  hall_c:        { x: 0.0,   z: 0.0,   room: 'HALL / ANEXO 4', adj: ['hall_s', 'hall_n', 'hall_w'] },
  hall_n:        { x: 0.0,   z: -2.6,  room: 'HALL / ANEXO 4', adj: ['hall_c', 'hall_ne', 'cb_s'] },
  hall_ne:       { x: 3.4,   z: -1.4,  room: 'HALL / ANEXO 4', adj: ['hall_n', 'hall_e'] },
  hall_w:        { x: -3.6,  z: 0.0,   room: 'HALL / ANEXO 4', adj: ['hall_c', 'link_sw'] },
  hall_e:        { x: 4.25,  z: 0.0,   room: 'HALL / ANEXO 4', adj: ['hall_ne', 'link_se'] },
  // Corredor Sul-Oeste -> Vestiário -> Enfermaria -> Oeste-Norte -> Audiometria
  link_sw:       { x: -7.5,  z: 0.0,   room: 'CORREDOR DE LIGAÇÃO', adj: ['hall_w', 'vest_e'] },
  vest_e:        { x: -11.8, z: 0.0,   room: 'VESTIÁRIO OESTE', adj: ['link_sw', 'vest_se', 'vest_ne'] },
  vest_ne:       { x: -11.8, z: -4.2,  room: 'VESTIÁRIO OESTE', adj: ['vest_e', 'vest_n'] },
  vest_se:       { x: -11.8, z: 3.35,  room: 'VESTIÁRIO OESTE', adj: ['vest_e', 'vest_s'] },
  vest_s:        { x: -14.0, z: 3.35,  room: 'VESTIÁRIO OESTE', adj: ['patio_w', 'vest_se', 'vest_sw'] },
  vest_sw:       { x: -15.0, z: 3.35,  room: 'VESTIÁRIO OESTE', adj: ['vest_s', 'vest_w'] },
  vest_w:        { x: -15.0, z: -1.0,  room: 'VESTIÁRIO OESTE', adj: ['vest_sw', 'vest_n'] },
  vest_n:        { x: -14.0, z: -4.2,  room: 'VESTIÁRIO OESTE', adj: ['vest_ne', 'vest_w', 'link_wm'] },
  link_wm:       { x: -14.0, z: -8.5,  room: 'CORREDOR DE LIGAÇÃO', adj: ['vest_n', 'infirm_s'] },
  infirm_s:      { x: -14.0, z: -12.5, room: 'ENFERMARIA', adj: ['link_wm', 'infirm_c'] },
  infirm_c:      { x: -13.4, z: -15.0, room: 'ENFERMARIA', adj: ['infirm_s', 'infirm_e', 'infirm_n'] },
  infirm_e:      { x: -11.4, z: -15.0, room: 'ENFERMARIA', adj: ['infirm_c', 'dan_w'] },
  infirm_n:      { x: -14.0, z: -17.6, room: 'ENFERMARIA', adj: ['infirm_c', 'link_wn'] },
  link_wn:       { x: -14.0, z: -22.8, room: 'CORREDOR DE LIGAÇÃO', adj: ['infirm_n', 'lab_s'] },
  lab_s:         { x: -14.0, z: -28.0, room: 'CABINE AUDIOMETRIA', adj: ['link_wn', 'lab_e'] },
  lab_e:         { x: -10.8, z: -30.5, room: 'CABINE AUDIOMETRIA', adj: ['lab_s', 'lab_n', 'link_la'] },
  lab_n:         { x: -14.0, z: -33.6, room: 'CABINE AUDIOMETRIA', adj: ['lab_e', 'link_nw_v'] },
  link_la:       { x: -7.2,  z: -30.5, room: 'CORREDOR DE LIGAÇÃO', adj: ['lab_e', 'arch_w'] },
  // Corredor Central B + Sala de Daniel + 2 Câmaras Ocultas Sem Porta!
  cb_s:          { x: 0.0,   z: -6.4,  room: 'CORREDOR CENTRAL B', adj: ['hall_n', 'cb_mid', 'sec_cam_a'] },
  cb_mid:        { x: 0.0,   z: -15.0, room: 'CORREDOR CENTRAL B', adj: ['cb_s', 'cb_sec_b', 'link_dan', 'link_ce'] },
  cb_sec_b:      { x: 0.0,   z: -18.6, room: 'CORREDOR CENTRAL B', adj: ['cb_mid', 'cb_n', 'sec_cam_b'] },
  cb_n:          { x: 0.0,   z: -22.5, room: 'CORREDOR CENTRAL B', adj: ['cb_sec_b', 'arch_s'] },
  sec_cam_a:     { x: -3.2,  z: -6.4,  room: 'CÂMARA OCULTA I', adj: ['cb_s'] },
  sec_cam_b:     { x: 3.2,   z: -18.6, room: 'CÂMARA OCULTA II', adj: ['cb_sec_b'] },
  link_dan:      { x: -2.8,  z: -15.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['cb_mid', 'dan_c'] },
  dan_c:         { x: -6.8,  z: -15.0, room: 'SALA DE DANIEL', adj: ['link_dan', 'dan_w'] },
  dan_w:         { x: -8.6,  z: -15.0, room: 'SALA DE DANIEL', adj: ['dan_c', 'infirm_e'] },
  // Arquivo Analógico + Sala CFTV
  arch_s:        { x: 0.0,   z: -25.8, room: 'ARQUIVO 1998', adj: ['cb_n', 'arch_w', 'arch_e'] },
  arch_w:        { x: -2.6,  z: -29.0, room: 'ARQUIVO 1998', adj: ['link_la', 'arch_s', 'arch_n'] },
  arch_e:        { x: 2.6,   z: -29.0, room: 'ARQUIVO 1998', adj: ['arch_s', 'arch_n', 'link_ac'] },
  arch_n:        { x: 0.0,   z: -32.8, room: 'ARQUIVO 1998', adj: ['arch_w', 'arch_e', 'link_mach_c'] },
  link_ac:       { x: 7.2,   z: -29.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['arch_e', 'cftv_c'] },
  cftv_c:        { x: 13.0,  z: -29.0, room: 'SALA CFTV', adj: ['link_ac', 'cftv_s', 'cftv_n'] },
  cftv_s:        { x: 13.0,  z: -26.2, room: 'SALA CFTV', adj: ['cftv_c', 'link_oc'] },
  cftv_n:        { x: 13.0,  z: -31.8, room: 'SALA CFTV', adj: ['cftv_c', 'link_cs'] },
  // Ala Leste: LinkSE -> LinkES -> Oficina -> LinkOC -> Subestação
  link_se:       { x: 13.0,  z: 0.0,   room: 'CORREDOR DE LIGAÇÃO', adj: ['hall_e', 'link_es'] },
  link_es:       { x: 13.0,  z: -6.5,  room: 'CORREDOR DE LIGAÇÃO', adj: ['link_se', 'off_s'] },
  link_ce:       { x: 5.5,   z: -15.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['cb_mid', 'off_c'] },
  off_s:         { x: 13.0,  z: -12.4, room: 'OFICINA LESTE', adj: ['link_es', 'off_c'] },
  off_c:         { x: 13.0,  z: -15.0, room: 'OFICINA LESTE', adj: ['off_s', 'link_ce', 'off_n'] },
  off_n:         { x: 13.0,  z: -17.6, room: 'OFICINA LESTE', adj: ['off_c', 'link_oc'] },
  link_oc:       { x: 13.0,  z: -22.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['off_n', 'cftv_s'] },
  link_cs:       { x: 13.0,  z: -34.8, room: 'CORREDOR DE LIGAÇÃO', adj: ['cftv_n', 'sub_c'] },
  sub_c:         { x: 13.0,  z: -40.0, room: 'SUBESTAÇÃO', adj: ['link_cs', 'sub_n', 'sub_e'] },
  sub_e:         { x: 15.8,  z: -40.0, room: 'SUBESTAÇÃO', adj: ['sub_c'] },
  sub_n:         { x: 13.0,  z: -42.8, room: 'SUBESTAÇÃO', adj: ['sub_c', 'link_ne_v'] },
  // 3 Corredores das Máquinas + Sala das Máquinas + Cofre Secreto 1998!
  link_mach_c:   { x: 0.0,   z: -38.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['arch_n', 'mach_s'] },
  link_nw_v:     { x: -14.0, z: -48.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['lab_n', 'link_nw_h'] },
  link_nw_h:     { x: -9.5,  z: -48.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['link_nw_v', 'mach_w'] },
  link_ne_v:     { x: 13.0,  z: -48.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['sub_n', 'link_ne_h'] },
  link_ne_h:     { x: 9.5,   z: -48.0, room: 'CORREDOR DE LIGAÇÃO', adj: ['link_ne_v', 'mach_e'] },
  mach_s:        { x: 0.0,   z: -45.2, room: 'SALA DAS MÁQUINAS', adj: ['link_mach_c', 'mach_w', 'mach_e'] },
  mach_w:        { x: -5.4,  z: -48.0, room: 'SALA DAS MÁQUINAS', adj: ['link_nw_h', 'mach_s', 'mach_nw'] },
  mach_nw:       { x: -5.4,  z: -52.4, room: 'SALA DAS MÁQUINAS', adj: ['mach_w', 'mach_n'] },
  mach_e:        { x: 5.4,   z: -48.0, room: 'SALA DAS MÁQUINAS', adj: ['link_ne_h', 'mach_s', 'mach_ne'] },
  mach_ne:       { x: 5.4,   z: -52.4, room: 'SALA DAS MÁQUINAS', adj: ['mach_e', 'mach_vault'] },
  mach_n:        { x: 0.0,   z: -52.4, room: 'SALA DAS MÁQUINAS', adj: ['mach_nw', 'mach_vault'] },
  mach_vault:    { x: 4.2,   z: -52.4, room: 'SALA DAS MÁQUINAS', adj: ['mach_ne', 'mach_n', 'vault_in'] },
  vault_in:      { x: 4.2,   z: -55.8, room: 'COFRE SECRETO 1998', adj: ['mach_vault', 'vault_c'] },
  vault_c:       { x: 0.5,   z: -56.9, room: 'COFRE SECRETO 1998', adj: ['vault_in'] },
};

function canCrossNavEdge(a, b) {
  const p = state.puzzles;
  const is = (u, v) => (a === u && b === v) || (a === v && b === u);
  if (is('patio_mid', 'hall_s')) return p.mainDoorOpen;
  if (is('patio_w', 'vest_s')) return p.patioWestOpen;
  if (is('hall_w', 'link_sw')) return p.hallWestOpen;
  if (is('hall_e', 'link_se')) return p.hallEastOpen;
  if (is('hall_n', 'cb_s')) return p.corridorUnlocked;
  if (is('link_wm', 'infirm_s')) return p.vestInfirmOpen;
  if (is('infirm_e', 'dan_w')) return p.infirmDanielOpen;
  if (is('infirm_n', 'link_wn')) return p.infirmNorthOpen;
  if (is('cb_mid', 'link_dan')) return p.cbDanielOpen;
  if (is('cb_mid', 'link_ce')) return p.cbEastOpen;
  if (is('cb_n', 'arch_s')) return p.archiveUnlocked;
  if (is('lab_e', 'link_la')) return p.labArchOpen;
  if (is('lab_n', 'link_nw_v')) return p.labWestOpen;
  if (is('arch_e', 'link_ac')) return p.archCftvOpen;
  if (is('arch_n', 'link_mach_c')) return p.archMachCorOpen;
  if (is('cftv_s', 'link_oc')) return p.cftvOfficeOpen;
  if (is('cftv_n', 'link_cs')) return p.cftvSubOpen;
  if (is('link_es', 'off_s')) return p.esOfficeOpen;
  if (is('off_n', 'link_oc')) return p.officeNorthOpen;
  if (is('sub_n', 'link_ne_v')) return p.subNorthOpen;
  if (is('link_mach_c', 'mach_s')) return p.machSouthOpen;
  if (is('link_nw_h', 'mach_w')) return p.machWestOpen;
  if (is('link_ne_h', 'mach_e')) return p.machEastOpen;
  if (is('mach_vault', 'vault_in')) return p.vaultUnlocked;
  if (is('cb_s', 'sec_cam_a')) return p.secWallAOpen;
  if (is('cb_sec_b', 'sec_cam_b')) return p.secWallBOpen;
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
  const isTwoSidedDoor = id.startsWith('door_') || id === 'anexo_exit_door' || id === 'anexo_locked_door' || id === 'archive_door_lock' || id === 'archive_mach_door';
  const sameRoom = getRoomLabel(player.pos.z, player.pos.x) === getRoomLabel(sp[1], sp[0]);
  if (distNow <= (obj.userData.maxDist || 3.4) && (isTwoSidedDoor || (sameRoom && isSegmentClear(player.pos.x, player.pos.z, sp[0], sp[1], true)))) {
    cancelAutoWalk();
    faceWorldTarget(obj.position);
    if (interactOnArrive) interactWith(obj);
    return;
  }
  const path = computeWalkPath(player.pos.x, player.pos.z, sp[0], sp[1]);
  if (!path) {
    audio.playErrorBuzz();
    showSubtitle('LUCAS', 'A passagem até ali ainda está fechada ou trancada.', 3.2);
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
// 10. BÚSSOLA DIRECIONAL + FAROL GUIA (APONTANDO PRO PASSO ATUAL 1..8!)
// ======================================================
const targetWorldPos = new THREE.Vector3();
function getCurrentGoalObject() {
  const p = state.puzzles;
  if (!p.hasPortariaKey) return worldTargets.guarita_key;
  if (!p.mainDoorOpen) return worldTargets.anexo_exit_door;
  if (!p.hasFuse1) return worldTargets.anexo_toolbox;
  if (!p.hasFuse2) return worldTargets.vest_fuse2;
  if ((p.fusesInstalled || 0) < 2) return worldTargets.anexo_breaker;
  if (!p.readBadge) return worldTargets.anexo_badge;
  if (!p.corridorUnlocked) return worldTargets.anexo_keypad;
  if (!p.radioSolved) return worldTargets.daniel_radio;
  if (!p.checkedLockerAfterRadio && !p.hasBlockedCard) return worldTargets.daniel_locker;
  if (!p.hasBlockedCard) return worldTargets.daniel_safe;
  if (!p.cardValidated) return worldTargets.lab_card_terminal;
  if (!p.archiveUnlocked && !p.labArchOpen) return worldTargets.door_lab_arch;
  if (!p.hasVhsTape) return worldTargets.archive_vhs_box;
  if (!p.vhsWatched) return worldTargets.cftv_vcr;
  if (!p.hasValveWheel) return worldTargets.office_valve_wheel;
  if (!p.valveClosed) return worldTargets.sub_pressure_valve;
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

// FITA VHS #04 (ASSISTIDA NA SALA CFTV) — REVELA 18.98 Hz + DESBLOQUEIA SUBESTAÇÃO + EXPLICA VÁLVULA DE PRESSÃO!
const archiveTapeLines = [
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'FITA VHS #04 — RELATÓRIO SIGILOSO (1998)', tag: 'MONITOR CFTV', text: '[CHIADO MAGNÉTICO] Experimento acústico Bloco C. A turbina da Sala das Máquinas foi calibrada exatamente em 18.98 Hz.' },
  { who: 'supervisor', isPhone: true, voice: 'henrique', portrait: 'henrique', speaker: 'FITA VHS #04 — SR. HENRIQUE', tag: 'MONITOR CFTV', text: 'Confirmamos a hipótese de Coventry: o infrassom faz o olho humano vibrar... mas lacramos a Sala Zero atrás da turbina com uma cifra de 6 dígitos quando algo respondeu.' },
  { who: 'supervisor', isPhone: true, voice: 'daniel', portrait: 'daniel', speaker: 'GRAVAÇÃO SOBREPOSTA — DANIEL (01:26)', tag: 'FITA REESCRITA', text: 'Lucas, se você está vendo isso na Sala CFTV... a frequência de 18.98 Hz ATRAI aquilo pro prédio! Mas as portas da Sala das Máquinas travaram sob pressão!' },
  { who: 'supervisor', isPhone: true, voice: 'daniel', portrait: 'daniel', speaker: 'GRAVAÇÃO SOBREPOSTA — DANIEL (01:26)', tag: 'FITA REESCRITA', text: 'Eu tirei o VOLANTE DA VÁLVULA da Subestação e escondi na bancada da OFICINA LESTE! Pegue o volante, feche a válvula na Subestação ao norte daqui e desligue os dois disjuntores da turbina!' },
  { who: 'player', isPhone: false, voice: 'lucas', portrait: 'lucas', speaker: 'VOCÊ (LUCAS)', tag: 'SALA CFTV', text: 'A trava da Subestação acabou de destrancar aqui ao norte! Preciso buscar o volante na Oficina Leste, despressurizar a Subestação e entrar na Sala das Máquinas!' },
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
        // A frequência atraiu A Presença até a entrada da Sala de Daniel no corredor (se Monstro estiver ativado)
        if (settings.monster === 'on') {
          figure.visible = true;
          setFigureFace('stare');
          figure.position.set(-2.8, 0.0, -15.0);
          stalker.active = true;
          stalker.node = 'cb_mid';
          stalker.mode = 'STALK';
          stalker.moveCooldown = 4.2;
        }
        addCaseNote('Rádio Portátil (Antifase -18.98 Hz)', 'Peguei o rádio de Daniel! Além da gravação ("código do cofre no armário"), posso ativar RÁDIO (tecla R) para alinhar em 180° e cancelar a onda de 18.98 Hz.');
        updateObjectiveUI();
        showToast('OBTIDO: RÁDIO ANTIFASE (-18.98 Hz)');
        showSubtitle('RÁDIO — VOZ DE DANIEL', '[ESTÁTICA] ...18.98 Hz atrai aquilo! Leve o rádio — gire em ANTIFASE (R) para repelir. Código do cofre do Cartão está no meu armário!', 8.2, 'daniel');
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
  if (state.mode === 'map' && (e.code === 'Escape' || e.code === 'KeyM')) {
    closeMapModal();
    return;
  }
  if (state.mode === 'notes' && e.code === 'Escape') {
    ui.notesModal.classList.add('hidden');
    state.mode = 'playing';
    return;
  }
  if (state.mode !== 'playing') return;
  if (e.code === 'KeyM' && !state.hiding) {
    openMapModal();
    return;
  }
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
  if (settings.monster !== 'on' || settings.godMode === 'on') return;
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
  const safeFallback = state.puzzles.valveClosed && player.pos.z < -41.0
    ? { x: 0.0, z: -45.2 }
    : state.puzzles.corridorUnlocked
    ? { x: 0.0, z: -6.0 }
    : { x: 0.0, z: 2.0 };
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

const DECOR_IDS = new Set(['anexo_lamp', 'office_toolbox', 'patio_lucas_car']);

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

function syncComplexVisualState() {
  const p = state.puzzles;
  portariaKeyMesh.visible = !p.hasPortariaKey;
  if (worldTargets.guarita_key) worldTargets.guarita_key.visible = !p.hasPortariaKey;
  hallMapMesh.visible = !p.hasMap;
  if (worldTargets.hall_map_blueprint) worldTargets.hall_map_blueprint.visible = !p.hasMap;
  fuse2Mesh.visible = !p.hasFuse2;
  if (worldTargets.vest_fuse2) worldTargets.vest_fuse2.visible = !p.hasFuse2;
  carKeyMesh.visible = !p.hasCarKey;
  if (worldTargets.serv_patio_key) worldTargets.serv_patio_key.visible = !p.hasCarKey;
  if (arTapeBoxMesh) arTapeBoxMesh.visible = !p.hasVhsTape;
  if (worldTargets.archive_vhs_box) worldTargets.archive_vhs_box.visible = !p.hasVhsTape;
  valveWheelMeshes.forEach((m) => { m.visible = !p.hasValveWheel; });
  if (worldTargets.office_valve_wheel) worldTargets.office_valve_wheel.visible = !p.hasValveWheel;
  if (vaultMasterTapeMesh) vaultMasterTapeMesh.visible = !p.vaultMasterTaken;
  if (secAResKeyMesh) secAResKeyMesh.visible = !p.hasResKey;
  if (worldTargets.sec_cam1_key) worldTargets.sec_cam1_key.visible = !p.hasResKey;

  if (worldTargets.anexo_exit_door) worldTargets.anexo_exit_door.visible = !p.mainDoorOpen;
  if (worldTargets.door_patio_west) worldTargets.door_patio_west.visible = !p.patioWestOpen;
  if (worldTargets.anexo_locked_door) worldTargets.anexo_locked_door.visible = !p.corridorUnlocked;
  if (worldTargets.door_hall_west) worldTargets.door_hall_west.visible = !p.hallWestOpen;
  if (worldTargets.door_hall_east) worldTargets.door_hall_east.visible = !p.hallEastOpen;
  if (worldTargets.door_vest_infirm) worldTargets.door_vest_infirm.visible = !p.vestInfirmOpen;
  if (worldTargets.door_infirm_daniel) worldTargets.door_infirm_daniel.visible = !p.infirmDanielOpen;
  if (worldTargets.door_infirm_north) worldTargets.door_infirm_north.visible = !p.infirmNorthOpen;
  if (worldTargets.door_cb_daniel) worldTargets.door_cb_daniel.visible = !p.cbDanielOpen;
  if (worldTargets.door_cb_east) worldTargets.door_cb_east.visible = !p.cbEastOpen;
  if (worldTargets.archive_door_lock) worldTargets.archive_door_lock.visible = !p.archiveUnlocked;
  if (worldTargets.door_lab_arch) worldTargets.door_lab_arch.visible = !p.labArchOpen;
  if (worldTargets.door_lab_west) worldTargets.door_lab_west.visible = !p.labWestOpen;
  if (worldTargets.door_arch_cftv) worldTargets.door_arch_cftv.visible = !p.archCftvOpen;
  if (worldTargets.archive_mach_door) worldTargets.archive_mach_door.visible = !p.archMachCorOpen;
  if (worldTargets.door_cftv_office) worldTargets.door_cftv_office.visible = !p.cftvOfficeOpen;
  if (worldTargets.door_cftv_sub) worldTargets.door_cftv_sub.visible = !p.cftvSubOpen;
  if (worldTargets.door_es_office) worldTargets.door_es_office.visible = !p.esOfficeOpen;
  if (worldTargets.door_office_north) worldTargets.door_office_north.visible = !p.officeNorthOpen;
  if (worldTargets.door_sub_north) worldTargets.door_sub_north.visible = !p.subNorthOpen;
  if (worldTargets.door_mach_south) worldTargets.door_mach_south.visible = !p.machSouthOpen;
  if (worldTargets.door_mach_west) worldTargets.door_mach_west.visible = !p.machWestOpen;
  if (worldTargets.door_mach_east) worldTargets.door_mach_east.visible = !p.machEastOpen;
  if (worldTargets.vault_keypad) worldTargets.vault_keypad.visible = !p.vaultUnlocked;

  const fi = p.fusesInstalled || 0;
  if (worldTargets.anexo_breaker) worldTargets.anexo_breaker.userData.label = fi >= 2 ? 'QUADRO ELÉTRICO (2/2 OK)' : `QUADRO ELÉTRICO (${fi}/2 FUSÍVEIS)`;
  if (worldTargets.daniel_locker) worldTargets.daniel_locker.userData.label = p.checkedLockerAfterRadio ? 'ARMÁRIO DE DANIEL (ESCONDER)' : 'ARMÁRIO DE VESTIÁRIO (DANIEL)';
  if (worldTargets.sub_pressure_valve) worldTargets.sub_pressure_valve.userData.label = p.valveClosed ? 'VÁLVULA DESPRESSURIZADA (OK)' : p.hasValveWheel ? 'ENCAIXAR VOLANTE E FECHAR VÁLVULA' : 'VÁLVULA DE PRESSÃO (SEM VOLANTE)';
  if (worldTargets.sub_power_switch) worldTargets.sub_power_switch.userData.label = p.corridorPowerOff ? 'RELIGAR LUZ DO CORREDOR B' : 'CORTAR LUZ DO CORREDOR B';
  if (worldTargets.serv_gate_relay) worldTargets.serv_gate_relay.userData.label = p.patioGateUnlocked ? 'RELÉ DO PORTÃO (LIBERADO)' : 'RELÉ DO PORTÃO DO PÁTIO (TRAVADO)';
  if (worldTargets.patio_street_gate) worldTargets.patio_street_gate.userData.label = p.patioGateUnlocked ? 'PORTÃO DA RUA (LIBERADO)' : 'PORTÃO DA RUA (TRAVADO)';

  setMeshTint(mainDoorLedMesh, p.mainDoorOpen ? 0x42e868 : 0xf2281e, p.mainDoorOpen ? 0x28b84c : 0xd42218);
  setMeshTint(patioGateLedMesh, p.patioGateUnlocked ? 0x42e868 : 0xf2281e, p.patioGateUnlocked ? 0x28b84c : 0xd42218);
  setMeshTint(breakerLed1Mesh, fi >= 1 ? 0x42e868 : 0xf2281e, fi >= 1 ? 0x28b84c : 0xd42218);
  setMeshTint(breakerLed2Mesh, fi >= 2 ? 0x42e868 : 0xf2281e, fi >= 2 ? 0x28b84c : 0xd42218);
  setMeshTint(keypadLedMesh, p.corridorUnlocked ? 0x42e868 : fi >= 2 ? 0xf2b838 : 0xf2281e, p.corridorUnlocked ? 0x28b84c : fi >= 2 ? 0xb88418 : 0xd42218);
  setMeshTint(safeLedMesh, p.hasBlockedCard ? 0x42e868 : 0xf2b838, p.hasBlockedCard ? 0x28b84c : 0xb88418);
  setMeshTint(labCardLedMesh, p.cardValidated ? 0x42e868 : 0xf2281e, p.cardValidated ? 0x28b84c : 0xd42218);
  setMeshTint(cftvVcrLedMesh, p.vhsWatched ? 0x42e868 : 0xf2b838, p.vhsWatched ? 0x28b84c : 0xb88418);
  setMeshTint(subValveLedMesh, p.valveClosed ? 0x42e868 : 0xf2281e, p.valveClosed ? 0x28b84c : 0xd42218);
  setMeshTint(subPowerLedMesh, p.corridorPowerOff ? 0xf2281e : 0x42e868, p.corridorPowerOff ? 0xd42218 : 0x28b84c);
  setMeshTint(subGateLedMesh, p.patioGateUnlocked ? 0x42e868 : 0xf2281e, p.patioGateUnlocked ? 0x28b84c : 0xd42218);
  setMeshTint(vaultLedMesh, p.vaultUnlocked ? 0x42e868 : 0xf2281e, p.vaultUnlocked ? 0x28b84c : 0xd42218);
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

  doorTargets.mainEntry = p.mainDoorOpen ? 1.45 : 0;
  doorTargets.hallCorrB = p.corridorUnlocked ? 1.42 : 0;
  doorTargets.hallWest = p.hallWestOpen ? 1.42 : 0;
  doorTargets.hallEast = p.hallEastOpen ? -1.42 : 0;
  doorTargets.patioWest = p.patioWestOpen ? 1.42 : 0;
  doorTargets.vestInfirm = p.vestInfirmOpen ? 1.42 : 0;
  doorTargets.infirmDaniel = p.infirmDanielOpen ? 1.42 : 0;
  doorTargets.infirmNorth = p.infirmNorthOpen ? 1.42 : 0;
  doorTargets.cbDaniel = p.cbDanielOpen ? 1.42 : 0;
  doorTargets.cbEast = p.cbEastOpen ? -1.42 : 0;
  doorTargets.cbArchive = p.archiveUnlocked ? 1.42 : 0;
  doorTargets.labArch = p.labArchOpen ? 1.42 : 0;
  doorTargets.labWest = p.labWestOpen ? 1.42 : 0;
  doorTargets.archCftv = p.archCftvOpen ? -1.42 : 0;
  doorTargets.archMachCor = p.archMachCorOpen ? 1.42 : 0;
  doorTargets.cftvOffice = p.cftvOfficeOpen ? 1.42 : 0;
  doorTargets.cftvSub = p.cftvSubOpen ? 1.42 : 0;
  doorTargets.esOffice = p.esOfficeOpen ? 1.42 : 0;
  doorTargets.officeNorth = p.officeNorthOpen ? 1.42 : 0;
  doorTargets.subNorth = p.subNorthOpen ? 1.42 : 0;
  doorTargets.machSouth = p.machSouthOpen ? 1.42 : 0;
  doorTargets.machWest = p.machWestOpen ? 1.42 : 0;
  doorTargets.machEast = p.machEastOpen ? -1.42 : 0;
  doorTargets.secretVault = p.vaultUnlocked ? 1.48 : 0;

  updateMapBtnUI();
}

function openSimpleDoor(flagKey, doorKey, triggerId, angle, toastMsg, subMsg) {
  if (state.puzzles[flagKey]) return;
  state.puzzles[flagKey] = true;
  doorTargets[doorKey] = angle;
  if (worldTargets[triggerId]) worldTargets[triggerId].visible = false;
  audio.playDoorOpen();
  saveCheckpoint();
  if (toastMsg) showToast(toastMsg);
  if (subMsg) showSubtitle('LUCAS', subMsg, 5.2);
}

function interactWith(t) {
  if (!t) return;
  cancelAutoWalk();
  const id = t.userData.interactId;
  const p = state.puzzles;

  // =========================================================================
  // PASSO 1 & 2: PÁTIO CHUVOSO -> GUARITA -> PORTA PRINCIPAL DO BLOCO C
  // =========================================================================
  if (id === 'patio_lucas_car') {
    audio.playSfx('door_close', 0.65);
    showSubtitle('LUCAS', 'Meu carro tá parado aqui na chuva, mas o portão da rua travou e o Daniel sumiu lá dentro... não posso ir embora sem achar ele.', 5.4);
    return;
  }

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
      showSubtitle('LUCAS', 'Estou com a chave do carro do Daniel, mas o Portão da Rua ainda está travado! O Relé do Portão fica na Subestação Elétrica.', 6.0);
    } else if (!p.hasCarKey && p.patioGateUnlocked) {
      showSubtitle('LUCAS', 'O portão da rua abriu, mas falta a chave do carro! Deve estar no quadro de chaves da Oficina Leste.', 5.6);
    } else {
      showSubtitle('LUCAS', 'O carro do Daniel tá com o pisca-alerta ligado sob a chuva... mas sem a chave e com o portão travado, preciso entrar no Bloco C.', 5.8);
    }
    return;
  }

  if (id === 'patio_street_gate') {
    audio.playSfx('metal_tap', 0.72);
    if (p.patioGateUnlocked) {
      showSubtitle('LUCAS', 'A trava magnética do portão tá verde! Se eu tiver a chave do carro do Daniel, consigo fugir pelo pátio agora!', 5.4);
    } else {
      showSubtitle('LUCAS', 'Portão da rua selado por trava magnética (LED vermelho). O relé que libera esse portão fica na Subestação Elétrica lá dentro.', 5.8);
    }
    return;
  }

  if (id === 'guarita_key') {
    if (p.hasPortariaKey) return;
    p.hasPortariaKey = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.84);
    addCaseNote('Passo 1: Chave da Portaria', 'Peguei a Chave da Portaria na Guarita do Pátio. Agora consigo destrancar a Porta Principal de aço do Bloco C.');
    updateObjectiveUI();
    showToast('OBTIDO: CHAVE DA PORTARIA');
    showSubtitle('LUCAS', 'Achei a Chave da Portaria em cima do balcão! Agora vou destrancar a porta principal do Bloco C.', 5.6);
    return;
  }

  if (id === 'guarita_logbook') {
    const text =
      'REGISTRO DA PORTARIA — 14 NOV 1998\n\n' +
      '23:55 — Turno anterior saiu. Nenhuma outra entrada registrada após a meia-noite.\n' +
      '00:15 — Vigia Daniel trancou a porta principal por fora após ouvir um zumbido contínuo vindo do subsolo.\n\n' +
      'OBS.: Deixei a Chave da Portaria aqui no balcão caso a manutenção venha de madrugada. A Planta do Bloco C ficou na mesa do Hall.';
    addCaseNote('Caderno da Portaria (00:15)', 'Ninguém entrou depois da meia-noite. A Planta 2D do Bloco C está sobre a mesa do Hall de Recepção.');
    openDocument('GUARITA DO PÁTIO — 00:15', 'CADERNO DA PORTARIA', text, () => {
      showSubtitle('LUCAS', 'Daniel anotou que a planta completa do prédio ficou na mesa do Hall... preciso pegar assim que entrar!', 5.6);
    });
    return;
  }

  if (id === 'hide_guarita_desk') {
    enterHideSpot(HIDE_SPOTS.hide_guarita_desk);
    showSubtitle('LUCAS', 'Escondido sob o balcão da Guarita... dá pra observar o pátio inteiro na chuva.', 4.2);
    return;
  }

  if (id === 'anexo_exit_door') {
    if (p.mainDoorOpen) return;
    if (!p.hasPortariaKey) {
      audio.playSfx('metal_tap', 0.72);
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'A porta principal de aço está trancada! Preciso pegar a Chave da Portaria lá na Guarita à esquerda do pátio.', 5.8);
      return;
    }
    p.mainDoorOpen = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.85);
    setTimeout(() => audio.playDoorOpen(), 220);
    audio.playMusicTrack('bedroom', 0.16);
    addCaseNote('Passo 2: Entrada no Bloco C', 'Destranquei a porta principal de aço. O zumbido de baixa frequência é ainda mais forte aqui dentro do Hall.');
    updateObjectiveUI();
    showToast('PORTA PRINCIPAL DESTRANCADA');
    showSubtitle('LUCAS', 'Entrei no Hall do Bloco C! Que zumbido estranho... tem uma planta do prédio na mesa à direita e uma caixa de ferramentas vermelha no fundo.', 6.6);
    return;
  }

  if (id === 'door_patio_west') {
    if (p.patioWestOpen) return;
    if (!p.hasPortariaKey && player.pos.z > 4.0) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Porta lateral do Vestiário trancada por fora. Preciso da Chave da Portaria na Guarita primeiro.', 5.0);
      return;
    }
    openSimpleDoor('patioWestOpen', 'patioWest', 'door_patio_west', 1.42, 'ACESSO ABERTO: PÁTIO ↔ VESTIÁRIO', 'Abri a porta lateral que liga o Pátio direto ao Vestiário Oeste!');
    return;
  }

  // =========================================================================
  // PASSO 3: HALL / ANEXO 4 & VESTIÁRIO OESTE (MAPA 2D + 2 FUSÍVEIS + PIN 0148)
  // =========================================================================
  if (id === 'hall_map_blueprint') {
    if (p.hasMap) return;
    p.hasMap = true;
    syncComplexVisualState();
    audio.playSfx('paper_rustle', 0.85);
    addCaseNote('Planta 2D do Bloco C (Mapa)', 'Encontrei o mapa de cima do complexo cheio de rabiscos a caneta vermelha do Daniel! Toque em MAPA no topo (ou tecla M) a qualquer momento.');
    saveCheckpoint();
    showToast('MAPA 2D DESBLOQUEADO! (BOTÃO MAPA / TECLA M)');
    showSubtitle('LUCAS', 'Achei a Planta do Bloco C! Tá cheia de anotações estranhas do Daniel em vermelho... agora posso abrir o MAPA (tecla M) sempre que precisar!', 6.8);
    return;
  }

  if (id === 'anexo_notebook') {
    const text =
      '00:40 — O zumbido constante nas paredes fez a haste metálica (diapasão) vibrar sozinha na mesa.\n\n' +
      'Quando tentei cruzar pro Corredor Central B, OS DOIS FUSÍVEIS 30A do quadro elétrico estouraram juntos e o teclado apagou.\n\n' +
      'Deixei o FUSÍVEL #1 na Caixa de Ferramentas Vermelha aqui no Hall, e o FUSÍVEL #2 num dos armários do VESTIÁRIO OESTE (pegue a porta lateral oeste). O novo PIN do Corredor B está anotado atrás do meu CRACHÁ na mesa.';
    addCaseNote('Livro de Ocorrências (00:40)', 'O quadro do Corredor B precisa de 2 Fusíveis 30A: #1 na Caixa Vermelha do Hall e #2 nos armários do Vestiário Oeste. PIN está no crachá.');
    openDocument('HALL / ANEXO 4 — 00:40', 'LIVRO DE OCORRÊNCIAS', text, () => {
      if (!p.readAnexoBook) {
        p.readAnexoBook = true;
        updateObjectiveUI();
        showSubtitle('LUCAS', 'Agora faz sentido! Preciso de 2 Fusíveis 30A: um na Caixa Vermelha aqui no Hall e outro no Vestiário Oeste!', 6.4);
      }
    });
    return;
  }

  if (id === 'anexo_badge') {
    audio.playSfx('metal_tap', 0.72);
    const text =
      'CRACHÁ FUNCIONAL — BLOCO C\nNome: Daniel Ferreira (Vigia Noturno)\n\n' +
      'VERSO RABISCADO A CANETA VERMELHA:\n"PIN CORREDOR CENTRAL B: 0148 — a hora exata em que o relógio parou quando a vibração aumentou."';
    addCaseNote('Crachá de Daniel (PIN: 0148)', 'Verso do crachá: PIN da tranca do Corredor Central B é 0148.');
    openDocument('CRACHÁ — VERSO', 'ANOTAÇÃO DE DANIEL', text, () => {
      if (!p.readBadge) {
        p.readBadge = true;
        updateObjectiveUI();
        showToast('PISTA: PIN 0148');
        showSubtitle('LUCAS', '0148... A hora exata em que meu celular tocou em casa! Vou energizar o quadro com os 2 fusíveis e liberar o Corredor B.', 6.4);
      }
    });
    return;
  }

  if (id === 'anexo_rod') {
    audio.playSfx('metal_tap', 0.78);
    audio.setRodHumVolume(0.72);
    state.cameraShake = 0.14;
    p.secStep1 = true;
    const text =
      'HASTE DE CALIBRAÇÃO ACÚSTICA (DIAPASÃO)\n\n' +
      'Uma lâmina fina de aço presa na morsa da mesa, vibrando sozinha com o infrassom constante de 18.98 Hz.\n\n' +
      'GRAVAÇÃO MICROSCÓPICA NA BASE DA MORSA (SISTEMA OCULTO 1/5):\n' +
      '"As paredes do Corredor B não são maciças. 5 mecanismos silenciosos abrem o que o Henrique emparedou.\nPasso 2: gire o registro oculto sob as PIAS DO VESTIÁRIO usando uma chave de fenda."';
    addCaseNote('Segredo 1/5: Paredes Ocas no Corredor B', 'Gravação na morsa do diapasão: há salas emparedadas sem porta no Corredor B! Próximo passo oculto: girar o registro das pias no Vestiário Oeste com a chave de fenda.');
    openDocument('HALL / ANEXO 4', 'HASTE METÁLICA VIBRANDO', text, () => {
      markSecretClue('rod', 'DIAPASÃO NA MESA (SEGREDO 1/5)');
      showSubtitle('LUCAS', 'Espera... tem uma gravação minúscula na base da morsa falando de paredes ocas no Corredor B e um registro nas pias do Vestiário?!', 6.8);
    });
    return;
  }

  if (id === 'anexo_phone') {
    audio.playClick(360);
    showSubtitle('TELEFONE DO ANEXO 4', '[LINHA MUDA] Apenas estática pesada e a mesma pulsação grave lá dos fundos.', 4.8, 'presenca');
    return;
  }

  if (id === 'anexo_toolbox') {
    if (!p.hasFuse1) {
      p.hasFuse1 = true;
      p.hasScrewdriver = true;
      audio.playSfx('key_unlock', 0.82);
      addCaseNote('Caixa de Ferramentas Vermelha', 'Peguei o FUSÍVEL #1 (30A) e uma chave de fenda dentro da caixa vermelha na bancada do Hall.');
      updateObjectiveUI();
      showToast('OBTIDO: FUSÍVEL #1 (30A) + CHAVE DE FENDA');
      showSubtitle('LUCAS', 'Achei o primeiro Fusível 30A dentro da caixa vermelha! Agora preciso ir pela porta oeste até o Vestiário pegar o Fusível #2.', 6.2);
    } else {
      audio.playSfx('metal_tap', 0.55);
      showSubtitle('LUCAS', 'Já peguei o Fusível #1 aqui na caixa vermelha. O resto é só ferramenta velha.', 4.4);
    }
    return;
  }

  if (id === 'vest_fuse2') {
    if (p.hasFuse2) return;
    p.hasFuse2 = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.82);
    addCaseNote('Vestiário Oeste: Fusível #2', 'Encontrei o FUSÍVEL #2 (30A) dentro dos armários do Vestiário Oeste. Agora posso energizar o Quadro Elétrico do Hall!');
    updateObjectiveUI();
    showToast('OBTIDO: FUSÍVEL #2 (30A)');
    showSubtitle('LUCAS', 'Consegui o segundo Fusível 30A no armário do Vestiário! Agora posso voltar ao Hall e encaixar os dois no Quadro Elétrico.', 6.2);
    return;
  }

  if (id === 'anexo_breaker') {
    const owned = (p.hasFuse1 ? 1 : 0) + (p.hasFuse2 ? 1 : 0);
    const cur = p.fusesInstalled || 0;
    if (cur >= 2) {
      audio.playSfx('metal_tap', 0.55);
      showSubtitle('LUCAS', 'Os dois fusíveis 30A já estão instalados! Só falta digitar o PIN 0148 no teclado da porta do Corredor B.', 5.0);
      return;
    }
    if (owned <= cur) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', cur === 0 ? 'Os 2 soquetes de 30A estão queimados! Preciso achar o Fusível #1 (Caixa Vermelha do Hall) e o Fusível #2 (Vestiário Oeste).' : 'Falta o segundo Fusível 30A! Um está na Caixa Vermelha do Hall e o outro nos armários do Vestiário Oeste.', 6.2);
      return;
    }
    p.fusesInstalled = owned;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.90);
    triggerFlash(0.30);
    state.cameraShake = 0.22;
    updateObjectiveUI();
    if (p.fusesInstalled >= 2) {
      showToast('QUADRO ENERGIZADO (2/2) — TECLADO ATIVO!');
      showSubtitle('LUCAS', 'Os dois LEDs ficaram verdes e o teclado do Corredor B acendeu! Agora só digitar o PIN 0148 do crachá do Daniel!', 6.2);
    } else {
      showToast('FUSÍVEL 1/2 INSTALADO — FALTA O SEGUNDO!');
      showSubtitle('LUCAS', 'Encaixei o primeiro fusível (1/2). Ainda preciso do segundo fusível 30A para religar o teclado!', 5.6);
    }
    return;
  }

  if (id === 'anexo_locked_door') {
    if (p.corridorUnlocked) return;
    audio.playSfx('metal_tap', 0.72);
    audio.playErrorBuzz();
    if ((p.fusesInstalled || 0) < 2) {
      showSubtitle('LUCAS', 'A porta do Corredor Central B está sem energia. Preciso encaixar os 2 fusíveis 30A no quadro ao lado esquerdo.', 5.8);
    } else {
      showSubtitle('LUCAS', 'O quadro já tem energia — digite o PIN 0148 no teclado eletrônico à direita da porta.', 5.0);
    }
    return;
  }

  if (id === 'anexo_keypad') {
    if (p.corridorUnlocked) {
      showSubtitle('LUCAS', 'A porta do Corredor Central B já está destravada.', 3.6);
      return;
    }
    if ((p.fusesInstalled || 0) < 2) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', `Teclado apagado (${p.fusesInstalled || 0}/2 fusíveis). Preciso instalar os 2 fusíveis 30A no quadro elétrico primeiro.`, 5.6);
      return;
    }
    openKeypad('TRANCA ELETRÔNICA — CORREDOR CENTRAL B', 'DIGITE O PIN', p.readBadge ? 'PIN rabiscado no verso do crachá de Daniel: 0148.' : 'Leia o crachá de Daniel na mesa do Hall.', '0148', () => {
      p.corridorUnlocked = true;
      syncComplexVisualState();
      audio.playSfx('key_unlock', 0.85);
      setTimeout(() => audio.playDoorOpen(), 220);
      if (settings.monster === 'on') {
        figure.visible = true;
        setFigureFace('blank');
        figure.position.set(0.0, 0.0, -18.5);
      }
      audio.playMusicTrack('corridor', 0.16);
      addCaseNote('Passo 3 Concluído: Corredor Central B', 'Instalei os 2 fusíveis e abri o longo Corredor Central B com o PIN 0148. Preciso investigar a Sala de Daniel.');
      updateObjectiveUI();
      showToast('CORREDOR CENTRAL B ABERTO!');
      showSubtitle('LUCAS', 'A porta abriu para o Corredor Central B! Que corredor enorme e gelado... a Sala de Descanso do Daniel fica à esquerda lá na frente.', 6.2);
    });
    return;
  }

  if (id === 'door_hall_west') {
    openSimpleDoor('hallWestOpen', 'hallWest', 'door_hall_west', 1.42, 'ALA OESTE ABERTA', 'Corredor de ligação para o Vestiário Oeste e a Enfermaria.');
    return;
  }
  if (id === 'door_hall_east') {
    openSimpleDoor('hallEastOpen', 'hallEast', 'door_hall_east', -1.42, 'ALA LESTE ABERTA', 'Corredor longo de ligação para a Oficina de Manutenção Leste.');
    return;
  }
  if (id === 'hide_a4_desk') {
    enterHideSpot(HIDE_SPOTS.hide_a4_desk);
    showSubtitle('LUCAS', 'Me enfiei debaixo da mesa do Hall... dá pra vigiar a porta sem ser visto.', 4.2);
    return;
  }
  if (id === 'anexo_lamp') {
    audio.playSfx('metal_tap', 0.5);
    showSubtitle('LUCAS', 'A cúpula do abajur vibra levemente com o zumbido do prédio. Nada útil aqui.', 4.4);
    return;
  }

  // --- VESTIÁRIO & ENFERMARIA (FRAGMENTO I DO COFRE SECRETO: 18!) ---
  if (id === 'vest_note') {
    const text =
      'BILHETE ENFIADO NO ARMÁRIO (TÉCNICO ANTERIOR)\n\n' +
      '"Não confie no Sr. Henrique. A Enfermaria ao norte liga direto à Sala de Daniel e à Cabine de Audiometria 1998.\n\n' +
      'Se o seu Cartão Magnético do Arquivo estiver bloqueado, o único terminal que regrava cartões fica lá dentro da Cabine de Audiometria."';
    addCaseNote('Bilhete do Vestiário', 'A Cabine de Audiometria ao norte da Enfermaria possui o terminal para revalidar Cartões Magnéticos bloqueados.');
    openDocument('VESTIÁRIO OESTE', 'BILHETE DO TURNO ANTERIOR', text, () => {
      showSubtitle('LUCAS', 'Bom saber! Se o cartão do Arquivo estiver bloqueado, dá pra revalidar na Cabine de Audiometria ao norte!', 5.8);
    });
    return;
  }
  if (id === 'hide_vest_stall') {
    enterHideSpot(HIDE_SPOTS.hide_vest_stall);
    showSubtitle('LUCAS', 'Trancado dentro da cabine do vestiário... respiração baixa.', 4.0);
    return;
  }
  if (id === 'door_vest_infirm') {
    openSimpleDoor('vestInfirmOpen', 'vestInfirm', 'door_vest_infirm', 1.42, 'ENFERMARIA ABERTA', 'Entrei na Enfermaria de Triagem... tem um laudo médico em cima da mesa.');
    return;
  }
  if (id === 'infirm_report') {
    p.vaultClue1 = true;
    const text =
      'LAUDO CLÍNICO CONFIDENCIAL — ENFERMARIA DO BLOCO C\n\n' +
      'Paciente: Operador #03 | Sintomas: pressão ocular aguda, calafrio e vultos na visão periférica sob frequência constante de 18.98 Hz.\n\n' +
      'ANOTAÇÃO NO RODAPÉ (PROTOCOLO SALA ZERO — FRAGMENTO I/III):\n' +
      '"A cifra de 6 dígitos do COFRE SECRETO atrás da Sala das Máquinas começa com o número inteiro da ressonância ocular: [ 1 8 _ _ _ _ ]."';
    addCaseNote('Fragmento I do Cofre Secreto (18____)', 'Laudo da Enfermaria: os 2 primeiros dígitos da cifra de 6 dígitos do Cofre Secreto 1998 são 18.');
    openDocument('ENFERMARIA — LAUDO 1998', 'FRAGMENTO I DO COFRE', text, () => {
      markSecretClue('wallFan', 'FRAGMENTO I DO COFRE (18)');
      showSubtitle('LUCAS', 'Um Cofre Secreto atrás da Sala das Máquinas?! Esse laudo diz que os 2 primeiros dígitos da cifra são "18"... vou anotar!', 6.6);
    });
    return;
  }
  if (id === 'hide_infirm_bed') {
    enterHideSpot(HIDE_SPOTS.hide_infirm_bed);
    showSubtitle('LUCAS', 'Me arrastei pra baixo da maca hospitalar... ninguém me vê aqui.', 4.2);
    return;
  }
  if (id === 'door_infirm_daniel') {
    openSimpleDoor('infirmDanielOpen', 'infirmDaniel', 'door_infirm_daniel', 1.42, 'ACESSO ABERTO: ENFERMARIA ↔ DANIEL', 'Essa porta conecta a Enfermaria direto à Sala de Descanso do Daniel!');
    return;
  }
  if (id === 'door_infirm_north') {
    openSimpleDoor('infirmNorthOpen', 'infirmNorth', 'door_infirm_north', 1.42, 'CORREDOR OESTE-NORTE ABERTO', 'Corredor longo levando para a Cabine de Audiometria 1998.');
    return;
  }

  // =========================================================================
  // PASSO 4: CORREDOR B & SALA DE DANIEL (RÁDIO 89.4 MHz + ARMÁRIO 372 + COFRE -> CARTÃO BLOQUEADO)
  // =========================================================================
  if (id === 'corridor_sign') {
    audio.playSfx('metal_tap', 0.55);
    showSubtitle('LUCAS', '"Bloco C — Setor Acústico. Acesso restrito desde 1998." O Henrique disse que eram só arquivos comuns...', 5.6);
    return;
  }
  if (id === 'door_cb_daniel') {
    openSimpleDoor('cbDanielOpen', 'cbDaniel', 'door_cb_daniel', 1.42, 'SALA DE DANIEL ABERTA', 'Cheguei na Sala de Descanso do Daniel... o rádio dele ainda tá ligado na mesa.');
    return;
  }
  if (id === 'door_cb_east') {
    openSimpleDoor('cbEastOpen', 'cbEast', 'door_cb_east', -1.42, 'CORREDOR LESTE ABERTO', 'Corredor comprido conectando o Corredor B direto à Oficina de Manutenção Leste!');
    return;
  }
  if (id === 'daniel_note') {
    const text =
      '01:12 — O Sr. Henrique mentiu. Isso NÃO é pane elétrica.\n\n' +
      'Gravei o que descobri numa faixa limpa do meu rádio aqui na mesa. Circulei a frequência exata no PÔSTER ACÚSTICO na parede (89.4 MHz).\n\n' +
      'Tranquei meu Cartão Magnético do Arquivo no cofre da parede, mas o Henrique bloqueou ele remotamente — você vai precisar revalidar na CABINE DE AUDIOMETRIA passando pela Enfermaria!';
    addCaseNote('Página de Daniel (01:12)', 'Sintonize o rádio em 89.4 MHz (pôster na parede). Depois pegue o Cartão no Cofre e revalide na Cabine de Audiometria.');
    openDocument('SALA DE DANIEL — 01:12', 'PÁGINA ARRANCADA', text, () => {
      if (!p.readDanielPage) {
        p.readDanielPage = true;
        updateObjectiveUI();
        showSubtitle('LUCAS', '89.4 MHz no rádio... e depois vou precisar revalidar o cartão do cofre lá na Cabine de Audiometria!', 6.0);
      }
    });
    return;
  }
  if (id === 'daniel_board') {
    audio.playSfx('paper_rustle', 0.72);
    const text =
      'ESQUEMA DE ONDAS ACÚSTICAS (ANOTAÇÕES DE DANIEL)\n\n' +
      '"Abaixo de 20 Hz o ouvido não escuta — só os olhos e o estômago sentem a vibração."\n\n' +
      'CIRCULADO EM VERMELHO: "FAIXA LIMPA DO RÁDIO: 89.4 MHz"';
    addCaseNote('Pôster Acústico (89.4 MHz)', 'Frequência do rádio circulada por Daniel: 89.4 MHz.');
    openDocument('SALA DE DANIEL', 'PÔSTER ACÚSTICO', text, () => {
      if (!p.readDanielBoard) {
        p.readDanielBoard = true;
        updateObjectiveUI();
        showToast('PISTA: RÁDIO EM 89.4 MHz');
        showSubtitle('LUCAS', '89.4 MHz! Vou sintonizar o rádio do Daniel agora.', 5.2);
      }
    });
    return;
  }
  if (id === 'daniel_radio') {
    if (p.radioSolved) {
      showSubtitle('LUCAS', 'Já ouvi a gravação em 89.4 MHz — o código do cofre está dentro do armário do Daniel aqui na sala.', 5.2);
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
        'Colada atrás do gancho do casaco:\n"COFRE DO CARTÃO MAGNÉTICO: 3 - 7 - 2\nSe o cartão der erro na porta do Arquivo, revalide na Cabine de Audiometria!"';
      addCaseNote('Armário de Daniel (Cofre: 372)', 'Código do cofre na parede: 372.');
      openDocument('ARMÁRIO — PORTA INTERNA', 'ETIQUETA ESCONDIDA', text, () => {
        p.checkedLockerAfterRadio = true;
        syncComplexVisualState();
        updateObjectiveUI();
        showToast('CÓDIGO DO COFRE: 372');
        showSubtitle('LUCAS', 'Achei! 3-7-2! Agora vou abrir o cofre na parede pra pegar o Cartão Magnético!', 5.8);
      });
      return;
    }
    enterHideSpot(HIDE_SPOTS.daniel_locker);
    showSubtitle('LUCAS', 'Escondido dentro do armário do Daniel... dá pra espiar pela fresta.', 4.2);
    return;
  }
  if (id === 'daniel_safe') {
    if (p.hasBlockedCard) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', p.cardValidated ? 'O cofre está vazio — meu Cartão Magnético já foi revalidado!' : 'Já peguei o Cartão Magnético, mas está bloqueado. Preciso revalidar na Cabine de Audiometria (pela Enfermaria).', 5.6);
      return;
    }
    if (!p.radioSolved) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Cofre trancado com senha de 3 dígitos. Preciso sintonizar o rádio do Daniel (89.4 MHz) primeiro para descobrir onde está o código.', 5.6);
      return;
    }
    openKeypad('COFRE — SALA DE DANIEL', 'CÓDIGO DO COFRE', p.checkedLockerAfterRadio ? 'Código achado no armário: 372.' : 'Verifique dentro do armário do Daniel.', '372', () => {
      p.hasBlockedCard = true;
      p.checkedLockerAfterRadio = true;
      syncComplexVisualState();
      audio.playSfx('key_unlock', 0.85);
      addCaseNote('Passo 4: Cartão Magnético (Bloqueado)', 'Peguei o Cartão do Arquivo no cofre, mas a tarja foi desativada pelo Sr. Henrique. Preciso passar pela Enfermaria até a Cabine de Audiometria para revalidá-lo!');
      updateObjectiveUI();
      showToast('OBTIDO: CARTÃO MAGNÉTICO (BLOQUEADO)');
      showSubtitle('LUCAS', 'Peguei o Cartão Magnético, mas a etiqueta avisa: "BLOQUEADO — REVALIDAR NA CABINE DE AUDIOMETRIA". Vou seguir pela Enfermaria ao oeste!', 6.6);
    });
    return;
  }
  if (id === 'daniel_fridge') {
    audio.playSfx('metal_tap', 0.55);
    markSecretClue('mug', 'CAFÉ MORNO E RELÓGIO 01:48');
    showSubtitle('LUCAS', 'A caneca de café do Daniel em cima do frigobar ainda tá morna e o bilhete marca 01:48... ele esteve aqui há poucos minutos!', 5.6);
    return;
  }

  // =========================================================================
  // PASSO 5: CABINE DE AUDIOMETRIA 1998 (REVALIDAR CARTÃO + FRAGMENTO II: 98!)
  // =========================================================================
  if (id === 'lab_card_terminal') {
    if (p.cardValidated) {
      audio.playClick(620);
      showSubtitle('LUCAS', 'O terminal já regravou a tarja magnética — meu Cartão do Arquivo está ATIVO!', 4.8);
      return;
    }
    if (!p.hasBlockedCard) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Terminal de gravação de cartões magnéticos... preciso primeiro pegar o Cartão do Daniel no cofre da sala dele!', 5.8);
      return;
    }
    p.cardValidated = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.88);
    triggerFlash(0.28);
    addCaseNote('Passo 5: Cartão Magnético REVALIDADO!', 'O terminal da Cabine de Audiometria regravou a tarja! Agora posso abrir o Arquivo Analógico (pela porta leste daqui ou pelo Corredor B).');
    updateObjectiveUI();
    showToast('CARTÃO MAGNÉTICO ATIVO — ARQUIVO LIBERADO!');
    showSubtitle('LUCAS', 'LED verde! Revalidei o Cartão Magnético! Agora posso destrancar a porta leste daqui direto pro Arquivo Analógico!', 6.4);
    return;
  }
  if (id === 'lab_audio_report') {
    p.vaultClue2 = true;
    const text =
      'RELATÓRIO DE AUDIOMETRIA — PROJETO COVENTRY (1998)\n\n' +
      'TESTE #14 — Exposição contínua a 18.98 Hz (ressonância do globo ocular). 100% dos técnicos relataram presença imóvel e calafrios.\n\n' +
      'SELO DO COFRE ZERO (FRAGMENTO II/III):\n' +
      '"A câmara secreta atrás da turbina foi selada em 1998. Os dígitos centrais da cifra de 6 dígitos são os dois algarismos do ano: [ _ _ 9 8 _ _ ]."';
    addCaseNote('Fragmento II do Cofre Secreto (__98__)', 'Relatório da Audiometria: os 2 dígitos centrais da cifra do Cofre Secreto são 98 (ano 1998).');
    openDocument('CABINE DE AUDIOMETRIA — 1998', 'FRAGMENTO II DO COFRE', text, () => {
      markSecretClue('clock', 'FRAGMENTO II DO COFRE (98)');
      showSubtitle('LUCAS', 'Mais um pedaço da cifra do Cofre Secreto: os dígitos centrais são "98"! Falta só o último par!', 6.2);
    });
    return;
  }
  if (id === 'lab_decoy_btn') {
    audio.playClick(920);
    audio.playSfx('metal_tap', 0.92);
    alertStalker(-6.8, -15.0, 1.0);
    showToast('PULSO ACÚSTICO DISPARADO NA SALA DE DANIEL!');
    showSubtitle('LUCAS', 'Disparei um pulso de isca pelos alto-falantes da Sala de Daniel — se houver algo rondando, vai investigar lá!', 5.4);
    return;
  }
  if (id === 'door_lab_arch') {
    if (p.labArchOpen) return;
    if (!p.cardValidated) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', p.hasBlockedCard ? 'Leitor recusou o cartão (BLOQUEADO)! Passe no Terminal de Validação aqui na mesa da Cabine de Audiometria primeiro!' : 'Leitor de cartão magnético para o Arquivo Analógico. Preciso do Cartão do Daniel validado.', 6.2);
      return;
    }
    p.labArchOpen = true;
    p.archiveUnlocked = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.85);
    setTimeout(() => audio.playDoorOpen(), 220);
    updateObjectiveUI();
    showToast('ARQUIVO ANALÓGICO DESTRANCADO!');
    showSubtitle('LUCAS', 'O cartão validado abriu o Arquivo Analógico! Agora preciso achar a Fita VHS #04 sobre a mesa central.', 6.0);
    return;
  }
  if (id === 'archive_door_lock') {
    if (p.archiveUnlocked) return;
    if (!p.cardValidated) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', p.hasBlockedCard ? 'Cartão recusado (BLOQUEADO)! Preciso revalidar na Cabine de Audiometria pela Enfermaria antes de entrar no Arquivo.' : 'A porta do Arquivo exige Cartão Magnético validado (Cofre do Daniel -> Cabine de Audiometria).', 6.2);
      return;
    }
    p.archiveUnlocked = true;
    p.labArchOpen = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.85);
    setTimeout(() => audio.playDoorOpen(), 220);
    updateObjectiveUI();
    showToast('ARQUIVO ANALÓGICO ABERTO!');
    showSubtitle('LUCAS', 'O cartão validado destrancou o Arquivo! Vou pegar a Fita VHS #04 ali na mesa central.', 5.8);
    return;
  }
  if (id === 'door_lab_west') {
    openSimpleDoor('labWestOpen', 'labWest', 'door_lab_west', 1.42, 'CORREDOR NORTE-OESTE ABERTO', 'Um corredor técnico longo contornando até a entrada oeste da Sala das Máquinas.');
    return;
  }

  // =========================================================================
  // PASSO 6: ARQUIVO ANALÓGICO (FITA VHS #04 + FRAGMENTO III: 48!) -> SALA CFTV (ASSISTIR!)
  // =========================================================================
  if (id === 'archive_dossier') {
    p.vaultClue3 = true;
    const text =
      'DOSSIÊ INTERNO #1998-B (CONFIDENCIAL — DIRETORIA)\n\n' +
      'Após o estudo de Vic Tandy em Coventry (1998), instalamos a turbina de 18.98 Hz no Bloco C. O zumbido não gera apenas vultos — ele atrai uma presença física.\n\n' +
      'REGISTRO FINAL DA SALA ZERO (FRAGMENTO III/III):\n' +
      '"Todos os relógios param às 01:48. Feche o ciclo de 6 dígitos do Cofre Secreto atrás da turbina com o minuto travado: [ _ _ _ _ 4 8 ].\nCombine: [Frequência inteira] + [Ano] + [Minuto]."';
    addCaseNote('Fragmento III do Cofre Secreto (____48)', 'Dossiê 1998-B: os 2 últimos dígitos da cifra do Cofre Secreto são 48. Combine os 3 fragmentos (Enfermaria + Audiometria + Arquivo)!');
    openDocument('ARQUIVO — DOSSIÊ 1998-B', 'FRAGMENTO III DO COFRE', text, () => {
      markSecretClue('dossier', 'FRAGMENTO III DO COFRE (48)');
      p.readArchiveDossier = true;
      showSubtitle('LUCAS', 'Completei os 3 fragmentos da cifra secreta: Frequência inteira (18) + Ano (98) + Minuto (48)! Posso abrir o Cofre Secreto atrás da Sala das Máquinas!', 7.0);
    });
    return;
  }
  if (id === 'archive_vhs_box') {
    if (p.hasVhsTape) return;
    p.hasVhsTape = true;
    syncComplexVisualState();
    audio.playSfx('paper_rustle', 0.85);
    addCaseNote('Passo 6a: Fita VHS #04', 'Peguei a Fita VHS #04 no Arquivo! O único videocassete funcionando fica na Sala de Monitoramento CFTV ao leste.');
    updateObjectiveUI();
    showToast('OBTIDO: FITA VHS #04');
    showSubtitle('LUCAS', 'Achei a "FITA VHS #04 — SIGILOSO"! Agora vou atravessar a porta leste até a Sala de Monitoramento CFTV pra assistir no videocassete!', 6.4);
    return;
  }
  if (id === 'hide_ar_shelf') {
    enterHideSpot(HIDE_SPOTS.hide_ar_shelf);
    showSubtitle('LUCAS', 'Agachado atrás das estantes pesadas do Arquivo...', 4.2);
    return;
  }
  if (id === 'door_arch_cftv') {
    openSimpleDoor('archCftvOpen', 'archCftv', 'door_arch_cftv', -1.42, 'SALA CFTV ABERTA', 'Corredor curto levando direto à Sala de Monitoramento CFTV!');
    return;
  }
  if (id === 'cftv_vcr') {
    if (!p.hasVhsTape) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O videocassete da CFTV mostra "SEM FITA". Preciso pegar a Fita VHS #04 na mesa do Arquivo Analógico ao oeste.', 5.8);
      return;
    }
    if (p.vhsWatched) {
      showSubtitle('LUCAS', 'Já assisti à Fita #04! A Subestação ao norte abriu — preciso do Volante da Válvula na Oficina Leste.', 5.4);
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
        p.cftvSubOpen = true;
        state.freqDiscovered = true;
        state.tension = 0.78;
        syncComplexVisualState();
        audio.playSfx('breaker_clank', 0.85);
        setTimeout(() => audio.playDoorOpen(), 300);
        audio.playMusicTrack('machines', 0.20);
        addCaseNote('Passo 6b: Fita VHS #04 Assistida', '18.98 Hz atrai a Entidade! A Subestação destrancou ao norte — busque o Volante da Válvula na Oficina Leste (ao sul da CFTV) e feche a válvula na Subestação!');
        updateObjectiveUI();
        showToast('SUBESTAÇÃO DESTRANCADA — BUSQUE O VOLANTE NA OFICINA!');
      });
    }, 650);
    return;
  }
  if (id === 'door_cftv_office') {
    openSimpleDoor('cftvOfficeOpen', 'cftvOffice', 'door_cftv_office', 1.42, 'CORREDOR DA OFICINA ABERTO', 'Corredor de ligação descendo direto para a Oficina de Manutenção Leste!');
    return;
  }
  if (id === 'door_cftv_sub') {
    if (p.cftvSubOpen) return;
    if (!p.vhsWatched) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Porta da Subestação travada eletronicamente ao terminal CFTV. Preciso assistir à Fita VHS #04 no videocassete primeiro!', 6.0);
      return;
    }
    openSimpleDoor('cftvSubOpen', 'cftvSub', 'door_cftv_sub', 1.42, 'SUBESTAÇÃO ELÉTRICA ABERTA', 'Acesso liberado para a Subestação Elétrica!');
    return;
  }

  // =========================================================================
  // PASSO 7: OFICINA LESTE (VOLANTE + CHAVE CARRO) -> SUBESTAÇÃO (VÁLVULA DE PRESSÃO!)
  // =========================================================================
  if (id === 'door_es_office') {
    openSimpleDoor('esOfficeOpen', 'esOffice', 'door_es_office', 1.42, 'OFICINA LESTE ABERTA', 'Entrei na Oficina de Manutenção Leste!');
    return;
  }
  if (id === 'door_office_north') {
    openSimpleDoor('officeNorthOpen', 'officeNorth', 'door_office_north', 1.42, 'CORREDOR CFTV ABERTO', 'Corredor norte ligando a Oficina diretamente à Sala CFTV!');
    return;
  }
  if (id === 'office_valve_wheel') {
    if (p.hasValveWheel) return;
    p.hasValveWheel = true;
    syncComplexVisualState();
    audio.playSfx('metal_tap', 0.85);
    addCaseNote('Passo 7a: Volante da Válvula', 'Peguei o Volante metálico vermelho na bancada da Oficina Leste! Agora posso encaixá-lo na Válvula de Pressão da Subestação para destrancar a Sala das Máquinas.');
    updateObjectiveUI();
    showToast('OBTIDO: VOLANTE DA VÁLVULA');
    showSubtitle('LUCAS', 'Achei o Volante da Válvula na bancada da Oficina! Agora vou subir pela Sala CFTV até a Subestação e despressurizar a Sala das Máquinas!', 6.4);
    return;
  }
  if (id === 'office_toolbox') {
    audio.playSfx('metal_tap', 0.55);
    showSubtitle('LUCAS', 'Caixa de ferramentas da oficina cheia de porcas e graxa. O que eu preciso aqui é o Volante da Válvula e a chave no quadro.', 5.0);
    return;
  }
  if (id === 'serv_patio_key') {
    if (p.hasCarKey) return;
    p.hasCarKey = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.85);
    const text =
      'BILHETE PRESO AO CHAVEIRO DO CARRO (DANIEL)\n\n' +
      '"Meu carro está ligado com o pisca-alerta no Pátio.\n\n' +
      'ROTA DE FUGA ALTERNATIVA: se não quiser enfrentar a Sala das Máquinas, puxe o RELÉ DO PORTÃO DO PÁTIO na parede leste da Subestação Elétrica e volte correndo até o meu carro no Pátio!"';
    addCaseNote('Rota Alternativa: Chave do Carro', 'Peguei a chave do carro de Daniel na Oficina! Posso acionar o Relé do Portão na Subestação e fugir de carro pelo Pátio (Final E).');
    renderInventoryBar();
    saveCheckpoint();
    openDocument('OFICINA LESTE', 'CHAVE DO CARRO DE DANIEL', text, () => {
      showToast('OBTIDO: CHAVE DO CARRO (ROTA DE FUGA #2)');
      showSubtitle('LUCAS', 'A chave do carro do Daniel! Se eu puxar o Relé do Portão na Subestação, consigo escapar vivo pelo pátio!', 6.0);
    });
    return;
  }
  if (id === 'sub_pressure_valve') {
    if (p.valveClosed) {
      audio.playSfx('metal_tap', 0.55);
      showSubtitle('LUCAS', 'A tubulação já está despressurizada! As 3 entradas da Sala das Máquinas estão livres.', 4.8);
      return;
    }
    if (!p.hasValveWheel) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O eixo da Válvula de Pressão está sem o volante! Daniel escondeu o volante na bancada da Oficina Leste!', 6.0);
      return;
    }
    p.valveClosed = true;
    p.archMachCorOpen = true;
    p.subNorthOpen = true;
    p.machSouthOpen = true;
    p.machEastOpen = true;
    p.machWestOpen = true;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.94);
    audio.triggerHaptics([80, 40, 140], 100);
    triggerFlash(0.32);
    state.cameraShake = 0.28;
    setTimeout(() => audio.playDoorOpen(), 280);
    addCaseNote('Passo 7b: Sala das Máquinas Despressurizada!', 'Fechei a Válvula de Pressão com o Volante! Todas as 3 portas blindadas da Sala das Máquinas (Norte-Leste, Sul e Oeste) foram liberadas!');
    updateObjectiveUI();
    showToast('PRESSÃO ZERADA — SALA DAS MÁQUINAS ABERTA!');
    showSubtitle('LUCAS', 'A pressão caiu! As três portas blindadas da Sala das Máquinas destravaram — posso entrar logo aqui pelo corredor norte da Subestação!', 6.6);
    return;
  }
  if (id === 'sub_power_switch') {
    p.corridorPowerOff = !p.corridorPowerOff;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.88);
    showToast(p.corridorPowerOff ? 'LUZ DO CORREDOR B CORTADA' : 'LUZ DO CORREDOR B RELIGADA');
    showSubtitle('LUCAS', p.corridorPowerOff ? 'Cortei as fluorescentes do Corredor Central B.' : 'Religuei a iluminação do Corredor Central B.', 4.4);
    saveCheckpoint();
    return;
  }
  if (id === 'serv_gate_relay') {
    if (p.patioGateUnlocked) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'O relé do portão da rua já está liberado!', 4.2);
      return;
    }
    p.patioGateUnlocked = true;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.94);
    audio.triggerHaptics([90, 40, 150], 100);
    triggerFlash(0.32);
    state.cameraShake = 0.28;
    alertStalker(player.pos.x, player.pos.z, 1.0);
    addCaseNote('Portão da Rua Liberado', 'Acionei o Relé na Subestação — o Portão da Rua no Pátio está aberto para fugir com o carro de Daniel (Final E)!');
    saveCheckpoint();
    showToast('PORTÃO DO PÁTIO DESTRAVADO!');
    showSubtitle('LUCAS', 'O portão da rua lá fora destravou! Se eu estiver com a chave do carro do Daniel, posso voltar pro Pátio e fugir agora!', 6.4);
    return;
  }
  if (id === 'hide_sub_locker') {
    enterHideSpot(HIDE_SPOTS.hide_sub_locker);
    showSubtitle('LUCAS', 'Escondido no armário da Subestação... respiração baixa.', 4.0);
    return;
  }
  if (id === 'door_sub_north' || id === 'archive_mach_door' || id === 'door_mach_south' || id === 'door_mach_west' || id === 'door_mach_east') {
    if (!p.valveClosed) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'Porta blindada travada sob alta pressão! Preciso pegar o Volante na Oficina Leste e fechar a Válvula de Pressão na Subestação primeiro!', 6.2);
      return;
    }
    p.archMachCorOpen = true;
    p.subNorthOpen = true;
    p.machSouthOpen = true;
    p.machWestOpen = true;
    p.machEastOpen = true;
    syncComplexVisualState();
    audio.playDoorOpen();
    saveCheckpoint();
    showToast('ACESSO À SALA DAS MÁQUINAS ABERTO');
    return;
  }

  // =========================================================================
  // PASSO 8: SALA DAS MÁQUINAS (DISJUNTORES A & B + CONSOLE FINAL)
  // =========================================================================
  if (id === 'sm_turbine') {
    audio.playSfx('metal_tap', 0.7);
    if (p.breakerA && p.breakerB) {
      showSubtitle('LUCAS', 'A turbina gigante parou em 0.00 Hz... o zumbido constante finalmente cessou, mas o silêncio dá ainda mais arrepio.', 5.8);
    } else {
      showSubtitle('LUCAS', 'É essa turbina colossal que gera os 18.98 Hz constantes pelo prédio inteiro! Preciso cortar os Disjuntores A (oeste) e B (leste)!', 6.2);
    }
    return;
  }
  if (id === 'sm_breaker_a') {
    if (p.breakerA) {
      showSubtitle('LUCAS', 'Disjuntor A já está cortado.', 3.2);
      return;
    }
    p.breakerA = true;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.94);
    alertStalker(player.pos.x, player.pos.z, 1.0);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.35;
    if (settings.monster === 'on') {
      figure.visible = true;
      setFigureFace('horror');
      figure.position.set(3.2, 0.0, -50.2);
    }
    lMachRed.intensity = 1.0;
    setTimeout(() => { lMachRed.intensity = 5.5; }, 550);
    checkMachineBreakers();
    return;
  }
  if (id === 'sm_breaker_b') {
    if (p.breakerB) {
      showSubtitle('LUCAS', 'Disjuntor B já está cortado.', 3.2);
      return;
    }
    p.breakerB = true;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.94);
    alertStalker(player.pos.x, player.pos.z, 1.0);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.35;
    if (settings.monster === 'on') {
      figure.visible = true;
      setFigureFace('horror');
      figure.position.set(-3.2, 0.0, -50.2);
    }
    lMachRed.intensity = 1.0;
    setTimeout(() => { lMachRed.intensity = 5.5; }, 550);
    checkMachineBreakers();
    return;
  }
  if (id === 'final_console') {
    if (!p.breakerA || !p.breakerB) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O console está em sobrecarga! Preciso desligar os 2 disjuntores de fase nas paredes laterais da Sala das Máquinas primeiro!', 5.8);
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
    return;
  }

  // =========================================================================
  // SALA SECRETA: COFRE ACÚSTICO 1998 ("SALA ZERO") — PUZZLE DIFÍCIL (189848)!
  // =========================================================================
  if (id === 'vault_keypad') {
    if (p.vaultUnlocked) return;
    const f1 = p.vaultClue1 ? '18' : '__';
    const f2 = p.vaultClue2 ? '98' : '__';
    const f3 = p.vaultClue3 ? '48' : '__';
    const hint = `Cifra de 6 dígitos [Frequência + Ano + Minuto]: ${f1} ${f2} ${f3} (Enfermaria + Audiometria + Arquivo)`;
    openKeypad('COFRE SECRETO 1998 — SALA ZERO', 'CIFRA MESTRA (6 DÍGITOS)', hint, '189848', () => {
      p.vaultUnlocked = true;
      syncComplexVisualState();
      audio.playSfx('breaker_clank', 0.96);
      setTimeout(() => audio.playDoorOpen(), 320);
      triggerFlash(0.42);
      state.cameraShake = 0.30;
      addCaseNote('SALA SECRETA ABERTA: COFRE 1998', 'Decifrei a cifra 189848 e abri a porta blindada atrás da turbina! Existe uma câmara oculta chamada "Sala Zero".');
      saveCheckpoint();
      showToast('COFRE SECRETO 1998 DESTRANCADO!!');
      showSubtitle('LUCAS', 'A porta do cofre atrás da turbina abriu!! O que o Sr. Henrique escondeu nessa Sala Zero desde 1998?!', 6.8);
    });
    return;
  }

  if (id === 'vault_master_tape') {
    if (!p.vaultMasterTaken) {
      p.vaultMasterTaken = true;
      syncComplexVisualState();
      markSecretClue('rod', 'DIAPASÃO / OSCILADOR');
      markSecretClue('wallFan', 'FRAGMENTO I');
      markSecretClue('clock', 'FRAGMENTO II');
      markSecretClue('dossier', 'FRAGMENTO III');
      markSecretClue('mug', 'PROVA MESTRA DA SALA ZERO');
      audio.playSfx('vhs_insert', 0.9);
      triggerFlash(0.38);
      const text =
        'GRAVAÇÃO MATRIZ ZERO — COFRE ACÚSTICO 1998\n\n' +
        'Este oscilador original de 1998 alimenta a turbina inteira do Bloco C em 18.98 Hz. A gravação prova que o Sr. Henrique mantinha o experimento ilegalmente para estudar o colapso perceptivo em vigias noturnos.\n\n' +
        'VOCÊ OBTÉM A PROVA DEFINITIVA: o FINAL C SECRETO ("O DESTINO DE DANIEL") agora está 100% desbloqueado no Console da Sala das Máquinas!';
      addCaseNote('PROVA MESTRA: Fita Zero (1998)', 'Coletada dentro do Cofre Secreto atrás da Sala das Máquinas! Desbloqueia imediatamente o FINAL C SECRETO.');
      openDocument('COFRE SECRETO 1998 — SALA ZERO', 'FITA MATRIZ ZERO', text, () => {
        showToast('FINAL C SECRETO DESBLOQUEADO!');
        showSubtitle('LUCAS', 'Essa fita matriz prova TUDO sobre o Projeto Coventry e o Sr. Henrique! Agora posso desbloquear o Final Secreto no console!', 6.8);
      });
    } else {
      showSubtitle('LUCAS', 'Já recolhi a Fita Matriz Zero do oscilador original de 1998.', 4.6);
    }
    return;
  }

  if (id === 'vault_daniel_bag') {
    const text =
      'MOCHILA DE SOBREVIVÊNCIA DE DANIEL\n\n' +
      'Dentro há um relógio de pulso parado exatamente em 01:48, lanternas sobressalentes e um bilhete rabiscado às pressas:\n\n' +
      '"Consegui decifrar 18-98-48 e entrar no Cofre Zero. O Henrique achou que eu não ia descobrir. Se você chegou até aqui, Lucas, leve a Fita Matriz do pedestal e desligue a turbina!"';
    openDocument('COFRE SECRETO 1998', 'MOCHILA DE DANIEL', text, () => {
      showSubtitle('LUCAS', 'O Daniel esteve aqui dentro do cofre antes de mim! Ele descobriu a cifra 189848 e deixou a prova no pedestal!', 6.2);
    });
    return;
  }

  if (id === 'vault_monitor') {
    audio.playClick(740);
    showSubtitle('LUCAS', 'O monitor panorâmico do Cofre mostra todas as salas do Bloco C pulsando em 18.98 Hz — era daqui que monitoravam tudo em segredo!', 6.2);
    return;
  }

  // =========================================================================
  // PUZZLE SECRETO DE 5 PASSOS -> 2 CÂMARAS CAMUFLADAS NA PAREDE (SEM PORTA!)
  // =========================================================================
  if (id === 'sec_step2_sink') {
    if (p.secStep2) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'Já girei o registro oculto sob a pia. O próximo mecanismo fica no armário de remédios da Enfermaria.', 5.0);
      return;
    }
    if (!p.secStep1) {
      audio.playSfx('metal_tap', 0.45);
      showSubtitle('LUCAS', 'Pias secas e enferrujadas... o registro embaixo parece travado. Não vejo motivo pra mexer nisso agora.', 4.8);
      return;
    }
    if (!p.hasScrewdriver) {
      audio.playErrorBuzz();
      showSubtitle('LUCAS', 'O registro oculto sob a pia precisa de uma chave de fenda para destravar! Acho que tem uma na caixa de ferramentas vermelha do Hall.', 5.8);
      return;
    }
    p.secStep2 = true;
    audio.playSfx('breaker_clank', 0.84);
    state.cameraShake = 0.16;
    addCaseNote('Segredo 2/5: Registro do Vestiário', 'Destravei o registro sob as pias com a chave de fenda. Um trinco ecoou na alvenaria! Pista gravada no cano: "Fundo falso do Armário de Remédios da Enfermaria".');
    saveCheckpoint();
    showToast('MECANISMO OCULTO 2/5 ATIVADO!');
    showSubtitle('LUCAS', 'Girei o registro e ouvi um trinco pesado dentro das paredes! No cano tá riscado: "ARMÁRIO DE REMÉDIOS — ENFERMARIA"!', 6.4);
    return;
  }

  if (id === 'sec_step3_medcab') {
    if (p.secStep3) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'Já acionei o relé escondido atrás dos frascos. Ouvi algo destravando na Cadeira de Testes da Cabine de Audiometria!', 5.2);
      return;
    }
    if (!p.secStep2) {
      audio.playSfx('metal_tap', 0.45);
      showSubtitle('LUCAS', 'Só frascos vazios de sedativo de 1998 no armário da Enfermaria. Nada útil à primeira vista.', 4.6);
      return;
    }
    p.secStep3 = true;
    audio.playSfx('breaker_clank', 0.88);
    triggerFlash(0.24);
    state.cameraShake = 0.18;
    addCaseNote('Segredo 3/5: Relé da Enfermaria', 'Atrás do fundo falso do armário de remédios havia um relé invertido! Acionei e um estalo veio da Cadeira de Testes atrás do vidro na Cabine de Audiometria.');
    saveCheckpoint();
    showToast('MECANISMO OCULTO 3/5 ATIVADO!');
    showSubtitle('LUCAS', 'Um relé escondido no fundo falso do armário de remédios! Acionei — e algo estalou lá na Cadeira de Testes da Cabine de Audiometria!', 6.6);
    return;
  }

  if (id === 'sec_step4_chair') {
    if (p.secStep4) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'O seletor debaixo da cadeira já foi virado — a parede falsa oeste no começo do Corredor Central B abriu!', 5.4);
      return;
    }
    if (!p.secStep3) {
      audio.playSfx('metal_tap', 0.45);
      showSubtitle('LUCAS', 'Uma cadeira de testes com cintos de couro atrás do vidro espelhado... dá arrepio só de olhar.', 4.8);
      return;
    }
    p.secStep4 = true;
    p.secWallAOpen = true;
    syncComplexVisualState();
    audio.playSfx('breaker_clank', 0.96);
    audio.playStinger();
    triggerFlash(0.35);
    state.cameraShake = 0.34;
    addCaseNote('Segredo 4/5: PAREDE FALSA I ABERTA!', 'Girei o seletor escondido embaixo da Cadeira de Testes! Um trecho inteiro da parede OESTE no início do Corredor Central B deslizou revelando uma Câmara Oculta sem porta!');
    saveCheckpoint();
    showToast('PAREDE FALSA I DESLIZOU NO CORREDOR CENTRAL B!');
    showSubtitle('LUCAS', 'Um estrondo de concreto lá no Corredor Central B!! A parede oeste perto da entrada abriu — havia uma sala emparedada ali esse tempo todo!!', 7.0);
    return;
  }

  if (id === 'sec_cam1_mural') {
    const text =
      'MURAL DOS VIGIAS APAGADOS — PROJETO BLOCO C (1995–1998)\n\n' +
      'Seis fichas funcionais pregadas na parede da sala emparedada. Todas terminam com o mesmo carimbo vermelho: "CONTATO ÀS 01:48 — MEMÓRIA REINICIADA".\n\n' +
      'FICHA #05: DANIEL FERREIRA — TURNO ATUAL.\n' +
      'FICHA #06: LUCAS MENDES — FOTO DATADA DE 14 NOV 1995 (HÁ 3 ANOS!!).\n\n' +
      'ANOTAÇÃO NO CANTO: "A segunda parede falsa no fundo leste do Corredor B só abre inserindo o PINO ESTRUTURAL no Rack de Servidores da Sala CFTV."';
    addCaseNote('Câmara Oculta I: Fichas de 1995', 'Choque: minha própria foto está na Ficha #06 datada de 1995 ("Ciclo 06 — Memória Reiniciada")! Para abrir a 2ª parede falsa, leve o Pino Estrutural até o Rack da Sala CFTV.');
    openDocument('CÂMARA OCULTA I — EMPAREDADA', 'MURAL DOS 6 VIGIAS', text, () => {
      audio.playStinger();
      showSubtitle('LUCAS', 'Essa... essa foto na Ficha #06 sou EU em 1995?! Eu já trabalhei aqui antes?! Preciso levar esse Pino Estrutural até o Rack da Sala CFTV!', 7.4);
    });
    return;
  }

  if (id === 'sec_cam1_key') {
    if (p.hasResKey) return;
    p.hasResKey = true;
    syncComplexVisualState();
    audio.playSfx('key_unlock', 0.88);
    renderInventoryBar();
    addCaseNote('Pino de Ressonância Estrutural', 'Recolhido na Câmara Oculta I. Encaixa no Rack de Servidores oculto na Sala CFTV para abrir a 2ª parede falsa (Passo 5/5).');
    saveCheckpoint();
    showToast('OBTIDO: PINO ESTRUTURAL (SEGREDO 4/5)');
    showSubtitle('LUCAS', 'Peguei o Pino de Ressonância Estrutural! O mural diz pra encaixar no Rack de Servidores da Sala CFTV!', 6.0);
    return;
  }

  if (id === 'sec_step5_rack') {
    if (p.secWallBOpen) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'O Pino Estrutural já está travado no rack — a segunda parede falsa no lado leste do Corredor Central B abriu!', 5.6);
      return;
    }
    if (!p.hasResKey) {
      audio.playSfx('metal_tap', 0.5);
      showSubtitle('LUCAS', 'Rack metálico de servidores da CFTV. Há um encaixe hexagonal vazio na lateral, mas não tenho nada que caiba aqui.', 5.4);
      return;
    }
    p.secWallBOpen = true;
    syncComplexVisualState();
    renderInventoryBar();
    audio.playSfx('breaker_clank', 0.98);
    audio.playStinger();
    triggerFlash(0.45);
    state.cameraShake = 0.38;
    addCaseNote('Segredo 5/5: PAREDE FALSA II ABERTA!', 'Encaixei o Pino Estrutural no Rack da CFTV! A segunda parede falsa no lado LESTE do Corredor Central B (próximo ao Arquivo) deslizou revelando o ARQUIVO ZERO — TURNO #07!');
    saveCheckpoint();
    showToast('SEGREDO 5/5 CONCLUÍDO — PAREDE FALSA II ABERTA NO CORREDOR B!');
    showSubtitle('LUCAS', 'A segunda parede oculta no lado leste do Corredor Central B acabou de deslizar!! Preciso voltar lá e descobrir o que esconderam!', 7.0);
    return;
  }

  if (id === 'sec_cam2_truth') {
    p.secTruthFound = true;
    p.vaultMasterTaken = true; // Garante desbloqueio do Final C + Revelação Suprema!
    audio.playStinger();
    triggerFlash(0.42);
    const text =
      'ARQUIVO ZERO — FITA "LUCAS — TURNO #07" (NÃO MOSTRAR AO OPERADOR)\n\n' +
      '[VOZ DO SR. HENRIQUE — GRAVAÇÃO PRIVADA]:\n' +
      '"Se você abriu esta parede, Lucas, então a limpeza de memória falhou outra vez. Ouça bem antes de tocar nos disjuntores:\n\n' +
      'A turbina de 18.98 Hz NUNCA foi construída para atrair a Entidade. Ela foi construída em 1995 para MANTER A FENDA SELADA DENTRO DO BLOCO C. Toda vez que um vigia desliga a turbina achando que está se salvando, o campo cai por um segundo às 01:48 — e nós precisamos apagar a noite inteira e recomeçar o turno."\n\n' +
      '[ALERTA PISCANTE NO MONITOR — 02:14]:\n' +
      '>>> ERRO CRÍTICO NO TURNO #07: O RELÓGIO PAROU ÀS 01:48 ANTES DA TURBINA SER DESLIGADA.\n' +
      '>>> SE O SELO JÁ CAIU ANTES DE VOCÊ CHEGAR... O QUE ESTAVA NO ACOSTAMENTO DA ESTRADA — E O QUE ESTÁ TE ESPERANDO LÁ FORA NO PÁTIO AGORA? <<<';
    addCaseNote('A GRANDE REVELAÇÃO (TURNO #07 — EM ABERTO)', '18.98 Hz era o SELO que prendia aquilo aqui dentro, não a isca! E no Turno #07 o selo rompeu ANTES da turbina parar... o que saiu pro lado de fora?!');
    saveCheckpoint();
    openDocument('CÂMARA OCULTA II — ARQUIVO ZERO', 'REVELAÇÃO: TURNO #07', text, () => {
      showToast('REVELAÇÃO SUPREMA DESCOBERTA (HISTÓRIA EM ABERTO!)');
      showSubtitle('LUCAS', 'A turbina de 18.98 Hz era o SELO pra prender aquilo aqui dentro?! E se o selo já rompeu às 01:48 antes de eu chegar... o que saiu pro lado de fora?!', 8.2);
    });
    return;
  }
}

function openChoiceScreen() {
  state.mode = 'choice';
  state.eyePressure = 0;
  if (ui.panicVignette) ui.panicVignette.style.opacity = '0';
  const clues = countSecretClues();
  if (ui.choiceCBtn) {
    ui.choiceCBtn.classList.toggle('hidden', !(clues >= 4 || state.puzzles.vaultMasterTaken));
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
    showSubtitle('LUCAS', 'Os dois disjuntores caíram... a turbina parou em 0.00 Hz, o zumbido sumiu e meu celular está tocando no console?!', 6.4);
  } else {
    showToast('1/2 DISJUNTORES CORTADOS — FALTA O OUTRO LADO!');
    showSubtitle('LUCAS', 'A vibração diminuiu pela metade! Preciso correr pro outro disjuntor do lado oposto da sala!', 5.8);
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
  const clueHint = clues >= 4 ? `Você coletou ${clues}/5 indícios secretos.` : `Indícios secretos coletados: ${clues}/5 (encontre 4 ou abra o Cofre Secreto 1998 para o Final C).`;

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
    ui.endingTag.textContent = `FINAL C SECRETO — COFRE 1998 (${clues}/5 INDÍCIOS)`;
    ui.endingTitle.textContent = 'O DESTINO DE DANIEL';
    ui.endingText.textContent =
      'Com a Fita Matriz Zero e os fragmentos secretos do Cofre 1998, você expõe toda a verdade sobre o Projeto Coventry. Daniel não morreu: ele decifrou a cifra 189848 antes de você, deixou as pistas para trás e escapou com uma cópia do dossiê para a imprensa. Na manhã seguinte, o Bloco C e a Sala Zero foram lacrados para sempre — e a turbina nunca mais girou.';
    ui.endingMeta.textContent = 'Parabéns! Você desbloqueou o Final C Secreto descobrindo os segredos do Bloco C e do Cofre 1998.';
  } else if (ending === 'D') {
    audio.setDreadFrequency(0.45);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 280);
    ui.endingTag.textContent = 'FINAL D — COLAPSO DE FASE (FASE ZERO)';
    ui.endingTitle.textContent = 'O PRÓXIMO VIGIA';
    ui.endingText.textContent =
      'A Deriva de Fase atingiu o colapso total. Seus olhos pararam de distinguir a parede do vulto cinza, e os ecos dos seus próprios passos preencheram o corredor em 18.98 Hz. Na noite seguinte, exatamente às 01:48, um celular toca sobre um criado-mudo do outro lado da cidade — e a voz abafada na linha pedindo ajuda para o próximo técnico é a sua.';
    ui.endingMeta.textContent = 'Dica: use o Rádio em Antifase (-18.98 Hz) e os 7 Esconderijos espalhados pelo Bloco C para sobreviver!';
  } else if (ending === 'E') {
    audio.setDreadFrequency(0.0);
    triggerFlash(0.45);
    ui.endingTag.textContent = 'FINAL E — ROTA DE FUGA PELO PÁTIO';
    ui.endingTitle.textContent = 'FUGA NA CHUVA';
    ui.endingText.textContent =
      'Você disparou pelo complexo, atravessou o portão destravado sob a tempestade e deu partida no carro de Daniel. Pelo retrovisor, uma silhueta de dois metros ficou imóvel sob os postes do Bloco C enquanto a ressonância de 18.98 Hz sumia atrás da chuva. Você escapou vivo — mas o segredo do Cofre 1998 ainda pulsa no escuro.';
    ui.endingMeta.textContent = `Rota tática alternativa concluída! ${clueHint} Experimente também descer até a Sala das Máquinas e abrir o Cofre Secreto 1998!`;
  } else {
    audio.setDreadFrequency(0.0);
    audio.playStinger();
    triggerScareFrame('./assets/textures_ps1/face_horror_ps1.png', 220);
    ui.endingTag.textContent = 'FINAL B — A VERDADE DO BLOCO C';
    ui.endingTitle.textContent = 'SENSAÇÃO DE PRESENÇA';
    ui.endingText.textContent =
      'No silêncio absoluto de 0.00 Hz, você encarou a Presença e atendeu a chamada. A figura ao lado da turbina parou de tremer. Do outro lado da linha havia apenas a sua própria voz repetida com 1 segundo de atraso. A sala ficou vazia — e na capa do livro de ocorrências que você carregou desde o Hall, o nome do vigia nunca foi Daniel. Sempre foi Lucas.';
    ui.endingMeta.textContent = `${clueHint} Existem 5 finais possíveis (A, B, C, D e E).`;
  }
}

// ======================================================
// 14. RESET, SAVE/RESTORE & EVENTOS DE MENU (V5.0: INÍCIO SAINDO DO CARRO NA CHUVA!)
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
  stalker.node = 'cb_n';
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
  if (ui.mapModal) ui.mapModal.classList.add('hidden');
  if (ui.touchControls) ui.touchControls.classList.remove('hidden');
  if (ui.crosshair) ui.crosshair.classList.remove('hidden');
  floorTapMarker.visible = false;
  if (ui.panicVignette) ui.panicVignette.style.opacity = '0';

  state.unlockedNotes = saved && Array.isArray(saved.unlockedNotes) ? [...saved.unlockedNotes] : [];
  Object.keys(state.puzzles).forEach((k) => {
    if (k === 'fusesInstalled') {
      state.puzzles[k] = saved && saved.puzzles ? Number(saved.puzzles[k] || 0) : 0;
    } else {
      state.puzzles[k] = saved && saved.puzzles ? !!saved.puzzles[k] : false;
    }
  });
  Object.keys(state.secretClues).forEach((k) => {
    state.secretClues[k] = saved && saved.secretClues ? !!saved.secretClues[k] : false;
  });

  syncComplexVisualState();
  updateAntiPhaseBtnUI();
  giantFanPivot.rotation.z = 0;
  Object.keys(doorLeaves).forEach((k) => {
    if (doorLeaves[k]) doorLeaves[k].rotation.y = doorTargets[k] || 0;
  });
  if (secWallAPanel) secWallAPanel.position.z = state.puzzles.secWallAOpen ? -7.70 : -6.40;
  if (secWallBPanel) secWallBPanel.position.z = state.puzzles.secWallBOpen ? -19.90 : -18.60;

  audio.stopBusyToneLoop();
  audio.stopCarEngineLoop();
  audio.stopRadioStatic();

  if (state.unlockedNotes.length === 0) {
    addCaseNote('Ligação às 01:48', 'Sr. Henrique ligou dizendo que Daniel sumiu no Bloco C após ouvir um zumbido constante. A linha caiu antes de terminar.');
  }

  if (saved && Array.isArray(saved.pos) && isWalkable(saved.pos[0], saved.pos[1], true)) {
    player.pos.set(saved.pos[0], 1.52, saved.pos[1]);
    player.yaw = typeof saved.yaw === 'number' ? saved.yaw : 0.05;
  } else {
    // V5.0: Começa SAINDO DO CARRO DE LUCAS no Pátio Externo sob a chuva, olhando para o Bloco C e o carro de Daniel!
    player.pos.set(-2.4, 1.52, 10.2);
    player.yaw = 0.05;
  }
  player.pitch = -0.05;
  playerHandGroup.visible = true;
  torchPrevYaw = player.yaw;
  torchPrevPitch = player.pitch;
  syncFlashlightVisuals(1.0);
  figure.visible = false;

  const p = state.puzzles;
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
  audio.setRainVolume(player.pos.z > 4.0 ? 0.44 : 0.14);
  audio.setDreadFrequency(p.breakerA && p.breakerB ? 0.0 : 0.24);
  audio.startRodHum();
  audio.setRodHumVolume(0.0001);

  if (saved) {
    showToast(`CHECKPOINT RESTAURADO — PASSO ${state.chapter}/8`);
    showSubtitle('LUCAS', 'Voltando exatamente de onde parei. Vamos seguir os objetivos no Bloco C.', 4.8);
  } else {
    setTimeout(() => audio.playSfx('door_close', 0.78), 320);
    showSubtitle('LUCAS', 'Saí do carro sob essa tempestade... Dá pra sentir um zumbido estranho no ar até aqui fora! O carro do Daniel tá ali na direita, mas a porta do Bloco C tá trancada — vou na Guarita à esquerda pegar a chave!', 7.4);
  }
}

if (ui.hudMuteBtn) {
  ui.hudMuteBtn.addEventListener('click', () => {
    if (!audio.initialized) audio.init();
    audio.toggleMute();
  });
}

// ======================================================
// 14B. SISTEMA DE CONFIGURAÇÕES (QUALIDADE PS1, HUD, CONTROLES, MONSTRO & MODO GOD DEV!)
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
  godMode: 'off',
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
  syncOptionPills(ui.optGodMode, settings.godMode);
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
  if (ui.mapModal) ui.mapModal.classList.add('hidden');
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
bindPillGroup(ui.optGodMode, 'godMode');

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
    const glideZ = -6.0 - ((t * 0.42) % 10.5);
    camera.position.set(Math.sin(t * 0.35) * 0.16, 1.52 + Math.sin(t * 0.9) * 0.018, glideZ);
    camera.lookAt(Math.sin(t * 0.25) * 0.12, 1.40, glideZ - 8.0);
    lCorr2.intensity = Math.sin(now * 0.018) > 0.92 ? 0.25 : 1.55;
    // Silhueta distante no fundo escuro do corredor de 20m (aparece e some com a estática!)
    figure.visible = Math.sin(t * 0.42) > -0.35;
    figure.position.set(0.0, 0.0, -21.8);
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

  const isGod = settings.godMode === 'on';
  const speed = (state.crouched ? 1.65 : 2.95) * (isGod ? 1.55 : 1.0);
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
    if (isGod) {
      // MODO GOD (DEV): atravessa apenas paredes verticais mantendo altura fixa no piso!
      player.pos.x = Math.max(-20.0, Math.min(20.0, nextX));
      player.pos.z = Math.max(-64.0, Math.min(18.0, nextZ));
    } else {
      const movedX = isWalkable(nextX, player.pos.z);
      if (movedX) player.pos.x = nextX;
      const movedZ = isWalkable(player.pos.x, nextZ);
      if (movedZ) player.pos.z = nextZ;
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

  // Susto cinematográfico no Corredor Central B (só dispara se o Monstro estiver ATIVADO nas Opções!)
  if (settings.monster === 'on' && state.puzzles.corridorUnlocked && !state.corridorScareDone && player.pos.z < -10.5 && Math.abs(player.pos.x) < 1.6) {
    state.corridorScareDone = true;
    state.tension = 0.72;
    lCorr2.intensity = 0.0;
    audio.playStinger();
    triggerFlash(0.32);
    state.cameraShake = 0.24;
    figure.visible = false;
    setTimeout(() => { lCorr2.intensity = state.puzzles.corridorPowerOff ? 0.0 : 1.35; }, 650);
    showSubtitle('LUCAS', 'Quem estava parado ali no meio do corredor?! A luz piscou e sumiu!', 5.2);
  }

  // Controle de luz do Corredor B (respeita a Chave Geral da Subestação!)
  if (state.puzzles.corridorPowerOff) {
    lCorr1.intensity = 0.0;
    lCorr2.intensity = 0.0;
    lCorr3.intensity = 0.0;
  } else {
    lCorr1.intensity = 1.45;
    lCorr3.intensity = 0.95;
    if (state.corridorScareDone || state.puzzles.corridorUnlocked) {
      lCorr2.intensity = Math.sin(now * 0.03) > 0.92 ? 0.22 : 1.35;
    } else {
      lCorr2.intensity = 1.35;
    }
  }

  // Pátio Externo: pisca-alerta do carro do Daniel + chuva 3D + som de chuva mais alto ao ar livre!
  lPatioHazard.intensity = (Math.floor(now / 460) % 2 === 0) ? 3.2 : 0.25;
  if (patioRainPoints.visible) {
    const pArr = patioRainGeo.attributes.position.array;
    for (let i = 0; i < PATIO_RAIN_COUNT; i++) {
      pArr[i * 3 + 1] -= dt * 8.2;
      if (pArr[i * 3 + 1] < 0.05) pArr[i * 3 + 1] = 4.8 + Math.random() * 0.6;
    }
    patioRainGeo.attributes.position.needsUpdate = true;
  }
  audio.setRainVolume(player.pos.z > 4.0 ? 0.46 : 0.14);

  // Haste metálica / diapasão vibrando na mesa do Hall com SOM ESPACIAL REAL por proximidade!
  if (foilBladeMesh) {
    const vibAmp = state.puzzles.breakerA && state.puzzles.breakerB ? 0.0 : 0.075;
    foilBladeMesh.rotation.z = Math.sin(now * 0.08) * vibAmp;
  }
  if (player.pos.z > -4.0 && player.pos.z < 4.0 && player.pos.x > -5.0 && player.pos.x < 5.0 && !(state.puzzles.breakerA && state.puzzles.breakerB)) {
    const dRod = Math.hypot(player.pos.x - 3.65, player.pos.z - 0.40);
    const rodVol = Math.max(0.14, Math.min(0.68, 0.72 - dRod * 0.12));
    audio.setRodHumVolume(rodVol);
  } else {
    audio.setRodHumVolume(0.0001);
  }
  const fanSpeed = state.puzzles.breakerA && state.puzzles.breakerB ? 0.0 : state.puzzles.breakerA || state.puzzles.breakerB ? 0.025 : 0.06;
  if (fanSpeed > 0 && giantFanBlades.length > 0) {
    giantFanPivot.rotation.z += fanSpeed;
  }

  // Animação suave de TODAS as 24 portas hinged + 2 Painéis de Parede Falsa deslizantes do Mega Complexo V5.0!
  const doorEase = Math.min(1, dt * 3.2);
  for (const k in doorLeaves) {
    const leaf = doorLeaves[k];
    if (leaf) leaf.rotation.y += ((doorTargets[k] || 0) - leaf.rotation.y) * doorEase;
  }
  if (secWallAPanel) {
    const tZ = state.puzzles.secWallAOpen ? -7.70 : -6.40;
    secWallAPanel.position.z += (tZ - secWallAPanel.position.z) * Math.min(1, dt * 2.0);
  }
  if (secWallBPanel) {
    const tZ = state.puzzles.secWallBOpen ? -19.90 : -18.60;
    secWallBPanel.position.z += (tZ - secWallBPanel.position.z) * Math.min(1, dt * 2.0);
  }

  if (state.phoneRinging && state.chapter === 8) {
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

  // V5.0: RESSONÂNCIA CONSTANTE DE 18.98 Hz (presente desde o Pátio na chuva, intensificando até a Sala das Máquinas e zerando em 0.00 Hz ao parar a turbina!)
  const lookingAtFig = figure.visible && isFigureInCenterView();
  const stalkerProx = updateStalkerAI(dt, now, lookingAtFig);
  const turbineStopped = state.puzzles.breakerA && state.puzzles.breakerB;
  const baseResonance = turbineStopped
    ? 0.0
    : player.pos.z <= -42.0
    ? 0.80
    : player.pos.z <= -19.5
    ? 0.50
    : player.pos.z <= 4.0
    ? 0.36
    : 0.22;
  let dreadIntensity = Math.max(baseResonance, stalkerProx * 0.78);
  if (lookingAtFig) {
    const dist = figure.position.distanceTo(player.pos);
    dreadIntensity = Math.max(dreadIntensity, Math.min(1.0, (9.5 - dist) / 6.5));
  }
  if (state.vacuumTimer > 0 || turbineStopped) dreadIntensity = 0.0;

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
    settings.godMode !== 'on' &&
    state.vacuumTimer <= 0 &&
    figure.visible &&
    stalker.mode !== 'RECOIL' &&
    ((lookingAtFig && fDistNow < 6.0) || (player.pos.z < -42.0 && Math.abs(player.pos.x) < 7.0 && state.puzzles.breakerA !== state.puzzles.breakerB));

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

  // Música Dinâmica em 3 Camadas + Ressonância Constante 18.98 Hz + Batimentos Binaurais + Vácuo de Antifase!
  audio.setDreadFrequency(dreadIntensity);
  const tensionLayer = Math.max(baseResonance * 0.42, stalkerProx * 0.85, (state.phaseLevel - 1) * 0.22);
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
  const godTag = settings.godMode === 'on' ? ' <span style="color:#7cffc2">[GOD]</span>' : '';
  ui.roomName.innerHTML = `${currentRoom} — <span id="hud-hz">${hzText}</span>${godTag}`;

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
