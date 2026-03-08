import React, { useState } from 'react';
import { toolComparison, tools } from '../data/toolMappings';
import ToolComparison from '../components/ToolComparison';

export default function ToolGuidePage() {
  const [activeTab, setActiveTab] = useState('comparison');

  const microsoftTools = Object.entries(tools).filter(([, v]) => v.category === 'microsoft');
  const claudeTools = Object.entries(tools).filter(([, v]) => v.category === 'claude');

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">Tool Guide</h1>
      <p className="text-gray-400 mb-8">Copilot (primary) and Claude (complementary) — when to use each tool</p>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-700 pb-0">
        {['comparison', 'copilot', 'claude', 'philosophy'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-semibold border-none cursor-pointer transition-colors rounded-t-lg ${activeTab === tab ? 'bg-gray-700 text-white' : 'bg-transparent text-gray-400 hover:text-white'}`}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'comparison' && (
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Capability Comparison</h2>
          <ToolComparison data={toolComparison} />
        </div>
      )}

      {activeTab === 'copilot' && (
        <div className="space-y-4">
          <div className="bg-blue-900/30 rounded-xl p-6 border border-blue-700/30">
            <h2 className="text-xl font-bold text-blue-300 mb-4">🔷 Microsoft Copilot — Primary Tool</h2>
            <p className="text-gray-300 mb-4">Copilot is integrated into the Microsoft 365 suite, making it the natural choice for daily office workflows.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {microsoftTools.map(([id, tool]) => (
                <div key={id} className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-1">{tool.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {id === 'copilot-web' && 'General AI chat for brainstorming, research, and analysis'}
                    {id === 'copilot-word' && 'Draft SOPs, reports, and documentation directly in Word'}
                    {id === 'copilot-excel' && 'Analyze production data, create formulas, and generate insights'}
                    {id === 'copilot-ppt' && 'Create training presentations and visual summaries'}
                    {id === 'copilot-vision' && 'Analyze images for defect detection and visual inspection'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'claude' && (
        <div className="space-y-4">
          <div className="bg-amber-900/20 rounded-xl p-6 border border-amber-700/30">
            <h2 className="text-xl font-bold text-amber-300 mb-4">🟡 Claude — Complementary Tool</h2>
            <p className="text-gray-300 mb-4">Claude adds depth in areas where advanced reasoning, persistent context, and automation are needed.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {claudeTools.map(([id, tool]) => (
                <div key={id} className="bg-gray-800 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-1">{tool.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {id === 'claude-chat' && 'Superior reasoning for complex analysis and multi-step problems'}
                    {id === 'claude-cowork' && 'Multi-step collaborative workflows — like a virtual co-worker'}
                    {id === 'claude-projects' && 'Persistent knowledge bases with RAG for prompt libraries'}
                    {id === 'claude-artifacts' && 'Generate exportable documents, dashboards, and code'}
                    {id === 'claude-code' && 'Write automation scripts and data preprocessing pipelines'}
                    {id === 'claude-vision' && 'Analyze defect images with detailed visual reasoning'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'philosophy' && (
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Our Approach: Copilot-First, Claude-Alongside</h2>
          <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
            <div className="bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500">
              <h3 className="text-white font-semibold mb-2">Step 1: Lead with Copilot</h3>
              <p>Every exercise starts with Microsoft Copilot — it's integrated into your existing workflow and requires no new tools to install.</p>
            </div>
            <div className="bg-amber-900/20 rounded-lg p-4 border-l-4 border-amber-500">
              <h3 className="text-white font-semibold mb-2">Step 2: Enhance with Claude</h3>
              <p>Where deeper reasoning, multi-step workflows, or automation scripts are needed, we show how Claude adds complementary value.</p>
            </div>
            <div className="bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500">
              <h3 className="text-white font-semibold mb-2">Step 3: Compare & Choose</h3>
              <p>Participants learn to recognize which tool fits which scenario — not replacement, but augmentation.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
