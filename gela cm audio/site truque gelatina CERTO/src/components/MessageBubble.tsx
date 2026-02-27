import { Check, CheckCheck, Play, Pause } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  time: string;
  isCtaButton?: boolean;
  ctaLink?: string;
  isImage?: boolean;
  isAudio?: boolean;
}

const MessageBubble = ({ message, isUser, time, isCtaButton, ctaLink, isImage, isAudio }: MessageBubbleProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isAudio && audioRef.current) {
      const audio = audioRef.current;
      const setAudioData = () => {
        setDuration(audio.duration);
      };
      const setAudioTime = () => {
        setCurrentTime(audio.currentTime);
      };
      
      audio.addEventListener('loadedmetadata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);
      audio.addEventListener('ended', () => setIsPlaying(false));
      
      return () => {
        audio.removeEventListener('loadedmetadata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
      };
    }
  }, [isAudio]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (isImage) {
    return (
      <div className="flex justify-start px-4 py-1 message-appear">
        <div className="max-w-[70%] rounded-lg p-1 shadow-sm bg-whatsapp-bubbleContact rounded-tl-sm relative">
          <img src={message} alt="Content" className="rounded-md w-full h-auto" />
          <div className="flex justify-end mt-1 px-1">
            <span className="text-[10px] text-whatsapp-time">{time}</span>
          </div>
        </div>
      </div>
    );
  }

  if (isAudio) {
    return (
      <div className="flex justify-start px-4 py-1 message-appear">
        <div className="bg-whatsapp-bubbleContact rounded-lg p-3 shadow-sm rounded-tl-sm relative min-w-[240px]">
          <audio ref={audioRef} src={message} />
          <div className="flex items-center gap-3">
            <button 
              onClick={togglePlay}
              className="bg-whatsapp-header text-white p-2 rounded-full hover:opacity-90 transition-opacity"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
            </button>
            <div className="flex-1 space-y-1">
              <div className="h-1 bg-gray-300 rounded-full relative overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 bg-whatsapp-header transition-all duration-100" 
                  style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-whatsapp-time">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-1">
            <span className="text-[10px] text-whatsapp-time">{time}</span>
          </div>
        </div>
      </div>
    );
  }

  if (isCtaButton && ctaLink) {
    return (
      <div className="flex justify-start px-4 py-1 message-appear">
        <a
          href={ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-whatsapp-header hover:bg-whatsapp-header/90 text-white font-bold py-4 px-8 rounded-xl text-center shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] max-w-[75%]"
        >
          {message}
        </a>
      </div>
    );
  }

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} px-4 py-1 message-appear`}
    >
      <div
        className={`max-w-[70%] rounded-lg px-3 py-2 shadow-sm relative ${
          isUser
            ? "bg-whatsapp-bubbleUser rounded-tr-sm"
            : "bg-whatsapp-bubbleContact rounded-tl-sm"
        }`}
      >
        <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
          {message}
        </p>
        <div className={`flex items-center gap-1 mt-1 ${isUser ? "justify-end" : "justify-end"}`}>
          <span className="text-[10px] text-whatsapp-time">{time}</span>
          {isUser && (
            <CheckCheck className="w-4 h-4 text-blue-500" />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
