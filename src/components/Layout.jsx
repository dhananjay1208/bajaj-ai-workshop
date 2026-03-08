import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { moduleTree, dayConfig } from '../data/moduleConfig';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedDay, setExpandedDay] = useState(null);
  const location = useLocation();

  const currentPath = location.pathname;
  const currentModule = moduleTree.find(m => currentPath.includes(m.path));
  if (currentModule && expandedDay === null) {
    setTimeout(() => setExpandedDay(currentModule.day), 0);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-900">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 bg-gray-800 overflow-y-auto flex-shrink-0`}>
        <div className={`${sidebarOpen ? 'opacity-100' : 'opacity-0'} transition-opacity p-4`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-6 no-underline">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-lg">B</div>
            <div>
              <div className="text-white font-bold text-sm">AI for Manufacturing</div>
              <div className="text-gray-400 text-xs">Bajaj Workshop</div>
            </div>
          </Link>

          {/* Nav links */}
          <div className="mb-6 space-y-1">
            {[
              { to: '/', label: 'Home', icon: '🏠' },
              { to: '/tools', label: 'Tool Guide', icon: '🔧' },
              { to: '/resources', label: 'Resources', icon: '📁' },
              { to: '/progress', label: 'Progress', icon: '📊' },
            ].map(nav => (
              <Link key={nav.to} to={nav.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm no-underline transition-colors ${currentPath === nav.to ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                <span>{nav.icon}</span>
                <span>{nav.label}</span>
              </Link>
            ))}
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="text-xs uppercase text-gray-500 tracking-wider mb-3 px-3">Modules</div>
            {dayConfig.map(day => (
              <div key={day.day} className="mb-2">
                <button
                  onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-white hover:bg-gray-700 transition-colors"
                  style={{ borderLeft: `3px solid ${day.color}` }}
                >
                  <span>Day {day.day}: {day.title}</span>
                  <span className="text-gray-400 text-xs">{expandedDay === day.day ? '▼' : '▶'}</span>
                </button>
                {expandedDay === day.day && (
                  <div className="ml-4 mt-1 space-y-1">
                    {moduleTree.filter(m => m.day === day.day).map(mod => (
                      <Link key={mod.id} to={mod.path}
                        className={`block px-3 py-2 rounded-lg text-xs no-underline transition-colors ${currentPath === mod.path ? 'bg-gray-600 text-white font-semibold' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
                        M{mod.id}: {mod.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-gray-800 border-b border-gray-700 flex items-center px-4 flex-shrink-0">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-white mr-4 text-xl bg-transparent border-none cursor-pointer">
            {sidebarOpen ? '◀' : '▶'}
          </button>
          {currentModule && (
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 rounded font-semibold text-white" style={{ background: dayConfig.find(d => d.day === currentModule.day)?.color }}>
                Day {currentModule.day}
              </span>
              <span className="text-white font-semibold text-sm">Module {currentModule.id}: {currentModule.title}</span>
              <span className="text-gray-400 text-xs ml-2">{currentModule.duration}</span>
            </div>
          )}
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
