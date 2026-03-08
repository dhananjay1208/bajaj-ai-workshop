import React from 'react';

export default function ResourceCard({ title, description, filename, type = 'csv', size }) {
  const typeConfig = {
    csv: { icon: '📊', color: 'bg-green-900 text-green-300', label: 'CSV' },
    xlsx: { icon: '📗', color: 'bg-emerald-900 text-emerald-300', label: 'Excel' },
    docx: { icon: '📘', color: 'bg-blue-900 text-blue-300', label: 'Word' },
  };
  const config = typeConfig[type] || typeConfig.csv;

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 hover:border-gray-500 transition-colors">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{config.icon}</span>
        <div className="flex-1">
          <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
          <p className="text-gray-400 text-xs mb-3">{description}</p>
          <div className="flex items-center justify-between">
            <span className={`text-xs px-2 py-0.5 rounded ${config.color}`}>{config.label}</span>
            <a href={`${import.meta.env.BASE_URL}${filename.startsWith('/') ? filename.slice(1) : filename}`}
              download className="text-xs px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-500 no-underline font-semibold transition-colors">
              Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
