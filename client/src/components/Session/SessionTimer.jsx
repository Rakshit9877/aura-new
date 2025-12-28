import { Clock } from 'lucide-react';

const SessionTimer = ({ elapsed, formatted }) => {
  const getTimeColor = () => {
    if (elapsed < 300) return 'text-emerald-400'; // Under 5 min - green
    if (elapsed < 600) return 'text-amber-400'; // Under 10 min - yellow
    return 'text-red-400'; // Over 10 min - red
  };

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10">
      <Clock className={`w-3.5 h-3.5 ${getTimeColor()}`} />
      <span className={`font-mono text-sm font-medium ${getTimeColor()}`}>{formatted}</span>
    </div>
  );
};

export default SessionTimer;
