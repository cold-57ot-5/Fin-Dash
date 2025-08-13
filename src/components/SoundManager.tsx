
import { useEffect } from 'react';

export default function SoundManager() {
  useEffect(() => {
    // Create audio context for sound effects
    let audioContext: AudioContext | null = null;

    const initAudio = () => {
      if (!audioContext) {
        audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    };

    const playTone = (frequency: number, duration: number, volume = 0.1) => {
      if (!audioContext) return;

      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    };

    // Add sound effects to interactions
    const addSoundToButtons = () => {
      document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.matches('button, [role="button"]')) {
          initAudio();
          playTone(800, 0.1);
        }
      });
    };

    // Add hover sounds
    const addHoverSounds = () => {
      document.addEventListener('mouseenter', (e) => {
        const target = e.target as HTMLElement;
        if (target.matches('.hover-scale')) {
          initAudio();
          playTone(600, 0.05, 0.02);
        }
      }, true);
    };

    addSoundToButtons();
    addHoverSounds();

    return () => {
      if (audioContext) {
        audioContext.close();
      }
    };
  }, []);

  return null;
}
