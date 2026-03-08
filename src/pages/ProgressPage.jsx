import React from 'react';
import { Link } from 'react-router-dom';
import { dayConfig, moduleTree } from '../data/moduleConfig';
import { useProgress } from '../components/ProgressTracker';

export default function ProgressPage() {
  const { completed, toggle, reset } = useProgress();

  const allSubModuleIds = moduleTree.flatMap(m => m.subModules.map(s => s.id));
  const totalDone = allSubModuleIds.filter(id => completed[id]).length;
  const totalPct = Math.round((totalDone / allSubModuleIds.length) * 100);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Progress Dashboard</h1>
          <p className="text-gray-400">Track your completion across all 10 modules</p>
        </div>
        <button onClick={() => { if (window.confirm('Reset all progress?')) reset(); }}
          className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-900/50 text-red-300 hover:bg-red-900 border border-red-700/50 cursor-pointer transition-colors">
          Reset Progress
        </button>
      </div>

      {/* Overall */}
      <div className="bg-gray-800 rounded-xl p-6 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white font-bold text-lg">Overall Progress</span>
          <span className="text-2xl font-bold text-white">{totalPct}%</span>
        </div>
        <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-700 rounded-full" style={{ width: `${totalPct}%` }} />
        </div>
        <p className="text-gray-400 text-sm mt-2">{totalDone} of {allSubModuleIds.length} sub-modules completed</p>
      </div>

      {/* Per Day */}
      {dayConfig.map(day => {
        const dayModules = moduleTree.filter(m => m.day === day.day);
        const daySubIds = dayModules.flatMap(m => m.subModules.map(s => s.id));
        const dayDone = daySubIds.filter(id => completed[id]).length;
        const dayPct = daySubIds.length > 0 ? Math.round((dayDone / daySubIds.length) * 100) : 0;

        return (
          <div key={day.day} className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ background: day.color }}>
                {day.day}
              </div>
              <h2 className="text-xl font-bold text-white">Day {day.day}: {day.title}</h2>
              <span className="text-gray-400 text-sm ml-auto">{dayPct}%</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dayModules.map(mod => {
                const modSubIds = mod.subModules.map(s => s.id);
                const modDone = modSubIds.filter(id => completed[id]).length;

                return (
                  <div key={mod.id} className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                      <Link to={mod.path} className="text-white font-semibold text-sm no-underline hover:text-blue-400">
                        M{mod.id}: {mod.title}
                      </Link>
                      <span className="text-gray-400 text-xs">{modDone}/{modSubIds.length}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-3">
                      <div className="h-full rounded-full transition-all" style={{ width: `${modSubIds.length > 0 ? (modDone / modSubIds.length) * 100 : 0}%`, background: mod.color }} />
                    </div>
                    <div className="space-y-1">
                      {mod.subModules.map(sub => (
                        <label key={sub.id} className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer hover:text-white">
                          <input type="checkbox" checked={!!completed[sub.id]} onChange={() => toggle(sub.id)}
                            className="rounded border-gray-600 cursor-pointer" />
                          <span>{sub.id} — {sub.title}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
