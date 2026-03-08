import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '1.1', title: 'AI Landscape & Terminology' },
  { id: '1.2', title: 'RCCET Prompt Framework' },
  { id: '1.3', title: 'First Prompt Exercise' },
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
  grid4: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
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
  maturityBar: (level, total) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 0,
    marginBottom: 12,
  }),
  maturityStage: (active) => ({
    flex: 1,
    textAlign: 'center',
    padding: '12px 8px',
    fontSize: 12,
    fontWeight: 600,
    color: active ? '#ffffff' : '#64748b',
    background: active ? '#3b82f6' : '#f1f5f9',
    borderRight: '2px solid white',
    cursor: 'pointer',
    transition: 'all 0.2s',
  }),
  termCard: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 10,
    padding: '14px 16px',
  },
  termTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1e40af',
    marginBottom: 4,
  },
  termDef: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 1.5,
  },
  quizOption: (selected, correct) => ({
    padding: '12px 16px',
    borderRadius: 10,
    border: selected
      ? correct ? '2px solid #16a34a' : '2px solid #dc2626'
      : '1px solid #e2e8f0',
    background: selected
      ? correct ? '#f0fdf4' : '#fef2f2'
      : '#ffffff',
    cursor: 'pointer',
    fontSize: 13,
    color: '#334155',
    marginBottom: 8,
    transition: 'all 0.2s',
  }),
  badge: (color) => ({
    display: 'inline-block',
    padding: '3px 10px',
    borderRadius: 99,
    fontSize: 11,
    fontWeight: 600,
    background: color === 'blue' ? '#dbeafe' : color === 'green' ? '#dcfce7' : color === 'amber' ? '#fef3c7' : '#f3e8ff',
    color: color === 'blue' ? '#1e40af' : color === 'green' ? '#166534' : color === 'amber' ? '#92400e' : '#6b21a8',
    marginRight: 6,
  }),
  formField: {
    marginBottom: 16,
  },
  label: {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: 8,
    border: '1px solid #cbd5e1',
    fontSize: 13,
    fontFamily: 'inherit',
    outline: 'none',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: 8,
    border: '1px solid #cbd5e1',
    fontSize: 13,
    fontFamily: 'inherit',
    outline: 'none',
    minHeight: 60,
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  assembledPrompt: {
    background: '#0f172a',
    color: '#4ade80',
    padding: 20,
    borderRadius: 12,
    fontFamily: 'monospace',
    fontSize: 13,
    lineHeight: 1.7,
    whiteSpace: 'pre-wrap',
    marginTop: 16,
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
};

export default function Module01AIFundamentals() {
  const [activeSub, setActiveSub] = useState('1.1');
  const [maturityActive, setMaturityActive] = useState(2);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [rccet, setRccet] = useState({ role: '', context: '', constraints: '', examples: '', task: '' });
  const [showAssembled, setShowAssembled] = useState(false);

  const maturityStages = [
    { name: 'Reactive', desc: 'Fix problems after they occur. Manual inspection, paper-based logs. Downtime is accepted as normal.' },
    { name: 'Preventive', desc: 'Time-based maintenance schedules. Basic SPC charts. Standard checklists. Scheduled shutdowns for maintenance.' },
    { name: 'Predictive', desc: 'Sensor data + ML models predict failures 24-72 hrs ahead. AI-based quality inspection. Data-driven scheduling.' },
    { name: 'Prescriptive', desc: 'AI recommends specific actions: "Reduce press speed by 8% on Line 3 to prevent bearing failure." Auto-generated work orders.' },
    { name: 'Autonomous', desc: 'Self-adjusting systems. AI controls process parameters in real-time. Minimal human intervention for routine decisions.' },
  ];

  const quizQuestions = [
    { id: 'q1', scenario: 'A camera on the paint shop line detects surface defects and automatically rejects parts.', answer: 'quality', options: [
      { id: 'predictive', label: 'Predictive Maintenance' },
      { id: 'quality', label: 'Quality Inspection (Computer Vision)' },
      { id: 'supply', label: 'Supply Chain Optimization' },
      { id: 'process', label: 'Process Optimization' },
    ]},
    { id: 'q2', scenario: 'Vibration sensors on press machines alert maintenance 48 hours before a bearing is likely to fail.', answer: 'predictive', options: [
      { id: 'predictive', label: 'Predictive Maintenance' },
      { id: 'quality', label: 'Quality Inspection' },
      { id: 'supply', label: 'Supply Chain Optimization' },
      { id: 'process', label: 'Process Optimization' },
    ]},
    { id: 'q3', scenario: 'An AI model analyzes vendor lead times, demand forecasts, and inventory levels to suggest optimal reorder points.', answer: 'supply', options: [
      { id: 'predictive', label: 'Predictive Maintenance' },
      { id: 'quality', label: 'Quality Inspection' },
      { id: 'supply', label: 'Supply Chain Optimization' },
      { id: 'process', label: 'Process Optimization' },
    ]},
    { id: 'q4', scenario: 'ML adjusts welding parameters (current, speed, gas flow) in real-time based on joint quality feedback.', answer: 'process', options: [
      { id: 'predictive', label: 'Predictive Maintenance' },
      { id: 'quality', label: 'Quality Inspection' },
      { id: 'supply', label: 'Supply Chain Optimization' },
      { id: 'process', label: 'Process Optimization' },
    ]},
  ];

  const assembledPrompt = [
    rccet.role && `Role: ${rccet.role}`,
    rccet.context && `\nContext: ${rccet.context}`,
    rccet.constraints && `\nConstraints: ${rccet.constraints}`,
    rccet.examples && `\nExamples: ${rccet.examples}`,
    rccet.task && `\nTask: ${rccet.task}`,
  ].filter(Boolean).join('\n');

  // ----------- SUB-MODULE 1.1 -----------
  const renderLandscape = () => (
    <>
      {/* Hero Card */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>What is AI, ML, DL, and GenAI?</div>
        <div style={styles.cardSubtitle}>Understanding the AI family tree with manufacturing analogies</div>

        <div style={styles.paragraph}>
          Think of the AI ecosystem as a Bajaj production hierarchy. Just as your plant has divisions, departments,
          and specialized cells, AI has layers of increasing specialization.
        </div>

        <div style={styles.grid2}>
          <div style={styles.infoBox('blue')}>
            <div style={styles.infoBoxTitle('blue')}>Artificial Intelligence (AI)</div>
            <div style={styles.infoBoxText}>
              The broadest category. Any system that mimics human intelligence to perform tasks.
              <br /><br />
              <strong>Manufacturing analogy:</strong> Like the entire Bajaj Auto organization -- all departments working together
              to produce vehicles. AI is the "umbrella" that encompasses every smart system in your plant.
              <br /><br />
              <strong>Example:</strong> A rule-based system that routes quality complaints to the right department based on keywords.
            </div>
          </div>
          <div style={styles.infoBox('green')}>
            <div style={styles.infoBoxTitle('green')}>Machine Learning (ML)</div>
            <div style={styles.infoBoxText}>
              A subset of AI where systems learn from data without being explicitly programmed for every scenario.
              <br /><br />
              <strong>Manufacturing analogy:</strong> Like a quality inspector who gets better over time. After seeing 10,000 parts,
              they develop an intuition for defects. ML models similarly improve with more data.
              <br /><br />
              <strong>Example:</strong> A model trained on vibration data that predicts bearing failure in press machines.
            </div>
          </div>
          <div style={styles.infoBox('amber')}>
            <div style={styles.infoBoxTitle('amber')}>Deep Learning (DL)</div>
            <div style={styles.infoBoxText}>
              A subset of ML using neural networks with many layers. Excels at complex pattern recognition.
              <br /><br />
              <strong>Manufacturing analogy:</strong> Like a sophisticated vision inspection system that can detect micro-cracks,
              surface finish variations, and dimensional deviations simultaneously -- processing information at multiple levels.
              <br /><br />
              <strong>Example:</strong> Camera-based weld quality inspection on the chassis line.
            </div>
          </div>
          <div style={styles.infoBox('purple')}>
            <div style={styles.infoBoxTitle('purple')}>Generative AI (GenAI)</div>
            <div style={styles.infoBoxText}>
              A subset of DL that can <em>create</em> new content: text, images, code, analysis.
              <br /><br />
              <strong>Manufacturing analogy:</strong> Like having a highly experienced consultant who can draft SOPs,
              analyze production data, write training materials, and generate reports -- on demand.
              <br /><br />
              <strong>Example:</strong> ChatGPT, Copilot, Claude -- the tools you will learn in this workshop.
            </div>
          </div>
        </div>

        <div style={{ background: '#f1f5f9', borderRadius: 12, padding: '16px 20px', marginTop: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 8 }}>Key Takeaway</div>
          <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>
            AI &superset; ML &superset; DL &superset; GenAI. Each is a more specialized subset. In this workshop, we focus on
            <strong> Generative AI</strong> -- the newest and most accessible layer, which you can start using today
            without any coding or data science background.
          </div>
        </div>
      </div>

      {/* Types of AI in Manufacturing */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Types of AI in Manufacturing</div>
        <div style={styles.cardSubtitle}>Four key application areas transforming how Bajaj Auto operates</div>

        <div style={styles.grid2}>
          <div style={{ ...styles.infoBox('blue'), padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 24 }}>&#9881;</span>
              <div style={styles.infoBoxTitle('blue')}>Predictive Maintenance</div>
            </div>
            <div style={styles.infoBoxText}>
              <strong>What it does:</strong> Analyzes sensor data (vibration, temperature, acoustic) to predict equipment failures before they happen.
              <br /><br />
              <strong>Bajaj application:</strong> Press shop hydraulic systems, welding robots, paint booth compressors.
              <br /><br />
              <strong>Impact:</strong> 25-40% reduction in unplanned downtime. Maintenance costs drop by 15-25%.
              <br /><br />
              <strong>Data needed:</strong> Vibration logs, temperature readings, maintenance history, failure records.
            </div>
          </div>
          <div style={{ ...styles.infoBox('green'), padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 24 }}>&#128269;</span>
              <div style={styles.infoBoxTitle('green')}>Quality Inspection</div>
            </div>
            <div style={styles.infoBoxText}>
              <strong>What it does:</strong> Computer vision and ML models detect defects in real-time on the production line.
              <br /><br />
              <strong>Bajaj application:</strong> Paint surface inspection, weld quality verification, dimensional checks on machined parts.
              <br /><br />
              <strong>Impact:</strong> 90%+ defect detection rate (vs 70% manual). Consistent 24/7 inspection without fatigue.
              <br /><br />
              <strong>Data needed:</strong> High-resolution images of good/defective parts, defect classification labels.
            </div>
          </div>
          <div style={{ ...styles.infoBox('amber'), padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 24 }}>&#128230;</span>
              <div style={styles.infoBoxTitle('amber')}>Supply Chain Optimization</div>
            </div>
            <div style={styles.infoBoxText}>
              <strong>What it does:</strong> Optimizes inventory levels, predicts demand, and identifies supply risk.
              <br /><br />
              <strong>Bajaj application:</strong> Vendor delivery prediction, safety stock optimization for 1000+ SKUs, demand forecasting for seasonal models.
              <br /><br />
              <strong>Impact:</strong> 15-30% inventory reduction. 95%+ on-time delivery to assembly lines.
              <br /><br />
              <strong>Data needed:</strong> Purchase orders, vendor lead times, production schedules, sales forecasts.
            </div>
          </div>
          <div style={{ ...styles.infoBox('purple'), padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 24 }}>&#9889;</span>
              <div style={styles.infoBoxTitle('purple')}>Process Optimization</div>
            </div>
            <div style={styles.infoBoxText}>
              <strong>What it does:</strong> ML models find optimal process parameters, reducing scrap and improving throughput.
              <br /><br />
              <strong>Bajaj application:</strong> Welding parameters optimization, press tonnage calibration, paint thickness control.
              <br /><br />
              <strong>Impact:</strong> 5-15% improvement in first-pass yield. Energy consumption reduced by 10-20%.
              <br /><br />
              <strong>Data needed:</strong> Process parameter logs, quality outcomes, energy consumption data.
            </div>
          </div>
        </div>
      </div>

      {/* AI Maturity Model */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>AI Maturity Model for Manufacturing</div>
        <div style={styles.cardSubtitle}>Where is your plant today? Click each stage to learn more.</div>

        <div style={{ display: 'flex', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
          {maturityStages.map((stage, i) => (
            <div
              key={stage.name}
              onClick={() => setMaturityActive(i)}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '14px 8px',
                fontSize: 12,
                fontWeight: 600,
                color: i <= maturityActive ? '#ffffff' : '#64748b',
                background: i <= maturityActive
                  ? `hsl(${210 + i * 20}, 70%, ${45 - i * 5}%)`
                  : '#f1f5f9',
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRight: i < 4 ? '2px solid white' : 'none',
              }}
            >
              {stage.name}
            </div>
          ))}
        </div>

        <div style={styles.infoBox('blue')}>
          <div style={styles.infoBoxTitle('blue')}>
            Stage {maturityActive + 1}: {maturityStages[maturityActive].name}
          </div>
          <div style={styles.infoBoxText}>{maturityStages[maturityActive].desc}</div>
        </div>

        <div style={{ ...styles.paragraph, marginTop: 16, fontStyle: 'italic' }}>
          Most Bajaj plants today operate between Stage 2 (Preventive) and Stage 3 (Predictive).
          This workshop helps you leverage GenAI tools to accelerate toward Stage 3 and 4 --
          even without building custom ML models.
        </div>
      </div>

      {/* Key Terminology */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Key AI Terminology</div>
        <div style={styles.cardSubtitle}>Terms you will encounter throughout this workshop</div>

        <div style={styles.grid4}>
          {[
            { term: 'LLM', def: 'Large Language Model -- AI trained on vast text data. Powers ChatGPT, Copilot, Claude.' },
            { term: 'Transformer', def: 'The neural network architecture behind modern LLMs. Processes text in parallel, understanding context.' },
            { term: 'Token', def: 'A chunk of text (roughly 4 characters or 3/4 of a word). LLMs process text as tokens.' },
            { term: 'Prompt', def: 'Your instruction to the AI. The quality of the prompt directly determines output quality.' },
            { term: 'Hallucination', def: 'When AI generates plausible but incorrect information. Always verify critical facts.' },
            { term: 'Temperature', def: 'Controls randomness: 0 = deterministic, 1 = creative. Use low temp for factual manufacturing tasks.' },
            { term: 'RAG', def: 'Retrieval-Augmented Generation -- AI that retrieves your documents before answering. Reduces hallucination.' },
            { term: 'Context Window', def: 'How much text an AI can "remember" in one conversation. Claude: 200K tokens, GPT-4: 128K tokens.' },
          ].map((item) => (
            <div key={item.term} style={styles.termCard}>
              <div style={styles.termTitle}>{item.term}</div>
              <div style={styles.termDef}>{item.def}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Quiz */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Quick Quiz: Which Type of AI?</div>
        <div style={styles.cardSubtitle}>Match each manufacturing scenario to the correct AI application type</div>

        {quizQuestions.map((q) => (
          <div key={q.id} style={{ marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 12 }}>
              {q.scenario}
            </div>
            <div>
              {q.options.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                  style={styles.quizOption(quizAnswers[q.id] === opt.id, opt.id === q.answer)}
                >
                  {opt.label}
                  {quizAnswers[q.id] === opt.id && opt.id === q.answer && (
                    <span style={{ marginLeft: 8, color: '#16a34a', fontWeight: 600 }}>Correct!</span>
                  )}
                  {quizAnswers[q.id] === opt.id && opt.id !== q.answer && (
                    <span style={{ marginLeft: 8, color: '#dc2626', fontWeight: 600 }}>
                      Try again -- the answer is {q.options.find((o) => o.id === q.answer)?.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );

  // ----------- SUB-MODULE 1.2 -----------
  const renderRCCET = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>The RCCET Prompt Framework</div>
        <div style={styles.cardSubtitle}>
          A structured approach to writing effective AI prompts -- developed for manufacturing professionals
        </div>

        <div style={styles.paragraph}>
          The difference between a mediocre AI output and a production-ready one is almost always the prompt.
          The RCCET framework gives you a repeatable structure to get consistently excellent results.
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 28 }}>
          {[
            { letter: 'R', name: 'Role', color: '#3b82f6', desc: 'Who should the AI be?', example: 'You are a senior manufacturing engineer at Bajaj Auto with 15 years of experience in press shop operations.' },
            { letter: 'C', name: 'Context', color: '#10b981', desc: 'What is the situation?', example: 'Our Pune plant press shop runs 3 shifts across 5 lines. We are experiencing higher-than-normal reject rates on Line 3 since the last tool changeover.' },
            { letter: 'C', name: 'Constraints', color: '#f59e0b', desc: 'What are the limits?', example: 'Keep the analysis focused on the last 30 days. Use only data-driven recommendations. Budget for fixes is limited to INR 5 lakhs.' },
            { letter: 'E', name: 'Examples', color: '#8b5cf6', desc: 'Show the format you want', example: 'Format the output as: 1) Root cause table (Cause | Likelihood | Evidence) 2) Pareto chart description 3) Action plan with timeline' },
            { letter: 'T', name: 'Task', color: '#ef4444', desc: 'What exactly should AI do?', example: 'Analyze the reject data, identify the top 3 root causes, and create a corrective action plan with responsible owners and deadlines.' },
          ].map((item) => (
            <div key={item.name} style={{ background: `${item.color}10`, border: `2px solid ${item.color}30`, borderRadius: 12, padding: '16px 14px', textAlign: 'center' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: item.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', fontSize: 18, fontWeight: 700 }}>
                {item.letter}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: item.color, marginBottom: 4 }}>{item.name}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>{item.desc}</div>
              <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.5, textAlign: 'left', background: '#ffffff', padding: 10, borderRadius: 8 }}>
                {item.example}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Before / After Comparison */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Before vs After: The Power of RCCET</div>
        <div style={styles.cardSubtitle}>See how a vague prompt transforms with the RCCET framework</div>

        <div style={styles.comparisonGrid}>
          <div>
            <div style={{ ...styles.infoBox('amber'), marginBottom: 0 }}>
              <div style={styles.infoBoxTitle('amber')}>Before (Vague Prompt)</div>
              <div style={{ ...styles.infoBoxText, fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
                {"Analyze our press shop data and tell me what's wrong."}
              </div>
            </div>
            <div style={{ padding: '12px 16px', fontSize: 12, color: '#92400e', background: '#fffbeb', borderRadius: '0 0 10px 10px' }}>
              <strong>Problems:</strong> No role context, no data specifics, no output format, no constraints.
              AI will give generic, surface-level answers.
            </div>
          </div>
          <div>
            <div style={{ ...styles.infoBox('green'), marginBottom: 0 }}>
              <div style={styles.infoBoxTitle('green')}>After (RCCET Prompt)</div>
              <div style={{ ...styles.infoBoxText, fontFamily: 'monospace', whiteSpace: 'pre-wrap', fontSize: 11 }}>
{`[R] You are a manufacturing engineer at Bajaj Auto specializing in press shop operations and OEE improvement.

[C] Our Pune plant press shop has 5 press lines. Line 3 has been showing reject rates of 4.2% (vs target 2.5%) since the last tool changeover 2 weeks ago. We run 3 shifts.

[C] Focus only on Line 3 data. Do not suggest capital expenditure above INR 5L. Recommendations must be implementable within 1 week.

[E] Present findings as:
1. Reject Pareto (defect type | count | %)
2. Root cause analysis (fishbone format)
3. Action plan table (Action | Owner | Deadline | Cost)

[T] Analyze the reject data for Line 3, identify the top 3 root causes for the elevated reject rate, and create a corrective action plan.`}
              </div>
            </div>
            <div style={{ padding: '12px 16px', fontSize: 12, color: '#166534', background: '#f0fdf4', borderRadius: '0 0 10px 10px' }}>
              <strong>Result:</strong> Specific, actionable output. AI understands the domain, constraints, and expected format.
            </div>
          </div>
        </div>
      </div>

      {/* Interactive RCCET Builder */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Interactive RCCET Builder</div>
        <div style={styles.cardSubtitle}>
          Build your own RCCET prompt for: "Analyze press shop OEE data"
        </div>

        <div style={styles.formField}>
          <label style={styles.label}>R - Role: Who should the AI act as?</label>
          <input
            style={styles.input}
            placeholder="e.g., You are a senior press shop engineer at Bajaj Auto Pune plant..."
            value={rccet.role}
            onChange={(e) => setRccet((p) => ({ ...p, role: e.target.value }))}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>C - Context: What is the background situation?</label>
          <textarea
            style={styles.textarea}
            placeholder="e.g., We have 5 press lines running 3 shifts. Current OEE is 68% against a target of 85%..."
            value={rccet.context}
            onChange={(e) => setRccet((p) => ({ ...p, context: e.target.value }))}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>C - Constraints: What are the boundaries or limits?</label>
          <textarea
            style={styles.textarea}
            placeholder="e.g., Focus on last quarter data. Only suggest improvements with ROI payback under 6 months..."
            value={rccet.constraints}
            onChange={(e) => setRccet((p) => ({ ...p, constraints: e.target.value }))}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>E - Examples: What format should the output take?</label>
          <textarea
            style={styles.textarea}
            placeholder="e.g., Format as: 1) OEE breakdown table (Availability, Performance, Quality per line) 2) Top 5 losses ranked..."
            value={rccet.examples}
            onChange={(e) => setRccet((p) => ({ ...p, examples: e.target.value }))}
          />
        </div>
        <div style={styles.formField}>
          <label style={styles.label}>T - Task: What exactly should the AI do?</label>
          <textarea
            style={styles.textarea}
            placeholder="e.g., Calculate OEE for each line, identify the biggest losses, and recommend targeted improvements..."
            value={rccet.task}
            onChange={(e) => setRccet((p) => ({ ...p, task: e.target.value }))}
          />
        </div>

        <button
          onClick={() => setShowAssembled(!showAssembled)}
          style={{
            padding: '12px 24px', borderRadius: 10, border: 'none',
            background: '#3b82f6', color: '#fff', fontWeight: 600, fontSize: 14,
            cursor: 'pointer',
          }}
        >
          {showAssembled ? 'Hide' : 'Assemble'} RCCET Prompt
        </button>

        {showAssembled && assembledPrompt && (
          <>
            <div style={styles.assembledPrompt}>{assembledPrompt}</div>
            <CopyablePrompt prompt={assembledPrompt} title="Your Assembled RCCET Prompt" tool="Any AI Tool" />
          </>
        )}
      </div>

      {/* Exercise */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>RCCET Practice Exercise</div>

        <ExerciseCard
          title="Build a RCCET Prompt for OEE Analysis"
          duration="15 minutes"
          tools={['copilot-web', 'claude-chat']}
          difficulty="Beginner"
        >
          <AssignmentBrief
            title="RCCET Prompt Construction"
            objective="Create a well-structured RCCET prompt that will generate a comprehensive OEE analysis report for your press shop."
            deliverables={[
              'A complete RCCET prompt with all 5 components filled in',
              'The prompt should be specific to Bajaj press shop operations',
              'Test the prompt in at least one AI tool and evaluate the output',
            ]}
            criteria={[
              'All 5 RCCET components are present and meaningful',
              'Context includes specific Bajaj manufacturing details',
              'Constraints are realistic and actionable',
              'Expected output format is clearly specified',
            ]}
            duration="15 min"
          />

          <div style={{ marginTop: 16 }}>
            <Timer minutes={15} />
          </div>

          <CopyablePrompt
            title="Reference RCCET Prompt for OEE Analysis"
            tool="Copilot / Claude"
            prompt={`Role: You are a manufacturing excellence engineer at Bajaj Auto's Pune plant, specializing in OEE improvement and press shop operations. You have deep knowledge of TPM methodology and Six Sigma.

Context: Our press shop operates 5 tandem press lines (200T to 1000T capacity) running 3 shifts (A: 6am-2pm, B: 2pm-10pm, C: 10pm-6am). Current average OEE is 68% against a plant target of 85%. The data covers the last 30 days. Key products include Pulsar fuel tank halves, Dominar frame components, and CT110 body panels.

Constraints:
- Focus analysis on the 6 big losses (breakdown, setup, small stops, slow speed, defects, startup)
- Recommendations must be implementable within existing maintenance budget
- Prioritize quick wins (impact within 2 weeks) over long-term projects
- Use only data-driven insights, no assumptions

Examples - Format output as:
1. OEE Summary Table (Line | Availability% | Performance% | Quality% | OEE%)
2. Top 5 Losses Pareto (Loss type | Hours lost | % of total)
3. Root Cause Analysis for top 2 losses
4. Action Plan (Action | Owner role | Timeline | Expected OEE gain)

Task: Analyze the provided shift production data, calculate OEE by line and shift, identify the top loss categories, and create a prioritized improvement plan to close the gap from 68% to 85% OEE.`}
          />
        </ExerciseCard>
      </div>
    </>
  );

  // ----------- SUB-MODULE 1.3 -----------
  const renderFirstPrompt = () => (
    <>
      <div style={styles.card}>
        <div style={styles.cardTitle}>Your First AI Prompt Lab</div>
        <div style={styles.cardSubtitle}>
          Hands-on practice with Microsoft Copilot and Claude -- comparing how different AI tools respond
        </div>

        <div style={styles.paragraph}>
          In this lab, you will use the same prompt across two different AI tools and compare the results.
          This will help you understand each tool's strengths and when to use which one.
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          <ToolBadge toolId="copilot-web" size="lg" />
          <ToolBadge toolId="claude-chat" size="lg" />
        </div>
      </div>

      {/* Lab A: Copilot */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab A: Using Microsoft Copilot</div>
        <div style={styles.cardSubtitle}>Step-by-step guide to your first Copilot interaction</div>

        <LabStep step={1} title="Open Microsoft Copilot" tool="Copilot" duration="1 min">
          <p>Navigate to <strong>copilot.microsoft.com</strong> in your browser, or open the Copilot app from your taskbar.</p>
          <p>Sign in with your Bajaj Microsoft 365 account. Ensure you see "Protected" or "Commercial" mode in the header -- this means your data stays within Bajaj's tenant.</p>
        </LabStep>

        <LabStep step={2} title="Paste the Basic Prompt" tool="Copilot" duration="2 min">
          <p>Copy the prompt below and paste it into Copilot. Press Enter to submit.</p>
          <CopyablePrompt
            title="Basic Prompt (No Framework)"
            tool="Copilot"
            prompt="Analyze shift production data for Pulsar line and identify top 3 efficiency improvements"
          />
          <p style={{ marginTop: 12, fontSize: 13, color: '#64748b' }}>
            <strong>What to observe:</strong> Notice how Copilot responds. Is the output specific to Bajaj? Does it make assumptions?
            How actionable are the recommendations?
          </p>
        </LabStep>

        <LabStep step={3} title="Paste the RCCET Prompt" tool="Copilot" duration="3 min">
          <p>Now try the structured RCCET version of the same request:</p>
          <CopyablePrompt
            title="RCCET-Structured Prompt"
            tool="Copilot"
            prompt={`You are a manufacturing engineer at Bajaj Auto. Our Pune plant press shop has 5 lines. Analyze the attached shift production data and identify:

1) OEE by line -- calculate Availability, Performance, and Quality for each of the 5 lines
2) Top downtime causes -- rank the top 5 causes by total minutes lost
3) Reject rate trends -- show daily reject rate trend for the last 7 shifts

Format as a table with recommendations. Each recommendation should include:
- Specific action to take
- Expected impact (quantified where possible)
- Timeline for implementation
- Responsible role (Maintenance/Production/Quality)`}
          />
          <p style={{ marginTop: 12, fontSize: 13, color: '#64748b' }}>
            <strong>What to observe:</strong> Compare this output to the basic prompt. Is it more structured?
            More specific? More actionable?
          </p>
        </LabStep>

        <LabStep step={4} title="Evaluate Copilot's Response" tool="Copilot" duration="3 min">
          <p>Score the response on these criteria (1-5 scale):</p>
          <ul style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
            <li><strong>Relevance:</strong> How relevant is the output to Bajaj manufacturing?</li>
            <li><strong>Structure:</strong> Is the output well-organized and easy to read?</li>
            <li><strong>Actionability:</strong> Can you act on the recommendations immediately?</li>
            <li><strong>Accuracy:</strong> Are the suggestions technically sound?</li>
            <li><strong>Completeness:</strong> Does it cover all requested areas?</li>
          </ul>
        </LabStep>
      </div>

      {/* Lab B: Claude */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Lab B: Using Claude</div>
        <div style={styles.cardSubtitle}>Step-by-step guide to the same exercise in Claude</div>

        <LabStep step={1} title="Open Claude" tool="Claude" duration="1 min">
          <p>Navigate to <strong>claude.ai</strong> in your browser. Sign in with your workshop credentials.</p>
          <p>Start a new conversation. Select the <strong>Claude Sonnet</strong> model for best balance of speed and quality.</p>
        </LabStep>

        <LabStep step={2} title="Paste the Same Basic Prompt" tool="Claude" duration="2 min">
          <CopyablePrompt
            title="Basic Prompt (Same as Copilot)"
            tool="Claude"
            prompt="Analyze shift production data for Pulsar line and identify top 3 efficiency improvements"
          />
          <p style={{ marginTop: 12, fontSize: 13, color: '#64748b' }}>
            <strong>What to observe:</strong> How does Claude's response differ from Copilot's?
            Does it ask clarifying questions? Is it more or less detailed?
          </p>
        </LabStep>

        <LabStep step={3} title="Paste the RCCET Prompt" tool="Claude" duration="3 min">
          <CopyablePrompt
            title="RCCET-Structured Prompt (Same as Copilot)"
            tool="Claude"
            prompt={`You are a manufacturing engineer at Bajaj Auto. Our Pune plant press shop has 5 lines. Analyze the attached shift production data and identify:

1) OEE by line -- calculate Availability, Performance, and Quality for each of the 5 lines
2) Top downtime causes -- rank the top 5 causes by total minutes lost
3) Reject rate trends -- show daily reject rate trend for the last 7 shifts

Format as a table with recommendations. Each recommendation should include:
- Specific action to take
- Expected impact (quantified where possible)
- Timeline for implementation
- Responsible role (Maintenance/Production/Quality)`}
          />
        </LabStep>

        <LabStep step={4} title="Compare Claude vs Copilot" tool="Claude" duration="5 min">
          <p>Use the same 1-5 scoring criteria. Then fill in this comparison:</p>
          <div style={{ background: '#f8fafc', borderRadius: 10, padding: 16, fontSize: 13 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ textAlign: 'left', padding: 8, color: '#334155' }}>Criteria</th>
                  <th style={{ textAlign: 'center', padding: 8, color: '#0078d4' }}>Copilot</th>
                  <th style={{ textAlign: 'center', padding: 8, color: '#d97706' }}>Claude</th>
                </tr>
              </thead>
              <tbody>
                {['Relevance', 'Structure', 'Actionability', 'Accuracy', 'Completeness'].map((c) => (
                  <tr key={c} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: 8, color: '#475569' }}>{c}</td>
                    <td style={{ textAlign: 'center', padding: 8, color: '#94a3b8' }}>___ / 5</td>
                    <td style={{ textAlign: 'center', padding: 8, color: '#94a3b8' }}>___ / 5</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </LabStep>
      </div>

      {/* Tool Comparison Sidebar */}
      <div style={styles.card}>
        <div style={styles.cardTitle}>Tool Comparison: What to Expect</div>
        <div style={styles.cardSubtitle}>Key differences you will likely observe between Copilot and Claude</div>

        <div style={styles.comparisonGrid}>
          <div>
            <div style={styles.toolHeader('#0078d4')}>
              <ToolBadge toolId="copilot-web" size="lg" /> Microsoft Copilot
            </div>
            <div style={styles.toolBody}>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 2 }}>
                <li>Integrated with Microsoft 365 ecosystem</li>
                <li>Can access your SharePoint documents and emails</li>
                <li>Formatted responses with bullet points</li>
                <li>Tends to give concise, action-oriented answers</li>
                <li>Best for: In-app assistance (Word, Excel, PPT)</li>
                <li>Limitation: Less deep reasoning on complex analysis</li>
              </ul>
            </div>
          </div>
          <div>
            <div style={styles.toolHeader('#d97706')}>
              <ToolBadge toolId="claude-chat" size="lg" /> Claude
            </div>
            <div style={styles.toolBody}>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 2 }}>
                <li>Excellent at long, structured analysis</li>
                <li>Often asks clarifying questions first</li>
                <li>Strong at following complex output formats</li>
                <li>200K token context -- handles large documents</li>
                <li>Best for: Deep analysis, document creation, reasoning</li>
                <li>Limitation: No native integration with Microsoft apps</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Final Exercise */}
      <div style={styles.card}>
        <ExerciseCard
          title="Module 1 Capstone: Compare AI Tools on a Real Scenario"
          duration="20 minutes"
          tools={['copilot-web', 'claude-chat']}
          difficulty="Beginner"
        >
          <AssignmentBrief
            title="AI Tool Comparison Exercise"
            objective="Use both Copilot and Claude to analyze a manufacturing scenario. Evaluate which tool gives better results for different types of tasks."
            deliverables={[
              'Screenshot of Copilot response to the RCCET prompt',
              'Screenshot of Claude response to the same prompt',
              'Completed comparison scorecard',
              'Written reflection: Which tool would you use for which type of task?',
            ]}
            criteria={[
              'Both tools were tested with the exact same prompt',
              'Comparison is fair and criteria-based',
              'Reflection shows understanding of tool strengths/weaknesses',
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

  // ----------- RENDER -----------
  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <nav style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.moduleLabel}>Module 01</div>
          <div style={styles.moduleTitle}>AI Fundamentals for Manufacturing</div>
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
      </nav>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {activeSub === '1.1' && renderLandscape()}
          {activeSub === '1.2' && renderRCCET()}
          {activeSub === '1.3' && renderFirstPrompt()}
        </div>
      </main>
    </div>
  );
}
