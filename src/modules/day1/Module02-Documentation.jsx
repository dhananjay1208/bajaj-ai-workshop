import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '2.1', title: 'SOP Generation with AI' },
  { id: '2.2', title: 'Training Content & Presentations' },
  { id: '2.3', title: 'Document Review & Improvement' },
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
  stepNumber: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: '50%',
    background: '#3b82f6',
    color: '#fff',
    fontSize: 13,
    fontWeight: 700,
    marginRight: 10,
    flexShrink: 0,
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
  sopSection: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: '16px 20px',
    marginBottom: 12,
  },
  sopSectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#1e40af',
    marginBottom: 6,
  },
  sopSectionText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 1.6,
  },
  slideCard: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: '14px 16px',
    marginBottom: 10,
  },
  slideNumber: {
    fontSize: 11,
    fontWeight: 700,
    color: '#3b82f6',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  slideTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#1e293b',
    marginBottom: 4,
  },
  slideDesc: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 1.5,
  },
  checklist: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  checkItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '8px 0',
    fontSize: 13,
    color: '#475569',
    lineHeight: 1.5,
    borderBottom: '1px solid #f1f5f9',
  },
  checkBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    border: '2px solid #cbd5e1',
    flexShrink: 0,
    marginTop: 2,
    cursor: 'pointer',
  },
};

export default function Module02Documentation() {
  const [activeSub, setActiveSub] = useState('2.1');
  const [activeSOPTab, setActiveSOPTab] = useState('copilot');

  // ----------- SUB-MODULE 2.1: SOP Generation -----------
  const renderSOPGeneration = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>AI-Powered SOP Generation</div>
        <div style={styles.cardSubtitle}>
          Transform how you create Standard Operating Procedures -- from hours of drafting to minutes of refinement
        </div>

        <div style={styles.paragraph}>
          Traditional SOP creation takes 4-8 hours of an engineer's time: gathering information, drafting sections,
          formatting, getting reviews, and iterating. With AI, you can generate a comprehensive first draft in under
          10 minutes, then spend your time <em>refining and validating</em> rather than writing from scratch.
        </div>

        <div style={styles.grid3}>
          <div style={styles.infoBox('amber')}>
            <div style={styles.infoBoxTitle('amber')}>Traditional Approach</div>
            <div style={styles.infoBoxText}>
              <strong>4-8 hours</strong> per SOP<br />
              Start from blank document<br />
              Research safety requirements<br />
              Write step-by-step instructions<br />
              Format and number sections<br />
              Add caution/warning callouts<br />
              Review for completeness
            </div>
          </div>
          <div style={styles.infoBox('green')}>
            <div style={styles.infoBoxTitle('green')}>AI-Assisted Approach</div>
            <div style={styles.infoBoxText}>
              <strong>30-60 minutes</strong> per SOP<br />
              AI generates structured draft<br />
              Safety requirements auto-included<br />
              You validate & refine content<br />
              Formatting is consistent<br />
              Callouts generated automatically<br />
              Focus on domain expertise
            </div>
          </div>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>Time Saved</div>
            <div style={styles.infoBoxText}>
              <strong>75-85% reduction</strong><br /><br />
              For a team creating 20 SOPs/quarter, that is <strong>60-120 hours saved</strong> per quarter.
              <br /><br />
              Your expertise shifts from <em>writing</em> to <em>reviewing and improving</em>.
            </div>
          </div>
        </div>
      </div>

      {/* SOP Structure Reference */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>SOP Structure: What Good Looks Like</div>
        <div style={styles.cardSubtitle}>Standard sections that every manufacturing SOP should include</div>

        {[
          { title: '1. Document Header', text: 'SOP Number, Title, Revision, Date, Author, Approver, Department, Applicability' },
          { title: '2. Purpose & Scope', text: 'Why this SOP exists, what processes/equipment it covers, who must follow it' },
          { title: '3. Safety Precautions', text: 'Required PPE, hazard warnings, emergency procedures, lockout/tagout requirements' },
          { title: '4. Tools & Materials', text: 'Complete list of tools, gauges, consumables, and materials needed before starting' },
          { title: '5. Pre-Operation Checks', text: 'Verification steps before beginning -- machine condition, material readiness, gauge calibration' },
          { title: '6. Step-by-Step Procedure', text: 'Numbered steps with clear action verbs. Include decision points, quality checkpoints, and critical parameters' },
          { title: '7. Quality Checkpoints', text: 'In-process inspection points, acceptance criteria, measurement methods, reaction plans for out-of-spec' },
          { title: '8. Post-Operation', text: 'Shutdown sequence, cleaning, documentation, handover notes for next shift' },
          { title: '9. Troubleshooting', text: 'Common problems, symptoms, causes, and corrective actions in table format' },
          { title: '10. Revision History', text: 'Date, revision number, change description, changed by, approved by' },
        ].map((sec) => (
          <div key={sec.title} style={styles.sopSection}>
            <div style={styles.sopSectionTitle}>{sec.title}</div>
            <div style={styles.sopSectionText}>{sec.text}</div>
          </div>
        ))}
      </div>

      {/* Tab: Copilot vs Claude */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Generate a Press Machine Startup SOP</div>
        <div style={styles.cardSubtitle}>Compare Copilot in Word vs Claude for SOP generation</div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {[
            { id: 'copilot', label: 'Copilot in Word', color: '#0078d4' },
            { id: 'claude', label: 'Claude Cowork', color: '#d97706' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSOPTab(tab.id)}
              style={{
                padding: '10px 20px',
                borderRadius: 8,
                border: activeSOPTab === tab.id ? `2px solid ${tab.color}` : '1px solid #e2e8f0',
                background: activeSOPTab === tab.id ? `${tab.color}15` : '#fff',
                color: activeSOPTab === tab.id ? tab.color : '#64748b',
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

        {activeSOPTab === 'copilot' && (
          <>
            <LabStep step={1} title="Open Word and Activate Copilot" tool="Copilot in Word" duration="2 min">
              <p>Open Microsoft Word. Create a new blank document. Click the <strong>Copilot</strong> icon in the ribbon (Home tab).</p>
              <p>If you do not see the Copilot icon, check that you are signed in with your Bajaj M365 account and have a Copilot license.</p>
            </LabStep>

            <LabStep step={2} title="Generate Initial SOP Draft" tool="Copilot in Word" duration="5 min">
              <p>In the Copilot pane, enter this prompt to generate a full SOP draft:</p>
              <CopyablePrompt
                title="SOP Generation Prompt"
                tool="Copilot in Word"
                prompt={`Create a Standard Operating Procedure (SOP) for "Press Machine Startup" at Bajaj Auto's Pune plant press shop.

The SOP should cover a 200-ton mechanical press used for stamping Pulsar fuel tank halves.

Include these sections:
1. Document Header (SOP-PS-001, Rev 1.0)
2. Purpose & Scope
3. Safety Precautions (PPE: safety glasses, steel-toe boots, ear protection, gloves; Lockout/Tagout reference)
4. Required Tools & Materials
5. Pre-Startup Checklist (10 items including die condition, lubrication, air pressure, guard position)
6. Startup Procedure (step-by-step with specific parameters: tonnage, stroke count, SPM settings)
7. First Article Inspection (dimensional checks, visual criteria)
8. Normal Operation Monitoring
9. Emergency Shutdown Procedure
10. Troubleshooting Guide (5 common issues in table format)
11. Revision History

Use professional formatting with numbered steps. Include WARNING and CAUTION callouts for safety-critical steps. Write for operators with 1+ year experience.`}
              />
              <div style={styles.tipBox}>
                <strong>Tip:</strong> Copilot in Word will generate content directly in your document. You can then use
                "Rewrite" to adjust tone, expand specific sections, or make content more concise.
              </div>
            </LabStep>

            <LabStep step={3} title="Refine with Follow-up Prompts" tool="Copilot in Word" duration="5 min">
              <p>After the initial draft, use these follow-up prompts to refine specific sections:</p>
              <CopyablePrompt
                title="Expand Safety Section"
                tool="Copilot in Word"
                prompt="Expand the Safety Precautions section to include specific lockout/tagout steps for this press machine. Add a table listing each energy source (electrical, pneumatic, hydraulic) with the isolation point location and verification method."
              />
              <CopyablePrompt
                title="Add Quality Parameters"
                tool="Copilot in Word"
                prompt="Add a detailed First Article Inspection section with a table: Dimension | Specification | Tolerance | Gauge Used | Accept/Reject criteria. Include 8 critical dimensions for a Pulsar fuel tank half stamping."
              />
              <CopyablePrompt
                title="Improve Troubleshooting"
                tool="Copilot in Word"
                prompt="Expand the troubleshooting guide to a 10-row table with columns: Symptom | Possible Cause | Corrective Action | Escalation Trigger. Include issues like off-center hits, wrinkles, splits, insufficient draw depth, and excessive burr."
              />
            </LabStep>

            <LabStep step={4} title="Format and Finalize" tool="Copilot in Word" duration="3 min">
              <p>Use Copilot to help with final formatting:</p>
              <CopyablePrompt
                title="Format Document"
                tool="Copilot in Word"
                prompt="Format this SOP with: numbered headings (1.0, 1.1, 1.2 style), a header with SOP number and revision, WARNING boxes in red, CAUTION boxes in yellow, and a footer with page numbers. Make all parameter values bold."
              />
            </LabStep>
          </>
        )}

        {activeSOPTab === 'claude' && (
          <>
            <LabStep step={1} title="Open Claude and Start a New Chat" tool="Claude" duration="1 min">
              <p>Navigate to <strong>claude.ai</strong>. Start a new conversation. For SOP generation, Claude Sonnet provides the best balance of speed and quality.</p>
            </LabStep>

            <LabStep step={2} title="Generate SOP with Multi-Step Refinement" tool="Claude" duration="5 min">
              <p>Claude excels at iterative document building. Start with the structure, then refine:</p>
              <CopyablePrompt
                title="Step 1: Generate SOP Structure"
                tool="Claude"
                prompt={`You are a manufacturing process engineer at Bajaj Auto's Pune plant, responsible for creating SOPs for the press shop. You have 15 years of experience with mechanical and hydraulic press operations.

Create a comprehensive Standard Operating Procedure for "200-Ton Mechanical Press Startup" used for stamping Pulsar fuel tank halves (Part No. PLSR-FT-001).

Requirements:
- Follow ISO 9001:2015 document control standards
- Include all 10 standard SOP sections (Header through Revision History)
- Safety content must align with OSHA press safety standards and IS 11135
- Include specific tonnage, SPM (strokes per minute), and shut height parameters
- Write for operators with minimum 1 year press shop experience
- Use WARNING for life-safety risks and CAUTION for equipment/quality risks

Produce the complete SOP document with professional formatting. Make it production-ready.`}
              />
            </LabStep>

            <LabStep step={3} title="Iterate on Specific Sections" tool="Claude" duration="5 min">
              <p>Now refine the output by asking Claude to improve specific areas:</p>
              <CopyablePrompt
                title="Step 2: Enhance with Bajaj-Specific Details"
                tool="Claude"
                prompt={`Improve the SOP with these Bajaj-specific details:

1. Add a Pre-Startup Checklist as a checkbox table with 12 items:
   - Die condition (visual check for cracks, wear marks)
   - Lubrication level (minimum 75% on auto-lube tank)
   - Air pressure (6.0 +/- 0.2 bar)
   - Hydraulic pressure (180 +/- 5 bar)
   - Guard interlock test (all 4 light curtains)
   - Counterbalance pressure check
   - Slide adjustment verification
   - Bolster plate cleanliness
   - Scrap chute clearance
   - First-off sample availability
   - Shift handover notes reviewed
   - Production order confirmed in SAP

2. Add a Process Parameter Table:
   - Tonnage: 180T (operating) / 200T (max)
   - SPM: 12 strokes/min (Pulsar FT)
   - Shut height: 450mm +/- 0.5mm
   - Feed length: 1200mm
   - Cushion pressure: 45 bar

3. Add a shift-wise documentation requirement section.`}
              />
              <CopyablePrompt
                title="Step 3: Generate as Downloadable Artifact"
                tool="Claude"
                prompt="Now format the complete SOP as a clean, professional document that I can copy into Word. Use markdown formatting with clear section numbers, tables, and callout boxes. Add a document control footer: 'Controlled Document | Bajaj Auto Ltd | Pune Plant Press Shop | Unauthorized copies are uncontrolled.'"
              />
            </LabStep>

            <LabStep step={4} title="Review Claude's Artifact Output" tool="Claude" duration="3 min">
              <p>Claude will generate the SOP as an Artifact -- a standalone document panel on the right side of the screen. You can:</p>
              <ul style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
                <li><strong>Copy</strong> the entire document to paste into Word</li>
                <li><strong>Download</strong> as a text file</li>
                <li><strong>Iterate</strong> by asking Claude to modify specific sections</li>
                <li><strong>Version</strong> by asking Claude to create Rev 2.0 with changes</li>
              </ul>
            </LabStep>
          </>
        )}
      </div>

      {/* Comparison Card */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Copilot vs Claude for SOP Generation</div>

        <div style={styles.comparisonGrid}>
          <div>
            <div style={styles.toolHeader('#0078d4')}>Copilot in Word</div>
            <div style={styles.toolBody}>
              <strong>Strengths:</strong>
              <ul style={{ margin: '8px 0', paddingLeft: 18, lineHeight: 2 }}>
                <li>Generates directly inside your Word document</li>
                <li>Can rewrite/adjust selected text in-place</li>
                <li>Uses your existing Word templates and styles</li>
                <li>Seamless integration with your document workflow</li>
              </ul>
              <strong>Limitations:</strong>
              <ul style={{ margin: '8px 0', paddingLeft: 18, lineHeight: 2 }}>
                <li>Shorter outputs -- may need multiple prompts for long SOPs</li>
                <li>Less detailed technical content generation</li>
                <li>Cannot iterate as deeply on complex structures</li>
              </ul>
            </div>
          </div>
          <div>
            <div style={styles.toolHeader('#d97706')}>Claude</div>
            <div style={styles.toolBody}>
              <strong>Strengths:</strong>
              <ul style={{ margin: '8px 0', paddingLeft: 18, lineHeight: 2 }}>
                <li>Generates complete, long-form documents in one shot</li>
                <li>Excellent at following complex formatting instructions</li>
                <li>Artifact output can be easily exported</li>
                <li>Multi-turn refinement produces high-quality results</li>
              </ul>
              <strong>Limitations:</strong>
              <ul style={{ margin: '8px 0', paddingLeft: 18, lineHeight: 2 }}>
                <li>Output needs to be copied/pasted into Word</li>
                <li>Cannot directly use your Word templates</li>
                <li>Separate window -- not integrated in document editor</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '14px 18px', fontSize: 13, color: '#166534' }}>
          <strong>Best Practice:</strong> Use Claude to generate the comprehensive first draft (it handles long, structured content better),
          then import into Word and use Copilot for in-document editing, formatting adjustments, and final polish.
        </div>
      </div>

      {/* Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Create Your Own Department SOP"
          duration="25 minutes"
          tools={['copilot-web', 'claude-chat']}
          difficulty="Intermediate"
        >
          <AssignmentBrief
            title="SOP Creation Exercise"
            objective="Generate a production-ready SOP for a process in your own department using the RCCET framework and AI tools."
            deliverables={[
              'Complete SOP document with all 10 standard sections',
              'SOP should be specific to your actual work area',
              'Include at least 3 safety precautions specific to the process',
              'Include a troubleshooting table with 5+ entries',
            ]}
            criteria={[
              'SOP follows Bajaj document control standards',
              'All sections are complete and technically accurate',
              'Safety content is appropriate for the hazards involved',
              'Could be used by a trained operator without additional explanation',
            ]}
            duration="25 min"
          />
          <div style={{ marginTop: 16 }}>
            <Timer minutes={25} />
          </div>
        </ExerciseCard>
      </div>
    </>
  );

  // ----------- SUB-MODULE 2.2: Training Content -----------
  const renderTrainingContent = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>AI-Powered Training Content Creation</div>
        <div style={styles.cardSubtitle}>
          Create professional training decks, handouts, and visual aids using Copilot in PowerPoint and Claude
        </div>

        <div style={styles.paragraph}>
          Training content creation is one of the highest-ROI applications of GenAI for manufacturing teams.
          A training deck that would take 2-3 days to create manually can be outlined and drafted in under an hour.
          Your expertise shifts from "creating slides" to "curating and validating content."
        </div>

        <div style={styles.grid2}>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>Copilot in PowerPoint</div>
            <div style={styles.infoBoxText}>
              <strong>Best for:</strong> Quick slide decks with visual layouts<br /><br />
              <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.8 }}>
                <li>Generates slides with layouts, images, and speaker notes</li>
                <li>Can create presentations from Word documents</li>
                <li>Adds design themes automatically</li>
                <li>Edits existing slides (rewrite, add content)</li>
              </ul>
            </div>
          </div>
          <div style={styles.infoBox('purple')}>
            <div style={styles.infoBoxTitle('purple')}>Claude for Content Outlines</div>
            <div style={styles.infoBoxText}>
              <strong>Best for:</strong> Comprehensive content planning<br /><br />
              <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.8 }}>
                <li>Generates detailed slide-by-slide outlines</li>
                <li>Creates speaker notes and talking points</li>
                <li>Designs quiz questions and assessments</li>
                <li>Produces handout materials and checklists</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Lab: PowerPoint with Copilot */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Create a Safety Induction Deck with Copilot</div>

        <LabStep step={1} title="Open PowerPoint and Activate Copilot" tool="Copilot in PowerPoint" duration="2 min">
          <p>Open PowerPoint. Create a new blank presentation. Click the <strong>Copilot</strong> button in the Home ribbon.</p>
          <p>Select "Create a presentation about..." to get started.</p>
        </LabStep>

        <LabStep step={2} title="Generate Initial Deck" tool="Copilot in PowerPoint" duration="5 min">
          <CopyablePrompt
            title="Training Deck Generation"
            tool="Copilot in PowerPoint"
            prompt={`Create a 12-slide training presentation: "Press Shop Safety Induction" for Bajaj Auto Pune plant.

Slides should cover:
1. Title slide: "Press Shop Safety Induction Training" - Bajaj Auto, Pune Plant
2. Objectives: What operators will learn today
3. Press Shop Hazards Overview: Mechanical, electrical, hydraulic, noise, ergonomic
4. Required PPE: Safety glasses, steel-toe boots, ear protection, cut-resistant gloves, hard hat
5. Machine Guarding: Light curtains, physical guards, interlock switches -- NEVER bypass
6. Lockout/Tagout (LOTO): 6-step procedure with visual
7. Emergency Stop Procedures: Location of E-stops, when to use them
8. Material Handling Safety: Coil handling, die handling, forklift zones
9. First Aid & Emergency: First aid kit locations, assembly point, emergency numbers
10. Housekeeping: 5S in the press shop, clean walkways, proper storage
11. Reporting: How to report incidents, near-misses, unsafe conditions
12. Quiz: 5 questions to test understanding

Use professional, clean design. Include speaker notes for each slide.`}
          />
        </LabStep>

        <LabStep step={3} title="Enhance Individual Slides" tool="Copilot in PowerPoint" duration="5 min">
          <p>Click on specific slides and use Copilot to enhance them:</p>
          <CopyablePrompt
            title="Enhance LOTO Slide"
            tool="Copilot in PowerPoint"
            prompt="Add more detail to this LOTO slide. Include the 6 steps: Prepare, Notify, Shutdown, Isolate, Apply Lock/Tag, Verify. Add a warning box that says 'Violation of LOTO procedures may result in immediate termination.'"
          />
          <CopyablePrompt
            title="Add Visual to PPE Slide"
            tool="Copilot in PowerPoint"
            prompt="Redesign this PPE slide with icons or images for each PPE item. Create a grid layout showing: Item | When Required | Standard/Specification. Make it visually engaging for operators."
          />
        </LabStep>

        <LabStep step={4} title="Generate Speaker Notes" tool="Copilot in PowerPoint" duration="3 min">
          <CopyablePrompt
            title="Add Speaker Notes"
            tool="Copilot in PowerPoint"
            prompt="Add detailed speaker notes to all slides. For each slide, include: key talking points (3-4 bullets), a real-world example or incident reference, and transition text to the next slide. Notes should be conversational but professional."
          />
        </LabStep>
      </div>

      {/* Content Outline with Claude */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Generate Content Outline with Claude</div>
        <div style={styles.cardSubtitle}>Use Claude for detailed content planning before building slides</div>

        <LabStep step={1} title="Generate Comprehensive Outline" tool="Claude" duration="5 min">
          <CopyablePrompt
            title="Training Content Outline"
            tool="Claude"
            prompt={`You are a training manager at Bajaj Auto's Pune plant. Create a comprehensive training content outline for "Safety Induction Training" for new press shop operators.

For each of the 10 slides, provide:
1. Slide Title
2. Key Visual/Layout Description (what the slide should look like)
3. Main Content Points (3-5 bullets)
4. Speaker Notes (what the trainer should say, 4-5 sentences)
5. Interaction Point (how to engage the audience)
6. Assessment Question (one quiz question related to this slide content)

The training should:
- Be suitable for operators with ITI/Diploma background
- Use simple language (avoid complex English)
- Include Hindi terms where commonly used on the shop floor
- Reference real Bajaj press shop equipment and areas
- Total training duration: 90 minutes including Q&A

Also create:
- A pre-training assessment (5 questions)
- A post-training assessment (10 questions)
- A training feedback form outline
- Trainer checklist for preparation`}
          />
        </LabStep>

        <LabStep step={2} title="Generate Supplementary Materials" tool="Claude" duration="5 min">
          <CopyablePrompt
            title="Create Handout Materials"
            tool="Claude"
            prompt={`Based on the Safety Induction Training outline, create these supplementary materials:

1. Quick Reference Card (pocket-sized):
   - Emergency numbers
   - E-stop locations
   - First aid kit locations
   - Assembly point
   - Key safety rules (top 10)

2. Safety Observation Checklist:
   - 20 items an operator should check daily
   - Grouped by: PPE, Machine, Workspace, Emergency Equipment
   - Checkbox format with Pass/Fail/NA

3. Near-Miss Reporting Template:
   - Date, Time, Location, Department
   - Description of near-miss
   - Root cause (dropdown options)
   - Suggested corrective action
   - Reported by, Supervisor acknowledgment

Format each as a standalone document ready to print.`}
          />
        </LabStep>
      </div>

      {/* Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Create a 10-Slide Training Deck for New Operators"
          duration="20 minutes"
          tools={['copilot-web', 'claude-chat']}
          difficulty="Intermediate"
        >
          <AssignmentBrief
            title="Training Deck Exercise"
            objective="Create a 10-slide training deck outline for new operators in your department. Use Claude for the content outline, then optionally build it in PowerPoint with Copilot."
            deliverables={[
              'Complete 10-slide outline with content, speaker notes, and visuals description',
              'At least 5 quiz/assessment questions',
              'One supplementary handout (quick reference card or checklist)',
            ]}
            criteria={[
              'Content is technically accurate for your department',
              'Language is appropriate for operator audience (simple, clear)',
              'Includes safety content relevant to the process',
              'Interactive elements are included (questions, activities)',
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

  // ----------- SUB-MODULE 2.3: Document Review -----------
  const renderDocReview = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>AI-Powered Document Review & Improvement</div>
        <div style={styles.cardSubtitle}>
          Use AI to review existing documents for completeness, clarity, compliance, and consistency
        </div>

        <div style={styles.paragraph}>
          Every plant has a library of existing SOPs, work instructions, and procedures that need periodic review.
          AI can act as a "first pass reviewer" -- identifying gaps, inconsistencies, and improvement opportunities
          that would take a human reviewer hours to find.
        </div>

        <div style={styles.grid3}>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>Completeness Review</div>
            <div style={styles.infoBoxText}>
              Does the document cover all required sections? Are there missing steps, safety warnings, or quality checkpoints?
            </div>
          </div>
          <div style={styles.infoBox('green')}>
            <div style={styles.infoBoxTitle('green')}>Clarity Review</div>
            <div style={styles.infoBoxText}>
              Is the language clear for the target audience? Are instructions unambiguous? Can an operator follow them without guessing?
            </div>
          </div>
          <div style={styles.infoBox('amber')}>
            <div style={styles.infoBoxTitle('amber')}>Compliance Review</div>
            <div style={styles.infoBoxText}>
              Does the document align with ISO 9001, IATF 16949, OSHA, or Bajaj internal standards? Are required elements present?
            </div>
          </div>
        </div>
      </div>

      {/* Review Prompts */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Document Review Prompts</div>
        <div style={styles.cardSubtitle}>Copy these prompts and use them with your existing documents</div>

        <div style={styles.sectionHeading}>Completeness Review</div>
        <CopyablePrompt
          title="Completeness Check"
          tool="Claude"
          prompt={`You are a quality systems auditor at Bajaj Auto, experienced in ISO 9001:2015 and IATF 16949 documentation requirements.

Review the following work instruction/SOP document for COMPLETENESS. Check for:

1. Document control elements:
   - Document number, revision, date
   - Author and approver names
   - Scope and applicability statement
   - Distribution list or access control

2. Content completeness:
   - Purpose clearly stated
   - All process steps included (no gaps in sequence)
   - Input and output for each step defined
   - Decision points with clear criteria
   - Safety precautions for hazardous steps
   - Quality checkpoints with acceptance criteria
   - Responsible roles identified for each step
   - Tools and equipment listed

3. Supporting elements:
   - Troubleshooting guide
   - Reference documents list
   - Definitions/abbreviations
   - Revision history
   - Related forms/records

Provide output as:
- Compliance Score: X/100
- Missing Elements (Critical): [list]
- Missing Elements (Minor): [list]
- Recommendations for improvement: [list]

[PASTE YOUR DOCUMENT BELOW]`}
        />

        <div style={styles.sectionHeading}>Clarity Review</div>
        <CopyablePrompt
          title="Clarity & Readability Check"
          tool="Claude"
          prompt={`You are a technical writing expert reviewing a manufacturing document for CLARITY and READABILITY.

The target audience is shop floor operators with ITI/Diploma education and 1+ year of manufacturing experience. Many operators are more comfortable in Hindi; the document must be clear in English.

Review the document for:

1. Language Clarity:
   - Are instructions written as clear action verbs? ("Turn the valve" not "The valve should be turned")
   - Are sentences short? (Target: under 20 words per sentence)
   - Is jargon explained when first used?
   - Are measurements specific? ("Tighten to 45 Nm" not "Tighten properly")

2. Structural Clarity:
   - Are steps numbered sequentially?
   - Is the logical flow easy to follow?
   - Are decision points clearly marked? (IF/THEN format)
   - Are warnings and cautions placed BEFORE the hazardous step?

3. Visual Clarity:
   - Would adding diagrams/photos improve understanding?
   - Are tables used where appropriate?
   - Is formatting consistent throughout?

Provide:
- Readability Score: X/100
- Top 5 clarity issues found (with specific examples from the text)
- Rewritten versions of unclear sections
- Suggested locations for visual aids

[PASTE YOUR DOCUMENT BELOW]`}
        />

        <div style={styles.sectionHeading}>Compliance Review</div>
        <CopyablePrompt
          title="Standards Compliance Check"
          tool="Claude"
          prompt={`You are an IATF 16949 lead auditor reviewing a manufacturing document for standards COMPLIANCE.

Check the document against these requirements:

1. IATF 16949 / ISO 9001:2015:
   - Document control requirements (clause 7.5)
   - Operational planning and control (clause 8.1)
   - Control of monitoring and measuring resources (clause 7.1.5)
   - Control of nonconforming outputs (clause 8.7)

2. Safety Standards:
   - Machine-specific safety requirements
   - PPE requirements documented
   - Emergency procedures referenced
   - LOTO procedures where applicable

3. Bajaj Internal Standards:
   - SOP numbering convention followed
   - Revision control format correct
   - Approval hierarchy complete
   - Training requirements specified

Provide:
- Compliance Status: Compliant / Minor NC / Major NC
- Non-conformances found: [list with clause reference]
- Observations (improvement opportunities): [list]
- Corrective action recommendations: [list]

[PASTE YOUR DOCUMENT BELOW]`}
        />
      </div>

      {/* Lab: Review a Document */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab: Review and Improve a Work Instruction</div>

        <LabStep step={1} title="Select an Existing Document" tool="Any" duration="2 min">
          <p>Choose one of the following options:</p>
          <ul style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
            <li>A real SOP or work instruction from your department</li>
            <li>A document you know needs updating</li>
            <li>The SOP you created in Sub-module 2.1 (to self-review)</li>
          </ul>
        </LabStep>

        <LabStep step={2} title="Run the Completeness Review" tool="Claude" duration="5 min">
          <p>Paste your document into Claude along with the Completeness Check prompt above. Review the findings.</p>
          <p><strong>Key questions to ask yourself:</strong></p>
          <ul style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
            <li>Do you agree with the AI's assessment?</li>
            <li>Are the "missing elements" actually missing, or just formatted differently?</li>
            <li>Which critical gaps need immediate attention?</li>
          </ul>
        </LabStep>

        <LabStep step={3} title="Run the Clarity Review" tool="Claude" duration="5 min">
          <p>Use the Clarity Check prompt. Pay special attention to:</p>
          <ul style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
            <li>Passive voice converted to active voice</li>
            <li>Vague instructions made specific</li>
            <li>Suggested locations for visual aids</li>
          </ul>
        </LabStep>

        <LabStep step={4} title="Implement Improvements" tool="Copilot in Word" duration="8 min">
          <p>Use Copilot in Word or Claude to implement the improvements identified:</p>
          <CopyablePrompt
            title="Implement Document Improvements"
            tool="Claude"
            prompt={`Based on the review findings, rewrite and improve the following document. Implement these changes:

1. Add all missing sections identified in the completeness review
2. Rewrite unclear instructions using active voice and specific measurements
3. Add WARNING/CAUTION callouts before hazardous steps
4. Insert quality checkpoint indicators where needed
5. Standardize formatting (numbered steps, consistent tables)
6. Add a troubleshooting section if missing
7. Ensure compliance with ISO 9001:2015 clause 7.5 requirements

Output the complete, improved document ready for review and approval.

[PASTE YOUR ORIGINAL DOCUMENT AND REVIEW FINDINGS BELOW]`}
          />
        </LabStep>
      </div>

      {/* Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Document Review & Improvement Challenge"
          duration="25 minutes"
          tools={['claude-chat', 'copilot-web']}
          difficulty="Intermediate"
        >
          <AssignmentBrief
            title="Document Improvement Exercise"
            objective="Take an existing document from your department, run all three AI reviews (completeness, clarity, compliance), and produce an improved version."
            deliverables={[
              'Original document (or excerpt)',
              'AI review output for all 3 review types',
              'List of top 5 improvements identified',
              'Improved version of the document incorporating AI recommendations',
            ]}
            criteria={[
              'All 3 review types were performed',
              'AI recommendations were critically evaluated (not blindly accepted)',
              'Improved document addresses at least 3 critical findings',
              'Final document is measurably better than the original',
            ]}
            duration="25 min"
          />
          <div style={{ marginTop: 16 }}>
            <Timer minutes={25} />
          </div>

          <div style={{ ...styles.tipBox, marginTop: 16 }}>
            <strong>Important:</strong> AI is a powerful review assistant, but it is NOT a substitute for
            subject matter expert (SME) review. Always have a domain expert validate AI-suggested changes,
            especially for safety-critical content. The AI may miss plant-specific requirements or suggest
            changes that are technically incorrect for your specific equipment.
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
          <div style={styles.moduleLabel}>Module 02</div>
          <div style={styles.moduleTitle}>AI-Powered Documentation</div>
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
            <li>Generate SOPs in minutes</li>
            <li>Create training decks</li>
            <li>Review documents with AI</li>
            <li>Improve existing docs</li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {activeSub === '2.1' && renderSOPGeneration()}
          {activeSub === '2.2' && renderTrainingContent()}
          {activeSub === '2.3' && renderDocReview()}
        </div>
      </main>
    </div>
  );
}
