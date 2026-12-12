import './styles.css';

const NOTES = [
  { id: 0, name: 'C', frequency: 261.63, keyboard: 'a', color: '#ff7182', shade: '#e65065', animal: '🐱', animalName: 'cat' },
  { id: 1, name: 'D', frequency: 293.66, keyboard: 's', color: '#ffad58', shade: '#df8530', animal: '🐶', animalName: 'dog' },
  { id: 2, name: 'E', frequency: 329.63, keyboard: 'd', color: '#ffd84f', shade: '#d8ad22', animal: '🐸', animalName: 'frog' },
  { id: 3, name: 'F', frequency: 349.23, keyboard: 'f', color: '#79d98b', shade: '#43aa5c', animal: '🐥', animalName: 'chick' },
  { id: 4, name: 'G', frequency: 392.00, keyboard: 'g', color: '#4ed5af', shade: '#25a987', animal: '🐻', animalName: 'bear' },
  { id: 5, name: 'A', frequency: 440.00, keyboard: 'h', color: '#61b9f7', shade: '#3286c6', animal: '🐼', animalName: 'panda' },
  { id: 6, name: 'B', frequency: 493.88, keyboard: 'j', color: '#b49afa', shade: '#866bd6', animal: '🦄', animalName: 'unicorn' }
];

const MODES = {
  1: [NOTES[0]],
  3: [NOTES[0], NOTES[2], NOTES[4]],
  7: NOTES
};

const LULLABIES = {
  twinkle: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0],
  farm: [4, 4, 4, 1, 2, 2, 1, 6, 6, 5, 5, 4]
};

const PARTICLES = ['♪', '♫', '⭐', '🫧', '✨', '💛'];
const keysContainer = document.getElementById('keysContainer');
const soundStatus = document.getElementById('soundStatus');
const gateModal = document.getElementById('gateModal');
const settingsModal = document.getElementById('settingsModal');
const mathPrompt = document.getElementById('mathPrompt');
const mathAnswer = document.getElementById('mathAnswer');
const mathError = document.getElementById('mathError');
const volumeControl = document.getElementById('volumeControl');
const volumeValue = document.getElementById('volumeValue');
const lullabyStatus = document.getElementById('lullabyStatus');

let currentMode = 7;
let currentInstrument = 'marimba';
let expectedAnswer = 0;
let audioContext = null;
let masterGain = null;
let lullabyTimer = null;
let lullabyStep = 0;
let liveParticles = 0;
const activePointers = new Map();
const heldKeyboardKeys = new Set();

function setMode(mode) {
  currentMode = Number(mode);
  document.querySelectorAll('.mode-button').forEach(function (button) {
    const selected = Number(button.dataset.mode) === currentMode;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
  renderKeys();
  const hints = {
    1: 'One big key for tiny taps!',
    3: 'Three friendly notes to explore!',
    7: 'Your rainbow piano is ready!'
  };
  const prompt = document.querySelector('.play-prompt');
  prompt.innerHTML = '<span class="sparkle" aria-hidden="true">✦</span> ' + hints[currentMode];
}

function renderKeys() {
  keysContainer.className = 'keys-container mode-' + currentMode;
  keysContainer.innerHTML = '';
  activePointers.clear();

  MODES[currentMode].forEach(function (note) {
    const key = document.createElement('button');
    key.type = 'button';
    key.className = 'music-key';
    key.dataset.noteId = String(note.id);
    key.style.setProperty('--key-color', note.color);
    key.style.setProperty('--key-shade', note.shade);
    key.setAttribute('aria-label', note.name + ' note, ' + note.animalName);
    key.setAttribute('aria-pressed', 'false');

    const face = document.createElement('span');
    face.className = 'key-face';
    face.setAttribute('aria-hidden', 'true');
    face.textContent = note.animal;

    const badge = document.createElement('span');
    badge.className = 'key-note';
    badge.textContent = note.name;

    key.appendChild(face);
    key.appendChild(badge);
    keysContainer.appendChild(key);
  });
}

function ensureAudio() {
  if (!audioContext) {
    const AudioConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioConstructor) {
      soundStatus.textContent = 'Sound is not available here';
      return null;
    }
    try {
      audioContext = new AudioConstructor();
      masterGain = audioContext.createGain();
      masterGain.gain.value = Number(volumeControl.value) / 100;
      masterGain.connect(audioContext.destination);
    } catch (error) {
      audioContext = null;
      masterGain = null;
      soundStatus.textContent = 'Sound could not start';
      return null;
    }
  }
  if (audioContext.state === 'suspended') {
    const resumeTask = audioContext.resume();
    if (resumeTask && typeof resumeTask.catch === 'function') {
      resumeTask.catch(function () {
        soundStatus.textContent = 'Tap a key to enable sound';
      });
    }
  }
  soundStatus.textContent = '♫ Sound is on';
  return audioContext;
}

function playTone(frequency, duration, peak, waveform, slideTo) {
  const context = ensureAudio();
  if (!context || !masterGain) return;

  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = waveform || 'sine';
  oscillator.frequency.setValueAtTime(frequency, now);
  if (slideTo) {
    oscillator.frequency.exponentialRampToValueAtTime(slideTo, now + Math.min(0.2, duration * 0.75));
  }
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.linearRampToValueAtTime(peak, now + 0.014);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.onended = function () {
    oscillator.disconnect();
    envelope.disconnect();
  };
  oscillator.start(now);
  oscillator.stop(now + duration + 0.035);
}

function playNote(note) {
  if (currentInstrument === 'marimba') {
    playTone(note.frequency, 0.43, 0.22, 'sine');
    playTone(note.frequency * 2, 0.16, 0.045, 'sine');
  } else if (currentInstrument === 'piano') {
    playTone(note.frequency, 0.78, 0.17, 'triangle');
    playTone(note.frequency * 2, 0.42, 0.035, 'sine');
  } else if (currentInstrument === 'bells') {
    playTone(note.frequency * 2, 0.82, 0.14, 'sine');
    playTone(note.frequency * 3, 0.54, 0.055, 'sine');
    playTone(note.frequency * 4, 0.34, 0.025, 'sine');
  } else {
    const waveform = note.id % 2 === 0 ? 'triangle' : 'sine';
    playTone(note.frequency * 1.38, 0.27, 0.15, waveform, note.frequency * 0.78);
  }
}

function spawnParticles(x, y) {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || liveParticles > 20) return;

  for (let index = 0; index < 3; index += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.setAttribute('aria-hidden', 'true');
    particle.textContent = PARTICLES[Math.floor(Math.random() * PARTICLES.length)];
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--dx', ((Math.random() - 0.5) * 118) + 'px');
    particle.style.setProperty('--dy', (-55 - Math.random() * 95) + 'px');
    particle.style.setProperty('--turn', ((Math.random() - 0.5) * 65) + 'deg');
    document.body.appendChild(particle);
    liveParticles += 1;
    window.setTimeout(function () {
      particle.remove();
      liveParticles = Math.max(0, liveParticles - 1);
    }, 850);
  }
}

function triggerKey(noteId, x, y, isManual) {
  const note = NOTES[noteId];
  if (!note) return;
  if (isManual !== false && lullabyTimer !== null) stopLullaby();

  playNote(note);
  const key = keysContainer.querySelector('[data-note-id="' + noteId + '"]');
  if (key) {
    key.classList.add('is-pressed');
    key.setAttribute('aria-pressed', 'true');
    window.setTimeout(function () {
      key.classList.remove('is-pressed');
      key.setAttribute('aria-pressed', 'false');
    }, 155);
  }
  spawnParticles(
    typeof x === 'number' ? x : window.innerWidth / 2,
    typeof y === 'number' ? y : window.innerHeight / 2
  );
}

function keyAtPoint(x, y) {
  const target = document.elementFromPoint(x, y);
  return target && target.closest ? target.closest('.music-key') : null;
}

keysContainer.addEventListener('pointerdown', function (event) {
  const key = event.target.closest ? event.target.closest('.music-key') : null;
  if (!key) return;
  event.preventDefault();
  const noteId = Number(key.dataset.noteId);
  activePointers.set(event.pointerId, noteId);
  ensureAudio();
  triggerKey(noteId, event.clientX, event.clientY, true);
});

keysContainer.addEventListener('pointermove', function (event) {
  if (!activePointers.has(event.pointerId)) return;
  if (event.pointerType === 'mouse' && event.buttons === 0) {
    activePointers.delete(event.pointerId);
    return;
  }
  const key = keyAtPoint(event.clientX, event.clientY);
  if (!key) return;
  const noteId = Number(key.dataset.noteId);
  if (activePointers.get(event.pointerId) !== noteId) {
    activePointers.set(event.pointerId, noteId);
    triggerKey(noteId, event.clientX, event.clientY, true);
  }
});

['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (eventName) {
  keysContainer.addEventListener(eventName, function (event) {
    activePointers.delete(event.pointerId);
  });
});

document.addEventListener('keydown', function (event) {
  const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || event.repeat) return;
  const note = NOTES.find(function (candidate) {
    return candidate.keyboard === event.key.toLowerCase();
  });
  if (!note || !MODES[currentMode].some(function (item) { return item.id === note.id; })) return;
  event.preventDefault();
  if (heldKeyboardKeys.has(note.keyboard)) return;
  heldKeyboardKeys.add(note.keyboard);
  const key = keysContainer.querySelector('[data-note-id="' + note.id + '"]');
  const bounds = key ? key.getBoundingClientRect() : null;
  triggerKey(note.id, bounds ? bounds.left + bounds.width / 2 : undefined, bounds ? bounds.top + bounds.height / 2 : undefined, true);
});

document.addEventListener('keyup', function (event) {
  heldKeyboardKeys.delete(event.key.toLowerCase());
});

function attachHold(button, duration, onComplete) {
  let pointerId = null;
  let startedAt = 0;
  let animationFrame = 0;

  function reset(event) {
    if (pointerId === null) return;
    if (event && event.pointerId !== undefined && event.pointerId !== pointerId) return;
    pointerId = null;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    button.style.setProperty('--hold', '0');
    button.classList.remove('is-holding');
  }

  button.addEventListener('pointerdown', function (event) {
    if (event.button !== undefined && event.button !== 0) return;
    if (pointerId !== null) return;
    event.preventDefault();
    pointerId = event.pointerId;
    startedAt = performance.now();
    button.classList.add('is-holding');

    function updateProgress() {
      if (pointerId === null) return;
      const progress = Math.min(1, (performance.now() - startedAt) / duration);
      button.style.setProperty('--hold', String(progress));
      if (progress >= 1) {
        pointerId = null;
        animationFrame = 0;
        button.style.setProperty('--hold', '0');
        button.classList.remove('is-holding');
        onComplete();
      } else {
        animationFrame = window.requestAnimationFrame(updateProgress);
      }
    }
    animationFrame = window.requestAnimationFrame(updateProgress);
  });

  ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture'].forEach(function (eventName) {
    button.addEventListener(eventName, reset);
  });

  button.addEventListener('click', function (event) {
    // Keyboard and assistive-technology activation remains available.
    if (event.detail === 0) onComplete();
  });
}

document.querySelectorAll('.mode-button').forEach(function (button) {
  attachHold(button, 850, function () {
    setMode(Number(button.dataset.mode));
  });
});

function openGate() {
  const first = 5 + Math.floor(Math.random() * 10);
  const second = 4 + Math.floor(Math.random() * 9);
  expectedAnswer = first + second;
  mathPrompt.textContent = 'Please solve: ' + first + ' + ' + second + ' = ?';
  mathAnswer.value = '';
  mathError.hidden = true;
  gateModal.hidden = false;
  window.setTimeout(function () { mathAnswer.focus(); }, 40);
}

function closeGate() {
  gateModal.hidden = true;
}

function openSettings() {
  settingsModal.hidden = false;
  window.setTimeout(function () {
    document.getElementById('closeSettings').focus();
  }, 40);
}

function closeSettings() {
  settingsModal.hidden = true;
}

attachHold(document.getElementById('parentTrigger'), 3000, openGate);

document.getElementById('verifyGate').addEventListener('click', function () {
  if (mathAnswer.value.trim() !== '' && Number(mathAnswer.value) === expectedAnswer) {
    closeGate();
    openSettings();
  } else {
    mathError.hidden = false;
    mathAnswer.select();
  }
});

document.getElementById('cancelGate').addEventListener('click', closeGate);
document.getElementById('closeSettings').addEventListener('click', closeSettings);
document.getElementById('doneSettings').addEventListener('click', closeSettings);

[gateModal, settingsModal].forEach(function (modal) {
  modal.addEventListener('click', function (event) {
    if (event.target !== modal) return;
    if (modal === gateModal) closeGate();
    else closeSettings();
  });
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeGate();
    closeSettings();
  }
});

document.getElementById('instrumentGroup').addEventListener('click', function (event) {
  const button = event.target.closest ? event.target.closest('[data-instrument]') : null;
  if (!button) return;
  currentInstrument = button.dataset.instrument;
  document.querySelectorAll('[data-instrument]').forEach(function (option) {
    const selected = option === button;
    option.classList.toggle('is-selected', selected);
    option.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
  ensureAudio();
});

volumeControl.addEventListener('input', function () {
  const volume = Number(volumeControl.value);
  volumeValue.textContent = volume + '%';
  if (masterGain && audioContext) {
    masterGain.gain.setTargetAtTime(volume / 100, audioContext.currentTime, 0.025);
  }
});

function stopLullaby() {
  if (lullabyTimer !== null) window.clearInterval(lullabyTimer);
  lullabyTimer = null;
  document.querySelectorAll('.music-key').forEach(function (key) {
    key.classList.remove('is-lullaby');
  });
  lullabyStatus.textContent = 'Ready for a song.';
}

function playLullaby(songName) {
  const sequence = LULLABIES[songName];
  if (!sequence) return;
  stopLullaby();
  ensureAudio();
  setMode(7);
  closeSettings();
  lullabyStep = 0;
  lullabyStatus.textContent = 'Playing a little tune…';

  function playNextNote() {
    const noteId = sequence[lullabyStep % sequence.length];
    const key = keysContainer.querySelector('[data-note-id="' + noteId + '"]');
    if (key) {
      key.classList.add('is-lullaby');
      window.setTimeout(function () { key.classList.remove('is-lullaby'); }, 520);
    }
    triggerKey(noteId, undefined, undefined, false);
    lullabyStep += 1;
  }

  playNextNote();
  lullabyTimer = window.setInterval(playNextNote, 650);
}

document.getElementById('twinkleButton').addEventListener('click', function () {
  playLullaby('twinkle');
});
document.getElementById('farmButton').addEventListener('click', function () {
  playLullaby('farm');
});
document.getElementById('stopLullaby').addEventListener('click', stopLullaby);

document.addEventListener('visibilitychange', function () {
  if (document.hidden) stopLullaby();
});

function registerOfflineSupport() {
  const supportedProtocol = window.location.protocol === 'https:' ||
    (window.location.protocol === 'http:' && window.location.hostname === 'localhost');
  if (!('serviceWorker' in navigator) || !supportedProtocol) return;
  navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(function () {
    // The game remains playable when service workers are unavailable.
  });
}

renderKeys();
registerOfflineSupport();