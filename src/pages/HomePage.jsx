import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { dayConfig, moduleTree, workshopConfig } from '../data/moduleConfig';

export default function HomePage() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero */}
      <header className="bg-black/30 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-xl">B</div>
            <div>
              <div className="text-white font-bold text-lg">Bajaj Automotive</div>
              <div className="text-gray-400 text-xs">AI for Manufacturing Workshop</div>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/tools" className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-gray-700 no-underline transition-colors">Tool Guide</Link>
            <Link to="/resources" className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-gray-700 no-underline transition-colors">Resources</Link>
            <Link to="/progress" className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 no-underline transition-colors">Progress</Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">AI for Manufacturing</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
            3-Day Intensive Workshop — Master AI tools for production, quality, maintenance, and decision-making at Bajaj Automotive.
          </p>
          <div className="flex gap-4 justify-center">
            <span className="px-4 py-2 rounded-full bg-blue-900/50 text-blue-300 text-sm font-semibold">10 Modules</span>
            <span className="px-4 py-2 rounded-full bg-green-900/50 text-green-300 text-sm font-semibold">Hands-on Labs</span>
            <span className="px-4 py-2 rounded-full bg-purple-900/50 text-purple-300 text-sm font-semibold">Copilot + Claude</span>
          </div>
        </div>

        {/* Day Cards */}
        {dayConfig.map(day => {
          const modules = moduleTree.filter(m => m.day === day.day);
          return (
            <div key={day.day} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ background: day.color }}>
                  {day.day}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Day {day.day}</h2>
                  <p className="text-gray-400 text-sm">{day.title}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {modules.map((mod, idx) => {
                  const cardKey = `${day.day}-${idx}`;
                  return (
                    <Link key={mod.id} to={mod.path}
                      className="block bg-gray-800/50 rounded-xl p-6 border-2 transition-all no-underline"
                      style={{
                        borderColor: hoveredCard === cardKey ? day.color : 'transparent',
                        transform: hoveredCard === cardKey ? 'translateY(-4px)' : 'none',
                        boxShadow: hoveredCard === cardKey ? `0 20px 40px ${day.color}20` : 'none',
                      }}
                      onMouseEnter={() => setHoveredCard(cardKey)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs px-2 py-1 rounded font-bold text-white" style={{ background: mod.color }}>M{mod.id}</span>
                        <span className="text-gray-400 text-xs">{mod.duration}</span>
                      </div>
                      <h3 className="text-white font-bold text-lg mb-2">{mod.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{mod.subtitle}</p>
                      <div className="flex flex-wrap gap-1">
                        {[...new Set(mod.subModules.flatMap(s => s.tools))].slice(0, 4).map(tool => (
                          <span key={tool} className="text-xs px-2 py-0.5 rounded-full bg-gray-700 text-gray-300">{tool.split('-').pop()}</span>
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 mb-12">
          <Link to="/tools" className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 rounded-xl p-6 border border-blue-700/30 no-underline hover:border-blue-500 transition-colors">
            <h3 className="text-white font-bold text-lg mb-2">🔧 Tool Guide</h3>
            <p className="text-gray-400 text-sm">Compare Copilot vs Claude capabilities for manufacturing use cases</p>
          </Link>
          <Link to="/resources" className="bg-gradient-to-br from-green-900/50 to-green-800/30 rounded-xl p-6 border border-green-700/30 no-underline hover:border-green-500 transition-colors">
            <h3 className="text-white font-bold text-lg mb-2">📁 Resources</h3>
            <p className="text-gray-400 text-sm">Download datasets, templates, and exercise files</p>
          </Link>
          <Link to="/progress" className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-xl p-6 border border-purple-700/30 no-underline hover:border-purple-500 transition-colors">
            <h3 className="text-white font-bold text-lg mb-2">📊 Progress</h3>
            <p className="text-gray-400 text-sm">Track your completion across all 10 modules</p>
          </Link>
        </div>
      </main>

      <footer className="text-center py-6 text-gray-500 text-sm border-t border-gray-800">
        Bajaj AI for Manufacturing Workshop — Powered by Copilot & Claude
      </footer>
    </div>
  );
}
