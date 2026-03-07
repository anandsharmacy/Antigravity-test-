import { useCallback, useRef, useEffect } from 'react';

export function useSoundEffects() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const walkingOscillatorRef = useRef<OscillatorNode | null>(null);
  const walkingGainRef = useRef<GainNode | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playWalkingSound = useCallback(() => {
    const ctx = getAudioContext();
    
    // Stop any existing walking sound
    if (walkingOscillatorRef.current) {
      try {
        walkingOscillatorRef.current.stop();
      } catch (e) {}
    }

    // Create a subtle "footstep" sound pattern
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(80, ctx.currentTime);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, ctx.currentTime);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    
    // Create a rhythmic pattern for walking
    const stepDuration = 0.15;
    for (let i = 0; i < 100; i++) {
      const time = ctx.currentTime + i * stepDuration;
      gainNode.gain.setValueAtTime(0.08, time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, time + stepDuration * 0.5);
      oscillator.frequency.setValueAtTime(60 + (i % 2) * 30, time);
    }

    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    walkingOscillatorRef.current = oscillator;
    walkingGainRef.current = gainNode;

    return oscillator;
  }, [getAudioContext]);

  const stopWalkingSound = useCallback(() => {
    if (walkingOscillatorRef.current && walkingGainRef.current) {
      try {
        const ctx = getAudioContext();
        walkingGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        walkingOscillatorRef.current.stop(ctx.currentTime + 0.15);
      } catch (e) {}
      walkingOscillatorRef.current = null;
      walkingGainRef.current = null;
    }
  }, [getAudioContext]);

  const playCelebrationSound = useCallback(() => {
    const ctx = getAudioContext();

    // Create a happy, celebratory jingle
    const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, G5, C6, E6
    const durations = [0.15, 0.15, 0.15, 0.3, 0.15, 0.15, 0.4];

    let startTime = ctx.currentTime;

    notes.forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, startTime);

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + durations[i]);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(startTime);
      oscillator.stop(startTime + durations[i] + 0.1);

      startTime += durations[i];
    });

    // Add sparkle sounds
    for (let i = 0; i < 8; i++) {
      const sparkleOsc = ctx.createOscillator();
      const sparkleGain = ctx.createGain();
      const sparkleDelay = Math.random() * 1.5;
      const sparkleTime = ctx.currentTime + sparkleDelay;

      sparkleOsc.type = 'sine';
      sparkleOsc.frequency.setValueAtTime(2000 + Math.random() * 2000, sparkleTime);
      sparkleOsc.frequency.exponentialRampToValueAtTime(1000 + Math.random() * 1000, sparkleTime + 0.1);

      sparkleGain.gain.setValueAtTime(0, sparkleTime);
      sparkleGain.gain.linearRampToValueAtTime(0.05, sparkleTime + 0.01);
      sparkleGain.gain.exponentialRampToValueAtTime(0.001, sparkleTime + 0.15);

      sparkleOsc.connect(sparkleGain);
      sparkleGain.connect(ctx.destination);

      sparkleOsc.start(sparkleTime);
      sparkleOsc.stop(sparkleTime + 0.2);
    }
  }, [getAudioContext]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopWalkingSound();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopWalkingSound]);

  return {
    playWalkingSound,
    stopWalkingSound,
    playCelebrationSound,
  };
}

// Separate hook for ambient forest sounds
export function useAmbientSounds() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{
    windNoise: AudioBufferSourceNode | null;
    windGain: GainNode | null;
    lfoOsc: OscillatorNode | null;
    cricketOsc: OscillatorNode | null;
    cricketGain: GainNode | null;
  }>({
    windNoise: null,
    windGain: null,
    lfoOsc: null,
    cricketOsc: null,
    cricketGain: null,
  });
  const isPlayingRef = useRef(false);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  // Create white noise buffer for rustling leaves
  const createNoiseBuffer = useCallback((ctx: AudioContext) => {
    const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    return buffer;
  }, []);

  const startAmbientSounds = useCallback(() => {
    if (isPlayingRef.current) return;
    
    const ctx = getAudioContext();
    isPlayingRef.current = true;

    // === WIND/RUSTLING LEAVES ===
    const noiseBuffer = createNoiseBuffer(ctx);
    const windNoise = ctx.createBufferSource();
    windNoise.buffer = noiseBuffer;
    windNoise.loop = true;

    // Filter to shape the noise into wind-like sound
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(400, ctx.currentTime);
    windFilter.Q.setValueAtTime(0.5, ctx.currentTime);

    // Second filter for more natural sound
    const windFilter2 = ctx.createBiquadFilter();
    windFilter2.type = 'lowpass';
    windFilter2.frequency.setValueAtTime(800, ctx.currentTime);

    // Gain for wind volume
    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0, ctx.currentTime);
    windGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1); // Fade in

    // LFO to modulate wind intensity (creates gusts)
    const lfoOsc = ctx.createOscillator();
    lfoOsc.type = 'sine';
    lfoOsc.frequency.setValueAtTime(0.2, ctx.currentTime); // Slow modulation

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0.02, ctx.currentTime);

    lfoOsc.connect(lfoGain);
    lfoGain.connect(windGain.gain);

    windNoise.connect(windFilter);
    windFilter.connect(windFilter2);
    windFilter2.connect(windGain);
    windGain.connect(ctx.destination);

    windNoise.start();
    lfoOsc.start();

    // === CRICKET/INSECT SOUNDS ===
    const cricketOsc = ctx.createOscillator();
    cricketOsc.type = 'sine';
    cricketOsc.frequency.setValueAtTime(4000, ctx.currentTime);

    const cricketGain = ctx.createGain();
    cricketGain.gain.setValueAtTime(0, ctx.currentTime);

    // Create chirping pattern
    const createChirpPattern = () => {
      const now = ctx.currentTime;
      for (let i = 0; i < 200; i++) {
        const chirpStart = now + i * 2 + Math.random() * 0.5; // Every ~2 seconds with randomness
        const chirpDuration = 0.05 + Math.random() * 0.03;
        
        // Random frequency variation
        cricketOsc.frequency.setValueAtTime(3800 + Math.random() * 400, chirpStart);
        
        // Chirp envelope (multiple quick chirps)
        for (let j = 0; j < 3 + Math.floor(Math.random() * 3); j++) {
          const subChirpStart = chirpStart + j * 0.08;
          cricketGain.gain.setValueAtTime(0.008, subChirpStart);
          cricketGain.gain.exponentialRampToValueAtTime(0.001, subChirpStart + chirpDuration);
        }
      }
    };
    createChirpPattern();

    cricketOsc.connect(cricketGain);
    cricketGain.connect(ctx.destination);
    cricketOsc.start();

    // === DISTANT BIRD SOUNDS (occasional) ===
    const playBirdSound = () => {
      if (!isPlayingRef.current) return;
      
      const birdOsc = ctx.createOscillator();
      const birdGain = ctx.createGain();
      const birdFilter = ctx.createBiquadFilter();
      
      birdOsc.type = 'sine';
      birdFilter.type = 'bandpass';
      birdFilter.frequency.setValueAtTime(2000, ctx.currentTime);
      birdFilter.Q.setValueAtTime(5, ctx.currentTime);
      
      birdGain.gain.setValueAtTime(0, ctx.currentTime);
      
      // Create a simple bird call pattern
      const startTime = ctx.currentTime;
      const baseFreq = 1800 + Math.random() * 600;
      
      birdOsc.frequency.setValueAtTime(baseFreq, startTime);
      birdOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.3, startTime + 0.1);
      birdOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, startTime + 0.2);
      
      birdGain.gain.linearRampToValueAtTime(0.015, startTime + 0.02);
      birdGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);
      
      birdOsc.connect(birdFilter);
      birdFilter.connect(birdGain);
      birdGain.connect(ctx.destination);
      
      birdOsc.start(startTime);
      birdOsc.stop(startTime + 0.3);
      
      // Schedule next bird sound randomly (5-15 seconds)
      setTimeout(playBirdSound, 5000 + Math.random() * 10000);
    };
    
    // Start bird sounds after a delay
    setTimeout(playBirdSound, 2000 + Math.random() * 3000);

    // Store references for cleanup
    nodesRef.current = {
      windNoise,
      windGain,
      lfoOsc,
      cricketOsc,
      cricketGain,
    };
  }, [getAudioContext, createNoiseBuffer]);

  const stopAmbientSounds = useCallback(() => {
    isPlayingRef.current = false;
    const ctx = audioContextRef.current;
    const nodes = nodesRef.current;

    if (ctx && nodes.windGain) {
      // Fade out
      nodes.windGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      
      setTimeout(() => {
        try {
          nodes.windNoise?.stop();
          nodes.lfoOsc?.stop();
          nodes.cricketOsc?.stop();
        } catch (e) {}
      }, 600);
    }

    nodesRef.current = {
      windNoise: null,
      windGain: null,
      lfoOsc: null,
      cricketOsc: null,
      cricketGain: null,
    };
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAmbientSounds();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stopAmbientSounds]);

  return {
    startAmbientSounds,
    stopAmbientSounds,
    isPlaying: isPlayingRef.current,
  };
}
