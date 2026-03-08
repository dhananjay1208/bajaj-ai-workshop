import React from 'react';

export default function ToolComparison({ data }) {
  const renderStars = (score) => '★'.repeat(score) + '☆'.repeat(5 - score);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-4 text-gray-400 font-semibold">Capability</th>
            <th className="text-center py-3 px-4 text-blue-400 font-semibold">Copilot</th>
            <th className="text-center py-3 px-4 text-amber-400 font-semibold">Claude</th>
            <th className="text-left py-3 px-4 text-gray-400 font-semibold">Notes</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b border-gray-800 hover:bg-gray-800/50">
              <td className="py-3 px-4 text-white font-medium">{row.capability}</td>
              <td className="py-3 px-4 text-center text-blue-400 font-mono text-xs">{renderStars(row.copilot)}</td>
              <td className="py-3 px-4 text-center text-amber-400 font-mono text-xs">{renderStars(row.claude)}</td>
              <td className="py-3 px-4 text-gray-400 text-xs">{row.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
