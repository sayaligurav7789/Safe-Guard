import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

interface VoiceControlProps {
  onCommand: (command: string) => void;
  isListening: boolean;
  setIsListening: (listening: boolean) => void;
}

const VoiceControl: React.FC<VoiceControlProps> = ({ onCommand, isListening, setIsListening }) => {
  const [transcript, setTranscript] = useState<string>('');
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    // Check for Web Speech API support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = (event) => {
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setTranscript(finalTranscript);
          onCommand(finalTranscript);
          
          // Provide audio feedback for emergency commands
          if (finalTranscript.toLowerCase().includes('emergency') || 
              finalTranscript.toLowerCase().includes('help') || 
              finalTranscript.toLowerCase().includes('sos')) {
            speak('Emergency alert activated');
          }
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
      }
    };
  }, [onCommand, setIsListening]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.volume = 0.8;
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      speechSynthesis.speak(utterance);
    }
  };

  const toggleListening = () => {
    if (!isSupported) {
      alert('Voice recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      recognitionRef.current?.start();
      speak('Voice control activated. Say help, emergency, or navigation commands.');
    }
  };

  if (!isSupported) {
    return (
      <div className="flex items-center text-gray-400">
        <MicOff className="h-5 w-5" />
        <span className="ml-2 text-sm">Voice not supported</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      {transcript && (
        <div className="bg-blue-50 text-blue-800 px-3 py-1 rounded-lg text-sm max-w-48 truncate">
          "{transcript}"
        </div>
      )}
      
      <button
        onClick={toggleListening}
        className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
          isListening
            ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg animate-pulse'
            : 'bg-blue-500 hover:bg-blue-600 text-white shadow-md'
        }`}
        aria-label={isListening ? 'Stop voice recognition' : 'Start voice recognition'}
      >
        {isListening ? (
          <>
            <MicOff className="h-4 w-4" />
            <span>Listening...</span>
          </>
        ) : (
          <>
            <Mic className="h-4 w-4" />
            <span>Voice</span>
          </>
        )}
      </button>

      <button
        onClick={() => speak('SafeGuard voice control ready. Say help, emergency, or navigation commands.')}
        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
        aria-label="Test voice feedback"
      >
        <Volume2 className="h-4 w-4" />
      </button>
    </div>
  );
};

export default VoiceControl;