import { Mic, MicOff, Video, Camera } from 'lucide-react';

const VideoControls = ({
  isAudioEnabled,
  isLiveMode,
  videoModeEnabled,
  onToggleAudio,
  onToggleVideo,
}) => {
  return (
    <div className="px-4 py-3 bg-slate-900/80 backdrop-blur-sm border-t border-slate-800/50">
      <div className="flex items-center justify-center gap-3">
        {/* Mute Button */}
        <button
          onClick={onToggleAudio}
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
            isAudioEnabled
              ? 'bg-slate-800 hover:bg-slate-700 text-white'
              : 'bg-red-500/90 hover:bg-red-500 text-white shadow-lg shadow-red-500/20'
          }`}
          title={isAudioEnabled ? 'Mute' : 'Unmute'}
        >
          {isAudioEnabled ? (
            <Mic className="w-5 h-5" />
          ) : (
            <MicOff className="w-5 h-5" />
          )}
        </button>

        {/* Video Toggle Button */}
        {isLiveMode && (
          <button
            onClick={onToggleVideo}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
              videoModeEnabled
                ? 'bg-blue-500/90 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
            title={videoModeEnabled ? 'Disable video' : 'Enable video'}
          >
            {videoModeEnabled ? (
              <Video className="w-5 h-5" />
            ) : (
              <Camera className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoControls;
