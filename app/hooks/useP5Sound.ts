import { useRef, useCallback } from "react";

export const useP5Sound = () => {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    return ctxRef.current;
  };

  // ── Utility: buat oscillator sederhana ──
  const playTone = useCallback((
    frequency: number,
    duration: number,
    type: OscillatorType = "square",
    gain = 0.15,
    delay = 0,
  ) => {
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

      gainNode.gain.setValueAtTime(0, ctx.currentTime + delay);
      gainNode.gain.linearRampToValueAtTime(gain, ctx.currentTime + delay + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    } catch {}
  }, []);

  // ── Utility: white noise burst ──
  const playNoise = useCallback((duration: number, gain = 0.05, delay = 0) => {
    try {
      const ctx = getCtx();
      const bufferSize = ctx.sampleRate * duration;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(gain, ctx.currentTime + delay);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

      // High-pass filter agar terdengar seperti "swoosh"
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(800, ctx.currentTime + delay);

      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      source.start(ctx.currentTime + delay);
      source.stop(ctx.currentTime + delay + duration);
    } catch {}
  }, []);

  // Efek merobek kertas - noise burst + frekuensi turun cepat
  const soundRip = useCallback(() => {
  try {
    const ctx = getCtx();

    // Layer 1: noise utama - gain lebih rendah, fade in lebih smooth
    const bufferSize = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // Fade in pelan di awal (0.05s), lalu turun perlahan
      const fadeIn = Math.min(i / (ctx.sampleRate * 0.05), 1);
      const fadeOut = Math.pow(1 - i / bufferSize, 1.2);
      data[i] = (Math.random() * 2 - 1) * fadeIn * fadeOut;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // Bandpass - starts high, sweeps down to a paper-like frequency
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(2000, ctx.currentTime);
    bandpass.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.6);
    bandpass.Q.value = 1.2;

    const noiseGain = ctx.createGain();
    // Gain jauh lebih rendah dari sebelumnya (0.35 → 0.12)
    noiseGain.gain.setValueAtTime(0, ctx.currentTime);
    noiseGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.06);
    noiseGain.gain.setValueAtTime(0.12, ctx.currentTime + 0.15);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(ctx.currentTime);
    noise.stop(ctx.currentTime + 0.6);

    // Layer 2: crackle halus - gain lebih kecil, delay lebih tersebar
    [0.05, 0.12, 0.20, 0.30, 0.42].forEach((delay) => {
      const crackBuf = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
      const crackData = crackBuf.getChannelData(0);
      for (let i = 0; i < crackData.length; i++) {
        crackData[i] = (Math.random() * 2 - 1) * (1 - i / crackData.length);
      }
      const crack = ctx.createBufferSource();
      crack.buffer = crackBuf;

      const crackFilter = ctx.createBiquadFilter();
      crackFilter.type = "bandpass";
      crackFilter.frequency.value = 1500 + Math.random() * 2000;
      crackFilter.Q.value = 1.5;

      const crackGain = ctx.createGain();
      // Gain crackle juga dikurangi (0.15 → 0.06)
      crackGain.gain.setValueAtTime(0.06 + Math.random() * 0.04, ctx.currentTime + delay);
      crackGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.05);

      crack.connect(crackFilter);
      crackFilter.connect(crackGain);
      crackGain.connect(ctx.destination);
      crack.start(ctx.currentTime + delay);
      crack.stop(ctx.currentTime + delay + 0.05);
    });

    // Layer 3: low thud dihilangkan - ini yang paling mengagetkan
    // Diganti dengan subtle low rumble yang sangat pelan
    const rumbleBuf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
    const rumbleData = rumbleBuf.getChannelData(0);
    for (let i = 0; i < rumbleBuf.length; i++) {
      rumbleData[i] = Math.random() * 2 - 1;
    }
    const rumble = ctx.createBufferSource();
    rumble.buffer = rumbleBuf;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 120;

    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(0, ctx.currentTime);
    rumbleGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.08);
    rumbleGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    rumble.connect(lowpass);
    lowpass.connect(rumbleGain);
    rumbleGain.connect(ctx.destination);
    rumble.start(ctx.currentTime);
    rumble.stop(ctx.currentTime + 0.3);

  } catch {}
}, []);

  // ════════════════════════════════════════
  // SOUND EFFECTS
  // ════════════════════════════════════════

  // Saat Morgana muncul / chat dibuka - swoosh + chord
  const soundOpen = useCallback(() => {
    playNoise(0.15, 0.08);
    playTone(320, 0.08, "square", 0.12);
    playTone(480, 0.08, "square", 0.10, 0.05);
    playTone(640, 0.12, "square", 0.08, 0.10);
  }, [playTone, playNoise]);

  // Saat chat ditutup - reverse swoosh
  const soundClose = useCallback(() => {
    playNoise(0.12, 0.06);
    playTone(480, 0.07, "square", 0.10);
    playTone(320, 0.07, "square", 0.08, 0.05);
    playTone(200, 0.10, "square", 0.06, 0.10);
  }, [playTone, playNoise]);

  // Saat hover link/button - single blip khas menu P5
  const soundHover = useCallback(() => {
    playTone(880, 0.04, "square", 0.06);
  }, [playTone]);

  // Saat klik/select - konfirmasi P5
  const soundSelect = useCallback(() => {
    playTone(660, 0.05, "square", 0.10);
    playTone(880, 0.08, "square", 0.08, 0.05);
  }, [playTone]);

  // Saat kirim pesan - "whoosh" kecil
  const soundSend = useCallback(() => {
    playNoise(0.08, 0.07);
    playTone(520, 0.06, "sine", 0.10);
    playTone(780, 0.10, "sine", 0.07, 0.06);
  }, [playTone, playNoise]);

  // Saat pesan Morgana muncul - text blip khas RPG dialog
  const soundReceive = useCallback(() => {
    playTone(440, 0.04, "square", 0.07);
    playTone(520, 0.04, "square", 0.05, 0.04);
  }, [playTone]);

  // Saat mengetik - blip kecil per karakter
  const soundType = useCallback(() => {
    const freqs = [440, 480, 520, 560];
    const freq = freqs[Math.floor(Math.random() * freqs.length)];
    playTone(freq, 0.03, "square", 0.04);
  }, [playTone]);

  // Saat error - descending tone
  const soundError = useCallback(() => {
    playTone(300, 0.10, "sawtooth", 0.10);
    playTone(220, 0.15, "sawtooth", 0.08, 0.10);
  }, [playTone]);

  return {
    soundOpen,
    soundClose,
    soundHover,
    soundSelect,
    soundSend,
    soundReceive,
    soundType,
    soundError,
    soundRip,
  };
};