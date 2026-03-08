import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '10.1', title: 'Crisis Simulation Exercise' },
  { id: '10.2', title: 'AI Adoption Roadmap' },
  { id: '10.3', title: 'Presentations & Wrap-Up' },
];

const sidebarStyle = {
  width: 260,
  minHeight: '100vh',
  background: '#0f172a',
  borderRight: '1px solid #1e293b',
  padding: '32px 0',
  position: 'fixed',
  top: 0,
  left: 0,
  overflowY: 'auto',
  zIndex: 40,
};

const sidebarTitle = {
  color: '#94a3b8',
  fontSize: 11,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: 1.5,
  padding: '0 24px',
  marginBottom: 16,
};

const navItem = (active) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 24px',
  cursor: 'pointer',
  background: active ? 'linear-gradient(90deg,#1e3a5f,transparent)' : 'transparent',
  borderLeft: active ? '3px solid #3b82f6' : '3px solid transparent',
  color: active ? '#ffffff' : '#94a3b8',
  fontSize: 14,
  fontWeight: active ? 600 : 400,
  transition: 'all 0.2s',
  border: 'none',
  width: '100%',
  textAlign: 'left',
  fontFamily: 'inherit',
});

const mainArea = {
  marginLeft: 260,
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0f172a 0%, #1a1a2e 50%, #16213e 100%)',
  padding: '40px 48px',
};

const sectionHeader = {
  fontSize: 28,
  fontWeight: 800,
  color: '#ffffff',
  marginBottom: 8,
};

const subHeader = {
  fontSize: 20,
  fontWeight: 700,
  color: '#e2e8f0',
  marginTop: 32,
  marginBottom: 12,
};

const paragraph = {
  color: '#cbd5e1',
  fontSize: 15,
  lineHeight: 1.8,
  marginBottom: 16,
};

const card = {
  background: 'rgba(30,41,59,0.7)',
  border: '1px solid #334155',
  borderRadius: 12,
  padding: 24,
  marginBottom: 20,
};

const badge = {
  display: 'inline-block',
  padding: '4px 12px',
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600,
  marginRight: 8,
  marginBottom: 8,
};

const tipBox = {
  background: 'rgba(59,130,246,0.1)',
  border: '1px solid rgba(59,130,246,0.3)',
  borderRadius: 12,
  padding: 20,
  marginBottom: 20,
};

const warningBox = {
  background: 'rgba(245,158,11,0.1)',
  border: '1px solid rgba(245,158,11,0.3)',
  borderRadius: 12,
  padding: 20,
  marginBottom: 20,
};

const crisisBox = {
  background: 'rgba(239,68,68,0.1)',
  border: '2px solid rgba(239,68,68,0.4)',
  borderRadius: 12,
  padding: 24,
  marginBottom: 24,
};

const phaseCard = (color, borderColor) => ({
  padding: 20,
  background: 'rgba(30,41,59,0.7)',
  borderRadius: 12,
  border: `1px solid ${borderColor}`,
  borderTop: `4px solid ${color}`,
  marginBottom: 16,
});

const scorecardCell = {
  padding: '10px 16px',
  borderBottom: '1px solid #1e293b',
  color: '#94a3b8',
  fontSize: 13,
};

const scorecardHeader = {
  padding: '10px 16px',
  borderBottom: '2px solid #334155',
  color: '#e2e8f0',
  fontSize: 13,
  fontWeight: 600,
  textAlign: 'left',
};

export default function Module10CapstoneAdoption() {
  const [activeSection, setActiveSection] = useState('10.1');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <nav style={sidebarStyle}>
        <div style={sidebarTitle}>Module 10</div>
        <div style={{ padding: '0 24px', marginBottom: 24 }}>
          <h3 style={{ color: '#ffffff', fontSize: 16, fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
            Capstone & Adoption Roadmap
          </h3>
          <span style={{ color: '#64748b', fontSize: 12 }}>Duration: 2.5 hours</span>
        </div>
        <div style={{ ...sidebarTitle, marginTop: 16 }}>Sub-Modules</div>
        {subModules.map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveSection(m.id)}
            style={navItem(activeSection === m.id)}
          >
            <span style={{
              width: 24, height: 24, borderRadius: '50%',
              background: activeSection === m.id ? '#3b82f6' : '#334155',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, flexShrink: 0,
            }}>{m.id}</span>
            {m.title}
          </button>
        ))}
        <div style={{ padding: '24px', marginTop: 32, borderTop: '1px solid #1e293b' }}>
          <div style={{ color: '#64748b', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Tools Used
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <ToolBadge toolId="claude" size="sm" />
            <ToolBadge toolId="copilot" size="sm" />
            <ToolBadge toolId="claude-code" size="sm" />
          </div>
        </div>
        <div style={{ padding: '0 24px', marginTop: 16 }}>
          <div style={{ color: '#64748b', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Key Activity
          </div>
          <div style={{
            background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: 8, padding: '8px 12px',
          }}>
            <div style={{ color: '#f87171', fontSize: 13, fontWeight: 600 }}>Crisis Simulation</div>
            <div style={{ color: '#94a3b8', fontSize: 11 }}>30-minute timed exercise</div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={mainArea}>
        {/* ===== 10.1 Crisis Simulation Exercise ===== */}
        {activeSection === '10.1' && (
          <div>
            <div style={{ ...badge, background: '#7f1d1d', color: '#fca5a5' }}>10.1</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>60 min</div>
            <h1 style={sectionHeader}>Crisis Simulation Exercise</h1>
            <p style={paragraph}>
              This is the capstone challenge of the workshop. You will face a realistic manufacturing
              crisis scenario and must use the AI tools you have learned over three days to analyze,
              respond, and document the incident. This is a timed team exercise — 30 minutes on
              the clock.
            </p>

            <div style={crisisBox}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <span style={{
                  background: '#ef4444', color: '#fff', padding: '6px 16px',
                  borderRadius: 20, fontSize: 14, fontWeight: 700, animation: 'pulse 2s infinite',
                }}>
                  CRISIS ALERT
                </span>
                <span style={{ color: '#fca5a5', fontSize: 14, fontWeight: 600 }}>
                  Quality Escape Incident
                </span>
              </div>
              <h2 style={{ color: '#ffffff', fontSize: 22, margin: '0 0 16px 0', fontWeight: 800 }}>
                Scenario: Major Quality Escape — 500 Defective Fuel Tanks Shipped
              </h2>
              <div style={{ color: '#fca5a5', fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
                <p style={{ marginTop: 0 }}>
                  <strong>Date/Time:</strong> Monday, 8:30 AM. You arrive at the plant to an urgent call.
                </p>
                <p>
                  <strong>Situation:</strong> Over the weekend, 500 fuel tanks from Batch #FT-2024-1247
                  were shipped to 12 dealer locations across Maharashtra and Karnataka. A dealer in
                  Pune has reported that 8 out of 50 tanks received have hairline cracks at the weld
                  seam, making them unfit for assembly.
                </p>
                <p>
                  <strong>Initial Data:</strong>
                </p>
                <ul style={{ paddingLeft: 20 }}>
                  <li>Batch size: 500 fuel tanks, produced over 2 shifts on Friday</li>
                  <li>Material: CR4 steel, 1.2mm, Supplier: SteelCo Ltd (Coil #SC-4892)</li>
                  <li>Press Line: Line 3, Die Set #DS-067 (78,000 cycles on die)</li>
                  <li>Welding: Robot Station W-04, last calibrated 3 weeks ago</li>
                  <li>Quality check: Passed end-of-line visual inspection (no destructive testing on this batch)</li>
                  <li>Customer impact: These fuel tanks go into Pulsar 150 production</li>
                  <li>Dealer complaint rate so far: 16% (8/50 in one sample)</li>
                </ul>
                <p style={{ marginBottom: 0 }}>
                  <strong>Your mission:</strong> Use AI tools to manage this crisis in 30 minutes.
                </p>
              </div>
            </div>

            <h2 style={subHeader}>Exercise Timer</h2>
            <div style={{ marginBottom: 24 }}>
              <Timer minutes={30} onComplete={() => alert('Time is up! Wrap up your crisis response.')} />
              <p style={{ color: '#94a3b8', fontSize: 13, marginTop: 8 }}>
                Click "Start" when your team is ready. The exercise has three 10-minute phases.
              </p>
            </div>

            <h2 style={subHeader}>Phase 1: Root Cause Analysis (10 minutes)</h2>
            <div style={card}>
              <h4 style={{ color: '#f87171', margin: '0 0 12px 0' }}>Objective: Identify the most likely root cause</h4>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Use Claude to analyze the available data and determine what caused the defects.
                Consider all potential factors: material, process, tooling, human, and environmental.
              </p>
              <CopyablePrompt
                title="Root Cause Analysis Prompt"
                tool="Claude"
                prompt={`URGENT: Quality escape incident. Help me perform rapid root cause analysis.

Incident: 500 fuel tanks shipped, 16% defect rate found (hairline cracks at weld seam).

Known data:
- Material: CR4 steel, 1.2mm, from new supplier SteelCo (Coil #SC-4892)
- Press: Line 3, Die Set #DS-067 at 78,000 cycles (replacement at 100,000)
- Welding: Robot W-04, calibrated 3 weeks ago
- Production: 2 shifts on Friday (potential fatigue factor)
- Defect: Hairline cracks at weld seam

Perform rapid analysis:
1. Fishbone diagram: List all possible causes under Man, Machine, Material, Method, Measurement, Environment
2. For each cause, rate: Probability (H/M/L), Data available to confirm (Y/N)
3. What is the MOST LIKELY root cause and why?
4. What 3 quick tests can we do TODAY to confirm the root cause?
5. Could this be a material issue (new supplier) or a process issue (die wear + welding)?

Speed is critical — focus on the most probable causes first.`}
              />
            </div>

            <h2 style={subHeader}>Phase 2: Containment & Communication (10 minutes)</h2>
            <div style={card}>
              <h4 style={{ color: '#fbbf24', margin: '0 0 12px 0' }}>Objective: Stop the bleeding and communicate</h4>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Create immediate containment actions and draft critical communications.
              </p>
              <CopyablePrompt
                title="Containment & Communication Plan"
                tool="Claude"
                prompt={`Based on the fuel tank quality escape (500 tanks, 16% defect rate at one dealer):

CONTAINMENT PLAN:
1. How many tanks are potentially defective? (500 shipped, 16% observed rate = estimate)
2. Create an immediate containment action list (what to do in the next 4 hours):
   - Stop/hold actions for in-plant inventory
   - Dealer notification and sort plan
   - In-transit shipment holds
3. Sorting criteria: How should dealers inspect tanks? What's the accept/reject criteria for weld seam cracks?

COMMUNICATION PLAN — draft these messages:
1. URGENT email to all 12 dealers: Alert them, request immediate stock quarantine, provide inspection instructions
2. Internal escalation to VP Manufacturing: 5-line executive summary of situation and actions taken
3. Customer (Bajaj assembly plant) notification: Impact on Pulsar 150 production schedule

4. Estimate: How many replacement tanks can we produce this week? (Line 3 capacity: 250/shift, 2 shifts)

Be specific with timing and responsibilities for each action.`}
              />
            </div>

            <h2 style={subHeader}>Phase 3: 8D Report & Corrective Actions (10 minutes)</h2>
            <div style={card}>
              <h4 style={{ color: '#4ade80', margin: '0 0 12px 0' }}>Objective: Document and prevent recurrence</h4>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Create a structured 8D report and define corrective/preventive actions.
              </p>
              <CopyablePrompt
                title="8D Report Generation"
                tool="Claude"
                prompt={`Generate a complete 8D report for the fuel tank quality escape incident. Use the analysis from our previous conversation.

Fill in all 8 disciplines:

D1 - Team: Suggest the cross-functional team composition (roles needed)
D2 - Problem Description: Precise description using IS/IS-NOT format
D3 - Containment Actions: List all immediate actions (from our containment plan)
D4 - Root Cause Analysis: Fishbone + 5-Why analysis (use our earlier analysis)
D5 - Corrective Actions: Permanent fixes for the identified root cause
D6 - Verification: How will we verify the corrective actions work? What tests?
D7 - Preventive Actions: Systemic changes to prevent similar issues across all lines
D8 - Congratulate Team: Note for closure

For D5 and D7, create a table with:
Action | Owner (role) | Deadline | Verification Method | Status

Also add: Lessons Learned section with 3-5 key takeaways for the organization.

Format as a professional 8D report document.`}
              />
            </div>

            <h2 style={subHeader}>Scoring Criteria</h2>
            <div style={card}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={scorecardHeader}>Criterion</th>
                    <th style={scorecardHeader}>Weight</th>
                    <th style={{ ...scorecardHeader, minWidth: 200 }}>What Evaluators Look For</th>
                    <th style={scorecardHeader}>Max Points</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ ...scorecardCell, color: '#60a5fa', fontWeight: 600 }}>Speed</td>
                    <td style={scorecardCell}>25%</td>
                    <td style={scorecardCell}>Did the team complete all 3 phases within the 30-minute limit? How efficiently did they use AI tools?</td>
                    <td style={scorecardCell}>25</td>
                  </tr>
                  <tr>
                    <td style={{ ...scorecardCell, color: '#a78bfa', fontWeight: 600 }}>Completeness</td>
                    <td style={scorecardCell}>25%</td>
                    <td style={scorecardCell}>Were all elements addressed? Root cause, containment, communications, 8D report, corrective actions?</td>
                    <td style={scorecardCell}>25</td>
                  </tr>
                  <tr>
                    <td style={{ ...scorecardCell, color: '#4ade80', fontWeight: 600 }}>Quality of AI Usage</td>
                    <td style={scorecardCell}>25%</td>
                    <td style={scorecardCell}>Did prompts use CoT, context-setting, specific data? Were AI responses validated and refined?</td>
                    <td style={scorecardCell}>25</td>
                  </tr>
                  <tr>
                    <td style={{ ...scorecardCell, color: '#fbbf24', fontWeight: 600 }}>Actionability</td>
                    <td style={scorecardCell}>25%</td>
                    <td style={scorecardCell}>Could the outputs be directly used in a real crisis? Are actions specific, assigned, and measurable?</td>
                    <td style={scorecardCell}>25</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} style={{ ...scorecardCell, color: '#e2e8f0', fontWeight: 700, borderBottom: 'none' }}>Total</td>
                    <td style={{ ...scorecardCell, color: '#e2e8f0', fontWeight: 700, borderBottom: 'none' }}>100</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div style={tipBox}>
              <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Team Strategy Tips</h4>
              <ul style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, margin: 0, paddingLeft: 20 }}>
                <li>Divide and conquer: One member on root cause analysis, another on communications, third on 8D report</li>
                <li>Use Claude's multi-turn capability — build on each response rather than starting fresh</li>
                <li>Copy real data points into your prompts for more specific, actionable outputs</li>
                <li>Review and refine AI outputs — do not submit raw AI responses without team validation</li>
                <li>Keep track of time: 10 minutes per phase is strict</li>
              </ul>
            </div>
          </div>
        )}

        {/* ===== 10.2 AI Adoption Roadmap ===== */}
        {activeSection === '10.2' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>10.2</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>60 min</div>
            <h1 style={sectionHeader}>AI Adoption Roadmap</h1>
            <p style={paragraph}>
              Learning AI tools is step one. The real value comes from systematic adoption across
              your department and plant. This section provides a structured framework for moving
              from workshop learning to real-world implementation, with templates and prioritization
              tools you can use immediately.
            </p>

            <h2 style={subHeader}>Four-Phase Adoption Framework</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div style={phaseCard('#3b82f6', '#1e3a5f')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h4 style={{ color: '#60a5fa', margin: 0 }}>Phase 1: Explore</h4>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>Month 1-2</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>
                  Individual learning and experimentation. Build confidence with AI tools on low-risk tasks.
                </p>
                <ul style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Each participant uses AI tools 15+ min/day</li>
                  <li>Focus: email drafting, data summarization, report writing</li>
                  <li>Create a personal "prompt library" of 10+ tested prompts</li>
                  <li>Share wins and learnings in weekly team meetings</li>
                  <li>No critical decisions based solely on AI output</li>
                </ul>
                <div style={{ marginTop: 12, padding: '8px 12px', background: '#1e293b', borderRadius: 6 }}>
                  <span style={{ color: '#60a5fa', fontSize: 12, fontWeight: 600 }}>Success Metric: </span>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>80% of participants using AI tools weekly</span>
                </div>
              </div>

              <div style={phaseCard('#a78bfa', '#3b1d8e')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h4 style={{ color: '#a78bfa', margin: 0 }}>Phase 2: Pilot</h4>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>Month 3-4</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>
                  Structured pilot projects on specific use cases. Measure impact and refine workflows.
                </p>
                <ul style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Select 3-5 high-impact use cases from prioritization matrix</li>
                  <li>Assign an owner and define success criteria for each pilot</li>
                  <li>Document time savings and quality improvements</li>
                  <li>Create standardized prompts and workflows for repeatable tasks</li>
                  <li>Address data security and governance requirements</li>
                </ul>
                <div style={{ marginTop: 12, padding: '8px 12px', background: '#1e293b', borderRadius: 6 }}>
                  <span style={{ color: '#a78bfa', fontSize: 12, fontWeight: 600 }}>Success Metric: </span>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>3+ pilot use cases with measurable ROI</span>
                </div>
              </div>

              <div style={phaseCard('#4ade80', '#14532d')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h4 style={{ color: '#4ade80', margin: 0 }}>Phase 3: Scale</h4>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>Month 5-8</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>
                  Expand proven use cases across departments. Build organizational capability.
                </p>
                <ul style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Roll out successful pilots to additional teams and lines</li>
                  <li>Train additional staff using proven workflows</li>
                  <li>Integrate AI workflows into standard processes (SOPs updated)</li>
                  <li>Establish AI champions in each department</li>
                  <li>Build shared prompt libraries and knowledge bases</li>
                </ul>
                <div style={{ marginTop: 12, padding: '8px 12px', background: '#1e293b', borderRadius: 6 }}>
                  <span style={{ color: '#4ade80', fontSize: 12, fontWeight: 600 }}>Success Metric: </span>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>AI used in 5+ standard processes across 3+ departments</span>
                </div>
              </div>

              <div style={phaseCard('#f59e0b', '#78350f')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h4 style={{ color: '#fbbf24', margin: 0 }}>Phase 4: Optimize</h4>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>Month 9-12</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>
                  Continuous improvement. Advanced use cases, automation, and strategic AI integration.
                </p>
                <ul style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Implement automated workflows (n8n, Power Automate)</li>
                  <li>Explore advanced use cases: predictive maintenance, demand forecasting</li>
                  <li>Measure cumulative ROI and present to leadership</li>
                  <li>Identify next wave of use cases and tools</li>
                  <li>Plan for advanced training (Claude API, custom integrations)</li>
                </ul>
                <div style={{ marginTop: 12, padding: '8px 12px', background: '#1e293b', borderRadius: 6 }}>
                  <span style={{ color: '#fbbf24', fontSize: 12, fontWeight: 600 }}>Success Metric: </span>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>Measurable productivity improvement documented and shared</span>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Use Case Prioritization Matrix</h2>
            <div style={card}>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                Not all AI use cases are equal. Use this matrix to prioritize based on two dimensions:
                <strong style={{ color: '#60a5fa' }}> Impact</strong> (how much value it delivers) and
                <strong style={{ color: '#4ade80' }}> Ease</strong> (how easy it is to implement).
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, background: '#334155', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ background: '#1a2744', padding: 20 }}>
                  <h4 style={{ color: '#fbbf24', margin: '0 0 8px 0', fontSize: 14 }}>High Impact + Easy</h4>
                  <p style={{ color: '#4ade80', fontSize: 13, fontWeight: 700, margin: '0 0 8px' }}>DO FIRST (Quick Wins)</p>
                  <ul style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.6, margin: 0, paddingLeft: 16 }}>
                    <li>Daily report generation with AI</li>
                    <li>Email drafting and communication</li>
                    <li>Meeting notes and action items</li>
                    <li>Data summarization from Excel</li>
                  </ul>
                </div>
                <div style={{ background: '#1a2744', padding: 20 }}>
                  <h4 style={{ color: '#fbbf24', margin: '0 0 8px 0', fontSize: 14 }}>High Impact + Hard</h4>
                  <p style={{ color: '#60a5fa', fontSize: 13, fontWeight: 700, margin: '0 0 8px' }}>PLAN CAREFULLY (Strategic)</p>
                  <ul style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.6, margin: 0, paddingLeft: 16 }}>
                    <li>Predictive maintenance system</li>
                    <li>Automated quality inspection</li>
                    <li>Supply chain optimization</li>
                    <li>Demand forecasting integration</li>
                  </ul>
                </div>
                <div style={{ background: '#1a2744', padding: 20 }}>
                  <h4 style={{ color: '#fbbf24', margin: '0 0 8px 0', fontSize: 14 }}>Low Impact + Easy</h4>
                  <p style={{ color: '#a78bfa', fontSize: 13, fontWeight: 700, margin: '0 0 8px' }}>DO WHEN TIME PERMITS</p>
                  <ul style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.6, margin: 0, paddingLeft: 16 }}>
                    <li>Formatting documents</li>
                    <li>Translation tasks</li>
                    <li>Simple calculations</li>
                    <li>Template creation</li>
                  </ul>
                </div>
                <div style={{ background: '#1a2744', padding: 20 }}>
                  <h4 style={{ color: '#fbbf24', margin: '0 0 8px 0', fontSize: 14 }}>Low Impact + Hard</h4>
                  <p style={{ color: '#ef4444', fontSize: 13, fontWeight: 700, margin: '0 0 8px' }}>AVOID (Not Worth It Now)</p>
                  <ul style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.6, margin: 0, paddingLeft: 16 }}>
                    <li>Full autonomous decision systems</li>
                    <li>Custom AI model training</li>
                    <li>Real-time process control via AI</li>
                    <li>Complex multi-system integrations</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Lab: Build Your Adoption Roadmap</h2>
            <LabStep step={1} title="Identify Your Use Cases" tool="Claude" duration="10 min">
              <CopyablePrompt
                title="Use Case Discovery"
                tool="Claude"
                prompt={`I'm a [YOUR ROLE] at Bajaj Auto's [YOUR DEPARTMENT]. Help me identify AI use cases for my daily work.

My typical daily/weekly tasks:
1. [List your top 10 recurring tasks]
2. [Include: reports, analysis, communication, planning, problem-solving]
3. [Include time spent on each task]

For each task, evaluate:
- Can AI help with this? (Fully / Partially / No)
- Which AI tool is best? (Claude / Copilot in Excel / Claude Code / Copilot in Word)
- Estimated time savings per occurrence
- Implementation difficulty (Easy / Medium / Hard)
- Impact if done better/faster (High / Medium / Low)

Then create my prioritized list using the Impact vs Ease matrix:
- Quick Wins (do first)
- Strategic (plan carefully)
- Fill-ins (when time permits)
- Skip (not worth it now)

Give me my top 5 use cases to start with in Week 1 after this workshop.`}
              />
            </LabStep>

            <LabStep step={2} title="Create Your 90-Day Plan" tool="Claude" duration="10 min">
              <CopyablePrompt
                title="90-Day Adoption Plan"
                tool="Claude"
                prompt={`Based on my top 5 use cases, create a detailed 90-day AI adoption plan for my role.

Week 1-2 (Habit Building):
- Which tool do I open first each morning?
- What's my "minimum daily AI usage" target?
- Which 2 tasks do I always do with AI assistance?

Week 3-4 (Expanding):
- What new use cases do I add?
- How do I build my prompt library?
- What metrics do I track to show improvement?

Month 2 (Deepening):
- Which complex workflows do I tackle?
- How do I share learnings with my team?
- What Claude Projects or knowledge bases do I build?

Month 3 (Proving Value):
- How do I measure and present ROI?
- What's my proposal for team-wide adoption?
- What advanced capabilities do I explore?

For each phase, give specific, actionable steps — not generic advice. Include: what to do, how long it takes, what success looks like.`}
              />
            </LabStep>

            <ExerciseCard
              title="Prioritize Your Top 5 AI Use Cases"
              duration="15 min"
              tools={['claude']}
              difficulty="Intermediate"
            >
              <AssignmentBrief
                title="Personal AI Adoption Roadmap"
                objective="Create a prioritized list of 5 AI use cases for your specific role and build a 90-day implementation plan."
                deliverables={[
                  'List of 10+ potential AI use cases from your daily work',
                  'Prioritization using Impact vs Ease matrix',
                  'Top 5 selected with justification for each',
                  'Detailed 90-day implementation plan with weekly milestones',
                  'Success metrics for each use case (time saved, quality improved, etc.)',
                ]}
                criteria={[
                  'Use cases are specific to your actual role and responsibilities',
                  'Prioritization is logical and accounts for constraints',
                  'Plan is realistic with clear, measurable weekly goals',
                  'Metrics can be tracked and reported to management',
                ]}
                duration="15 min"
              />
            </ExerciseCard>

            <div style={warningBox}>
              <h4 style={{ color: '#f59e0b', margin: '0 0 8px 0' }}>Adoption Roadmap Download</h4>
              <p style={{ color: '#94a3b8', margin: '0 0 12px', fontSize: 14, lineHeight: 1.6 }}>
                A detailed AI Adoption Roadmap template (Excel) is available in your training materials
                folder. It includes:
              </p>
              <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 20 }}>
                <li>Use case identification worksheet</li>
                <li>Impact vs Ease scoring template</li>
                <li>90-day plan template with tracking</li>
                <li>ROI calculation framework</li>
                <li>Monthly review checklist</li>
              </ul>
            </div>
          </div>
        )}

        {/* ===== 10.3 Presentations & Wrap-Up ===== */}
        {activeSection === '10.3' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>10.3</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>30 min</div>
            <h1 style={sectionHeader}>Presentations & Wrap-Up</h1>
            <p style={paragraph}>
              The final session brings together everything from the three-day workshop. Each team
              will present their crisis simulation response and adoption roadmap, followed by
              peer feedback and instructor evaluation. We close with resources for continued
              learning and next steps.
            </p>

            <h2 style={subHeader}>Team Presentation Format</h2>
            <div style={card}>
              <h4 style={{ color: '#e2e8f0', margin: '0 0 16px 0' }}>Each Team: 5 Minutes + 2 Minutes Q&A</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <h5 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Part A: Crisis Response (3 min)</h5>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>What root cause did your team identify?</li>
                    <li>What was your containment strategy?</li>
                    <li>Show your 8D report highlights</li>
                    <li>How effectively did you use AI tools?</li>
                    <li>What would you do differently?</li>
                  </ul>
                </div>
                <div>
                  <h5 style={{ color: '#a78bfa', margin: '0 0 8px 0' }}>Part B: Adoption Plan (2 min)</h5>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Your team's top 3 AI use cases</li>
                    <li>Expected impact (hours saved, quality improved)</li>
                    <li>First action when you get back to work</li>
                    <li>What challenge do you anticipate?</li>
                    <li>How will you measure success?</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Peer Evaluation</h2>
            <div style={card}>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                As you watch other teams present, evaluate them on the same scorecard used for
                the crisis simulation. This peer review builds evaluation skills and exposes you
                to different approaches.
              </p>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={scorecardHeader}>Criterion</th>
                    <th style={scorecardHeader}>Score (1-5)</th>
                    <th style={scorecardHeader}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    'Root cause analysis quality',
                    'Containment plan completeness',
                    'Communication quality',
                    'AI tool usage effectiveness',
                    'Adoption plan realism',
                    'Presentation clarity',
                  ].map((criterion, i) => (
                    <tr key={i}>
                      <td style={scorecardCell}>{criterion}</td>
                      <td style={{ ...scorecardCell, textAlign: 'center' }}>_ / 5</td>
                      <td style={scorecardCell}>___________________________</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 style={subHeader}>Workshop Feedback</h2>
            <div style={card}>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                Your feedback is essential for improving future sessions. Please share your thoughts
                on the following:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h5 style={{ color: '#4ade80', margin: '0 0 8px 0' }}>What Worked Well</h5>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Which modules were most valuable?</li>
                    <li>Which hands-on labs were most practical?</li>
                    <li>What will you use immediately?</li>
                    <li>What surprised you most about AI tools?</li>
                  </ul>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h5 style={{ color: '#f59e0b', margin: '0 0 8px 0' }}>What Could Improve</h5>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Which topics need more time?</li>
                    <li>What was too fast or too slow?</li>
                    <li>What topics were missing?</li>
                    <li>How could the exercises be better?</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Resources for Continued Learning</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div style={{ ...card, borderTop: '3px solid #3b82f6' }}>
                <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0', fontSize: 14 }}>AI Tools Access</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.8, margin: 0, paddingLeft: 16 }}>
                  <li><a href="https://claude.ai" style={{ color: '#60a5fa' }}>claude.ai</a> — Claude (Pro recommended)</li>
                  <li>Microsoft 365 Copilot — via your enterprise license</li>
                  <li><a href="https://claude.ai/code" style={{ color: '#60a5fa' }}>Claude Code</a> — AI coding assistant</li>
                  <li><a href="https://n8n.io" style={{ color: '#60a5fa' }}>n8n.io</a> — Workflow automation</li>
                </ul>
              </div>
              <div style={{ ...card, borderTop: '3px solid #a78bfa' }}>
                <h4 style={{ color: '#a78bfa', margin: '0 0 8px 0', fontSize: 14 }}>Learning Resources</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.8, margin: 0, paddingLeft: 16 }}>
                  <li>Anthropic Prompt Engineering Guide</li>
                  <li>Microsoft Copilot Learning Path</li>
                  <li>Workshop materials (shared drive)</li>
                  <li>Team Slack/Teams channel for peer support</li>
                </ul>
              </div>
              <div style={{ ...card, borderTop: '3px solid #4ade80' }}>
                <h4 style={{ color: '#4ade80', margin: '0 0 8px 0', fontSize: 14 }}>Support & Community</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.8, margin: 0, paddingLeft: 16 }}>
                  <li>Monthly AI Office Hours (TBD)</li>
                  <li>AI Champions Network</li>
                  <li>Workshop facilitator contact for questions</li>
                  <li>IT support for tool access issues</li>
                </ul>
              </div>
            </div>

            <h2 style={subHeader}>Next Steps</h2>
            <div style={card}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { week: 'This Week', action: 'Use at least one AI tool for a real work task. Start with your #1 Quick Win.' },
                  { week: 'Week 2', action: 'Build your first Claude Project with 3-5 reference documents from your department.' },
                  { week: 'Week 3', action: 'Share your experience with a colleague. Show them one practical use case.' },
                  { week: 'Week 4', action: 'Submit your first month\'s time savings data. Even small wins count.' },
                  { week: 'Month 2', action: 'Start your first pilot project. Use the adoption roadmap template.' },
                  { week: 'Month 3', action: 'Present your pilot results at the next AI Office Hours session.' },
                ].map(({ week, action }, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                    <span style={{
                      minWidth: 90, padding: '4px 12px', borderRadius: 6,
                      background: '#1e3a5f', color: '#60a5fa', fontSize: 12, fontWeight: 600, textAlign: 'center',
                    }}>{week}</span>
                    <span style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.6 }}>{action}</span>
                  </div>
                ))}
              </div>
            </div>

            <h2 style={subHeader}>Certificate of Completion</h2>
            <div style={{
              background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
              border: '2px solid rgba(59,130,246,0.3)',
              borderRadius: 16,
              padding: 40,
              textAlign: 'center',
              marginBottom: 24,
            }}>
              <div style={{ color: '#94a3b8', fontSize: 12, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>
                Certificate of Completion
              </div>
              <h3 style={{ color: '#ffffff', fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>
                AI for Manufacturing Workshop
              </h3>
              <p style={{ color: '#94a3b8', fontSize: 14, margin: '0 0 16px' }}>
                Bajaj Auto Limited — 3-Day Intensive Program
              </p>
              <div style={{
                display: 'inline-block', padding: '12px 32px', borderRadius: 8,
                background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.3)',
              }}>
                <div style={{ color: '#e2e8f0', fontSize: 16, fontWeight: 600 }}>
                  Participant Name: _______________________
                </div>
              </div>
              <div style={{ color: '#64748b', fontSize: 13, marginTop: 16 }}>
                Modules Completed: Advanced Prompting, Predictive Maintenance, Dashboards & Automation, Capstone Project
              </div>
              <div style={{ color: '#64748b', fontSize: 13, marginTop: 8 }}>
                Date: _____________ &nbsp;&nbsp;|&nbsp;&nbsp; Facilitator Signature: _____________
              </div>
            </div>

            <div style={tipBox}>
              <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Thank You!</h4>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: 14, lineHeight: 1.7 }}>
                Thank you for your active participation over these three days. The AI tools you have
                learned are evolving rapidly — what matters most is not mastering today's interface,
                but developing the skill of working effectively with AI. The frameworks, prompting
                techniques, and critical thinking you have practiced will transfer to whatever tools
                come next. Your manufacturing expertise combined with AI capability is a powerful
                combination. Go build something valuable.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
