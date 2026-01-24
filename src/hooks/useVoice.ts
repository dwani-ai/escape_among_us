'use client';

import { useState, useCallback } from 'react';

interface VoiceOptions {
  apiKey?: string;
  voiceId?: string;
}

/**
 * Custom hook for Eleven Labs voice integration
 * 
 * To use this hook with Eleven Labs:
 * 1. Get an API key from https://elevenlabs.io
 * 2. Pass the API key and optional voice ID
 * 3. Call speak() with the text you want to synthesize
 */
export const useVoice = (options?: VoiceOptions) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const speak = useCallback(async (text: string) => {
    // If no API key, use browser's built-in speech synthesis as fallback
    if (!options?.apiKey) {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        utterance.onstart = () => setIsPlaying(true);
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => {
          setError('Speech synthesis failed');
          setIsPlaying(false);
        };
        
        window.speechSynthesis.speak(utterance);
      }
      return;
    }

    // Eleven Labs API integration
    setIsLoading(true);
    setError(null);

    try {
      const voiceId = options.voiceId || '21m00Tcm4TlvDq8ikWAM'; // Default Rachel voice
      
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
        {
          method: 'POST',
          headers: {
            'Accept': 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': options.apiKey,
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_monolingual_v1',
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to generate speech');
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      audio.onplay = () => setIsPlaying(true);
      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
      audio.onerror = () => {
        setError('Audio playback failed');
        setIsPlaying(false);
      };

      await audio.play();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  }, [options?.apiKey, options?.voiceId]);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  return {
    speak,
    stop,
    isLoading,
    isPlaying,
    error,
  };
};

export default useVoice;
