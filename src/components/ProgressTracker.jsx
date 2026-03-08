import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'bajaj-workshop-progress';

export function useProgress() {
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  const toggle = (id) => setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
  const isComplete = (id) => !!completed[id];
  const getCount = (ids) => ids.filter(id => completed[id]).length;
  const reset = () => { setCompleted({}); localStorage.removeItem(STORAGE_KEY); };

  return { completed, toggle, isComplete, getCount, reset };
}

export default function ProgressTracker({ subModuleIds, completed, onToggle }) {
  const total = subModuleIds.length;
  const done = subModuleIds.filter(id => completed[id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="bg-gray-800 rounded-xl p-4 mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-white">Progress</span>
        <span className="text-sm text-gray-400">{done}/{total}</span>
      </div>
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500 rounded-full" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-3 space-y-1">
        {subModuleIds.map(id => (
          <label key={id} className="flex items-center gap-2 text-sm cursor-pointer text-gray-300 hover:text-white">
            <input type="checkbox" checked={!!completed[id]} onChange={() => onToggle(id)}
              className="rounded border-gray-600 text-green-500 focus:ring-green-500 cursor-pointer" />
            <span>{id}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
