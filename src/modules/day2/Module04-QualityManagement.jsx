import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const SUB_MODULES = [
  { id: '4.1', title: 'Defect Data Analysis & 8D Reports', duration: '50 min' },
  { id: '4.2', title: 'Vision AI for Defect Detection', duration: '50 min' },
  { id: '4.3', title: 'Root Cause Analysis Automation', duration: '50 min' },
];

const styles = {
  wrapper: {
    display: 'flex',
    minHeight: '100vh',
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  },
  sidebar: {
    width: 300,
    minWidth: 300,
    background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    padding: '32px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    borderRight: '1px solid rgba(255,255,255,0.08)',
    position: 'sticky',
    top: 0,
    height: '100vh',
    overflowY: 'auto',
  },
  sidebarTitle: {
    color: '#e94560',
    fontSize: 13,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  sidebarModuleTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 800,
    marginBottom: 8,
    lineHeight: 1.3,
  },
  sidebarDuration: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    marginBottom: 24,
  },
  sidebarLabel: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  navButton: (active) => ({
    width: '100%',
    textAlign: 'left',
    padding: '12px 16px',
    borderRadius: 10,
    border: 'none',
    cursor: 'pointer',
    background: active ? 'rgba(233,69,96,0.25)' : 'transparent',
    color: active ? '#ffffff' : 'rgba(255,255,255,0.55)',
    fontWeight: active ? 700 : 500,
    fontSize: 14,
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    borderLeft: active ? '3px solid #e94560' : '3px solid transparent',
  }),
  navId: {
    fontFamily: 'monospace',
    fontSize: 12,
    opacity: 0.7,
    minWidth: 28,
  },
  navDuration: {
    marginLeft: 'auto',
    fontSize: 11,
    opacity: 0.5,
  },
  main: {
    flex: 1,
    background: 'linear-gradient(135deg, #0f0c29 0%, #1a1a3e 40%, #24243e 100%)',
    padding: '40px 48px',
    overflowY: 'auto',
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    backdropFilter: 'blur(10px)',
    borderRadius: 16,
    border: '1px solid rgba(255,255,255,0.08)',
    padding: '32px',
    marginBottom: 24,
  },
  cardWhite: {
    background: 'rgba(255,255,255,0.97)',
    borderRadius: 16,
    border: '1px solid rgba(0,0,0,0.06)',
    padding: '32px',
    marginBottom: 24,
    color: '#1a1a2e',
    boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
  },
  sectionHeading: {
    fontSize: 26,
    fontWeight: 800,
    color: '#ffffff',
    marginBottom: 8,
  },
  sectionSubheading: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 28,
    lineHeight: 1.6,
  },
  h3: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1a1a2e',
    marginBottom: 12,
    marginTop: 0,
  },
  h4: {
    fontSize: 16,
    fontWeight: 700,
    color: '#e94560',
    marginBottom: 8,
    marginTop: 20,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 1.8,
    color: '#444',
    marginBottom: 12,
  },
  list: {
    paddingLeft: 20,
    marginBottom: 16,
  },
  listItem: {
    fontSize: 14,
    lineHeight: 1.8,
    color: '#444',
    marginBottom: 4,
  },
  badge: (bg, color) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 700,
    background: bg,
    color: color,
    marginRight: 8,
    marginBottom: 4,
  }),
  infoBox: {
    background: 'linear-gradient(135deg, #ebf5ff 0%, #f0e6ff 100%)',
    borderLeft: '4px solid #4299e1',
    borderRadius: 8,
    padding: '16px 20px',
    marginBottom: 16,
    fontSize: 14,
    color: '#2d3748',
    lineHeight: 1.7,
  },
  warningBox: {
    background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
    borderLeft: '4px solid #f59e0b',
    borderRadius: 8,
    padding: '16px 20px',
    marginBottom: 16,
    fontSize: 14,
    color: '#92400e',
    lineHeight: 1.7,
  },
  tipBox: {
    background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
    borderLeft: '4px solid #10b981',
    borderRadius: 8,
    padding: '16px 20px',
    marginBottom: 16,
    fontSize: 14,
    color: '#065f46',
    lineHeight: 1.7,
  },
  comparisonGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
    marginBottom: 16,
  },
  comparisonCard: (borderColor) => ({
    background: '#ffffff',
    border: `2px solid ${borderColor}`,
    borderRadius: 12,
    padding: '20px',
  }),
  downloadLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #e94560, #c42348)',
    color: '#fff',
    borderRadius: 8,
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: 14,
    marginBottom: 16,
    cursor: 'pointer',
    border: 'none',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: 16,
    fontSize: 14,
  },
  th: {
    background: '#1a1a2e',
    color: '#fff',
    padding: '10px 14px',
    textAlign: 'left',
    fontWeight: 700,
    fontSize: 13,
  },
  td: {
    padding: '10px 14px',
    borderBottom: '1px solid #e2e8f0',
    color: '#444',
    fontSize: 13,
  },
};

/* ================================================================
   Section 4.1 — Defect Data Analysis & 8D Reports
   ================================================================ */
function Section41() {
  return (
    <div>
      <h2 style={styles.sectionHeading}>4.1 Defect Data Analysis & 8D Reports</h2>
      <p style={styles.sectionSubheading}>
        Learn to transform raw defect data into actionable insights using AI-powered analysis,
        and generate comprehensive 8D reports that accelerate corrective action cycles.
      </p>

      {/* Dataset download */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Dataset: Stamping Defects</h3>
        <p style={styles.paragraph}>
          This module uses a realistic stamping defects dataset containing 2,500+ defect records
          from Bajaj Auto's stamping shop floor. The dataset includes defect type, location, severity,
          shift, machine ID, operator, and timestamp fields.
        </p>
        <a href="/datasets/stamping-defects.csv" download style={styles.downloadLink}>
          Download stamping-defects.csv
        </a>
        <div style={styles.infoBox}>
          <strong>Dataset columns:</strong> Date, Shift, Machine_ID, Part_Number, Defect_Type,
          Defect_Location, Severity (1-5), Operator_ID, Line_Speed, Temperature, Humidity,
          Tool_Wear_Hours, Batch_ID, Disposition (Rework/Scrap/Accept)
        </div>
      </div>

      {/* Lab 1: Copilot in Excel */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: Analyze Defect Data with Copilot in Excel</h3>
        <p style={styles.paragraph}>
          Open <strong>stamping-defects.csv</strong> in Excel and use Microsoft Copilot to perform
          rapid exploratory analysis of defect patterns.
        </p>
        <Timer minutes={20} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Load Data & Initial Summary" tool="Copilot Excel" duration="3 min">
            <p>Open the CSV in Excel. Click <strong>Copilot</strong> in the ribbon. Ask:</p>
            <CopyablePrompt
              title="Initial Data Summary"
              tool="Copilot Excel"
              prompt={`Summarize this defect dataset. How many records are there? What are the unique defect types and their frequency? Show me a Pareto chart of defect types.`}
            />
            <p style={{ marginTop: 8, fontSize: 13, color: '#666' }}>
              Copilot will generate a quick summary table and a Pareto chart directly in the spreadsheet.
            </p>
          </LabStep>

          <LabStep step={2} title="Correlation Analysis" tool="Copilot Excel" duration="5 min">
            <p>Explore relationships between process parameters and defects:</p>
            <CopyablePrompt
              title="Correlation Prompt"
              tool="Copilot Excel"
              prompt={`Is there a correlation between Tool_Wear_Hours and Severity? Create a scatter plot showing the relationship. Also check if Line_Speed affects defect rate.`}
            />
          </LabStep>

          <LabStep step={3} title="Shift & Machine Analysis" tool="Copilot Excel" duration="5 min">
            <p>Identify problem areas by shift and machine:</p>
            <CopyablePrompt
              title="Shift Analysis"
              tool="Copilot Excel"
              prompt={`Create a pivot table showing defect count by Shift and Machine_ID. Which machine on which shift has the highest defect rate? Highlight the top 3 problem areas in red.`}
            />
          </LabStep>

          <LabStep step={4} title="Trend & Pareto Deep Dive" tool="Copilot Excel" duration="7 min">
            <p>Build a comprehensive defect trend view:</p>
            <CopyablePrompt
              title="Trend Analysis"
              tool="Copilot Excel"
              prompt={`Create a weekly trend chart of defect counts. Add a trendline. Is the defect rate increasing or decreasing? Also create a Pareto chart that shows which defect types account for 80% of all defects.`}
            />
            <div style={styles.tipBox}>
              <strong>Bajaj Context:</strong> In stamping operations, the 80/20 rule typically reveals
              that crack, wrinkle, and dimensional defects account for 80%+ of all quality issues.
            </div>
          </LabStep>
        </div>
      </div>

      {/* Lab 2: 8D Report with Claude */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: Generate 8D Report with Claude</h3>
        <p style={styles.paragraph}>
          Use Claude to generate a comprehensive 8D problem-solving report using the RCCET
          (Role, Context, Constraints, Examples, Task) prompting framework.
        </p>
        <Timer minutes={25} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="8D Report Generation" tool="Claude" duration="10 min">
            <p>Copy the top defect findings from your Excel analysis and use this comprehensive prompt:</p>
            <CopyablePrompt
              title="8D Report - RCCET Prompt"
              tool="Claude"
              prompt={`Role: You are a Senior Quality Engineer at Bajaj Auto's stamping division with 15 years of experience in 8D methodology and automotive quality systems.

Context: Our stamping shop has been experiencing elevated defect rates. Analysis of 2,500 defect records shows:
- Top defects: Crack (35%), Wrinkle (25%), Dimensional Out-of-Spec (20%)
- Machine M-07 on Shift B has 3x the average defect rate
- Tool wear beyond 400 hours correlates with severity 4-5 defects
- Defect rate has increased 18% over the last 4 weeks

Constraints:
- Follow the 8D methodology strictly (D0 through D8)
- Reference IS/ISO 9001 and IATF 16949 standards where applicable
- Include specific, measurable corrective actions
- All actions must be feasible within a 30-day timeline
- Consider Indian manufacturing context and resource availability

Examples of good corrective actions:
- "Replace stamping die tooling for Machine M-07 (est. cost: ₹2.5L, timeline: 5 days)"
- "Implement hourly tool wear monitoring with digital checklist on ShopConnect app"

Task: Generate a complete 8D report for the crack defect issue on Machine M-07. Include:
1. D0: Planning — team formation, timeline
2. D1: Team — roles and responsibilities
3. D2: Problem Description — IS/IS NOT analysis
4. D3: Interim Containment — immediate actions
5. D4: Root Cause — 5-Why analysis and fishbone diagram (text format)
6. D5: Permanent Corrective Actions — with ownership and timeline
7. D6: Implementation & Validation — verification methods
8. D7: Prevention — systemic changes to prevent recurrence
9. D8: Team Recognition — closure criteria`}
            />
          </LabStep>

          <LabStep step={2} title="Review & Refine the 8D Report" tool="Claude" duration="8 min">
            <p>Claude will generate a detailed report. Now refine it with follow-up prompts:</p>
            <CopyablePrompt
              title="Refine D4 Root Cause"
              tool="Claude"
              prompt={`For the D4 section, please expand the 5-Why analysis into a more detailed format:
- Start with the problem statement: "Crack defects on fuel tank pressing, Machine M-07, Shift B"
- For each "Why" level, provide:
  - The question
  - The evidence supporting the answer
  - Data source (measurement, observation, or analysis)
- Also create an Ishikawa diagram in text format covering all 6Ms: Man, Machine, Material, Method, Measurement, Mother Nature (Environment)`}
            />
          </LabStep>

          <LabStep step={3} title="Generate Action Tracker" tool="Claude" duration="7 min">
            <p>Convert the 8D report into a trackable action plan:</p>
            <CopyablePrompt
              title="Action Tracker"
              tool="Claude"
              prompt={`Convert the corrective actions from the 8D report into a structured action tracker table with these columns:
| Action # | D-Step | Action Description | Owner (Role) | Target Date | Status | Verification Method | Evidence Required |

Include at least 15 specific actions across D3-D7. Make all dates relative (Day 1, Day 3, Week 2, etc.) and assign realistic owner roles like Quality Engineer, Maintenance Supervisor, Tool Room Manager, Production Shift Lead.`}
            />
          </LabStep>
        </div>
      </div>

      {/* 8D Methodology Walkthrough */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>8D Methodology Deep Dive</h3>
        <p style={styles.paragraph}>
          The 8 Disciplines (8D) problem-solving methodology is the gold standard in automotive
          quality management. Here is how AI accelerates each step:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Discipline</th>
              <th style={styles.th}>Traditional</th>
              <th style={styles.th}>AI-Accelerated</th>
              <th style={styles.th}>Time Saved</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['D0: Planning', '2-4 hours for scoping', 'AI generates scope document in 5 min', '~90%'],
              ['D1: Team Formation', '1-2 hours identifying experts', 'AI suggests team based on defect type', '~75%'],
              ['D2: Problem Description', '4-8 hours for IS/IS NOT', 'AI structures data into IS/IS NOT in 10 min', '~85%'],
              ['D3: Containment', '2-4 hours brainstorming', 'AI proposes containment based on similar cases', '~70%'],
              ['D4: Root Cause', '8-16 hours of analysis', 'AI generates 5-Why + Ishikawa in 15 min', '~80%'],
              ['D5: Corrective Actions', '4-8 hours planning', 'AI proposes prioritized actions in 10 min', '~75%'],
              ['D6: Implementation', 'Manual tracking', 'AI generates Gantt chart & checklists', '~60%'],
              ['D7: Prevention', '2-4 hours for systemic review', 'AI cross-references similar issues globally', '~70%'],
            ].map(([step, trad, ai, saved], i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#f8fafc' : '#ffffff' }}>
                <td style={{ ...styles.td, fontWeight: 700 }}>{step}</td>
                <td style={styles.td}>{trad}</td>
                <td style={styles.td}>{ai}</td>
                <td style={{ ...styles.td, fontWeight: 700, color: '#10b981' }}>{saved}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Copilot vs Claude Comparison */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Tool Comparison: Copilot vs Claude for Quality Analysis</h3>
        <div style={styles.comparisonGrid}>
          <div style={styles.comparisonCard('#0078d4')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <ToolBadge toolId="copilot-excel" size="lg" />
            </div>
            <h4 style={{ ...styles.h4, color: '#0078d4' }}>Copilot in Excel</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>Instant pivot tables and charts</li>
              <li style={styles.listItem}>Quick data summaries in-spreadsheet</li>
              <li style={styles.listItem}>Great for visual Pareto analysis</li>
              <li style={styles.listItem}>Limited to data in current workbook</li>
              <li style={styles.listItem}>Cannot generate multi-page reports</li>
            </ul>
            <p style={{ ...styles.paragraph, fontWeight: 700, color: '#0078d4' }}>
              Best for: Quick data exploration & visualization
            </p>
          </div>
          <div style={styles.comparisonCard('#d97706')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <ToolBadge toolId="claude" size="lg" />
            </div>
            <h4 style={{ ...styles.h4, color: '#d97706' }}>Claude</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>Deep reasoning and structured analysis</li>
              <li style={styles.listItem}>Generates full 8D reports with context</li>
              <li style={styles.listItem}>5-Why and Ishikawa automation</li>
              <li style={styles.listItem}>Cross-references quality standards</li>
              <li style={styles.listItem}>Multi-turn refinement of analysis</li>
            </ul>
            <p style={{ ...styles.paragraph, fontWeight: 700, color: '#d97706' }}>
              Best for: Deep analysis, report generation, root cause reasoning
            </p>
          </div>
        </div>
      </div>

      {/* Prompts for defect pattern analysis */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Prompt Library: Defect Pattern Analysis</h3>
        <CopyablePrompt
          title="Defect Pattern Analysis"
          tool="Claude"
          prompt={`Analyze the following defect data summary and identify:
1. Statistical patterns — are defect rates random or clustered?
2. Temporal patterns — time-of-day, day-of-week, or seasonal trends
3. Correlation patterns — which process parameters most strongly predict defects?
4. Spatial patterns — are defects concentrated on specific part areas?

Data: [paste your Copilot Excel summary here]

Present findings as a structured Quality Intelligence Report with confidence levels (High/Medium/Low) for each pattern identified.`}
        />
        <CopyablePrompt
          title="5-Why Automation"
          tool="Claude"
          prompt={`Perform a rigorous 5-Why analysis for this manufacturing defect:

Defect: [describe the defect]
Process: [stamping/welding/painting/assembly]
Frequency: [how often it occurs]
Impact: [scrap cost, rework time, customer complaints]

For each "Why" level:
- State the question clearly
- Provide the most likely answer based on manufacturing engineering principles
- Suggest what evidence/data to collect to verify this answer
- If multiple root causes branch out, explore all paths

End with: Top 3 most likely root causes ranked by probability, and recommended verification experiments for each.`}
        />
      </div>

      {/* Exercise */}
      <ExerciseCard
        title="Exercise: Build Your Own Defect Pareto Analysis"
        duration="15 min"
        tools={['copilot-excel', 'claude']}
        difficulty="Intermediate"
      >
        <p>Using the stamping-defects.csv dataset:</p>
        <ol style={styles.list}>
          <li style={styles.listItem}>In Copilot Excel: Create a Pareto chart showing top 10 defect types by frequency</li>
          <li style={styles.listItem}>In Copilot Excel: Create a heatmap of defects by Machine_ID vs Shift</li>
          <li style={styles.listItem}>In Claude: Paste the summary data and ask for the top 3 areas to investigate</li>
          <li style={styles.listItem}>In Claude: For the #1 defect, generate a preliminary 5-Why analysis</li>
        </ol>
        <div style={styles.tipBox}>
          <strong>Success criteria:</strong> You should be able to identify which machine-shift combination
          needs immediate attention and have a preliminary root cause hypothesis.
        </div>
      </ExerciseCard>
    </div>
  );
}

/* ================================================================
   Section 4.2 — Vision AI for Defect Detection
   ================================================================ */
function Section42() {
  return (
    <div>
      <h2 style={styles.sectionHeading}>4.2 Vision AI for Defect Detection</h2>
      <p style={styles.sectionSubheading}>
        Explore how Vision AI capabilities in Copilot and Claude can analyze manufacturing
        defect images, describe visual anomalies, and support quality inspection workflows.
      </p>

      {/* Introduction */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Introduction: Vision AI in Manufacturing Quality</h3>
        <p style={styles.paragraph}>
          Vision AI is transforming quality inspection in manufacturing. While dedicated machine
          vision systems handle high-speed inline inspection, general-purpose AI vision models
          (like those in Copilot and Claude) serve a different but valuable purpose:
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Defect documentation:</strong> Automatically describe and categorize defect images for quality records</li>
          <li style={styles.listItem}><strong>Training support:</strong> Help new inspectors learn defect identification</li>
          <li style={styles.listItem}><strong>Report enrichment:</strong> Add AI-generated descriptions to quality reports</li>
          <li style={styles.listItem}><strong>Preliminary screening:</strong> Quick assessment before detailed engineering review</li>
          <li style={styles.listItem}><strong>Cross-site comparison:</strong> Standardize defect descriptions across multiple plants</li>
        </ul>
        <div style={styles.warningBox}>
          <strong>Important:</strong> General AI vision models are NOT replacements for certified
          machine vision inspection systems. They are supplementary tools for documentation,
          analysis, and decision support. All safety-critical inspection must follow established
          procedures and standards.
        </div>
      </div>

      {/* Types of Visual Defects */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Common Visual Defects in Bajaj Manufacturing</h3>
        <p style={styles.paragraph}>
          Understanding defect types helps you craft better prompts for Vision AI analysis:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Defect Type</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Process Area</th>
              <th style={styles.th}>Severity</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Surface Cracks', 'Linear fractures visible on metal surface', 'Stamping, Forging', 'Critical'],
              ['Scratches', 'Shallow linear marks from handling or tooling', 'All processes', 'Minor-Major'],
              ['Dents', 'Localized deformation from impact', 'Handling, Assembly', 'Minor-Major'],
              ['Paint Defects', 'Orange peel, runs, sags, fish eyes, craters', 'Paint Shop', 'Major'],
              ['Weld Porosity', 'Gas pockets visible in weld bead cross-section', 'Welding', 'Critical'],
              ['Burrs', 'Rough edges from cutting or stamping operations', 'Stamping, Machining', 'Minor'],
              ['Dimensional Deviation', 'Parts outside tolerance limits', 'All processes', 'Major-Critical'],
              ['Corrosion', 'Surface oxidation or chemical degradation', 'Storage, Post-treatment', 'Major'],
            ].map(([type, desc, process, severity], i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#f8fafc' : '#ffffff' }}>
                <td style={{ ...styles.td, fontWeight: 700 }}>{type}</td>
                <td style={styles.td}>{desc}</td>
                <td style={styles.td}>{process}</td>
                <td style={{
                  ...styles.td,
                  fontWeight: 700,
                  color: severity === 'Critical' ? '#dc2626' : severity === 'Major' ? '#f59e0b' : '#10b981'
                }}>{severity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lab: Copilot Vision */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: Defect Image Analysis with Copilot Vision</h3>
        <p style={styles.paragraph}>
          Upload a defect image to Microsoft Copilot (via Edge browser or Copilot app) and
          analyze its findings.
        </p>
        <Timer minutes={15} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Upload Defect Image to Copilot" tool="Copilot Web" duration="3 min">
            <p>
              Navigate to <strong>copilot.microsoft.com</strong> in Edge. Click the image icon
              to upload a defect photo. Use a photo from the <code>images/defects/</code> folder
              or your own shop floor photos.
            </p>
            <CopyablePrompt
              title="Copilot Vision - Initial Analysis"
              tool="Copilot Web"
              prompt={`Look at this manufacturing defect image. Please:
1. Describe what you see in detail
2. Identify the type of defect
3. Estimate the severity (minor/major/critical)
4. Suggest possible root causes
5. Recommend inspection criteria for this defect type`}
            />
          </LabStep>

          <LabStep step={2} title="Ask Follow-up Questions" tool="Copilot Web" duration="5 min">
            <p>After the initial analysis, probe deeper:</p>
            <CopyablePrompt
              title="Follow-up Analysis"
              tool="Copilot Web"
              prompt={`Based on this defect image:
- What manufacturing process likely caused this?
- What process parameters should be checked?
- Is this defect repairable or must the part be scrapped?
- What incoming inspection criteria would catch this defect?`}
            />
          </LabStep>

          <LabStep step={3} title="Document Findings" tool="Copilot Web" duration="7 min">
            <p>Ask Copilot to format findings for a quality report:</p>
            <CopyablePrompt
              title="Quality Report Format"
              tool="Copilot Web"
              prompt={`Format your analysis of this defect image into a formal quality inspection report with:
- Defect ID: [auto-generate]
- Date/Time: [current]
- Defect Classification: [type and severity]
- Visual Description: [detailed]
- Probable Cause: [brief]
- Disposition: Rework / Scrap / Accept with deviation
- Recommended Action: [specific]`}
            />
          </LabStep>
        </div>
      </div>

      {/* Lab: Claude Vision */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: Defect Image Analysis with Claude Vision</h3>
        <p style={styles.paragraph}>
          Upload the same defect image to Claude and compare the analysis depth and detail.
        </p>
        <Timer minutes={15} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Upload to Claude with Engineering Context" tool="Claude" duration="5 min">
            <p>
              Open <strong>claude.ai</strong>. Click the attachment icon to upload the same image.
              Provide manufacturing context for better analysis:
            </p>
            <CopyablePrompt
              title="Claude Vision - Deep Analysis"
              tool="Claude"
              prompt={`I'm uploading an image of a manufacturing defect from our stamping/welding/painting process at an automotive two-wheeler plant.

Please analyze this image with the eye of a senior quality engineer:

1. DEFECT IDENTIFICATION
   - What type of defect do you see?
   - Describe the morphology (shape, pattern, distribution)
   - Estimate approximate dimensions if possible

2. ROOT CAUSE HYPOTHESIS
   - Based on the defect morphology, what are the top 3 most likely root causes?
   - What process parameters could create this specific pattern?
   - Is this likely a systematic issue or random occurrence?

3. SEVERITY ASSESSMENT
   - Rate severity: Minor / Major / Critical
   - Impact on part functionality
   - Impact on downstream operations

4. RECOMMENDED ACTIONS
   - Immediate containment actions
   - Inspection criteria to screen similar parts
   - Process adjustments to prevent recurrence

5. SIMILAR DEFECT PATTERNS
   - What other defect types could this be confused with?
   - How to differentiate this from similar-looking defects?`}
            />
          </LabStep>

          <LabStep step={2} title="Generate Inspection Standard" tool="Claude" duration="5 min">
            <CopyablePrompt
              title="Inspection Standard Generation"
              tool="Claude"
              prompt={`Based on the defect you just analyzed, create a visual inspection standard that could be posted at the inspection station. Include:

1. DEFECT NAME and classification code
2. REFERENCE IMAGE description (what operators should look for)
3. ACCEPT/REJECT CRITERIA with clear boundaries
4. MEASUREMENT METHOD (visual, gauge, CMM, etc.)
5. SAMPLING PLAN recommendation
6. ESCALATION PROCEDURE if defect rate exceeds threshold

Format this as a one-page inspection standard suitable for lamination and posting on the shop floor.`}
            />
          </LabStep>

          <LabStep step={3} title="Compare Copilot vs Claude Results" tool="Claude" duration="5 min">
            <p>Document the differences between the two AI tools' analysis:</p>
            <div style={styles.infoBox}>
              <strong>Key comparison points:</strong>
              <ul style={{ margin: '8px 0 0 0', paddingLeft: 20 }}>
                <li>Which tool provided more technical detail?</li>
                <li>Which identified root causes more accurately?</li>
                <li>Which gave more actionable recommendations?</li>
                <li>Which would you trust more for a formal quality report?</li>
              </ul>
            </div>
          </LabStep>
        </div>
      </div>

      {/* Vision AI Comparison */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Vision AI Comparison: Copilot vs Claude</h3>
        <div style={styles.comparisonGrid}>
          <div style={styles.comparisonCard('#0078d4')}>
            <h4 style={{ ...styles.h4, color: '#0078d4' }}>Copilot Vision</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>Quick, accessible via Edge browser</li>
              <li style={styles.listItem}>Good general image description</li>
              <li style={styles.listItem}>Integrated with Microsoft 365 workflow</li>
              <li style={styles.listItem}>Can search web for similar defect images</li>
              <li style={styles.listItem}>Less technical depth in analysis</li>
            </ul>
          </div>
          <div style={styles.comparisonCard('#d97706')}>
            <h4 style={{ ...styles.h4, color: '#d97706' }}>Claude Vision</h4>
            <ul style={styles.list}>
              <li style={styles.listItem}>Deeper morphological analysis</li>
              <li style={styles.listItem}>Better engineering reasoning about root causes</li>
              <li style={styles.listItem}>More structured and detailed output</li>
              <li style={styles.listItem}>Excellent at generating inspection standards</li>
              <li style={styles.listItem}>Better at multi-step reasoning chains</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Exercise: Classify Defects */}
      <ExerciseCard
        title="Exercise: Classify 5 Defect Descriptions"
        duration="15 min"
        tools={['claude']}
        difficulty="Intermediate"
      >
        <p>For each defect description below, use Claude to classify the defect and suggest inspection criteria:</p>
        <ol style={styles.list}>
          <li style={styles.listItem}>
            <strong>Defect A:</strong> "Linear mark running parallel to the draw direction on a fuel tank pressing,
            approximately 8cm long, visible only under angled lighting"
          </li>
          <li style={styles.listItem}>
            <strong>Defect B:</strong> "Circular discoloration pattern on painted fender, approximately 3mm diameter,
            with raised center, found on 12 consecutive parts"
          </li>
          <li style={styles.listItem}>
            <strong>Defect C:</strong> "Irregular edge profile on stamped bracket, with small metal fragments
            attached to the cut edge"
          </li>
          <li style={styles.listItem}>
            <strong>Defect D:</strong> "Small spherical voids visible in cross-section of MIG weld on frame joint,
            ranging from 0.5mm to 2mm diameter"
          </li>
          <li style={styles.listItem}>
            <strong>Defect E:</strong> "Waviness pattern on flat surface of pressed panel, visible when viewed at
            oblique angle, no sharp edges or cracks"
          </li>
        </ol>
        <CopyablePrompt
          title="Defect Classification Prompt"
          tool="Claude"
          prompt={`Classify each of these 5 manufacturing defects. For each one, provide:
1. Defect Type (e.g., scratch, crater, burr, porosity, waviness)
2. Likely Process Cause
3. Severity Rating (Minor/Major/Critical) with justification
4. Recommended Inspection Method (visual, tactile, gauge, NDT, etc.)
5. Accept/Reject Criteria

[Paste the 5 defect descriptions here]`}
        />
        <div style={styles.infoBox}>
          <strong>Note:</strong> In the actual workshop, participants would upload real defect images
          from the <code>images/defects/</code> folder. The text descriptions above simulate the
          image analysis experience.
        </div>
      </ExerciseCard>
    </div>
  );
}

/* ================================================================
   Section 4.3 — Root Cause Analysis Automation
   ================================================================ */
function Section43() {
  return (
    <div>
      <h2 style={styles.sectionHeading}>4.3 Root Cause Analysis Automation</h2>
      <p style={styles.sectionSubheading}>
        Master the art of using AI to generate systematic root cause analyses including
        Ishikawa (fishbone) diagrams, 5-Why analyses, and comprehensive RCA reports.
      </p>

      {/* Ishikawa Diagram */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Ishikawa (Fishbone) Diagram Generation with AI</h3>
        <p style={styles.paragraph}>
          The Ishikawa diagram organizes potential causes into the 6M categories. AI can rapidly
          generate comprehensive fishbone analyses that would traditionally take a cross-functional
          team hours to brainstorm.
        </p>
        <h4 style={styles.h4}>The 6M Framework</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
          {[
            ['Man', '#3b82f6', 'Operator skill, training, fatigue, experience, certification'],
            ['Machine', '#ef4444', 'Equipment condition, maintenance, calibration, wear, age'],
            ['Material', '#10b981', 'Raw material quality, specifications, supplier, storage'],
            ['Method', '#f59e0b', 'SOPs, work instructions, process parameters, sequence'],
            ['Measurement', '#8b5cf6', 'Gauges, calibration, technique, sampling, accuracy'],
            ['Mother Nature', '#ec4899', 'Temperature, humidity, dust, lighting, vibration'],
          ].map(([name, color, desc]) => (
            <div key={name} style={{
              background: '#f8fafc',
              borderLeft: `4px solid ${color}`,
              borderRadius: 8,
              padding: '12px 16px',
            }}>
              <div style={{ fontWeight: 700, color, fontSize: 14, marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: 12, color: '#666', lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>

        <CopyablePrompt
          title="Ishikawa Diagram Generator"
          tool="Claude"
          prompt={`Generate a comprehensive Ishikawa (fishbone) diagram in text format for this manufacturing defect:

Defect: Crack defect on fuel tank stamping
Process: Deep draw stamping operation
Machine: 400-ton hydraulic press, Machine M-07
Frequency: 3.5% defect rate (target: <1%)

Create the fishbone diagram using the 6M methodology. For each category, list:
- At least 4-5 potential causes
- For each cause, indicate probability (High/Medium/Low) based on the data provided
- Mark the most likely root cause in each category with ★

Format the output as a structured text diagram that can be copied into a presentation:

                        [EFFECT: Crack Defect on Fuel Tank]
                                     |
    MAN ────────────────┤
    |-- Cause 1 (Prob)  |
    |-- Cause 2 (Prob)  |
                        |
    MACHINE ────────────┤
    ...

Then provide a summary ranking the top 5 most probable root causes across all 6M categories.`}
        />
      </div>

      {/* 5-Why Analysis */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>5-Why Analysis Automation</h3>
        <p style={styles.paragraph}>
          The 5-Why technique drills down from a symptom to the true root cause by repeatedly
          asking "Why?" AI can perform this analysis rigorously, exploring multiple branches
          and backing each answer with engineering reasoning.
        </p>
        <Timer minutes={15} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Simple 5-Why Analysis" tool="Claude" duration="5 min">
            <CopyablePrompt
              title="5-Why Analysis"
              tool="Claude"
              prompt={`Perform a 5-Why analysis for this manufacturing problem:

Problem: Crack defects appearing on fuel tank pressings from Machine M-07 during Shift B.

Rules:
- Each "Why" must be answered with a verifiable, evidence-based statement
- If a "Why" has multiple possible answers, branch the analysis
- Stop at the level where you reach an actionable root cause
- For each answer, suggest what data/evidence would verify or falsify it

Format:
WHY 1: Why are cracks appearing on fuel tank pressings?
ANSWER: [answer] | EVIDENCE TO CHECK: [what to verify]

WHY 2: Why is [answer from WHY 1] happening?
ANSWER: [answer] | EVIDENCE TO CHECK: [what to verify]

... continue to WHY 5 or until root cause is reached

BRANCH POINT: If multiple answers are equally likely, create Branch A and Branch B analysis paths.

CONCLUSION: Summarize the most likely root cause path and recommended immediate actions.`}
            />
          </LabStep>

          <LabStep step={2} title="Multi-Branch 5-Why with Data" tool="Claude" duration="5 min">
            <p>Now add actual data from your Excel analysis to make the 5-Why more targeted:</p>
            <CopyablePrompt
              title="Data-Driven 5-Why"
              tool="Claude"
              prompt={`Here is additional data for the fuel tank crack defect analysis:

DATA POINTS:
- Machine M-07 has tool wear at 450 hours (recommended change at 400 hours)
- Shift B ambient temperature averages 38°C (Shift A: 32°C)
- Material batch #B2024-117 has 15% higher defect rate than other batches
- Operator on Shift B has 6 months experience (Shift A operator: 5 years)
- Line speed was increased 10% last month to meet demand

Using this data, perform a data-driven 5-Why analysis:
- Weight each branch by the strength of supporting data
- Assign a confidence percentage to each root cause path
- Identify which root cause can be verified fastest
- Recommend the top 3 verification experiments in priority order`}
            />
          </LabStep>

          <LabStep step={3} title="Generate Corrective Action Plan" tool="Claude" duration="5 min">
            <CopyablePrompt
              title="RCA to Corrective Action"
              tool="Claude"
              prompt={`Based on the root cause analysis above, generate a corrective action plan:

For each identified root cause, provide:
1. IMMEDIATE ACTION (within 24 hours)
   - What to do right now
   - Who is responsible
   - Expected impact

2. SHORT-TERM CORRECTIVE ACTION (within 1 week)
   - Specific process change
   - Verification method
   - Success criteria

3. LONG-TERM PREVENTIVE ACTION (within 1 month)
   - Systemic change to prevent recurrence
   - Standard/procedure to update
   - Training or equipment investment needed

4. VERIFICATION PLAN
   - How to confirm the corrective action worked
   - What metrics to monitor
   - Duration of monitoring period

Format as a table suitable for a management review presentation.`}
            />
          </LabStep>
        </div>
      </div>

      {/* Systematic RCA Prompts */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Prompt Library: Systematic Root Cause Analysis</h3>
        <CopyablePrompt
          title="Fault Tree Analysis"
          tool="Claude"
          prompt={`Create a Fault Tree Analysis (FTA) for this top-level event:

TOP EVENT: Customer complaint — fuel tank leak after 6 months of use

Build the fault tree using AND/OR gates:
- Level 1: Immediate causes (OR gate)
- Level 2: Contributing factors (AND/OR gates)
- Level 3: Basic events (root causes)

For each basic event, estimate:
- Probability of occurrence (based on manufacturing data)
- Detectability (how likely current inspection catches it)
- Recommended barrier/control

Calculate the minimal cut sets and identify the most critical path through the tree.`}
        />
        <CopyablePrompt
          title="FMEA with AI Assistance"
          tool="Claude"
          prompt={`Help me build a Process FMEA for the fuel tank stamping operation.

Process steps to analyze:
1. Material loading → 2. Blanking → 3. First draw → 4. Second draw → 5. Trimming → 6. Piercing → 7. Flanging → 8. Inspection

For each step, identify:
- Potential Failure Mode
- Potential Effects of Failure (local and downstream)
- Severity (1-10)
- Potential Causes
- Occurrence (1-10)
- Current Controls (Prevention & Detection)
- Detection (1-10)
- RPN (Severity × Occurrence × Detection)
- Recommended Actions (for RPN > 100)

Format as a complete FMEA table. Prioritize actions by RPN score.`}
        />
      </div>

      {/* Main Exercise */}
      <ExerciseCard
        title="Exercise: Complete RCA for Fuel Tank Crack Defect"
        duration="20 min"
        tools={['claude', 'copilot-web']}
        difficulty="Advanced"
      >
        <AssignmentBrief
          title="Root Cause Analysis Challenge"
          objective="Given a crack defect scenario on a fuel tank pressing from Machine M-07, generate a complete root cause analysis package including Ishikawa diagram, 5-Why analysis, and corrective action plan."
          deliverables={[
            'Ishikawa diagram covering all 6M categories (text format)',
            '5-Why analysis with at least 2 branch paths',
            'Corrective action plan with immediate, short-term, and long-term actions',
            'One-page summary suitable for a plant manager review',
          ]}
          criteria={[
            'All 6M categories addressed with relevant causes',
            'Root causes are actionable and verifiable',
            'Corrective actions include owner, timeline, and verification method',
            'Analysis demonstrates engineering reasoning, not just generic suggestions',
          ]}
          duration="20 min"
        />
        <div style={styles.tipBox}>
          <strong>Pro tip:</strong> Start with the Ishikawa diagram prompt to brainstorm causes broadly,
          then use the 5-Why prompt to drill into the most likely causes, and finally generate
          the corrective action plan. This mirrors how experienced quality engineers work.
        </div>
      </ExerciseCard>
    </div>
  );
}

/* ================================================================
   Main Module Component
   ================================================================ */
export default function Module04QualityManagement() {
  const [activeSection, setActiveSection] = useState('4.1');

  const renderSection = () => {
    switch (activeSection) {
      case '4.1': return <Section41 />;
      case '4.2': return <Section42 />;
      case '4.3': return <Section43 />;
      default: return <Section41 />;
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <nav style={styles.sidebar}>
        <div style={styles.sidebarTitle}>Day 2 — Module 4</div>
        <div style={styles.sidebarModuleTitle}>Quality Management with AI</div>
        <div style={styles.sidebarDuration}>Duration: 2.5 hours</div>

        <div style={styles.sidebarLabel}>Sub-modules</div>
        {SUB_MODULES.map((sub) => (
          <button
            key={sub.id}
            style={styles.navButton(activeSection === sub.id)}
            onClick={() => setActiveSection(sub.id)}
            onMouseEnter={(e) => {
              if (activeSection !== sub.id) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.color = '#ffffff';
              }
            }}
            onMouseLeave={(e) => {
              if (activeSection !== sub.id) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
              }
            }}
          >
            <span style={styles.navId}>{sub.id}</span>
            <span style={{ flex: 1 }}>{sub.title}</span>
            <span style={styles.navDuration}>{sub.duration}</span>
          </button>
        ))}

        {/* Tools used */}
        <div style={{ ...styles.sidebarLabel, marginTop: 32 }}>Tools Used</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <ToolBadge toolId="copilot-excel" />
          <ToolBadge toolId="copilot-web" />
          <ToolBadge toolId="claude" />
        </div>

        {/* Module progress */}
        <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 8 }}>Progress</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {SUB_MODULES.map((sub) => (
              <div
                key={sub.id}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 2,
                  background: activeSection === sub.id
                    ? '#e94560'
                    : SUB_MODULES.findIndex(s => s.id === activeSection) > SUB_MODULES.findIndex(s => s.id === sub.id)
                      ? 'rgba(233,69,96,0.4)'
                      : 'rgba(255,255,255,0.1)',
                }}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main style={styles.main}>
        {renderSection()}
      </main>
    </div>
  );
}
