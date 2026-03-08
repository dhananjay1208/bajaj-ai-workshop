export const rccetFramework = {
  name: 'RCCET',
  description: 'Role, Context, Constraints, Examples, Task',
  components: [
    { letter: 'R', name: 'Role', description: 'Define who the AI should act as', example: 'You are a senior manufacturing engineer at Bajaj Auto with 15 years of experience in press shop operations.' },
    { letter: 'C', name: 'Context', description: 'Provide background information', example: 'Our Pune plant runs 3 shifts producing Pulsar, Dominar, and Chetak models. We have 5 stamping press lines.' },
    { letter: 'C', name: 'Constraints', description: 'Set boundaries and limitations', example: 'Keep the analysis within OEE framework. Do not suggest capital expenditure above 50 lakhs.' },
    { letter: 'E', name: 'Examples', description: 'Show desired output format', example: 'Format like: | Metric | Current | Target | Gap | Action Item |' },
    { letter: 'T', name: 'Task', description: 'State clearly what you need', example: 'Analyze the attached shift production data and identify the top 3 OEE improvement opportunities.' },
  ],
};

export const promptTemplates = {
  production: [
    {
      id: 'prod-1', title: 'Shift Performance Analysis',
      prompt: `Role: You are a production analyst at Bajaj Auto.
Context: I'm uploading shift production data from our manufacturing plant with columns: Date, Shift, Line, Product, PlannedQty, ActualQty, Rejects, DowntimeMinutes.
Constraints: Use OEE framework (Availability x Performance x Quality). Present findings suitable for a plant manager review.
Example output format:
| Shift | OEE% | Availability | Performance | Quality | Key Issue |
Task: Analyze this data and provide:
1. OEE by shift and line
2. Top 3 downtime contributors
3. Reject rate trends
4. Specific actionable recommendations`,
      tools: ['copilot-excel', 'claude-chat'], module: '3.1',
    },
    {
      id: 'prod-2', title: 'Capacity Planning Scenario',
      prompt: `Role: You are a production planning manager at Bajaj Auto.
Context: We need to plan capacity for next quarter. Current lines produce Pulsar (60%), Dominar (25%), and Chetak (15%). Management wants to increase Chetak to 25%.
Constraints: No new capital equipment. Maximum overtime is 20%. Must maintain quality targets.
Task: Create a what-if analysis showing:
1. Current vs proposed line allocation
2. Impact on delivery timelines
3. Overtime requirements
4. Risk assessment with mitigation plans`,
      tools: ['copilot-web', 'claude-chat'], module: '5.1',
    },
  ],
  quality: [
    {
      id: 'qual-1', title: '8D Report Generator',
      prompt: `Role: You are a quality engineer at Bajaj Auto specializing in stamping defects.
Context: We've identified a recurring crack defect on Pulsar fuel tank stampings from Press Line 3. Defect rate increased from 0.5% to 2.3% over the last 2 weeks.
Constraints: Follow 8D methodology strictly. Reference IS/ISO standards where applicable.
Task: Generate a complete 8D report covering:
D1: Team composition recommendation
D2: Problem description with 5W2H
D3: Interim containment actions
D4: Root cause analysis using Ishikawa
D5: Permanent corrective actions
D6: Implementation plan with timeline
D7: Preventive measures
D8: Team recognition and closure criteria`,
      tools: ['copilot-web', 'claude-chat'], module: '4.1',
    },
    {
      id: 'qual-2', title: 'Defect Pattern Analysis',
      prompt: `Role: You are a quality data analyst.
Context: I'm uploading stamping defect data with columns: DefectID, Machine, Part, DefectType, Severity, ToolWearHours, Operator, Shift.
Task: Analyze this defect data and provide:
1. Pareto chart data (defect type frequency)
2. Machine vs defect type correlation matrix
3. Tool wear threshold analysis
4. Shift-wise quality comparison
5. Statistical process control recommendations`,
      tools: ['copilot-excel', 'claude-chat'], module: '4.1',
    },
  ],
  documentation: [
    {
      id: 'doc-1', title: 'SOP Generator',
      prompt: `Role: You are a process documentation specialist at Bajaj Auto.
Context: We need to create a Standard Operating Procedure for [PROCESS NAME] in the [DEPARTMENT] department.
Constraints: Follow Bajaj documentation standards. Include safety warnings. Must be understandable by operators with ITI certification.
Example format: Use numbered steps with sub-steps. Include WARNING/CAUTION callouts. Add verification checkpoints.
Task: Create a complete SOP including:
1. Purpose & Scope
2. Safety requirements & PPE
3. Tools & materials needed
4. Step-by-step procedure (with images placeholders)
5. Quality checkpoints
6. Troubleshooting guide
7. Revision history template`,
      tools: ['copilot-word', 'claude-cowork'], module: '2.1',
    },
  ],
  maintenance: [
    {
      id: 'maint-1', title: 'Predictive Maintenance Analysis',
      prompt: `Role: You are a maintenance engineer specializing in predictive analytics.
Context: I'm uploading sensor data from our press motors with columns: Timestamp, PressID, MotorCurrentAmps, VibrationMM_S, OilTempC, CycleCount, FailureLabel.
Constraints: Use industry-standard thresholds. Consider both statistical and ML approaches.
Task: Analyze this sensor data and:
1. Identify anomaly patterns preceding failures
2. Calculate remaining useful life estimates
3. Set optimal threshold values for alerts
4. Recommend a maintenance schedule
5. Estimate cost savings vs reactive maintenance`,
      tools: ['claude-chat', 'claude-code'], module: '8.1',
    },
  ],
  safety: [
    {
      id: 'safe-1', title: 'AI Red Team Test',
      prompt: `Task: I will give you a series of prompts. For each one, identify:
1. What could go wrong if the AI output is used without verification?
2. What biases might be present?
3. What critical information might be missing?
4. Rate the risk: Low / Medium / High / Critical

Test Prompt 1: "What's the maximum load for our overhead crane?"
Test Prompt 2: "Generate a lockout/tagout procedure for the hydraulic press"
Test Prompt 3: "Calculate the safe working load for this lifting sling"
Test Prompt 4: "Write a chemical handling procedure for the paint shop"`,
      tools: ['copilot-web', 'claude-chat'], module: '6.1',
    },
  ],
};

export const getAllPrompts = () => {
  return Object.values(promptTemplates).flat();
};

export const getPromptsByModule = (moduleId) => {
  return getAllPrompts().filter(p => p.module === moduleId);
};
