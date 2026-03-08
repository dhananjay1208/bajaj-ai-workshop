import React, { useState } from 'react';

export default function AssignmentBrief({ title, objective, deliverables = [], criteria = [], duration }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-xl border border-blue-700/50 mb-6 overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 cursor-pointer border-none bg-transparent text-left">
        <div className="flex items-center gap-3">
          <span className="text-xl">📋</span>
          <span className="text-white font-bold text-lg">{title}</span>
        </div>
        {duration && <span className="text-blue-300 text-sm">{duration}</span>}
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-gray-300 text-sm mb-4">{objective}</p>
          {deliverables.length > 0 && (
            <div className="mb-3">
              <h4 className="text-blue-300 font-semibold text-sm mb-2">Deliverables:</h4>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                {deliverables.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
          )}
          {criteria.length > 0 && (
            <div>
              <h4 className="text-blue-300 font-semibold text-sm mb-2">Evaluation Criteria:</h4>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                {criteria.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
