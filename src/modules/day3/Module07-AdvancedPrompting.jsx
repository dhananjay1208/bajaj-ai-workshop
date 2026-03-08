import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '7.1', title: 'Chain-of-Thought & Reasoning' },
  { id: '7.2', title: 'RAG with Claude Projects' },
  { id: '7.3', title: 'Multi-Turn Complex Tasks' },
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

const comparisonGrid = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 20,
  marginBottom: 24,
};

const listItem = {
  color: '#cbd5e1',
  fontSize: 14,
  lineHeight: 1.8,
  marginBottom: 4,
};

export default function Module07AdvancedPrompting() {
  const [activeSection, setActiveSection] = useState('7.1');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <nav style={sidebarStyle}>
        <div style={sidebarTitle}>Module 7</div>
        <div style={{ padding: '0 24px', marginBottom: 24 }}>
          <h3 style={{ color: '#ffffff', fontSize: 16, fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
            Advanced Prompting Techniques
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
            <ToolBadge toolId="claude-code" size="sm" />
            <ToolBadge toolId="copilot" size="sm" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={mainArea}>
        {/* ===== 7.1 Chain-of-Thought & Reasoning ===== */}
        {activeSection === '7.1' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>7.1</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>2 Hours Total</div>
            <h1 style={sectionHeader}>Chain-of-Thought & Reasoning</h1>
            <p style={paragraph}>
              Chain-of-Thought (CoT) prompting is one of the most powerful techniques for getting
              accurate, reliable answers from AI models. Instead of asking for a direct answer,
              you instruct the model to reason through the problem step by step, dramatically
              improving accuracy on complex manufacturing calculations and analyses.
            </p>

            <div style={tipBox}>
              <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0', fontSize: 15 }}>Why CoT Works</h4>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: 14, lineHeight: 1.7 }}>
                When you say "Think step by step," the model allocates more computational effort to
                each reasoning stage. This mirrors how experienced engineers approach complex problems:
                break them down, solve each part, and synthesize the result. Research shows CoT can
                improve accuracy by 20-40% on multi-step problems.
              </p>
            </div>

            <h2 style={subHeader}>Manufacturing Example: Standard vs. CoT</h2>
            <p style={paragraph}>
              Consider the challenge of calculating the optimal batch size for a press shop operation.
              This involves multiple interacting variables: setup time, demand variability, storage
              costs, machine capacity, and defect rates. A standard prompt yields a quick answer but
              may miss critical trade-offs. A CoT prompt forces the model to reason through each
              factor systematically.
            </p>

            <div style={comparisonGrid}>
              <div style={{ ...card, borderColor: '#ef4444' }}>
                <h4 style={{ color: '#f87171', margin: '0 0 12px 0' }}>Standard Prompt (One-Shot)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                  Gives a direct answer without showing reasoning. May miss important factors or
                  make incorrect assumptions about constraints. Harder to verify or debug.
                </p>
              </div>
              <div style={{ ...card, borderColor: '#22c55e' }}>
                <h4 style={{ color: '#4ade80', margin: '0 0 12px 0' }}>CoT Prompt (Step-by-Step)</h4>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                  Shows each reasoning step, considers trade-offs, validates assumptions, and arrives
                  at a well-justified conclusion. Easy to verify and adjust individual steps.
                </p>
              </div>
            </div>

            <CopyablePrompt
              title="Standard Prompt (Weak)"
              tool="Claude"
              prompt={`What is the optimal batch size for our fuel tank press line?

Our data:
- Setup time: 45 minutes per changeover
- Demand: 850 units/day average, ±15% variability
- Storage cost: ₹12 per unit per day
- Press capacity: 120 units/hour
- Defect rate: 2.3%`}
            />

            <CopyablePrompt
              title="Chain-of-Thought Prompt (Strong)"
              tool="Claude"
              prompt={`I need to calculate the optimal batch size for our fuel tank press line. Think step by step through each factor.

Our data:
- Setup time: 45 minutes per changeover
- Demand: 850 units/day average, ±15% variability (so 723-978 units/day)
- Storage cost: ₹12 per unit per day
- Press capacity: 120 units/hour (actual, accounting for micro-stops)
- Defect rate: 2.3%
- Working hours: 2 shifts × 8 hours = 16 hours/day
- Available press time after maintenance: 14.5 hours/day

Step through this analysis:
1. First, calculate effective production capacity per day
2. Calculate how many changeovers are feasible per day
3. Apply the Economic Batch Quantity (EBQ) formula
4. Adjust for demand variability — we need safety stock consideration
5. Factor in the defect rate — we need to over-produce to meet net demand
6. Consider storage cost trade-off with larger vs smaller batches
7. Give me the recommended batch size with sensitivity analysis

Show all calculations and state any assumptions clearly.`}
            />

            <h2 style={subHeader}>Prompting Strategy Comparison</h2>
            <div style={card}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #334155' }}>
                    <th style={{ color: '#e2e8f0', textAlign: 'left', padding: '10px 12px' }}>Strategy</th>
                    <th style={{ color: '#e2e8f0', textAlign: 'left', padding: '10px 12px' }}>When to Use</th>
                    <th style={{ color: '#e2e8f0', textAlign: 'left', padding: '10px 12px' }}>Manufacturing Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ color: '#60a5fa', padding: '10px 12px', fontWeight: 600 }}>Zero-Shot</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>Simple, well-defined tasks</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>"Convert this measurement from mm to inches"</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ color: '#a78bfa', padding: '10px 12px', fontWeight: 600 }}>Few-Shot</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>Pattern recognition, formatting</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>"Classify these defects like these examples: ..."</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ color: '#4ade80', padding: '10px 12px', fontWeight: 600 }}>Chain-of-Thought</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>Multi-step calculations, analysis</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>"Calculate OEE step by step considering..."</td>
                  </tr>
                  <tr>
                    <td style={{ color: '#f59e0b', padding: '10px 12px', fontWeight: 600 }}>Tree-of-Thought</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>Complex decisions with trade-offs</td>
                    <td style={{ color: '#94a3b8', padding: '10px 12px' }}>"Evaluate 3 approaches to reduce cycle time, then pick best"</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CopyablePrompt
              title="Few-Shot Prompt Example"
              tool="Claude"
              prompt={`Classify these press shop defects into categories. Here are examples:

Example 1: "Crack along weld seam, 12mm length" → Category: Structural / Severity: Critical
Example 2: "Surface scratch 3mm, non-functional area" → Category: Cosmetic / Severity: Minor
Example 3: "Hole misalignment 0.8mm from spec" → Category: Dimensional / Severity: Major

Now classify these new defects:
1. "Dent on mounting surface, 2mm depth"
2. "Burr on cut edge, 1.5mm protrusion"
3. "Wall thickness 0.3mm below minimum spec"
4. "Paint bubble on exterior panel, 5mm diameter"
5. "Threading cross-cut on bolt hole"`}
            />

            <CopyablePrompt
              title="Tree-of-Thought Prompt"
              tool="Claude"
              prompt={`We need to reduce our press shop cycle time by 15%. I want you to explore three different approaches, evaluate each independently, then recommend the best path.

Current state: 45-second cycle time, target 38 seconds.
Press: 400-ton hydraulic, 12 years old.
Product: Fuel tank halves, 1.2mm steel.

Approach A: Process Parameter Optimization
- Evaluate: speed, pressure, dwell time adjustments
- Consider: quality risks, tool wear implications

Approach B: Tooling Redesign
- Evaluate: progressive die vs. transfer die modifications
- Consider: investment cost, lead time, ROI

Approach C: Material Change
- Evaluate: higher formability steel grades
- Consider: cost difference, supplier availability, qualification time

For each approach:
1. Estimate the cycle time reduction achievable
2. List top 3 risks
3. Estimate cost and timeline
4. Rate feasibility (1-5)

Then compare all three and recommend a strategy (could be a combination).`}
            />

            <h2 style={subHeader}>Lab: Standard vs. CoT Comparison</h2>
            <LabStep step={1} title="Try the Standard Prompt" tool="Claude" duration="5 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Open Claude and paste the standard batch size prompt (above). Note the response: Does it
                show reasoning? Does it consider all variables? How confident are you in the answer?
              </p>
              <p style={{ color: '#94a3b8', fontSize: 13, marginTop: 8 }}>
                Observation points: Length of response, number of factors considered, presence of assumptions.
              </p>
            </LabStep>

            <LabStep step={2} title="Try the CoT Prompt" tool="Claude" duration="5 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Now paste the Chain-of-Thought version. Compare: How does the reasoning differ?
                Are the calculations visible? Can you verify each step? Does the final answer
                differ from the standard prompt?
              </p>
            </LabStep>

            <LabStep step={3} title="Analyze the Differences" tool="Claude" duration="5 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Create a comparison table of both responses. Document: Which answer would you trust
                more for a production decision? Why? Where did the standard prompt make shortcuts?
              </p>
            </LabStep>

            <h2 style={subHeader}>Claude Code Demo: AI-Assisted Data Script</h2>
            <div style={card}>
              <p style={paragraph}>
                Claude Code is an AI-powered command-line tool that can write, debug, and refactor
                code through natural language conversation. For manufacturing engineers, it can
                generate data analysis scripts without needing to be a programmer.
              </p>
            </div>

            <CopyablePrompt
              title="Claude Code: Data Preprocessing Script"
              tool="Claude Code"
              prompt={`Write a Python script that:
1. Reads a CSV file called "press_production_data.csv" with columns: timestamp, press_id, cycle_time, tonnage, temperature, part_number
2. Cleans the data: remove rows with null values, flag outliers (cycle_time > mean + 3*std)
3. Calculate hourly averages for each press
4. Generate a summary report showing: total parts, average cycle time, OEE estimate, top 5 longest cycle times
5. Save cleaned data to "press_data_cleaned.csv"

Use pandas. Add clear comments explaining each step. Include error handling for missing files.`}
            />

            <ExerciseCard
              title="Practice: Apply Prompting Strategies"
              duration="15 min"
              tools={['claude']}
              difficulty="Intermediate"
            >
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Choose a real problem from your work and create three versions of the prompt:
              </p>
              <ol style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>A zero-shot version (simple, direct question)</li>
                <li>A few-shot version (with 2-3 examples of the expected output)</li>
                <li>A CoT version (with explicit step-by-step reasoning instructions)</li>
              </ol>
              <p style={{ color: '#94a3b8', fontSize: 13, marginTop: 12 }}>
                Test all three in Claude and document which gave the best result for your specific problem.
              </p>
            </ExerciseCard>
          </div>
        )}

        {/* ===== 7.2 RAG with Claude Projects ===== */}
        {activeSection === '7.2' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>7.2</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>RAG with Claude Projects</h1>
            <p style={paragraph}>
              Retrieval Augmented Generation (RAG) is a technique that enhances AI responses by
              grounding them in your specific documents and data. Instead of relying solely on the
              model's training data, RAG lets you provide context from your own manuals, SOPs,
              specifications, and reports, so the AI can give answers specific to your operations.
            </p>

            <h2 style={subHeader}>What is RAG? A Simple Explanation</h2>
            <div style={card}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                <div style={{ textAlign: 'center', padding: 16 }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>1. Upload</div>
                  <p style={{ color: '#94a3b8', fontSize: 13 }}>
                    You provide documents (manuals, specs, SOPs) as context to the AI model
                  </p>
                </div>
                <div style={{ textAlign: 'center', padding: 16 }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>2. Retrieve</div>
                  <p style={{ color: '#94a3b8', fontSize: 13 }}>
                    When you ask a question, the system finds the most relevant sections from your documents
                  </p>
                </div>
                <div style={{ textAlign: 'center', padding: 16 }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>3. Generate</div>
                  <p style={{ color: '#94a3b8', fontSize: 13 }}>
                    The AI generates an answer grounded in your specific documents, not generic knowledge
                  </p>
                </div>
              </div>
            </div>

            <div style={tipBox}>
              <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0', fontSize: 15 }}>
                Why RAG Matters for Manufacturing
              </h4>
              <ul style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, margin: 0, paddingLeft: 20 }}>
                <li>Generic AI does not know your specific press machine model's torque settings</li>
                <li>RAG lets you query against YOUR maintenance manuals for accurate procedures</li>
                <li>Reduces hallucination because answers are anchored to real documents</li>
                <li>Your proprietary knowledge stays within your project (not used for training)</li>
              </ul>
            </div>

            <h2 style={subHeader}>Claude Projects: Your Knowledge Base</h2>
            <p style={paragraph}>
              Claude Projects is Anthropic's implementation of RAG. You create a Project, upload
              documents to it, and then any conversation within that project has access to all
              uploaded content. Think of it as giving Claude a reference library specific to your work.
            </p>

            <div style={card}>
              <h4 style={{ color: '#e2e8f0', marginTop: 0, marginBottom: 16 }}>Setting Up a Claude Project</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { step: 1, text: 'Go to claude.ai and click "Projects" in the left sidebar' },
                  { step: 2, text: 'Click "Create Project" and name it (e.g., "Press Machine Knowledge Base")' },
                  { step: 3, text: 'Upload documents: PDFs, text files, images of spec sheets' },
                  { step: 4, text: 'Add custom instructions that define how the AI should use these documents' },
                  { step: 5, text: 'Start a conversation within the project — Claude now has access to all uploads' },
                ].map(({ step, text }) => (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{
                      width: 28, height: 28, borderRadius: '50%', background: '#3b82f6',
                      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 13, fontWeight: 700, flexShrink: 0,
                    }}>{step}</span>
                    <span style={{ color: '#cbd5e1', fontSize: 14 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <h2 style={subHeader}>Lab: Create a Press Machine Knowledge Base</h2>
            <LabStep step={1} title="Create a New Claude Project" tool="Claude Projects" duration="3 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Navigate to claude.ai, go to Projects, and create a new project called
                "Press Machine Reference." Set the project instructions to define Claude's role
                as a technical expert for your specific machinery.
              </p>
              <CopyablePrompt
                title="Project Custom Instructions"
                tool="Claude Projects"
                prompt={`You are a technical expert assistant for Bajaj Auto's press shop operations. You have access to our machine manuals, maintenance procedures, and technical specifications.

When answering questions:
1. Always reference the specific document and section you're drawing from
2. If the information isn't in the uploaded documents, clearly state that
3. Use manufacturing terminology appropriate for our team
4. Highlight any safety warnings from the manuals
5. When suggesting procedures, follow our standard SOP format`}
              />
            </LabStep>

            <LabStep step={2} title="Upload Reference Documents" tool="Claude Projects" duration="3 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Upload the workshop sample documents (provided in the training materials folder):
              </p>
              <ul style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Press Machine Manual (sample PDF)</li>
                <li>Maintenance Schedule Template</li>
                <li>Quality Inspection Checklist</li>
                <li>Safety Procedures Document</li>
              </ul>
              <p style={{ color: '#f59e0b', fontSize: 13, marginTop: 8 }}>
                Note: For this lab, use the sample documents provided. In practice, you would upload
                your actual plant documentation.
              </p>
            </LabStep>

            <LabStep step={3} title="Query Your Knowledge Base" tool="Claude Projects" duration="5 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Start a conversation in your project and try these queries:
              </p>
              <CopyablePrompt
                title="Query 1: Troubleshooting"
                tool="Claude Projects"
                prompt={`Our 400-ton hydraulic press is showing intermittent pressure drops during the forming stroke. The pressure gauge reads 280 bar instead of the specified 350 bar.

Based on the machine manual:
1. What are the possible causes listed in the troubleshooting section?
2. What is the recommended diagnostic procedure?
3. Are there any safety precautions we need to follow before inspection?`}
              />
              <CopyablePrompt
                title="Query 2: Maintenance Procedure"
                tool="Claude Projects"
                prompt={`We need to perform the 5000-hour maintenance on Press #3. Based on the uploaded maintenance schedule:
1. What tasks are required at this interval?
2. What spare parts should we have ready?
3. Estimated downtime for this maintenance?
4. Any special tools required?`}
              />
            </LabStep>

            <ExerciseCard
              title="Build Your Department's Knowledge Base"
              duration="15 min"
              tools={['claude']}
              difficulty="Intermediate"
            >
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Plan a Claude Project for your specific department. Document:
              </p>
              <ol style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Which 5-10 documents would you upload first? (SOPs, manuals, checklists)</li>
                <li>What custom instructions would you set for the project?</li>
                <li>Write 5 sample queries that would be most valuable for your team</li>
                <li>How would you organize multiple projects for different use cases?</li>
              </ol>
            </ExerciseCard>

            <div style={warningBox}>
              <h4 style={{ color: '#f59e0b', margin: '0 0 8px 0' }}>Data Sensitivity Reminder</h4>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: 14, lineHeight: 1.6 }}>
                Before uploading documents to Claude Projects, ensure they do not contain classified
                trade secrets or personally identifiable information (PII). Consult your IT security
                team about approved document categories for AI tool usage. Claude Projects data is
                not used for model training, but always follow your organization's data governance policies.
              </p>
            </div>
          </div>
        )}

        {/* ===== 7.3 Multi-Turn Complex Tasks ===== */}
        {activeSection === '7.3' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>7.3</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>Multi-Turn Complex Tasks</h1>
            <p style={paragraph}>
              Real manufacturing problems rarely fit into a single prompt. Multi-turn conversations
              allow you to progressively build context, refine analysis, and dive deeper into
              complex problems. Mastering multi-turn techniques transforms AI from a Q&A tool into
              a collaborative analysis partner.
            </p>

            <h2 style={subHeader}>Multi-Turn Conversation Strategies</h2>
            <div style={card}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Funnel Approach</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                    Start broad, then narrow down. Begin with overview analysis, then drill into
                    specific areas that need attention. Like a quality audit: plant level to line
                    level to station level.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#a78bfa', margin: '0 0 8px 0' }}>Layer Approach</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                    Add complexity in layers. Start with basic data, then add constraints, then add
                    business context, then request recommendations. Each turn adds a new dimension.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#4ade80', margin: '0 0 8px 0' }}>Challenge Approach</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                    Ask the AI to critique its own analysis. "What assumptions did you make?
                    What could go wrong? What data am I missing?" Forces deeper thinking.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8 }}>
                  <h4 style={{ color: '#f59e0b', margin: '0 0 8px 0' }}>Persona Shift Approach</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                    Ask the AI to analyze from different perspectives: "Now as a cost accountant..."
                    "Now as a safety officer..." "Now as the plant manager..." Each view reveals
                    different insights.
                  </p>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Lab: 5-Turn Progressive Analysis</h2>
            <p style={paragraph}>
              Follow this 5-turn conversation sequence to perform a deep analysis of a production
              line problem. Each turn builds on the previous one, progressively deepening the analysis.
            </p>

            <LabStep step={1} title="Turn 1: Set the Scene" tool="Claude" duration="3 min">
              <CopyablePrompt
                title="Turn 1: Context Setting"
                tool="Claude"
                prompt={`I'm a production manager at Bajaj Auto's Waluj plant, press shop division. I need to analyze a recurring quality issue.

Problem: Our fuel tank pressing line (Line 3) has seen a 40% increase in rejection rate over the past 3 weeks. Current rejection rate is 5.8% vs. our standard of 3.5%.

Here's the weekly data:
Week 1: 3.8% rejection (baseline was 3.5%)
Week 2: 4.6% rejection
Week 3: 5.8% rejection

Defect types observed:
- Surface cracks: 45% of rejections
- Dimensional out-of-spec: 30% of rejections
- Surface finish issues: 25% of rejections

Give me an initial assessment. What patterns do you see and what additional data would you need?`}
              />
            </LabStep>

            <LabStep step={2} title="Turn 2: Provide Additional Data" tool="Claude" duration="3 min">
              <CopyablePrompt
                title="Turn 2: Data Enrichment"
                tool="Claude"
                prompt={`Good analysis. Here's the additional data you asked for:

Machine parameters (last 3 weeks):
- Press tonnage: Stable at 380 tons (spec: 350-400)
- Cycle time: Increased from 42s to 46s (operators slowed it to reduce defects)
- Die temperature: Averaging 48°C (spec: 35-45°C) — this is higher than normal

Material data:
- Supplier changed 4 weeks ago (new supplier: SteelCo Ltd)
- Material spec: CR4 grade, 1.2mm thickness
- Incoming inspection: All coils passed dimensional check
- No tensile test data available from new supplier

Maintenance:
- Last preventive maintenance: 6 weeks ago
- Die set age: 85,000 cycles (replacement threshold: 100,000)
- Hydraulic oil last changed: 3 months ago

Now analyze this with the new information. What's your hypothesis for root cause?`}
              />
            </LabStep>

            <LabStep step={3} title="Turn 3: Challenge the Analysis" tool="Claude" duration="3 min">
              <CopyablePrompt
                title="Turn 3: Critical Review"
                tool="Claude"
                prompt={`Now I want you to challenge your own analysis:

1. What assumptions are you making that might be wrong?
2. What are alternative explanations that could fit the data?
3. If your primary hypothesis is wrong, what's the next most likely cause?
4. What quick tests or checks would definitively confirm or rule out each hypothesis?
5. Rank your hypotheses by: probability, ease of testing, and cost of being wrong.

Be critical — pretend you're a quality auditor reviewing this analysis.`}
              />
            </LabStep>

            <LabStep step={4} title="Turn 4: Action Plan" tool="Claude" duration="3 min">
              <CopyablePrompt
                title="Turn 4: Solution Design"
                tool="Claude"
                prompt={`Based on your analysis, create a structured action plan:

1. Immediate containment actions (next 24 hours)
2. Short-term corrective actions (this week)
3. Root cause verification tests (what to test and expected results)
4. Long-term preventive actions (next 30 days)

For each action, specify:
- Who should do it (role, not name)
- Time required
- Resources needed
- Expected outcome
- How to measure success

Format this as an actionable table I can present to my plant head.`}
              />
            </LabStep>

            <LabStep step={5} title="Turn 5: Documentation & Communication" tool="Claude" duration="3 min">
              <CopyablePrompt
                title="Turn 5: Deliverables"
                tool="Claude"
                prompt={`Finally, help me create two communication pieces:

1. A concise email to the Plant Head summarizing the issue, root cause hypothesis, and action plan (max 200 words, executive summary style)

2. A brief for the shop floor team explaining what changes they'll see this week and what to watch for (simple language, bullet points, focus on their specific actions)

Also create a simple monitoring checklist for the next 2 weeks: what to measure daily, what thresholds trigger escalation, and who to notify.`}
              />
            </LabStep>

            <div style={tipBox}>
              <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Key Learning</h4>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: 14, lineHeight: 1.6 }}>
                Notice how each turn deepened the analysis: context setting, data enrichment,
                critical review, solution design, and deliverables. A single prompt could never
                achieve this depth. The AI remembered all previous context, allowing each turn
                to build meaningfully on the last.
              </p>
            </div>

            <ExerciseCard
              title="Design Your Own Multi-Turn Workflow"
              duration="15 min"
              tools={['claude']}
              difficulty="Advanced"
            >
              <AssignmentBrief
                title="Multi-Turn Workflow Design"
                objective="Design a 5-turn conversation workflow for a complex manufacturing decision you face regularly."
                deliverables={[
                  'Written sequence of 5 prompts, each building on the previous',
                  'Clear explanation of what each turn accomplishes',
                  'Identification of where you\'d add real data from your systems',
                  'Test run of the workflow with sample data',
                ]}
                criteria={[
                  'Progressive depth — each turn adds meaningful new analysis',
                  'Practical applicability — could be used in your actual role',
                  'Appropriate use of challenge/critique steps',
                  'Clear, actionable outputs from the final turn',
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
