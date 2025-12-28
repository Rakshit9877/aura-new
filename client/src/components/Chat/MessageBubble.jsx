import { useState, useEffect, useRef } from 'react';
import { User, Bot, Play, Pause, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AudioPlayer = ({ audioUrl, token, autoPlay = false, onAudioPlay, onAudioEnd }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState(null);
  const audioRef = useRef(null);
  const hasAutoPlayed = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      onAudioEnd?.();
    };

    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => {
      setIsLoading(false);
      if (autoPlay && !hasAutoPlayed.current) {
        hasAutoPlayed.current = true;
        audio.play().then(() => {
          setIsPlaying(true);
          onAudioPlay?.();
        }).catch(() => {});
      }
    };
    
    const handlePlay = () => {
      onAudioPlay?.();
    };
    
    const handlePause = () => {
      // Don't call onAudioEnd on pause, only on ended
    };
    const handleError = () => {
      setError('Failed to load audio');
      setIsLoading(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [autoPlay]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (err) {
      setError('Playback failed');
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  // Build audio URL with auth token (passed as prop from MessageBubble)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  // Fallback to localStorage token if not passed as prop
  const authToken = token || localStorage.getItem('aura_manual_token');
  let fullAudioUrl = audioUrl;
  if (audioUrl?.startsWith('/api/')) {
    const baseUrl = `${API_URL.replace('/api', '')}${audioUrl}`;
    fullAudioUrl = authToken ? `${baseUrl}?token=${authToken}` : baseUrl;
  }

  if (error) {
    return (
      <div className="text-xs text-red-400 mt-1">
        Audio unavailable
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-700/50">
      <audio ref={audioRef} src={fullAudioUrl} preload="metadata" />
      
      <button
        onClick={togglePlay}
        disabled={isLoading}
        className="w-7 h-7 rounded-full bg-blue-500 hover:bg-blue-400 flex items-center justify-center transition-colors disabled:opacity-50"
      >
        {isLoading ? (
          <Loader2 className="w-3.5 h-3.5 text-white animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-3.5 h-3.5 text-white" />
        ) : (
          <Play className="w-3.5 h-3.5 text-white ml-0.5" />
        )}
      </button>

      <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-400 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        onClick={toggleMute}
        className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
};

const MessageBubble = ({ role, content, audioUrl, autoPlayAudio = false, onAudioPlay, onAudioEnd }) => {
  const isUser = role === 'user';
  const { accessToken } = useAuth();

  return (
    <div className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
          isUser
            ? 'bg-gradient-to-br from-blue-500 to-violet-500'
            : 'bg-slate-800 border border-slate-700'
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-slate-400" />
        )}
      </div>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
          isUser
            ? 'bg-blue-500 text-white rounded-tr-sm'
            : 'bg-slate-800/80 text-slate-200 rounded-tl-sm border border-slate-700/50'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
        {audioUrl && !isUser && (
          <AudioPlayer 
            audioUrl={audioUrl} 
            token={accessToken} 
            autoPlay={autoPlayAudio}
            onAudioPlay={onAudioPlay}
            onAudioEnd={onAudioEnd}
          />
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
