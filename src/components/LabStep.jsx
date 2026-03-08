import React, { useState } from 'react';

export default function LabStep({ step, title, children, tool, duration }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-gray-700 rounded-xl mb-3 overflow-hidden">
      <button onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-gray-800 hover:bg-gray-750 transition-colors cursor-pointer border-none text-left">
        <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
          {step}
        </span>
        <div className="flex-1">
          <span className="text-white font-semibold text-sm">{title}</span>
          {duration && <span className="text-gray-400 text-xs ml-2">({duration})</span>}
        </div>
        {tool && <span className="text-xs px-2 py-0.5 rounded-full bg-gray-700 text-gray-300">{tool}</span>}
        <span className="text-gray-400">{expanded ? '▼' : '▶'}</span>
      </button>
      {expanded && (
        <div className="p-4 bg-gray-900 text-gray-300 text-sm leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}
