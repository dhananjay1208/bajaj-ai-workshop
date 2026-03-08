import React, { useState } from 'react';
import ToolBadge from './ToolBadge';

export default function ExerciseCard({ title, duration, tools = [], difficulty, children }) {
  const [open, setOpen] = useState(false);
  const diffColors = { Beginner: 'bg-green-600', Intermediate: 'bg-yellow-600', Advanced: 'bg-red-600' };

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 mb-4 overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 cursor-pointer border-none bg-transparent text-left">
        <div className="flex items-center gap-3">
          <span className="text-xl">🧪</span>
          <div>
            <div className="text-white font-bold text-base">{title}</div>
            <div className="flex items-center gap-2 mt-1">
              {duration && <span className="text-gray-400 text-xs">{duration}</span>}
              {difficulty && <span className={`text-xs px-2 py-0.5 rounded-full text-white ${diffColors[difficulty] || 'bg-gray-600'}`}>{difficulty}</span>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {tools.map(t => <ToolBadge key={t} toolId={t} />)}
          <span className="text-gray-400 ml-2">{open ? '▼' : '▶'}</span>
        </div>
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-300 text-sm leading-relaxed border-t border-gray-700 pt-4">
          {children}
        </div>
      )}
    </div>
  );
}
