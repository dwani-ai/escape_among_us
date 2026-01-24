// Sound effects manager using Web Audio API

export type SoundType = 
  | 'correct'
  | 'wrong'
  | 'combo'
  | 'timerWarning'
  | 'timerCritical'
  | 'powerUp'
  | 'achievement'
  | 'roomComplete'
  | 'victory'
  | 'ejection'
  | 'click'
  | 'hover'
  | 'countdown';

// Sound configurations
interface SoundConfig {
  frequency?: number;
  duration?: number;
  type?: OscillatorType;
  volume?: number;
  notes?: number[];
  delays?: number[];
}

const soundConfigs: Record<SoundType, SoundConfig> = {
  correct: { notes: [523, 659, 784], delays: [0, 100, 200], duration: 150, type: 'sine', volume: 0.3 },
  wrong: { notes: [200, 150], delays: [0, 150], duration: 200, type: 'sawtooth', volume: 0.2 },
  combo: { notes: [523, 659, 784, 1047], delays: [0, 80, 160, 240], duration: 120, type: 'sine', volume: 0.3 },
  timerWarning: { frequency: 440, duration: 100, type: 'square', volume: 0.15 },
  timerCritical: { frequency: 880, duration: 80, type: 'square', volume: 0.2 },
  powerUp: { notes: [392, 523, 659, 784], delays: [0, 100, 200, 300], duration: 150, type: 'sine', volume: 0.3 },
  achievement: { notes: [523, 659, 784, 1047, 1319], delays: [0, 100, 200, 300, 400], duration: 200, type: 'sine', volume: 0.35 },
  roomComplete: { notes: [392, 494, 587, 784], delays: [0, 150, 300, 450], duration: 200, type: 'sine', volume: 0.3 },
  victory: { notes: [523, 659, 784, 1047, 784, 1047, 1319], delays: [0, 150, 300, 450, 600, 750, 900], duration: 250, type: 'sine', volume: 0.35 },
  ejection: { notes: [400, 350, 300, 250, 200, 150], delays: [0, 200, 400, 600, 800, 1000], duration: 300, type: 'sawtooth', volume: 0.25 },
  click: { frequency: 600, duration: 30, type: 'sine', volume: 0.1 },
  hover: { frequency: 400, duration: 20, type: 'sine', volume: 0.05 },
  countdown: { frequency: 440, duration: 100, type: 'sine', volume: 0.2 },
};

class SoundManager {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;
  private musicEnabled: boolean = true;
  private musicGain: GainNode | null = null;
  private currentMusic: OscillatorNode | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.enabled = localStorage.getItem('soundEnabled') !== 'false';
      this.musicEnabled = localStorage.getItem('musicEnabled') !== 'false';
    }
  }

  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return this.audioContext;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType, volume: number, delay: number = 0) {
    if (!this.enabled) return;

    try {
      const ctx = this.getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      const startTime = ctx.currentTime + delay / 1000;
      const endTime = startTime + duration / 1000;

      gainNode.gain.setValueAtTime(volume, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, endTime);

      oscillator.start(startTime);
      oscillator.stop(endTime + 0.1);
    } catch (e) {
      // Audio context not available
    }
  }

  play(sound: SoundType) {
    if (!this.enabled || typeof window === 'undefined') return;

    const config = soundConfigs[sound];
    
    if (config.notes && config.delays) {
      // Play a sequence of notes
      config.notes.forEach((freq, i) => {
        this.playTone(
          freq,
          config.duration || 100,
          config.type || 'sine',
          config.volume || 0.2,
          config.delays![i]
        );
      });
    } else if (config.frequency) {
      // Play a single tone
      this.playTone(
        config.frequency,
        config.duration || 100,
        config.type || 'sine',
        config.volume || 0.2
      );
    }
  }

  // Background music using oscillators (simple ambient)
  startMusic(theme: string) {
    if (!this.musicEnabled || typeof window === 'undefined') return;
    this.stopMusic();

    try {
      const ctx = this.getAudioContext();
      this.musicGain = ctx.createGain();
      this.musicGain.connect(ctx.destination);
      this.musicGain.gain.value = 0.05; // Very quiet background

      // Create a simple ambient drone based on theme
      const baseFreq = this.getThemeBaseFrequency(theme);
      
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      
      osc1.type = 'sine';
      osc2.type = 'sine';
      
      osc1.frequency.value = baseFreq;
      osc2.frequency.value = baseFreq * 1.5; // Perfect fifth
      
      osc1.connect(this.musicGain);
      osc2.connect(this.musicGain);
      
      osc1.start();
      osc2.start();
      
      this.currentMusic = osc1;
    } catch (e) {
      // Audio not available
    }
  }

  stopMusic() {
    if (this.currentMusic) {
      try {
        this.currentMusic.stop();
      } catch (e) {
        // Already stopped
      }
      this.currentMusic = null;
    }
  }

  private getThemeBaseFrequency(theme: string): number {
    const themeFreqs: Record<string, number> = {
      'seven-wonders': 220, // A3
      'space-exploration': 196, // G3
      'human-body': 262, // C4
      'music-instruments': 294, // D4
      'fairy-tales': 330, // E4
      'ancient-egypt': 185, // F#3
      'technology': 247, // B3
    };
    return themeFreqs[theme] || 220;
  }

  setSoundEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('soundEnabled', String(enabled));
    }
  }

  setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('musicEnabled', String(enabled));
    }
    if (!enabled) {
      this.stopMusic();
    }
  }

  isSoundEnabled(): boolean {
    return this.enabled;
  }

  isMusicEnabled(): boolean {
    return this.musicEnabled;
  }
}

// Singleton instance
export const soundManager = new SoundManager();

// Hook for React components
import { useState, useCallback, useEffect } from 'react';

export function useSound() {
  const [soundEnabled, setSoundEnabledState] = useState(true);
  const [musicEnabled, setMusicEnabledState] = useState(true);

  useEffect(() => {
    setSoundEnabledState(soundManager.isSoundEnabled());
    setMusicEnabledState(soundManager.isMusicEnabled());
  }, []);

  const playSound = useCallback((sound: SoundType) => {
    soundManager.play(sound);
  }, []);

  const toggleSound = useCallback(() => {
    const newValue = !soundManager.isSoundEnabled();
    soundManager.setSoundEnabled(newValue);
    setSoundEnabledState(newValue);
  }, []);

  const toggleMusic = useCallback(() => {
    const newValue = !soundManager.isMusicEnabled();
    soundManager.setMusicEnabled(newValue);
    setMusicEnabledState(newValue);
  }, []);

  const startMusic = useCallback((theme: string) => {
    soundManager.startMusic(theme);
  }, []);

  const stopMusic = useCallback(() => {
    soundManager.stopMusic();
  }, []);

  return {
    playSound,
    soundEnabled,
    musicEnabled,
    toggleSound,
    toggleMusic,
    startMusic,
    stopMusic,
  };
}
