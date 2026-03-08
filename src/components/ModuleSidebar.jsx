import React from 'react';

export default function ModuleSidebar({ subModules, activeSection, onSectionChange, moduleColor }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4 mb-6">
      <div className="text-xs uppercase text-gray-400 tracking-wider mb-3">Sections</div>
      <div className="space-y-1">
        {subModules.map(sub => (
          <button key={sub.id} onClick={() => onSectionChange(sub.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all border-none cursor-pointer ${activeSection === sub.id ? 'text-white font-semibold' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
            style={activeSection === sub.id ? { background: moduleColor || '#4299e1' } : { background: 'transparent' }}>
            <span className="font-mono text-xs mr-2">{sub.id}</span>
            {sub.title}
            <span className="text-xs ml-2 opacity-60">{sub.duration}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
