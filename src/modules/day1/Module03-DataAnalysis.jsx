import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '3.1', title: 'Production Data Analysis' },
  { id: '3.2', title: 'Building a Prompt Library' },
  { id: '3.3', title: 'Data Storytelling for Leadership' },
];

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
  },
  sidebar: {
    width: 280,
    background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
    color: '#e2e8f0',
    padding: '32px 0',
    position: 'sticky',
    top: 0,
    height: '100vh',
    overflowY: 'auto',
    flexShrink: 0,
    borderRight: '1px solid #334155',
  },
  sidebarHeader: {
    padding: '0 24px',
    marginBottom: 32,
  },
  moduleLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#64748b',
    marginBottom: 8,
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#f8fafc',
    lineHeight: 1.3,
  },
  moduleDuration: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  navItem: (active) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 24px',
    cursor: 'pointer',
    background: active ? 'rgba(59,130,246,0.15)' : 'transparent',
    borderLeft: active ? '3px solid #3b82f6' : '3px solid transparent',
    color: active ? '#93c5fd' : '#94a3b8',
    fontWeight: active ? 600 : 400,
    fontSize: 14,
    transition: 'all 0.2s',
    border: 'none',
    width: '100%',
    textAlign: 'left',
    fontFamily: 'inherit',
  }),
  navDot: (active) => ({
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: active ? '#3b82f6' : '#475569',
    flexShrink: 0,
  }),
  main: {
    flex: 1,
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    padding: '40px 48px',
    overflowY: 'auto',
  },
  card: {
    background: '#ffffff',
    borderRadius: 16,
    padding: '32px 36px',
    marginBottom: 28,
    boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
    color: '#1e293b',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: 700,
    color: '#1e293b',
    marginTop: 28,
    marginBottom: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 1.8,
    color: '#475569',
    marginBottom: 16,
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
    marginBottom: 20,
  },
  grid3: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: 14,
    marginBottom: 20,
  },
  infoBox: (color) => ({
    background: color === 'blue' ? '#eff6ff' : color === 'green' ? '#f0fdf4' : color === 'amber' ? '#fffbeb' : color === 'purple' ? '#faf5ff' : '#f8fafc',
    border: `1px solid ${color === 'blue' ? '#bfdbfe' : color === 'green' ? '#bbf7d0' : color === 'amber' ? '#fde68a' : color === 'purple' ? '#e9d5ff' : '#e2e8f0'}`,
    borderRadius: 12,
    padding: '18px 20px',
  }),
  infoBoxTitle: (color) => ({
    fontSize: 14,
    fontWeight: 700,
    color: color === 'blue' ? '#1e40af' : color === 'green' ? '#166534' : color === 'amber' ? '#92400e' : color === 'purple' ? '#6b21a8' : '#334155',
    marginBottom: 6,
  }),
  infoBoxText: {
    fontSize: 13,
    lineHeight: 1.6,
    color: '#475569',
  },
  comparisonGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20,
    marginBottom: 20,
  },
  toolHeader: (color) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 16px',
    background: color,
    borderRadius: '10px 10px 0 0',
    color: '#fff',
    fontWeight: 600,
    fontSize: 14,
  }),
  toolBody: {
    padding: 16,
    background: '#f8fafc',
    borderRadius: '0 0 10px 10px',
    border: '1px solid #e2e8f0',
    borderTop: 'none',
    fontSize: 13,
    color: '#475569',
    lineHeight: 1.7,
  },
  dataTable: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 13,
    marginBottom: 16,
  },
  th: {
    textAlign: 'left',
    padding: '10px 12px',
    background: '#f1f5f9',
    color: '#334155',
    fontWeight: 600,
    borderBottom: '2px solid #e2e8f0',
    fontSize: 12,
  },
  td: {
    padding: '10px 12px',
    borderBottom: '1px solid #f1f5f9',
    color: '#475569',
  },
  tipBox: {
    background: '#fffbeb',
    border: '1px solid #fde68a',
    borderRadius: 10,
    padding: '14px 18px',
    marginBottom: 16,
    fontSize: 13,
    color: '#92400e',
    lineHeight: 1.6,
  },
  promptLibraryCard: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: '20px 24px',
    marginBottom: 16,
  },
  promptLibraryTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1e293b',
    marginBottom: 4,
  },
  promptLibraryMeta: {
    display: 'flex',
    gap: 12,
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  metaBadge: (color) => ({
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: 99,
    fontSize: 11,
    fontWeight: 600,
    background: color === 'blue' ? '#dbeafe' : color === 'green' ? '#dcfce7' : color === 'amber' ? '#fef3c7' : '#f3e8ff',
    color: color === 'blue' ? '#1e40af' : color === 'green' ? '#166534' : color === 'amber' ? '#92400e' : '#6b21a8',
  }),
  downloadBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 20px',
    borderRadius: 10,
    border: '2px solid #3b82f6',
    background: '#eff6ff',
    color: '#1e40af',
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
    fontFamily: 'inherit',
    marginBottom: 20,
  },
  storySection: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: '16px 20px',
    marginBottom: 12,
  },
  storySectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#1e40af',
    marginBottom: 6,
  },
  storySectionText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 1.6,
  },
};

export default function Module03DataAnalysis() {
  const [activeSub, setActiveSub] = useState('3.1');
  const [activeAnalysisTab, setActiveAnalysisTab] = useState('copilot');

  // ----------- SUB-MODULE 3.1: Production Data Analysis -----------
  const renderProductionAnalysis = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>Production Data Analysis with AI</div>
        <div style={styles.cardSubtitle}>
          Turn raw shift production data into actionable insights using Copilot in Excel and Claude
        </div>

        <div style={styles.paragraph}>
          Every shift generates data: production counts, downtime logs, reject quantities, cycle times.
          The challenge is not collecting data -- it is turning that data into decisions. AI tools can analyze
          your production data in seconds and surface patterns that would take hours to find manually.
        </div>

        <div style={styles.grid3}>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>OEE Analysis</div>
            <div style={styles.infoBoxText}>
              Break down Availability, Performance, and Quality by line, shift, and product. Identify which
              of the "6 big losses" is costing you the most.
            </div>
          </div>
          <div style={styles.infoBox('green')}>
            <div style={styles.infoBoxTitle('green')}>Trend Identification</div>
            <div style={styles.infoBoxText}>
              Spot deteriorating trends before they become problems. Catch gradual quality drift, increasing
              cycle times, or growing maintenance backlogs.
            </div>
          </div>
          <div style={styles.infoBox('amber')}>
            <div style={styles.infoBoxTitle('amber')}>Anomaly Detection</div>
            <div style={styles.infoBoxText}>
              Find unusual patterns: sudden reject spikes, unexplained downtime events, performance drops
              that correlate with specific conditions.
            </div>
          </div>
        </div>
      </div>

      {/* Sample Dataset */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Sample Dataset: Shift Production Data</div>
        <div style={styles.cardSubtitle}>
          This is the dataset you will use for the analysis labs. Download or reference this structure.
        </div>

        <button style={styles.downloadBtn}>
          <span>&#128196;</span> Download shift-production-data.csv
        </button>

        <div style={{ overflowX: 'auto' }}>
          <table style={styles.dataTable}>
            <thead>
              <tr>
                {['Date', 'Shift', 'Line', 'Product', 'Planned Qty', 'Actual Qty', 'Rejects', 'Downtime (min)', 'Downtime Reason', 'Cycle Time (sec)'].map((h) => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['2024-01-15', 'A', 'Line 1', 'Pulsar FT', '450', '412', '8', '45', 'Die changeover', '42'],
                ['2024-01-15', 'A', 'Line 2', 'Dominar Frame', '320', '298', '12', '30', 'Material delay', '56'],
                ['2024-01-15', 'A', 'Line 3', 'CT110 Panel', '500', '389', '23', '85', 'Press breakdown', '38'],
                ['2024-01-15', 'B', 'Line 1', 'Pulsar FT', '450', '435', '5', '15', 'Minor adjustment', '42'],
                ['2024-01-15', 'B', 'Line 2', 'Dominar Frame', '320', '310', '7', '10', 'Tooling issue', '56'],
                ['2024-01-15', 'B', 'Line 3', 'CT110 Panel', '500', '478', '9', '20', 'Quality check', '38'],
                ['2024-01-15', 'C', 'Line 1', 'Pulsar FT', '420', '380', '11', '55', 'Hydraulic leak', '42'],
                ['2024-01-15', 'C', 'Line 3', 'CT110 Panel', '480', '445', '15', '35', 'Material quality', '38'],
              ].map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={styles.td}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={styles.tipBox}>
          <strong>Note:</strong> This is a sample of the dataset. The full CSV contains 30 days of data across
          5 lines, 3 shifts, covering 7 products. Total rows: ~1,200. Use this sample to understand the structure,
          then work with the full dataset in the labs.
        </div>
      </div>

      {/* Analysis Lab Tabs */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Analyze Production Data</div>
        <div style={styles.cardSubtitle}>Compare Copilot in Excel vs Claude for data analysis</div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {[
            { id: 'copilot', label: 'Copilot in Excel', color: '#0078d4' },
            { id: 'claude', label: 'Claude Analysis', color: '#d97706' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAnalysisTab(tab.id)}
              style={{
                padding: '10px 20px',
                borderRadius: 8,
                border: activeAnalysisTab === tab.id ? `2px solid ${tab.color}` : '1px solid #e2e8f0',
                background: activeAnalysisTab === tab.id ? `${tab.color}15` : '#fff',
                color: activeAnalysisTab === tab.id ? tab.color : '#64748b',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeAnalysisTab === 'copilot' && (
          <>
            <LabStep step={1} title="Open the Dataset in Excel" tool="Copilot in Excel" duration="2 min">
              <p>Open <strong>shift-production-data.csv</strong> in Excel. Ensure data is formatted as a Table
                (Select all data, Insert &gt; Table). This allows Copilot to reference columns correctly.</p>
              <p>Click the <strong>Copilot</strong> button in the Home ribbon to open the Copilot pane.</p>
            </LabStep>

            <LabStep step={2} title="Generate OEE Analysis" tool="Copilot in Excel" duration="5 min">
              <CopyablePrompt
                title="OEE Calculation"
                tool="Copilot in Excel"
                prompt={`Analyze this production data and calculate OEE for each line:

1. Availability = (Planned Time - Downtime) / Planned Time
   - Planned time per shift = 480 minutes
2. Performance = Actual Qty / (Planned Qty adjusted for downtime)
3. Quality = (Actual Qty - Rejects) / Actual Qty
4. OEE = Availability x Performance x Quality

Create a summary table showing Line | Avg Availability% | Avg Performance% | Avg Quality% | OEE%
Sort by OEE ascending to show worst-performing line first.`}
              />
              <div style={styles.tipBox}>
                <strong>Tip:</strong> Copilot in Excel may create formulas, pivot tables, or charts.
                Review the formulas it generates to make sure the OEE calculation logic is correct.
              </div>
            </LabStep>

            <LabStep step={3} title="Downtime Pareto Analysis" tool="Copilot in Excel" duration="5 min">
              <CopyablePrompt
                title="Downtime Pareto"
                tool="Copilot in Excel"
                prompt="Create a Pareto analysis of downtime reasons. Show a table with: Downtime Reason | Total Minutes | Percentage | Cumulative %. Sort by total minutes descending. Also create a Pareto chart (bar + cumulative line) showing the 80/20 breakdown."
              />
            </LabStep>

            <LabStep step={4} title="Shift Performance Comparison" tool="Copilot in Excel" duration="5 min">
              <CopyablePrompt
                title="Shift Comparison"
                tool="Copilot in Excel"
                prompt="Compare performance across shifts A, B, and C. For each shift, show: Average actual output as % of planned, Average reject rate, Average downtime minutes, Best and worst performing day. Highlight any significant differences between shifts. Create a clustered bar chart comparing the three shifts."
              />
            </LabStep>
          </>
        )}

        {activeAnalysisTab === 'claude' && (
          <>
            <LabStep step={1} title="Upload Data to Claude" tool="Claude" duration="2 min">
              <p>Open <strong>claude.ai</strong> and start a new conversation. Click the attachment icon (paperclip)
                and upload <strong>shift-production-data.csv</strong>.</p>
              <p>Claude will automatically recognize the CSV format and can analyze it directly.</p>
            </LabStep>

            <LabStep step={2} title="Comprehensive Production Analysis" tool="Claude" duration="8 min">
              <CopyablePrompt
                title="Full Production Analysis"
                tool="Claude"
                prompt={`You are a manufacturing analytics specialist at Bajaj Auto's Pune plant. Analyze the uploaded shift production data and provide a comprehensive report.

1. OEE ANALYSIS:
   - Calculate OEE for each line (Availability x Performance x Quality)
   - Planned time per shift = 480 minutes
   - Show results in a table: Line | Availability% | Performance% | Quality% | OEE%
   - Identify which OEE component is the biggest drag for each line

2. DOWNTIME ANALYSIS:
   - Pareto of downtime reasons (top 5 causes covering 80%+ of total downtime)
   - Downtime by line (which line has the most downtime?)
   - Downtime by shift (is there a shift pattern?)

3. QUALITY ANALYSIS:
   - Reject rate by line, shift, and product
   - Trend analysis: is reject rate improving or worsening over the period?
   - Identify any line-product combinations with unusually high reject rates

4. ANOMALY DETECTION:
   - Flag any days/shifts with unusual patterns (sudden drops, spikes)
   - Identify correlations (e.g., does downtime on one shift lead to quality issues on the next?)

5. KEY FINDINGS:
   - Top 3 insights that would be most valuable for the plant manager
   - Quick wins (improvements achievable this week)
   - Medium-term recommendations (1-3 months)

Format with clear headers, tables, and bullet points. Include specific numbers, not vague statements.`}
              />
            </LabStep>

            <LabStep step={3} title="Deep Dive: Worst Performer" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Worst Performer Deep Dive"
                tool="Claude"
                prompt={`Based on the analysis above, take the worst-performing line-shift combination and do a deep dive:

1. What is the specific OEE for this combination?
2. What are the top 3 losses (from the 6 big losses framework)?
3. What is the estimated production loss in units per month?
4. What is the financial impact (assume INR 1,200 per unit value-add)?
5. Create a focused improvement plan:
   - Action | Responsible Role | Timeline | Expected Impact | Investment Required
   - Include at least 5 specific actions
6. What KPIs should we track weekly to monitor improvement?

Be specific and quantitative. Use the actual data to support your recommendations.`}
              />
            </LabStep>

            <LabStep step={4} title="Compare Copilot vs Claude Outputs" tool="Both" duration="5 min">
              <p>Review what each tool produced and note the differences:</p>
              <div style={styles.comparisonGrid}>
                <div>
                  <div style={styles.toolHeader('#0078d4')}>Copilot in Excel</div>
                  <div style={styles.toolBody}>
                    <strong>Strengths for data analysis:</strong>
                    <ul style={{ margin: '8px 0', paddingLeft: 18, lineHeight: 2 }}>
                      <li>Creates live formulas you can modify</li>
                      <li>Generates interactive charts</li>
                      <li>Pivot tables for slicing data</li>
                      <li>Results stay in your spreadsheet</li>
                    </ul>
                  </div>
                </div>
                <div>
                  <div style={styles.toolHeader('#d97706')}>Claude</div>
                  <div style={styles.toolBody}>
                    <strong>Strengths for data analysis:</strong>
                    <ul style={{ margin: '8px 0', paddingLeft: 18, lineHeight: 2 }}>
                      <li>Narrative interpretation of data</li>
                      <li>Cross-dimensional pattern finding</li>
                      <li>Contextual recommendations</li>
                      <li>Executive-ready summaries</li>
                    </ul>
                  </div>
                </div>
              </div>
            </LabStep>
          </>
        )}
      </div>

      {/* Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Find the Worst-Performing Shift/Line and Propose Countermeasures"
          duration="20 minutes"
          tools={['copilot-web', 'claude-chat']}
          difficulty="Intermediate"
        >
          <AssignmentBrief
            title="Production Data Analysis Exercise"
            objective="Using the shift production data, identify the worst-performing shift/line combination and develop a data-driven improvement plan."
            deliverables={[
              'OEE summary table for all line-shift combinations',
              'Identification of the worst performer with supporting data',
              'Root cause analysis for the performance gap',
              'Improvement plan with 5+ specific countermeasures',
              'Expected impact quantified (OEE improvement, units recovered, financial value)',
            ]}
            criteria={[
              'Analysis is based on actual data, not assumptions',
              'OEE calculation is correct (Availability x Performance x Quality)',
              'Countermeasures are specific and actionable (not generic)',
              'Financial impact is quantified',
              'Timeline and ownership are assigned',
            ]}
            duration="20 min"
          />
          <div style={{ marginTop: 16 }}>
            <Timer minutes={20} />
          </div>
        </ExerciseCard>
      </div>
    </>
  );

  // ----------- SUB-MODULE 3.2: Prompt Library -----------
  const renderPromptLibrary = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>Building a Prompt Library</div>
        <div style={styles.cardSubtitle}>
          Create a reusable collection of AI prompts for your department's recurring analysis needs
        </div>

        <div style={styles.paragraph}>
          A prompt library is like a toolbox for AI interactions. Instead of crafting prompts from scratch every time,
          you build a curated collection of tested, optimized prompts that your entire team can use. This ensures
          consistency, saves time, and makes AI accessible even to team members who are new to these tools.
        </div>

        <div style={styles.grid3}>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>Consistency</div>
            <div style={styles.infoBoxText}>
              Everyone on the team uses the same proven prompts. Analysis outputs are comparable across shifts,
              lines, and time periods. No more variation in how people ask AI questions.
            </div>
          </div>
          <div style={styles.infoBox('green')}>
            <div style={styles.infoBoxTitle('green')}>Onboarding</div>
            <div style={styles.infoBoxText}>
              New team members can start using AI effectively on day one. The prompt library is a knowledge base
              that captures how experienced engineers interact with AI for manufacturing tasks.
            </div>
          </div>
          <div style={styles.infoBox('amber')}>
            <div style={styles.infoBoxTitle('amber')}>Knowledge Sharing</div>
            <div style={styles.infoBoxText}>
              When someone discovers a great prompt, it benefits the entire team. The library grows with
              collective experience and becomes a department-level AI asset.
            </div>
          </div>
        </div>
      </div>

      {/* Prompt Library Template */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Prompt Library Template</div>
        <div style={styles.cardSubtitle}>Standard structure for documenting reusable prompts</div>

        <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: '20px 24px', marginBottom: 20 }}>
          <table style={styles.dataTable}>
            <tbody>
              {[
                ['Prompt Title', 'A clear, descriptive name for quick identification'],
                ['Category', 'Production Analysis | Quality | Maintenance | Supply Chain | Documentation | Training'],
                ['Tool', 'Which AI tool this prompt works best with (Copilot, Claude, or Both)'],
                ['RCCET Components', 'Role, Context, Constraints, Examples, Task -- each documented'],
                ['The Prompt', 'The complete, copy-ready prompt text'],
                ['Expected Output', 'What a good response looks like (format, length, key elements)'],
                ['Common Variations', 'How to modify the prompt for different lines, products, or time periods'],
                ['Tips & Pitfalls', 'What to watch for, common mistakes, how to improve results'],
                ['Created By / Date', 'Attribution and version tracking'],
              ].map(([field, desc]) => (
                <tr key={field}>
                  <td style={{ ...styles.td, fontWeight: 700, color: '#1e40af', width: '25%' }}>{field}</td>
                  <td style={styles.td}>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sample Prompt Library Entries */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Sample Prompt Library Entries</div>
        <div style={styles.cardSubtitle}>Five ready-to-use prompts for manufacturing data analysis</div>

        {/* Entry 1 */}
        <div style={styles.promptLibraryCard}>
          <div style={styles.promptLibraryTitle}>1. Daily OEE Summary Report</div>
          <div style={styles.promptLibraryMeta}>
            <span style={styles.metaBadge('blue')}>Production Analysis</span>
            <span style={styles.metaBadge('green')}>Copilot / Claude</span>
            <span style={styles.metaBadge('amber')}>Daily Use</span>
          </div>
          <CopyablePrompt
            title="Daily OEE Summary"
            tool="Copilot / Claude"
            prompt={`Role: You are a production analyst at Bajaj Auto Pune plant.

Context: Analyze today's shift production data for the press shop. We have 5 press lines running 3 shifts (A: 6am-2pm, B: 2pm-10pm, C: 10pm-6am). Planned time per shift is 480 minutes.

Constraints: Focus on today's data only. Highlight any line with OEE below 75% in red. Flag any reject rate above 3%.

Examples: Output format:
| Line | Shift | Availability% | Performance% | Quality% | OEE% | Status |
Status = GREEN (>85%), YELLOW (75-85%), RED (<75%)

Task: Calculate OEE for each line-shift combination. Summarize top 3 issues and recommended actions for tomorrow.`}
          />
        </div>

        {/* Entry 2 */}
        <div style={styles.promptLibraryCard}>
          <div style={styles.promptLibraryTitle}>2. Weekly Downtime Pareto</div>
          <div style={styles.promptLibraryMeta}>
            <span style={styles.metaBadge('blue')}>Maintenance</span>
            <span style={styles.metaBadge('green')}>Claude</span>
            <span style={styles.metaBadge('purple')}>Weekly Review</span>
          </div>
          <CopyablePrompt
            title="Weekly Downtime Pareto"
            tool="Claude"
            prompt={`Role: You are a maintenance planning engineer at Bajaj Auto.

Context: Analyze the past week's downtime data from the press shop. We track downtime by reason code, line, and shift.

Constraints: Group similar reasons together (e.g., "hydraulic leak" and "hydraulic pressure drop" should be in one category). Include only unplanned downtime (exclude planned maintenance and breaks).

Examples: Output as:
1. Pareto Table: Reason | Total Minutes | % of Total | Cumulative %
2. Top 3 Reasons breakdown by line
3. Week-over-week trend (is each reason getting better or worse?)
4. Recommended maintenance actions for next week

Task: Create a downtime Pareto analysis. Identify the vital few causes (80/20 rule) and recommend targeted maintenance actions.`}
          />
        </div>

        {/* Entry 3 */}
        <div style={styles.promptLibraryCard}>
          <div style={styles.promptLibraryTitle}>3. Reject Rate Trend Analysis</div>
          <div style={styles.promptLibraryMeta}>
            <span style={styles.metaBadge('blue')}>Quality</span>
            <span style={styles.metaBadge('green')}>Claude</span>
            <span style={styles.metaBadge('amber')}>Weekly Use</span>
          </div>
          <CopyablePrompt
            title="Reject Rate Trend"
            tool="Claude"
            prompt={`Role: You are a quality engineer at Bajaj Auto, specializing in press shop defect analysis.

Context: We track rejects by type (dimensional, surface, material, tooling-related) for each product across 5 press lines. Target reject rate is 2.5% or below.

Constraints: Analyze the last 4 weeks of data. Use statistical process control (SPC) thinking -- identify if reject rates are in control or showing special-cause variation. Do not suggest capital investment solutions.

Examples:
| Product | Line | Week 1 | Week 2 | Week 3 | Week 4 | Trend | Alert |
Trend = Improving / Stable / Worsening
Alert = None / Watch / Action Required

Task: Identify products and lines where reject rates are trending upward. For each "Action Required" item, provide a probable cause and immediate containment action.`}
          />
        </div>

        {/* Entry 4 */}
        <div style={styles.promptLibraryCard}>
          <div style={styles.promptLibraryTitle}>4. Shift Handover Intelligence</div>
          <div style={styles.promptLibraryMeta}>
            <span style={styles.metaBadge('blue')}>Production</span>
            <span style={styles.metaBadge('green')}>Copilot / Claude</span>
            <span style={styles.metaBadge('amber')}>Every Shift</span>
          </div>
          <CopyablePrompt
            title="Shift Handover Summary"
            tool="Copilot / Claude"
            prompt={`Role: You are a shift supervisor preparing a handover report for the incoming shift.

Context: The outgoing shift has just ended. You have the production data, downtime events, quality issues, and any open items from this shift.

Constraints: Keep the handover brief -- the incoming supervisor needs to read it in under 2 minutes. Focus on what they NEED TO KNOW to start their shift effectively.

Examples:
SHIFT HANDOVER: [Shift] to [Shift] | [Date]
1. PRODUCTION STATUS: [On target / Behind by X units]
2. OPEN ISSUES: [List active problems]
3. QUALITY ALERTS: [Any reject spikes or holds]
4. MAINTENANCE: [Pending repairs, completed repairs]
5. MATERIAL: [Any shortages expected]
6. SAFETY: [Any incidents or near-misses]
7. ACTION ITEMS FOR INCOMING SHIFT: [Prioritized list]

Task: Generate a shift handover summary from the provided shift data. Prioritize critical items that need immediate attention.`}
          />
        </div>

        {/* Entry 5 */}
        <div style={styles.promptLibraryCard}>
          <div style={styles.promptLibraryTitle}>5. Monthly Performance Deep Dive</div>
          <div style={styles.promptLibraryMeta}>
            <span style={styles.metaBadge('blue')}>Production Analysis</span>
            <span style={styles.metaBadge('green')}>Claude</span>
            <span style={styles.metaBadge('purple')}>Monthly Review</span>
          </div>
          <CopyablePrompt
            title="Monthly Performance Analysis"
            tool="Claude"
            prompt={`Role: You are the press shop department head at Bajaj Auto Pune, preparing your monthly performance review.

Context: You have the complete month's production data covering 5 lines, 3 shifts, and 7 products. Key KPIs tracked: OEE, reject rate, downtime%, schedule adherence, and productivity (units/man-hour).

Constraints: Compare this month to last month and to the same month last year. Identify both improvements and deteriorations. Calculate financial impact of gaps using INR 1,200 per unit value-add.

Examples:
MONTHLY PERFORMANCE REPORT - [Month Year]
1. Executive Summary (3 bullet points)
2. KPI Dashboard Table
3. OEE Trend (monthly for last 6 months)
4. Top 5 Wins This Month
5. Top 5 Concerns
6. Improvement Actions Tracker (status of last month's actions)
7. Next Month Focus Areas
8. Resource/Support Needed from Management

Task: Generate a comprehensive monthly performance report with data-driven insights and forward-looking action plans.`}
          />
        </div>
      </div>

      {/* Lab: Claude Projects */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Create a Persistent Prompt Library with Claude Projects</div>
        <div style={styles.cardSubtitle}>Use Claude Projects to build a living, growing prompt library</div>

        <LabStep step={1} title="Create a Claude Project" tool="Claude" duration="3 min">
          <p>In Claude, click on <strong>Projects</strong> in the left sidebar. Click <strong>+ New Project</strong>.</p>
          <p>Name it: <strong>"Bajaj Press Shop - Prompt Library"</strong></p>
          <p>In the project description, add:</p>
          <CopyablePrompt
            title="Project System Prompt"
            tool="Claude Projects"
            prompt={`You are an AI assistant for the Bajaj Auto Pune plant press shop team. You have access to our prompt library and standard analysis templates.

When a user asks for an analysis, check the prompt library first and suggest the most relevant template. If no template exists, help create a new one following the RCCET framework.

Key context:
- Press shop: 5 tandem lines (200T to 1000T)
- 3 shifts: A (6am-2pm), B (2pm-10pm), C (10pm-6am)
- Key products: Pulsar, Dominar, CT110, Chetak
- OEE target: 85%
- Reject rate target: 2.5%
- Planned time per shift: 480 minutes`}
          />
        </LabStep>

        <LabStep step={2} title="Add Prompts to Project Knowledge" tool="Claude" duration="5 min">
          <p>In the Project settings, click <strong>Add Knowledge</strong>. Create a document called
            "Prompt Library" and paste your collection of prompts. Claude will reference these in every conversation
            within this project.</p>
          <p>You can also upload your CSV data files here so they are always available for analysis.</p>
        </LabStep>

        <LabStep step={3} title="Test the Library" tool="Claude" duration="5 min">
          <p>Start a new conversation in the project and try:</p>
          <CopyablePrompt
            title="Test Prompt Library"
            tool="Claude"
            prompt="I need to prepare for the weekly downtime review meeting. What analysis should I run and what prompt should I use?"
          />
          <p style={{ marginTop: 8, fontSize: 13, color: '#64748b' }}>
            Claude should suggest the Weekly Downtime Pareto prompt from your library and offer to run it
            if you provide the data.
          </p>
        </LabStep>
      </div>

      {/* Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Create 5 Custom Prompts for Your Department"
          duration="25 minutes"
          tools={['claude-chat']}
          difficulty="Intermediate"
        >
          <AssignmentBrief
            title="Prompt Library Exercise"
            objective="Create 5 reusable prompts specific to YOUR department's recurring analysis needs using the RCCET framework."
            deliverables={[
              '5 complete prompt library entries following the standard template',
              'Each prompt must use the RCCET framework',
              'At least 3 different categories (e.g., Quality, Maintenance, Production)',
              'At least one prompt for daily use and one for weekly/monthly use',
              'Each prompt includes Expected Output description',
            ]}
            criteria={[
              'Prompts are specific to your actual work (not generic)',
              'RCCET components are well-defined and meaningful',
              'Prompts are clear enough that a colleague could use them without explanation',
              'Expected output format is specified',
              'Variations for different scenarios are noted',
            ]}
            duration="25 min"
          />
          <div style={{ marginTop: 16 }}>
            <Timer minutes={25} />
          </div>

          <div style={styles.tipBox}>
            <strong>Think about:</strong> What analyses do you perform repeatedly? What reports do you create
            every week or month? What questions does your manager ask in review meetings? These are all
            excellent candidates for your prompt library.
          </div>
        </ExerciseCard>
      </div>
    </>
  );

  // ----------- SUB-MODULE 3.3: Data Storytelling -----------
  const renderDataStorytelling = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>Data Storytelling for Leadership</div>
        <div style={styles.cardSubtitle}>
          Transform raw data analysis into compelling narratives that drive decisions
        </div>

        <div style={styles.paragraph}>
          Your plant manager does not want to see 20 Excel sheets. They want to know:
          <strong> What happened? Why? What are we doing about it? What do we need from you?</strong>
          Data storytelling bridges the gap between analysis and action by presenting insights in a narrative
          format that resonates with decision-makers.
        </div>

        <div style={styles.grid2}>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>Data Dump (What NOT to do)</div>
            <div style={styles.infoBoxText}>
              "Here are 15 tables of production data from last month. OEE ranged from 62% to 89%.
              Downtime was 1,247 minutes total. Reject rate was 3.1%."
              <br /><br />
              <strong>Problem:</strong> No narrative, no prioritization, no recommendation.
              Leadership has to do the thinking themselves.
            </div>
          </div>
          <div style={styles.infoBox('green')}>
            <div style={styles.infoBoxTitle('green')}>Data Story (What TO do)</div>
            <div style={styles.infoBoxText}>
              "Line 3 OEE dropped to 62% -- costing us 3,200 units (INR 38.4L) this month.
              Root cause: die wear causing 4.2% rejects (vs 2.5% target). Fix: Die reconditioning
              this weekend will recover OEE to 80%+ by next Tuesday. Need: 2-day maintenance window approval."
              <br /><br />
              <strong>Impact:</strong> Clear problem, quantified impact, specific solution, clear ask.
            </div>
          </div>
        </div>
      </div>

      {/* Storytelling Framework */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>The SCQA Framework for Data Stories</div>
        <div style={styles.cardSubtitle}>Situation, Complication, Question, Answer -- a proven narrative structure</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { letter: 'S', name: 'Situation', color: '#3b82f6', desc: 'Set the context. What is the normal/expected state?', example: 'Our press shop targets 85% OEE across 5 lines. Last month we achieved 82%, a steady improvement from 78% in Q1.' },
            { letter: 'C', name: 'Complication', color: '#ef4444', desc: 'What changed? What is the problem or opportunity?', example: 'This month, Line 3 OEE dropped to 62% -- a 20-point decline. This single line dragged overall OEE to 76%.' },
            { letter: 'Q', name: 'Question', color: '#f59e0b', desc: 'What is the key question this raises?', example: 'What caused Line 3 to deteriorate so rapidly, and how do we recover within 2 weeks?' },
            { letter: 'A', name: 'Answer', color: '#10b981', desc: 'Your data-driven answer and recommendations.', example: 'Root cause: die wear post-changeover. Fix: emergency reconditioning + revised PM schedule. Expected recovery: 80%+ OEE by Day 10.' },
          ].map((item) => (
            <div key={item.name} style={{ background: `${item.color}10`, border: `2px solid ${item.color}30`, borderRadius: 12, padding: '16px 14px' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: item.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', fontSize: 16, fontWeight: 700 }}>
                {item.letter}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: item.color, marginBottom: 4, textAlign: 'center' }}>{item.name}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8, textAlign: 'center' }}>{item.desc}</div>
              <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.5, background: '#ffffff', padding: 10, borderRadius: 8 }}>
                {item.example}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prompts for Storytelling */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>AI Prompts for Data Storytelling</div>

        <div style={styles.sectionHeading}>Executive Summary Generator</div>
        <CopyablePrompt
          title="Executive Summary from Data"
          tool="Claude"
          prompt={`Role: You are the press shop manager at Bajaj Auto Pune, presenting monthly results to the plant head.

Context: I will provide raw production data and analysis. Convert this into an executive summary suitable for a plant leadership review meeting.

Constraints:
- Maximum 1 page (approximately 300 words)
- Lead with the headline finding (good news or bad news first, depending on impact)
- Quantify everything in units AND rupees
- Use the SCQA framework (Situation, Complication, Question, Answer)
- Include exactly 3 action items with clear ownership and timeline
- End with "Support Needed" section if any escalation is required

Examples:
PRESS SHOP MONTHLY PERFORMANCE - [Month Year]

HEADLINE: [One sentence capturing the most important finding]

SITUATION: [2-3 sentences on baseline/target]
COMPLICATION: [2-3 sentences on what changed]
KEY METRICS: [Small table with 4-5 KPIs vs target vs last month]
ROOT CAUSE: [Brief analysis of top issue]
ACTIONS:
1. [Action] - [Owner] - [By when] - [Expected impact]
2. [Action] - [Owner] - [By when] - [Expected impact]
3. [Action] - [Owner] - [By when] - [Expected impact]
SUPPORT NEEDED: [Clear ask from leadership, if any]

Task: Convert the following raw data/analysis into this executive summary format.

[PASTE YOUR DATA OR ANALYSIS BELOW]`}
        />

        <div style={styles.sectionHeading}>Trend Narrative Generator</div>
        <CopyablePrompt
          title="Trend Narrative"
          tool="Claude"
          prompt={`Role: You are a manufacturing data analyst creating a narrative report on production trends.

Context: I will provide 3-6 months of production KPI data. Create a trend narrative that tells the story of what happened and why.

Constraints:
- Write in narrative prose, not bullet points
- Identify inflection points (when did things change?)
- Correlate trends across KPIs (e.g., did maintenance downtime increase lead to quality deterioration?)
- Do not use technical jargon -- this report goes to non-technical leadership
- Include "so what?" after every finding

Task: Create a 400-word trend narrative that a plant director could read to understand the press shop's performance trajectory. Structure as:

1. Opening: Where are we now vs 6 months ago? (1 paragraph)
2. The Journey: Key events and turning points (2-3 paragraphs)
3. Looking Ahead: Based on trends, what is the forecast? (1 paragraph)
4. Recommended Focus: Top 3 priorities based on trend analysis

[PASTE YOUR TREND DATA BELOW]`}
        />

        <div style={styles.sectionHeading}>Presentation Talking Points</div>
        <CopyablePrompt
          title="Meeting Talking Points"
          tool="Claude"
          prompt={`Role: You are coaching the press shop manager to present monthly results to the VP of Manufacturing.

Context: The manager has data analysis and charts ready. They need structured talking points for a 10-minute presentation slot.

Task: Create presentation talking points for each slide/topic:

1. Opening (30 seconds): Hook with the most impactful finding
2. KPI Summary (2 minutes): Walk through the dashboard -- what to highlight, what to skip
3. Deep Dive (3 minutes): The top issue with root cause analysis
4. Success Story (1 minute): One win to celebrate
5. Action Plan (2 minutes): What we are doing about the gaps
6. Ask (1 minute): What support is needed from leadership
7. Close (30 seconds): Confident forward-looking statement

For each section, provide:
- Exact words for opening line
- Key data points to mention
- What NOT to say (common pitfalls)
- Transition sentence to next section

[PASTE YOUR ANALYSIS/DATA BELOW]`}
        />
      </div>

      {/* Lab: Convert Analysis to Brief */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Convert Raw Analysis to a Leadership Brief</div>

        <LabStep step={1} title="Take Your Earlier Analysis" tool="Any" duration="2 min">
          <p>Use the production data analysis you created in Sub-module 3.1. If you do not have it,
            use Claude to quickly generate a sample OEE analysis using the prompt from that section.</p>
        </LabStep>

        <LabStep step={2} title="Generate Executive Summary" tool="Claude" duration="5 min">
          <p>Paste your analysis into Claude along with the Executive Summary Generator prompt above.
            Review the output critically:</p>
          <ul style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
            <li>Does the headline capture the most important finding?</li>
            <li>Are the numbers accurate (or did AI hallucinate numbers)?</li>
            <li>Would your plant manager find this useful?</li>
            <li>Are the action items specific and achievable?</li>
          </ul>
        </LabStep>

        <LabStep step={3} title="Refine and Iterate" tool="Claude" duration="5 min">
          <CopyablePrompt
            title="Refine the Brief"
            tool="Claude"
            prompt={`Improve the executive summary:

1. Make the headline more impactful -- quantify the business impact in INR
2. Add a "vs Last Month" comparison column to the KPI table
3. Make action items more specific -- replace "improve" with exact targets
4. Add a confidence level to each action item (High/Medium/Low confidence of achieving by deadline)
5. Ensure the "Support Needed" section has a clear, specific ask (not vague "management support")

Keep it under 1 page.`}
          />
        </LabStep>

        <LabStep step={4} title="Create Visual Summary" tool="Claude" duration="3 min">
          <CopyablePrompt
            title="Visual Summary Slide"
            tool="Claude"
            prompt={`Based on the executive summary, create content for a single-slide visual summary that can be used in the plant review meeting. Include:

1. Title: [Impactful, one-line summary]
2. Traffic Light KPIs: Show 5 key metrics with Green/Yellow/Red status
3. Trend Spark Lines: Simple text-based representation of 6-month trends
4. The One Big Number: The single most important metric to highlight
5. Call to Action: What decision is needed from the audience?

Format this so I can easily recreate it in PowerPoint.`}
          />
        </LabStep>
      </div>

      {/* Final Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Module 3 Capstone: Create a 1-Page Plant Manager Brief"
          duration="25 minutes"
          tools={['claude-chat', 'copilot-web']}
          difficulty="Intermediate"
        >
          <AssignmentBrief
            title="Data Storytelling Capstone"
            objective="Convert raw production analysis into a compelling 1-page brief that your plant manager could use in their weekly review meeting."
            deliverables={[
              '1-page executive summary following the SCQA framework',
              'KPI dashboard section with traffic-light status',
              '3 specific action items with ownership and timeline',
              'Clear "Ask" from leadership (if applicable)',
              'One visual element description (chart/table for the key finding)',
            ]}
            criteria={[
              'Brief is genuinely 1 page (under 400 words)',
              'Leads with the most impactful finding',
              'All numbers are accurate and sourced from data',
              'Action items are SMART (Specific, Measurable, Achievable, Relevant, Time-bound)',
              'A non-technical reader can understand the key message in 2 minutes',
              'The "story" is compelling -- not just data presentation',
            ]}
            duration="25 min"
          />
          <div style={{ marginTop: 16 }}>
            <Timer minutes={25} />
          </div>

          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '14px 18px', fontSize: 13, color: '#166534', marginTop: 16 }}>
            <strong>Day 1 Complete!</strong> You have learned the AI fundamentals, the RCCET prompt framework,
            document generation, data analysis, prompt library building, and data storytelling. Tomorrow in Day 2,
            we will dive into advanced applications: quality management, predictive maintenance analysis,
            and process optimization with AI.
          </div>
        </ExerciseCard>
      </div>
    </>
  );

  // ----------- RENDER -----------
  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <nav style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.moduleLabel}>Module 03</div>
          <div style={styles.moduleTitle}>Data Analysis & Insights</div>
          <div style={styles.moduleDuration}>
            <span>&#9200;</span> 2.5 hours
          </div>
        </div>

        {subModules.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setActiveSub(sub.id)}
            style={styles.navItem(activeSub === sub.id)}
          >
            <div style={styles.navDot(activeSub === sub.id)} />
            <span>{sub.id} {sub.title}</span>
          </button>
        ))}

        <div style={{ padding: '24px', marginTop: 32, borderTop: '1px solid #334155' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>Tools Used</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <ToolBadge toolId="copilot-web" />
            <ToolBadge toolId="claude-chat" />
          </div>
        </div>

        <div style={{ padding: '0 24px', marginTop: 16 }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>Key Outcomes</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: '#94a3b8', lineHeight: 2 }}>
            <li>Analyze production data</li>
            <li>Build a prompt library</li>
            <li>OEE deep dives</li>
            <li>Leadership-ready briefs</li>
          </ul>
        </div>

        <div style={{ padding: '0 24px', marginTop: 24 }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>Sample Data</div>
          <div style={{
            fontSize: 12,
            color: '#93c5fd',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}>
            shift-production-data.csv
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {activeSub === '3.1' && renderProductionAnalysis()}
          {activeSub === '3.2' && renderPromptLibrary()}
          {activeSub === '3.3' && renderDataStorytelling()}
        </div>
      </main>
    </div>
  );
}
