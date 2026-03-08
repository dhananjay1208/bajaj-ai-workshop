export const tools = {
  'copilot-web': { name: 'Copilot Web', short: 'Copilot', color: '#0078D4', bg: '#E8F4FD', category: 'microsoft' },
  'copilot-word': { name: 'Copilot in Word', short: 'Word', color: '#2B579A', bg: '#E8EEF7', category: 'microsoft' },
  'copilot-excel': { name: 'Copilot in Excel', short: 'Excel', color: '#217346', bg: '#E8F5EC', category: 'microsoft' },
  'copilot-ppt': { name: 'Copilot in PowerPoint', short: 'PPT', color: '#B7472A', bg: '#F8E8E4', category: 'microsoft' },
  'copilot-vision': { name: 'Copilot Vision', short: 'Vision', color: '#0078D4', bg: '#E8F4FD', category: 'microsoft' },
  'claude-chat': { name: 'Claude.ai', short: 'Claude', color: '#D97706', bg: '#FEF3C7', category: 'claude' },
  'claude-cowork': { name: 'Claude Cowork', short: 'Cowork', color: '#D97706', bg: '#FEF3C7', category: 'claude' },
  'claude-projects': { name: 'Claude Projects', short: 'Projects', color: '#D97706', bg: '#FEF3C7', category: 'claude' },
  'claude-artifacts': { name: 'Claude Artifacts', short: 'Artifacts', color: '#D97706', bg: '#FEF3C7', category: 'claude' },
  'claude-code': { name: 'Claude Code', short: 'Code', color: '#D97706', bg: '#FEF3C7', category: 'claude' },
  'claude-vision': { name: 'Claude Vision', short: 'Vision', color: '#D97706', bg: '#FEF3C7', category: 'claude' },
};

export const toolComparison = [
  { capability: 'Text Generation & Chat', copilot: 5, claude: 5, notes: 'Both excellent for general queries' },
  { capability: 'Excel Data Analysis', copilot: 5, claude: 3, notes: 'Copilot integrates natively' },
  { capability: 'Word Document Generation', copilot: 5, claude: 4, notes: 'Copilot in-app, Claude via Artifacts' },
  { capability: 'Complex Reasoning', copilot: 3, claude: 5, notes: 'Claude excels at multi-step logic' },
  { capability: 'Code Generation', copilot: 4, claude: 5, notes: 'Claude Code for automation scripts' },
  { capability: 'Vision / Image Analysis', copilot: 4, claude: 4, notes: 'Both support image input' },
  { capability: 'Multi-Turn Workflows', copilot: 3, claude: 5, notes: 'Claude Cowork for complex flows' },
  { capability: 'Persistent Context (RAG)', copilot: 3, claude: 5, notes: 'Claude Projects for knowledge bases' },
  { capability: 'Enterprise Integration', copilot: 5, claude: 3, notes: 'Copilot native to M365 ecosystem' },
  { capability: 'Collaborative Editing', copilot: 5, claude: 4, notes: 'Copilot in M365 apps' },
];

export const getToolInfo = (toolId) => tools[toolId] || { name: toolId, color: '#718096', bg: '#EDF2F7' };
