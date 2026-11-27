export interface SpeechPlaybackOptions {
  rate?: number;
  lang?: string;
  onEnd?: () => void;
  onError?: () => void;
}

export const SpeechService = {
  isSpeechSynthesisSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  isSpeechRecognitionSupported(): boolean {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as Record<string, unknown>;
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  },

  stop(): void {
    if (!this.isSpeechSynthesisSupported()) return;
    window.speechSynthesis.cancel();
  },

  speak(text: string, options: SpeechPlaybackOptions = {}): boolean {
    if (!this.isSpeechSynthesisSupported()) {
      options.onError?.();
      return false;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = options.lang ?? 'en-US';
      utterance.rate = options.rate ?? 1.0;

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice =
        voices.find((v) => v.lang.startsWith('en-GB') || v.lang.startsWith('en-US')) ??
        voices.find((v) => v.lang.startsWith('en'));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => options.onEnd?.();
      utterance.onerror = () => options.onError?.();

      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      options.onError?.();
      return false;
    }
  },

  startRecognition(
    onResult: (transcript: string) => void,
    onError: (message: string) => void
  ): { stop: () => void } | null {
    if (!this.isSpeechRecognitionSupported()) {
      onError('Speech recognition not supported in this browser.');
      return null;
    }

    try {
      const w = window as unknown as {
        SpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          maxAlternatives: number;
          onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onerror: (e: { error: string }) => void;
          start: () => void;
          stop: () => void;
        };
        webkitSpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          maxAlternatives: number;
          onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onerror: (e: { error: string }) => void;
          start: () => void;
          stop: () => void;
        };
      };

      const RecognitionCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (!RecognitionCtor) return null;

      const recognition = new RecognitionCtor();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? '';
        onResult(transcript);
      };
      recognition.onerror = (event) => {
        onError(event.error || 'Recognition error');
      };

      recognition.start();
      return {
        stop: () => recognition.stop(),
      };
    } catch {
      onError('Unable to start microphone recognition.');
      return null;
    }
  },
};
