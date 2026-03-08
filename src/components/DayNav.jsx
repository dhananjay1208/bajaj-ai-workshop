import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { dayConfig, moduleTree } from '../data/moduleConfig';

export default function DayNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {dayConfig.map(day => {
        const dayModules = moduleTree.filter(m => m.day === day.day);
        const isActive = dayModules.some(m => currentPath.includes(m.path));
        return (
          <Link key={day.day} to={dayModules[0]?.path || '/'}
            className={`px-4 py-2 rounded-lg text-sm font-bold no-underline transition-all ${isActive ? 'text-white shadow-lg' : 'text-gray-300 bg-gray-700/50 hover:bg-gray-600'}`}
            style={isActive ? { background: day.color } : {}}>
            Day {day.day}: {day.title}
          </Link>
        );
      })}
    </div>
  );
}
