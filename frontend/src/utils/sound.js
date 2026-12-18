// Lightweight sound feedback using the Web Audio API — no external audio
// files needed, so it works offline and doesn't add to the bundle size.

let audioContext;

const getContext = () => {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContextClass();
  }
  return audioContext;
};

const playTone = (frequency, startTime, duration, type = "sine", gain = 0.15) => {
  const ctx = getContext();

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gainNode.gain.setValueAtTime(gain, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
};

// Cheerful two-note ascending chime
export const playCorrectSound = () => {
  try {
    const ctx = getContext();
    const now = ctx.currentTime;

    playTone(523.25, now, 0.15); // C5
    playTone(783.99, now + 0.12, 0.2); // G5
  } catch (err) {
    // Audio isn't critical to functionality — fail silently if the
    // browser blocks autoplay or AudioContext isn't available.
  }
};

// Short low buzz
export const playIncorrectSound = () => {
  try {
    const ctx = getContext();
    const now = ctx.currentTime;

    playTone(196, now, 0.25, "sawtooth", 0.1); // G3
  } catch (err) {
    // Fail silently — see note above.
  }
};
