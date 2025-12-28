import { Link } from 'react-router-dom';
import { Sparkles, PhoneOff, Loader2, Video, Mic, MessageSquare } from 'lucide-react';
import { SCENARIO_LABELS, INTERACTION_MODE_LABELS, INTERACTION_MODES } from '../../utils/constants';

const SessionHeader = ({ scenario, interactionMode, onEnd, isEnding }) => {
  const getModeIcon = () => {
    switch (interactionMode) {
      case INTERACTION_MODES.LIVE:
        return Mic;
      default:
        return MessageSquare;
    }
  };

  const ModeIcon = getModeIcon();

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/30 transition-shadow">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-white hidden sm:inline">AURA</span>
            </Link>
            <div className="h-5 w-px bg-slate-700" />
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-md border border-blue-500/20">
                {SCENARIO_LABELS[scenario] || scenario}
              </span>
              <span className="px-2.5 py-1 bg-slate-800 text-slate-400 text-xs font-medium rounded-md flex items-center gap-1.5">
                <ModeIcon className="w-3 h-3" />
                <span className="hidden sm:inline">{INTERACTION_MODE_LABELS[interactionMode]}</span>
              </span>
            </div>
          </div>

          <button
            onClick={onEnd}
            disabled={isEnding}
            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-sm font-medium rounded-lg transition-all flex items-center gap-2 disabled:opacity-50 border border-red-500/20"
          >
            {isEnding ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <PhoneOff className="w-4 h-4" />
                <span className="hidden sm:inline">End</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default SessionHeader;
