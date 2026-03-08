export const workshopConfig = {
  title: 'AI for Manufacturing',
  subtitle: 'Bajaj Automotive Training Workshop',
  days: 3,
  totalModules: 10,
};

export const dayConfig = [
  { day: 1, title: 'Foundations & Data Skills', color: '#48bb78', modules: [1, 2, 3] },
  { day: 2, title: 'Quality, Production & Safety', color: '#4299e1', modules: [4, 5, 6] },
  { day: 3, title: 'Advanced AI & Capstone', color: '#9f7aea', modules: [7, 8, 9, 10] },
];

export const moduleTree = [
  {
    id: 1, day: 1, path: '/day1/module1',
    title: 'AI Fundamentals for Manufacturing',
    subtitle: 'Understanding AI Landscape & First Prompts',
    duration: '2.5 hrs', icon: 'brain',
    color: '#48bb78',
    subModules: [
      { id: '1.1', title: 'AI Landscape & Terminology', duration: '45 min', tools: ['copilot-web', 'claude-chat'] },
      { id: '1.2', title: 'RCCET Prompt Framework', duration: '45 min', tools: ['copilot-web', 'claude-cowork'] },
      { id: '1.3', title: 'First Prompt Exercise', duration: '60 min', tools: ['copilot-web', 'claude-chat'] },
    ],
  },
  {
    id: 2, day: 1, path: '/day1/module2',
    title: 'AI-Powered Documentation',
    subtitle: 'SOPs, Work Instructions & Training Content',
    duration: '2.5 hrs', icon: 'file-text',
    color: '#38a169',
    subModules: [
      { id: '2.1', title: 'SOP Generation with AI', duration: '60 min', tools: ['copilot-word', 'claude-cowork', 'claude-artifacts'] },
      { id: '2.2', title: 'Training Content & Presentations', duration: '45 min', tools: ['copilot-ppt'] },
      { id: '2.3', title: 'Document Review & Improvement', duration: '45 min', tools: ['copilot-word', 'claude-chat'] },
    ],
  },
  {
    id: 3, day: 1, path: '/day1/module3',
    title: 'Data Analysis & Insights',
    subtitle: 'Production Data Narratives & Prompt Libraries',
    duration: '2.5 hrs', icon: 'bar-chart',
    color: '#2f855a',
    subModules: [
      { id: '3.1', title: 'Production Data Analysis', duration: '60 min', tools: ['copilot-excel', 'claude-chat', 'claude-artifacts'] },
      { id: '3.2', title: 'Building a Prompt Library', duration: '45 min', tools: ['copilot-excel', 'claude-projects'] },
      { id: '3.3', title: 'Data Storytelling for Leadership', duration: '45 min', tools: ['copilot-excel', 'claude-chat'] },
    ],
  },
  {
    id: 4, day: 2, path: '/day2/module4',
    title: 'Quality Management with AI',
    subtitle: 'Defect Analysis, 8D Reports & Vision AI',
    duration: '2.5 hrs', icon: 'check-circle',
    color: '#4299e1',
    subModules: [
      { id: '4.1', title: 'Defect Data Analysis & 8D Reports', duration: '60 min', tools: ['copilot-excel', 'copilot-web', 'claude-chat', 'claude-cowork'] },
      { id: '4.2', title: 'Vision AI for Defect Detection', duration: '45 min', tools: ['copilot-vision', 'claude-vision'] },
      { id: '4.3', title: 'Root Cause Analysis Automation', duration: '45 min', tools: ['copilot-web', 'claude-chat'] },
    ],
  },
  {
    id: 5, day: 2, path: '/day2/module5',
    title: 'Production Planning & Inventory',
    subtitle: 'What-If Scenarios & ABC Analysis',
    duration: '2.5 hrs', icon: 'layers',
    color: '#3182ce',
    subModules: [
      { id: '5.1', title: 'What-If Scenario Planning', duration: '60 min', tools: ['copilot-web', 'claude-chat', 'claude-cowork'] },
      { id: '5.2', title: 'ABC Inventory Analysis', duration: '45 min', tools: ['copilot-excel', 'claude-chat'] },
      { id: '5.3', title: 'Capacity Optimization', duration: '45 min', tools: ['copilot-excel', 'claude-chat'] },
    ],
  },
  {
    id: 6, day: 2, path: '/day2/module6',
    title: 'Safety & AI Governance',
    subtitle: 'Red Teaming, Validation & Compliance',
    duration: '2.5 hrs', icon: 'shield',
    color: '#2b6cb0',
    subModules: [
      { id: '6.1', title: 'AI Red Teaming Exercises', duration: '60 min', tools: ['copilot-web', 'claude-chat'] },
      { id: '6.2', title: 'AI Validation & Compliance', duration: '45 min', tools: ['copilot-word', 'claude-chat'] },
      { id: '6.3', title: 'Governance Framework Design', duration: '45 min', tools: ['copilot-web', 'claude-chat'] },
    ],
  },
  {
    id: 7, day: 3, path: '/day3/module7',
    title: 'Advanced Prompting Techniques',
    subtitle: 'Chain-of-Thought, RAG & Claude Projects',
    duration: '2 hrs', icon: 'zap',
    color: '#9f7aea',
    subModules: [
      { id: '7.1', title: 'Chain-of-Thought & Reasoning', duration: '45 min', tools: ['copilot-web', 'claude-chat', 'claude-code'] },
      { id: '7.2', title: 'RAG with Claude Projects', duration: '45 min', tools: ['claude-projects'] },
      { id: '7.3', title: 'Multi-Turn Complex Tasks', duration: '30 min', tools: ['copilot-web', 'claude-chat'] },
    ],
  },
  {
    id: 8, day: 3, path: '/day3/module8',
    title: 'Predictive Maintenance',
    subtitle: 'Sensor Data, AutoML & Claude Code',
    duration: '2 hrs', icon: 'activity',
    color: '#805ad5',
    subModules: [
      { id: '8.1', title: 'Sensor Data Analysis', duration: '45 min', tools: ['copilot-web', 'claude-chat'] },
      { id: '8.2', title: 'AutoML & Data Preprocessing', duration: '45 min', tools: ['claude-code'] },
      { id: '8.3', title: 'Maintenance Decision Framework', duration: '30 min', tools: ['copilot-web', 'claude-chat'] },
    ],
  },
  {
    id: 9, day: 3, path: '/day3/module9',
    title: 'Dashboards & Automation',
    subtitle: 'KPI Boards, n8n & Cowork Agents',
    duration: '2 hrs', icon: 'monitor',
    color: '#6b46c1',
    subModules: [
      { id: '9.1', title: 'KPI Dashboard Creation', duration: '45 min', tools: ['copilot-excel', 'claude-chat', 'claude-artifacts'] },
      { id: '9.2', title: 'Workflow Automation with n8n', duration: '30 min', tools: ['claude-cowork'] },
      { id: '9.3', title: 'Multi-Step Agent Workflows', duration: '45 min', tools: ['claude-cowork', 'claude-code'] },
    ],
  },
  {
    id: 10, day: 3, path: '/day3/module10',
    title: 'Capstone & Adoption Roadmap',
    subtitle: 'Crisis Simulation & Implementation Planning',
    duration: '2.5 hrs', icon: 'award',
    color: '#553c9a',
    subModules: [
      { id: '10.1', title: 'Crisis Simulation Exercise', duration: '60 min', tools: ['copilot-web', 'claude-chat'] },
      { id: '10.2', title: 'AI Adoption Roadmap', duration: '45 min', tools: ['copilot-excel', 'claude-cowork'] },
      { id: '10.3', title: 'Presentations & Wrap-Up', duration: '45 min', tools: ['copilot-ppt'] },
    ],
  },
];

export const getModulesByDay = (day) => moduleTree.filter(m => m.day === day);
export const getModuleById = (id) => moduleTree.find(m => m.id === id);
export const getDayConfig = (day) => dayConfig.find(d => d.day === day);
