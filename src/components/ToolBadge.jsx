import React from 'react';
import { getToolInfo } from '../data/toolMappings';

export default function ToolBadge({ toolId, size = 'sm' }) {
  const tool = getToolInfo(toolId);
  const sizeClasses = size === 'lg' ? 'px-3 py-1.5 text-sm' : 'px-2 py-0.5 text-xs';

  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${sizeClasses}`}
      style={{ background: tool.bg, color: tool.color }}>
      {tool.category === 'microsoft' ? '🔷' : '🟡'} {tool.short || tool.name}
    </span>
  );
}
