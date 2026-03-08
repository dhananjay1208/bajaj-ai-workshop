import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '9.1', title: 'KPI Dashboard Creation' },
  { id: '9.2', title: 'Workflow Automation with n8n' },
  { id: '9.3', title: 'Multi-Step Agent Workflows' },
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

const kpiCard = (color) => ({
  padding: 20,
  background: '#1e293b',
  borderRadius: 8,
  borderLeft: `4px solid ${color}`,
  marginBottom: 12,
});

const flowStepStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '12px 16px',
  background: '#1e293b',
  borderRadius: 8,
  marginBottom: 8,
};

const arrowStyle = {
  color: '#3b82f6',
  fontSize: 20,
  textAlign: 'center',
  padding: '4px 0',
};

export default function Module09DashboardsAutomation() {
  const [activeSection, setActiveSection] = useState('9.1');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <nav style={sidebarStyle}>
        <div style={sidebarTitle}>Module 9</div>
        <div style={{ padding: '0 24px', marginBottom: 24 }}>
          <h3 style={{ color: '#ffffff', fontSize: 16, fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
            Dashboards & Automation
          </h3>
          <span style={{ color: '#64748b', fontSize: 12 }}>Duration: 2 hours</span>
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
      </nav>

      {/* Main Content */}
      <main style={mainArea}>
        {/* ===== 9.1 KPI Dashboard Creation ===== */}
        {activeSection === '9.1' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>9.1</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>KPI Dashboard Creation</h1>
            <p style={paragraph}>
              Effective manufacturing management requires real-time visibility into key performance
              indicators. AI tools can help you create professional dashboards quickly — from Excel
              formulas with Copilot to fully interactive HTML dashboards with Claude Artifacts.
              No coding or BI tool expertise required.
            </p>

            <h2 style={subHeader}>Essential Manufacturing KPIs</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div style={kpiCard('#3b82f6')}>
                <h4 style={{ color: '#60a5fa', margin: '0 0 4px 0', fontSize: 15 }}>OEE (Overall Equipment Effectiveness)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 8px', lineHeight: 1.5 }}>
                  Availability x Performance x Quality
                </p>
                <div style={{ color: '#e2e8f0', fontSize: 13 }}>
                  <strong>Target:</strong> 85%+ (World Class) | <strong>Typical:</strong> 60-75%
                </div>
              </div>
              <div style={kpiCard('#22c55e')}>
                <h4 style={{ color: '#4ade80', margin: '0 0 4px 0', fontSize: 15 }}>FTT (First Time Through)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 8px', lineHeight: 1.5 }}>
                  Units passing quality check without rework / Total units produced
                </p>
                <div style={{ color: '#e2e8f0', fontSize: 13 }}>
                  <strong>Target:</strong> 98%+ | <strong>Typical:</strong> 92-96%
                </div>
              </div>
              <div style={kpiCard('#f59e0b')}>
                <h4 style={{ color: '#fbbf24', margin: '0 0 4px 0', fontSize: 15 }}>MTBF (Mean Time Between Failures)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 8px', lineHeight: 1.5 }}>
                  Total operating time / Number of failures
                </p>
                <div style={{ color: '#e2e8f0', fontSize: 13 }}>
                  <strong>Target:</strong> Increasing trend | <strong>Measure:</strong> Hours
                </div>
              </div>
              <div style={kpiCard('#ef4444')}>
                <h4 style={{ color: '#f87171', margin: '0 0 4px 0', fontSize: 15 }}>MTTR (Mean Time To Repair)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 8px', lineHeight: 1.5 }}>
                  Total repair time / Number of repairs
                </p>
                <div style={{ color: '#e2e8f0', fontSize: 13 }}>
                  <strong>Target:</strong> Decreasing trend | <strong>Measure:</strong> Minutes
                </div>
              </div>
              <div style={kpiCard('#8b5cf6')}>
                <h4 style={{ color: '#a78bfa', margin: '0 0 4px 0', fontSize: 15 }}>PPM (Parts Per Million defective)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 8px', lineHeight: 1.5 }}>
                  (Defective parts / Total parts) x 1,000,000
                </p>
                <div style={{ color: '#e2e8f0', fontSize: 13 }}>
                  <strong>Target:</strong> &lt;500 PPM | <strong>World Class:</strong> &lt;100 PPM
                </div>
              </div>
              <div style={kpiCard('#06b6d4')}>
                <h4 style={{ color: '#22d3ee', margin: '0 0 4px 0', fontSize: 15 }}>Delivery Performance</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, margin: '0 0 8px', lineHeight: 1.5 }}>
                  On-time deliveries / Total scheduled deliveries x 100
                </p>
                <div style={{ color: '#e2e8f0', fontSize: 13 }}>
                  <strong>Target:</strong> 98%+ | <strong>Measure:</strong> Percentage
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Lab: Excel KPI Dashboard with Copilot</h2>
            <LabStep step={1} title="Set Up KPI Data in Excel" tool="Copilot in Excel" duration="3 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Open Excel with sample production data. Use Copilot to create the KPI calculations.
              </p>
              <CopyablePrompt
                title="Copilot: KPI Formulas"
                tool="Copilot in Excel"
                prompt={`I have production data in columns: Date, Line, Planned_Production, Actual_Production, Defects, Downtime_Minutes, Planned_Time_Minutes, Changeover_Minutes.

Create formulas for these KPIs:
1. OEE = Availability × Performance × Quality where:
   - Availability = (Planned_Time - Downtime) / Planned_Time
   - Performance = Actual_Production / (Planned_Time × Ideal_Cycle_Rate)
   - Quality = (Actual_Production - Defects) / Actual_Production
   Assume ideal cycle rate = Planned_Production / Planned_Time
2. FTT = (Actual_Production - Defects) / Actual_Production × 100
3. PPM = (Defects / Actual_Production) × 1,000,000
4. Create a summary table with daily and weekly aggregates
5. Add conditional formatting: Green ≥ target, Yellow within 5%, Red below 5%`}
              />
            </LabStep>

            <LabStep step={2} title="Create Trend Charts" tool="Copilot in Excel" duration="5 min">
              <CopyablePrompt
                title="Copilot: Dashboard Charts"
                tool="Copilot in Excel"
                prompt={`Using the KPI data we just calculated, create the following charts:

1. OEE trend line chart by day for the last 30 days, with target line at 85%
2. Pareto chart of downtime reasons (if reason column exists, otherwise create a bar chart of downtime by line)
3. PPM bar chart by production line with target line
4. A combo chart showing Actual Production (bars) vs OEE (line) over time

Add chart titles, axis labels, and format professionally.
Use colors: Green for on-target, Red for below target.`}
              />
            </LabStep>

            <LabStep step={3} title="Generate HTML Dashboard with Claude" tool="Claude" duration="10 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                For a more interactive and visually rich dashboard, use Claude Artifacts to generate
                a standalone HTML/CSS/JS dashboard.
              </p>
              <CopyablePrompt
                title="Claude Artifact: Interactive KPI Dashboard"
                tool="Claude"
                prompt={`Create an interactive HTML/CSS/JavaScript KPI dashboard for a manufacturing press shop. Use Claude Artifacts to make it self-contained.

Dashboard requirements:
1. Header: "Bajaj Auto - Press Shop Performance Dashboard" with current date
2. KPI Cards row (top): OEE (78.5%), FTT (96.2%), MTBF (340 hrs), MTTR (45 min), PPM (380), Delivery (97.8%)
   - Each card shows: KPI name, current value, target, trend arrow (up/down), and status color
3. OEE Trend Chart: Line chart showing last 7 days OEE with target line at 85%
   - Data: Mon 76%, Tue 79%, Wed 81%, Thu 74%, Fri 82%, Sat 78%, Sun 80%
4. Production by Line: Bar chart showing 4 lines with planned vs actual
   - Line 1: 850/900, Line 2: 920/900, Line 3: 780/900, Line 4: 860/900
5. Defect Pareto: Bar chart showing top 5 defect types with cumulative line
   - Surface crack: 45, Dimensional: 32, Finish: 28, Burr: 15, Other: 10
6. Downtime breakdown: Donut chart
   - Mechanical: 35%, Changeover: 25%, Material: 20%, Electrical: 12%, Other: 8%

Style: Dark theme matching manufacturing control room aesthetic. Use CSS Grid layout.
Make it responsive. Add hover effects on cards. Use simple canvas/SVG for charts (no external libraries).`}
              />
            </LabStep>

            <ExerciseCard
              title="Design Your Production Line Dashboard"
              duration="15 min"
              tools={['claude', 'copilot']}
              difficulty="Intermediate"
            >
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Design a KPI dashboard specific to your production line:
              </p>
              <ol style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Select the 6-8 KPIs most important for your specific area</li>
                <li>Define targets for each KPI based on your current goals</li>
                <li>Choose the visualization type for each KPI (trend, gauge, bar, table)</li>
                <li>Use Claude to generate the dashboard with your real KPI targets</li>
                <li>Present your dashboard concept to your table group</li>
              </ol>
            </ExerciseCard>
          </div>
        )}

        {/* ===== 9.2 Workflow Automation with n8n ===== */}
        {activeSection === '9.2' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>9.2</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>Workflow Automation with n8n</h1>
            <p style={paragraph}>
              n8n is an open-source workflow automation tool that connects different applications
              and services. Think of it as a way to create automated "recipes": when X happens,
              do Y and Z automatically. For manufacturing, this means automated alerts, reports,
              and data flows without manual intervention.
            </p>

            <h2 style={subHeader}>What Can Workflow Automation Do?</h2>
            <div style={card}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Automated Alerts</h4>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Email when OEE drops below threshold</li>
                    <li>Teams message on quality deviation</li>
                    <li>SMS alert for critical equipment alarm</li>
                    <li>Escalation if no response within 30 minutes</li>
                  </ul>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#a78bfa', margin: '0 0 8px 0' }}>Automated Reports</h4>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Daily production summary at shift end</li>
                    <li>Weekly KPI report to management</li>
                    <li>Monthly quality trend analysis</li>
                    <li>Auto-generated downtime Pareto charts</li>
                  </ul>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#4ade80', margin: '0 0 8px 0' }}>Data Integration</h4>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Pull data from MES/ERP automatically</li>
                    <li>Sync production data to shared dashboard</li>
                    <li>Log sensor readings to central database</li>
                    <li>Update inventory counts from production output</li>
                  </ul>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#f59e0b', margin: '0 0 8px 0' }}>Smart Workflows</h4>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                    <li>Auto-create maintenance work orders</li>
                    <li>Route quality issues to correct department</li>
                    <li>Schedule shift assignments based on production plan</li>
                    <li>Trigger reorder when raw material hits safety stock</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Example: OEE Alert Workflow</h2>
            <p style={paragraph}>
              Here is a practical example of a workflow that monitors OEE and takes action
              when it drops below a target threshold.
            </p>

            <div style={card}>
              <h4 style={{ color: '#e2e8f0', margin: '0 0 16px 0' }}>Workflow: OEE Drop Alert & Response</h4>
              <div style={flowStepStyle}>
                <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#3b82f6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>1</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>Trigger: Schedule (Every 30 min)</div>
                  <div style={{ color: '#94a3b8', fontSize: 12 }}>Check OEE data from production system every 30 minutes during shift hours</div>
                </div>
              </div>
              <div style={arrowStyle}>|</div>
              <div style={flowStepStyle}>
                <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#a78bfa', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>2</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>Fetch: Get Current OEE from Database/Excel</div>
                  <div style={{ color: '#94a3b8', fontSize: 12 }}>Query the production database or read from shared Excel file</div>
                </div>
              </div>
              <div style={arrowStyle}>|</div>
              <div style={flowStepStyle}>
                <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#f59e0b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>3</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>Decision: Is OEE &lt; 75%?</div>
                  <div style={{ color: '#94a3b8', fontSize: 12 }}>If yes, proceed to alert. If no, log data and wait for next check.</div>
                </div>
              </div>
              <div style={arrowStyle}>|</div>
              <div style={flowStepStyle}>
                <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#ef4444', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>4</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>Alert: Send Email + Teams Message</div>
                  <div style={{ color: '#94a3b8', fontSize: 12 }}>Notify shift supervisor and production manager with OEE details and breakdown</div>
                </div>
              </div>
              <div style={arrowStyle}>|</div>
              <div style={flowStepStyle}>
                <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#22c55e', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>5</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>Action: Log Event & Create Task</div>
                  <div style={{ color: '#94a3b8', fontSize: 12 }}>Record the alert in tracking sheet and create investigation task</div>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Lab: Design an OEE Alert Workflow</h2>
            <LabStep step={1} title="Define Your Trigger Conditions" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Workflow Design"
                tool="Claude"
                prompt={`Help me design an n8n workflow for monitoring OEE in our press shop. I need a complete workflow specification.

Our setup:
- OEE data is calculated hourly and saved to a shared Excel file on SharePoint
- We have 4 production lines
- Target OEE: 85% (alert at 75%, critical at 65%)
- Shift hours: 6am-2pm, 2pm-10pm, 10pm-6am
- Stakeholders: Shift supervisor (email), Production manager (Teams), Plant head (only for critical)

Design the complete workflow with:
1. Trigger specification (when and how often to check)
2. Data retrieval step (how to get the OEE value)
3. Decision logic (different actions for different severity levels)
4. Alert content (what information to include in notifications)
5. Escalation rules (if no acknowledgment within 30 min, escalate)
6. Logging (what to record for trend analysis)

Format each step as an n8n node specification with: Node type, configuration, connections.`}
              />
            </LabStep>

            <LabStep step={2} title="Design Alert Templates" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Alert Email Template"
                tool="Claude"
                prompt={`Create professional alert email and Teams message templates for our OEE monitoring workflow.

For the email alert, include:
1. Subject line with severity level and line number
2. Current OEE value and how far below target
3. Breakdown: which component is low (Availability, Performance, Quality)
4. Last known good value and when
5. Suggested immediate actions
6. Link to dashboard for details

For the Teams message:
1. Adaptive card format with color-coded severity
2. Quick-glance summary (1 line)
3. Action buttons: "Acknowledge", "View Dashboard", "Create Work Order"

Create 3 versions: Warning (75%), Critical (65%), and Recovery (back above 85%).`}
              />
            </LabStep>

            <LabStep step={3} title="Map Your Automation Opportunities" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Automation Opportunity Map"
                tool="Claude"
                prompt={`I want to identify all the workflow automation opportunities in my press shop. Help me map them.

Current manual processes that could be automated:
- Daily production report compilation (takes 45 min each morning)
- Quality deviation email notifications (currently manual)
- Maintenance work order creation (paper-based)
- Shift handover report (verbal + notebook)
- Material consumption tracking (manual entry to ERP)
- Customer complaint response (manual investigation trigger)

For each process, help me evaluate:
1. Current time spent per occurrence
2. Frequency (daily, weekly, per-event)
3. Automation feasibility (Easy/Medium/Hard)
4. Tools needed (n8n, Power Automate, email, database)
5. Estimated time savings
6. Priority ranking (Quick Win / Medium Term / Strategic)

Create a prioritized roadmap: which 3 should I automate first for maximum impact?`}
              />
            </LabStep>

            <div style={tipBox}>
              <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Claude as Automation Design Assistant</h4>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: 14, lineHeight: 1.6 }}>
                You do not need to build these workflows yourself from scratch. Use Claude to design
                the workflow logic, generate the alert templates, and define the decision rules. Your
                IT team or a workflow specialist can then implement the design in n8n, Power Automate,
                or any other automation platform you use.
              </p>
            </div>
          </div>
        )}

        {/* ===== 9.3 Multi-Step Agent Workflows ===== */}
        {activeSection === '9.3' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>9.3</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>Multi-Step Agent Workflows</h1>
            <p style={paragraph}>
              Claude Cowork (formerly known as Claude's agent mode) enables multi-step workflows
              where the AI performs a sequence of tasks autonomously: analyzing data, generating
              reports, creating action items, and drafting communications. Instead of prompting
              step by step, you define the end goal and let the agent figure out the path.
            </p>

            <h2 style={subHeader}>What is Claude Cowork?</h2>
            <div style={card}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <h4 style={{ color: '#60a5fa', margin: '0 0 12px 0' }}>Traditional AI Chat</h4>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.8, margin: 0, paddingLeft: 16 }}>
                    <li>You prompt, AI responds, you prompt again</li>
                    <li>One task at a time</li>
                    <li>You manage the workflow</li>
                    <li>Manual handoff between steps</li>
                    <li>Output: text responses</li>
                  </ul>
                </div>
                <div>
                  <h4 style={{ color: '#4ade80', margin: '0 0 12px 0' }}>Claude Cowork (Agent Mode)</h4>
                  <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.8, margin: 0, paddingLeft: 16 }}>
                    <li>You define the goal, AI plans the steps</li>
                    <li>Multiple tasks in sequence</li>
                    <li>AI manages the workflow</li>
                    <li>Automatic handoff between steps</li>
                    <li>Output: documents, reports, artifacts</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Demo: End-to-End Production Analysis Workflow</h2>
            <p style={paragraph}>
              Here is a multi-step agent workflow where Claude Cowork performs a complete production
              analysis, from data analysis to email draft, in a single request.
            </p>

            <CopyablePrompt
              title="Multi-Step Agent Prompt"
              tool="Claude Cowork"
              prompt={`I need you to perform a complete weekly production analysis for our press shop. This involves multiple steps — complete all of them in sequence.

INPUT DATA (I'm pasting our weekly production summary):
Line 1: Planned 4500, Actual 4120, Defects 98, Downtime 340 min, OEE 76.2%
Line 2: Planned 4500, Actual 4380, Defects 45, Downtime 180 min, OEE 84.1%
Line 3: Planned 4500, Actual 3850, Defects 156, Downtime 520 min, OEE 68.5%
Line 4: Planned 4500, Actual 4290, Defects 62, Downtime 210 min, OEE 81.3%

STEP 1 - ANALYZE: Analyze this data comprehensively. Calculate all KPIs: OEE components, FTT, PPM, production achievement %. Identify which line is underperforming and why.

STEP 2 - ROOT CAUSE: For the worst-performing line, perform a structured root cause analysis. Consider: downtime is 520 min — what's likely causing this? What's driving the high defect count (156)?

STEP 3 - REPORT: Generate a professional weekly production report with:
- Executive summary (3 lines)
- KPI table for all 4 lines
- Trend comparison (use these previous week OEE values: L1 78.1%, L2 83.5%, L3 72.1%, L4 80.8%)
- Top 3 concerns and recommended actions

STEP 4 - ACTION ITEMS: Create a specific action item list with: Action, Owner (by role), Deadline, Expected Impact

STEP 5 - EMAIL: Draft an email from Production Manager to Plant Head summarizing the week. Professional tone, concise, data-driven. Include the key numbers and your top recommendation.

Complete all 5 steps. Label each step clearly.`}
            />

            <div style={card}>
              <h4 style={{ color: '#e2e8f0', margin: '0 0 12px 0' }}>What Makes This Powerful</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <div style={{ padding: 12, background: '#1e293b', borderRadius: 8 }}>
                  <h5 style={{ color: '#60a5fa', margin: '0 0 6px 0', fontSize: 13 }}>Time Savings</h5>
                  <p style={{ color: '#94a3b8', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                    A task that would take 2-3 hours manually (analysis, report writing, email drafting)
                    completed in minutes with a single prompt.
                  </p>
                </div>
                <div style={{ padding: 12, background: '#1e293b', borderRadius: 8 }}>
                  <h5 style={{ color: '#a78bfa', margin: '0 0 6px 0', fontSize: 13 }}>Consistency</h5>
                  <p style={{ color: '#94a3b8', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                    The same analysis framework applied every week. No steps skipped, no KPIs
                    forgotten, standardized format for all stakeholders.
                  </p>
                </div>
                <div style={{ padding: 12, background: '#1e293b', borderRadius: 8 }}>
                  <h5 style={{ color: '#4ade80', margin: '0 0 6px 0', fontSize: 13 }}>Depth</h5>
                  <p style={{ color: '#94a3b8', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                    Each step benefits from the context of previous steps. The email references
                    the root cause analysis. Actions link to specific findings.
                  </p>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>More Manufacturing Agent Workflows</h2>
            <CopyablePrompt
              title="Quality Incident Response Agent"
              tool="Claude Cowork"
              prompt={`A customer has reported finding 3 cracked fuel tanks in their received shipment (Batch #FT-2024-0892, shipped 3 days ago).

Execute this incident response workflow:

1. CONTAINMENT ASSESSMENT: Based on the batch size (500 units) and crack defect type, estimate how many more could be affected. What immediate containment actions are needed?

2. INVESTIGATION FRAMEWORK: Create a structured 5-Why analysis template pre-filled with likely causes for crack defects in pressed fuel tanks. Consider: material, process, tooling, operator, environment.

3. COMMUNICATION PLAN: Draft three communications:
   a) Immediate acknowledgment to the customer (within 1 hour)
   b) Internal alert to Quality, Production, and Warehouse teams
   c) Supplier notification if material-related cause is suspected

4. SORT & CONTAIN PLAN: Create a plan for sorting remaining stock from the same batch, including: inspection criteria, go/no-go gauges needed, estimated sort time, manpower required.

5. 8D INITIATION: Pre-fill an 8D report template with all known information from steps 1-4.`}
            />

            <ExerciseCard
              title="Design Your Daily Operations Workflow"
              duration="15 min"
              tools={['claude']}
              difficulty="Advanced"
            >
              <AssignmentBrief
                title="Multi-Step AI Workflow for Daily Operations"
                objective="Design a multi-step AI workflow that automates or accelerates a recurring task in your daily operations."
                deliverables={[
                  'Identification of a recurring multi-step task (daily, weekly, or per-event)',
                  'Complete prompt that instructs Claude to execute all steps in sequence',
                  'Clear definition of input data needed and output deliverables expected',
                  'Estimated time savings compared to current manual process',
                  'Test run with sample data showing actual output quality',
                ]}
                criteria={[
                  'Workflow has 3+ distinct steps that build on each other',
                  'Input requirements are clearly specified',
                  'Outputs are directly usable (no significant manual rework needed)',
                  'Workflow addresses a real pain point in your current role',
                ]}
                duration="15 min"
              />
            </ExerciseCard>
          </div>
        )}
      </main>
    </div>
  );
}
