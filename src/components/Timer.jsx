import React, { useState, useEffect, useRef } from 'react';

export default function Timer({ minutes = 10, onComplete }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const pct = (secondsLeft / (minutes * 60)) * 100;
  const isLow = secondsLeft < 60;

  return (
    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 inline-flex items-center gap-4">
      <div className={`font-mono text-2xl font-bold ${isLow ? 'text-red-400 animate-pulse' : 'text-white'}`}>
        {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </div>
      <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-1000 ${isLow ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="flex gap-2">
        <button onClick={() => { setRunning(!running); }}
          className={`px-3 py-1 rounded text-xs font-bold border-none cursor-pointer ${running ? 'bg-yellow-600 text-white' : 'bg-green-600 text-white'}`}>
          {running ? 'Pause' : secondsLeft < minutes * 60 ? 'Resume' : 'Start'}
        </button>
        <button onClick={() => { setRunning(false); setSecondsLeft(minutes * 60); clearInterval(intervalRef.current); }}
          className="px-3 py-1 rounded text-xs font-bold bg-gray-600 text-white border-none cursor-pointer">
          Reset
        </button>
      </div>
    </div>
  );
}
