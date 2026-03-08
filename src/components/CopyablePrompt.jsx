import React, { useState } from 'react';

export default function CopyablePrompt({ prompt, title, tool }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden mb-4">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          {title && <span className="text-sm font-semibold text-white">{title}</span>}
          {tool && <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900 text-blue-300">{tool}</span>}
        </div>
        <button onClick={handleCopy}
          className={`px-3 py-1 rounded text-xs font-bold border-none cursor-pointer transition-all ${copied ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-200 hover:bg-gray-500'}`}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-sm text-green-300 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
        {prompt}
      </pre>
    </div>
  );
}
