import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const SUB_MODULES = [
  { id: '5.1', title: 'What-If Scenario Planning', duration: '50 min' },
  { id: '5.2', title: 'ABC Inventory Analysis', duration: '50 min' },
  { id: '5.3', title: 'Capacity Optimization', duration: '50 min' },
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
    background: 'linear-gradient(180deg, #1a1a2e 0%, #1b2838 50%, #0d2137 100%)',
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
    color: '#38bdf8',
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
    background: active ? 'rgba(56,189,248,0.2)' : 'transparent',
    color: active ? '#ffffff' : 'rgba(255,255,255,0.55)',
    fontWeight: active ? 700 : 500,
    fontSize: 14,
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    borderLeft: active ? '3px solid #38bdf8' : '3px solid transparent',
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
    background: 'linear-gradient(135deg, #0c1222 0%, #162032 40%, #1a2a42 100%)',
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
    color: '#38bdf8',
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
    background: 'linear-gradient(135deg, #38bdf8, #0284c7)',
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
  conversationTurn: (role) => ({
    background: role === 'user' ? '#f0f9ff' : '#f8fafc',
    borderLeft: `4px solid ${role === 'user' ? '#3b82f6' : '#10b981'}`,
    borderRadius: 8,
    padding: '16px 20px',
    marginBottom: 12,
    fontSize: 14,
    lineHeight: 1.7,
  }),
  turnLabel: (role) => ({
    fontSize: 12,
    fontWeight: 700,
    color: role === 'user' ? '#3b82f6' : '#10b981',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  }),
};

/* ================================================================
   Section 5.1 — What-If Scenario Planning
   ================================================================ */
function Section51() {
  return (
    <div>
      <h2 style={styles.sectionHeading}>5.1 What-If Scenario Planning</h2>
      <p style={styles.sectionSubheading}>
        Master multi-turn AI conversations to build complex production planning scenarios,
        stress-test assumptions, and develop contingency plans for Bajaj's manufacturing operations.
      </p>

      {/* Introduction */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Multi-Turn Conversations for Scenario Planning</h3>
        <p style={styles.paragraph}>
          Production planning requires evaluating multiple interconnected variables. AI excels at
          maintaining context across conversation turns, allowing you to build increasingly complex
          scenarios without re-explaining background information.
        </p>
        <h4 style={styles.h4}>Why Multi-Turn Matters for Manufacturing</h4>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Building context:</strong> Each turn adds constraints and complexity — just like real planning meetings</li>
          <li style={styles.listItem}><strong>Refining assumptions:</strong> You can challenge AI's assumptions and add real-world constraints</li>
          <li style={styles.listItem}><strong>Exploring branches:</strong> "What if we also..." lets you explore alternative paths</li>
          <li style={styles.listItem}><strong>Documenting reasoning:</strong> The conversation itself becomes a planning document</li>
        </ul>
        <div style={styles.infoBox}>
          <strong>Key concept:</strong> Think of multi-turn AI planning as a <em>structured brainstorming session</em>
          with a knowledgeable colleague who never forgets what you discussed earlier in the conversation.
        </div>
      </div>

      {/* Scenario: Chetak EV */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Scenario: What if Chetak EV Demand Doubles Next Quarter?</h3>
        <p style={styles.paragraph}>
          Walk through a realistic multi-turn scenario planning conversation. Each turn builds
          on the previous one, adding complexity and constraints.
        </p>

        <h4 style={styles.h4}>Conversation Turn 1: Establish the Scenario</h4>
        <CopyablePrompt
          title="Turn 1: Initial Scenario"
          tool="Claude"
          prompt={`You are a Production Planning Manager at Bajaj Auto. I need your help analyzing a demand scenario.

SCENARIO: Market analysis suggests Chetak EV demand may double from 15,000 units/month to 30,000 units/month starting next quarter (Q2 FY2026).

Current production setup:
- Current capacity: 18,000 Chetak EVs/month (single shift)
- Plant: Pune facility with 2 production lines
- Key bottleneck: Battery pack assembly (current: 20,000/month max)
- Workforce: 450 direct operators, 120 indirect
- Current OEE: 78%
- Lead time for new equipment: 4-6 months
- Supplier capacity: Motor supplier at 85% utilization, battery cells at 70%

Question: Can we meet 30,000 units/month demand? What are the major constraints and options? Provide a structured analysis.`}
        />

        <div style={styles.conversationTurn('ai')}>
          <div style={styles.turnLabel('ai')}>Expected AI Response Pattern</div>
          Claude will analyze constraints, identify bottlenecks (battery assembly is the limiting factor),
          and propose multiple options: adding shifts, expanding battery line, outsourcing sub-assemblies.
          It will also highlight risks and dependencies.
        </div>

        <h4 style={styles.h4}>Conversation Turn 2: Add Constraints</h4>
        <CopyablePrompt
          title="Turn 2: Layer Constraints"
          tool="Claude"
          prompt={`Good analysis. Let me add some constraints:

1. BUDGET: We have ₹25 crore capital budget for Q2, and ₹8 crore monthly operating budget increase
2. HIRING: Local labor market is tight — we can hire max 100 new operators in 3 months
3. SUPPLIER: Battery cell supplier says they can increase to 90% utilization but need 6-week notice
4. QUALITY: We cannot let defect rate exceed 0.5% — any ramp-up plan must include quality safeguards
5. TIMELINE: We need to reach 25,000/month within 8 weeks, 30,000/month within 12 weeks

Given these constraints, revise your plan. Which option is most feasible? Create a phased ramp-up plan with weekly milestones.`}
        />

        <h4 style={styles.h4}>Conversation Turn 3: Risk Analysis</h4>
        <CopyablePrompt
          title="Turn 3: Stress Test the Plan"
          tool="Claude"
          prompt={`Now stress-test this plan. What happens if:

Scenario A: Battery cell supplier faces quality issues and can only deliver 80% of committed volume
Scenario B: 20% of new hires quit within first month due to competitive market
Scenario C: OEE drops to 70% during ramp-up due to learning curve
Scenario D: All three happen simultaneously (worst case)

For each scenario:
1. What is the impact on monthly production?
2. What is the contingency plan?
3. What early warning indicators should we monitor?
4. At what point do we need to escalate to senior management?

Create a risk register with probability, impact, and mitigation for each scenario.`}
        />
      </div>

      {/* Lab: Copilot Web → Claude Cowork */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: Copilot Web for Quick Research, Claude for Deep Analysis</h3>
        <Timer minutes={20} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Quick Research with Copilot Web" tool="Copilot Web" duration="7 min">
            <p>Start with Copilot in Edge for quick market and industry research:</p>
            <CopyablePrompt
              title="Market Research"
              tool="Copilot Web"
              prompt={`What is the current EV two-wheeler market in India? What is Bajaj Chetak EV's market share? What are the growth projections for FY2026-2027? Also find typical production ramp-up timelines for EV manufacturing.`}
            />
            <p style={{ fontSize: 13, color: '#666', marginTop: 8 }}>
              Copilot Web can access current market data, analyst reports, and news that help ground
              your scenario in reality. Copy the key data points for use in Claude.
            </p>
          </LabStep>

          <LabStep step={2} title="Deep Multi-Step Analysis with Claude" tool="Claude" duration="13 min">
            <p>Take Copilot's research findings and feed them into Claude for rigorous planning:</p>
            <CopyablePrompt
              title="Cowork: Deep Scenario Analysis"
              tool="Claude"
              prompt={`I've gathered these market data points from research:
[Paste Copilot's findings here]

Now perform a comprehensive production planning analysis:

1. DEMAND VALIDATION
   - Is doubling demand realistic based on market data?
   - What demand pattern is more likely: step change or gradual ramp?
   - What confidence level should we assign to this forecast?

2. CAPACITY PLANNING
   - Create a week-by-week capacity ramp plan
   - Identify critical path items (longest lead time activities)
   - Calculate investment required per additional unit of capacity

3. SUPPLY CHAIN READINESS
   - Which suppliers need advance notice?
   - What buffer inventory should we build?
   - Are there alternative/backup suppliers we should qualify?

4. FINANCIAL ANALYSIS
   - Incremental cost per unit during ramp-up vs steady state
   - Break-even point for the capacity investment
   - ROI calculation for 12-month and 24-month horizons

5. DECISION FRAMEWORK
   - What conditions would trigger a GO decision?
   - What are the commitment points (point of no return)?
   - What is the abort criteria if demand doesn't materialize?`}
            />
            <div style={styles.tipBox}>
              <strong>Cowork Pattern:</strong> Use Copilot for breadth (quick research, current data) and
              Claude for depth (multi-step reasoning, structured analysis, complex planning). This
              combination is more powerful than either tool alone.
            </div>
          </LabStep>
        </div>
      </div>

      {/* Exercise */}
      <ExerciseCard
        title="Exercise: Build a 3-Turn What-If Conversation"
        duration="20 min"
        tools={['claude', 'copilot-web']}
        difficulty="Intermediate"
      >
        <p>Create your own 3-turn scenario planning conversation. Choose one scenario relevant to your department:</p>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Scenario A:</strong> New model launch — what happens if launch date moves up by 2 months?</li>
          <li style={styles.listItem}><strong>Scenario B:</strong> Supplier disruption — key supplier shuts down for 3 weeks, how do we cope?</li>
          <li style={styles.listItem}><strong>Scenario C:</strong> Quality crisis — defect rate spikes to 5%, production must pause for investigation</li>
          <li style={styles.listItem}><strong>Scenario D:</strong> Cost reduction target — reduce per-unit cost by 8% without impacting quality</li>
        </ul>
        <p style={styles.paragraph}><strong>Instructions:</strong></p>
        <ol style={styles.list}>
          <li style={styles.listItem}><strong>Turn 1:</strong> Establish the scenario with current state numbers and constraints</li>
          <li style={styles.listItem}><strong>Turn 2:</strong> Add budget, time, and resource constraints — ask for a revised feasible plan</li>
          <li style={styles.listItem}><strong>Turn 3:</strong> Stress-test with 2-3 "what if it goes wrong" scenarios and ask for contingencies</li>
        </ol>
        <div style={styles.infoBox}>
          <strong>Deliverable:</strong> Share your 3-turn conversation with your table group. Discuss which
          AI insights were most valuable and which needed human expert judgment to validate.
        </div>
      </ExerciseCard>
    </div>
  );
}

/* ================================================================
   Section 5.2 — ABC Inventory Analysis
   ================================================================ */
function Section52() {
  return (
    <div>
      <h2 style={styles.sectionHeading}>5.2 ABC Inventory Analysis</h2>
      <p style={styles.sectionSubheading}>
        Use AI tools to classify inventory, calculate reorder points, and identify optimization
        opportunities in Bajaj's spare parts and raw materials inventory.
      </p>

      {/* Dataset */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Dataset: Inventory Data</h3>
        <p style={styles.paragraph}>
          This module uses a realistic inventory dataset containing 500+ SKUs from Bajaj Auto's
          spare parts warehouse. The dataset includes part details, consumption, cost, lead times,
          and current stock levels.
        </p>
        <a href="/datasets/inventory-data.csv" download style={styles.downloadLink}>
          Download inventory-data.csv
        </a>
        <div style={styles.infoBox}>
          <strong>Dataset columns:</strong> Part_Number, Part_Name, Category (Raw Material/WIP/Finished/Spare),
          Unit_Cost_INR, Annual_Consumption, Annual_Value_INR, Current_Stock, Reorder_Point,
          Lead_Time_Days, Supplier, Last_Order_Date, Safety_Stock, Storage_Location
        </div>
      </div>

      {/* ABC Methodology */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>ABC Analysis Methodology</h3>
        <p style={styles.paragraph}>
          ABC analysis classifies inventory items based on their annual consumption value,
          following the Pareto principle (80/20 rule):
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Class</th>
              <th style={styles.th}>% of Items</th>
              <th style={styles.th}>% of Value</th>
              <th style={styles.th}>Control Level</th>
              <th style={styles.th}>Review Frequency</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ background: '#fef2f2' }}>
              <td style={{ ...styles.td, fontWeight: 700, color: '#dc2626' }}>A — Critical</td>
              <td style={styles.td}>10-20%</td>
              <td style={styles.td}>70-80%</td>
              <td style={styles.td}>Tight control, accurate records, frequent review</td>
              <td style={styles.td}>Weekly</td>
            </tr>
            <tr style={{ background: '#fffbeb' }}>
              <td style={{ ...styles.td, fontWeight: 700, color: '#f59e0b' }}>B — Important</td>
              <td style={styles.td}>20-30%</td>
              <td style={styles.td}>15-25%</td>
              <td style={styles.td}>Moderate control, periodic review</td>
              <td style={styles.td}>Bi-weekly</td>
            </tr>
            <tr style={{ background: '#ecfdf5' }}>
              <td style={{ ...styles.td, fontWeight: 700, color: '#10b981' }}>C — Standard</td>
              <td style={styles.td}>50-70%</td>
              <td style={styles.td}>5-10%</td>
              <td style={styles.td}>Simple controls, bulk ordering</td>
              <td style={styles.td}>Monthly</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Lab: Copilot in Excel */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: ABC Classification with Copilot in Excel</h3>
        <Timer minutes={25} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Load Data & Calculate Annual Value" tool="Copilot Excel" duration="5 min">
            <p>Open <strong>inventory-data.csv</strong> in Excel and set up the analysis:</p>
            <CopyablePrompt
              title="Initial Setup"
              tool="Copilot Excel"
              prompt={`For the inventory data:
1. If Annual_Value_INR doesn't exist, calculate it as Unit_Cost_INR × Annual_Consumption
2. Sort the data by Annual_Value_INR in descending order
3. Add a cumulative percentage column
4. Classify each item: A (top 80% of value), B (next 15%), C (remaining 5%)
5. Show me a summary count: how many items in A, B, and C classes?`}
            />
          </LabStep>

          <LabStep step={2} title="Calculate Reorder Points" tool="Copilot Excel" duration="7 min">
            <p>Use AI to calculate optimal reorder points:</p>
            <CopyablePrompt
              title="Reorder Point Calculation"
              tool="Copilot Excel"
              prompt={`For each inventory item, calculate the optimal reorder point using this formula:
Reorder Point = (Average Daily Consumption × Lead_Time_Days) + Safety_Stock

Where Average Daily Consumption = Annual_Consumption / 365

Also calculate:
- EOQ (Economic Order Quantity) = sqrt(2 × Annual_Consumption × Order_Cost / Holding_Cost)
  Assume Order_Cost = ₹500 per order and Holding_Cost = 20% of Unit_Cost per year
- Compare calculated Reorder_Point with the current Reorder_Point column
- Highlight items where current reorder point is too low (risk of stockout) or too high (excess inventory)`}
            />
          </LabStep>

          <LabStep step={3} title="Visualize ABC Distribution" tool="Copilot Excel" duration="5 min">
            <CopyablePrompt
              title="ABC Visualization"
              tool="Copilot Excel"
              prompt={`Create these visualizations for the ABC analysis:
1. Pareto chart showing cumulative value percentage with A/B/C zones marked
2. Pie chart showing percentage of items vs percentage of value for each class
3. Scatter plot of Unit_Cost vs Annual_Consumption, color-coded by ABC class
4. Bar chart showing average inventory days of supply by ABC class`}
            />
          </LabStep>

          <LabStep step={4} title="Identify Optimization Opportunities" tool="Copilot Excel" duration="8 min">
            <CopyablePrompt
              title="Inventory Optimization"
              tool="Copilot Excel"
              prompt={`Analyze the inventory for optimization opportunities:
1. OVERSTOCKED: Items where Current_Stock > 3× Reorder_Point (excess inventory)
2. UNDERSTOCKED: Items where Current_Stock < Safety_Stock (stockout risk)
3. SLOW MOVERS: Items where Current_Stock covers more than 180 days of consumption
4. DEAD STOCK: Items with zero Annual_Consumption but Current_Stock > 0

For each category:
- How many items and what total value is involved?
- Create a summary table with top 10 items in each category
- Highlight Class A items that are overstocked (highest savings potential)`}
            />
          </LabStep>
        </div>
      </div>

      {/* Prompt Library */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Prompt Library: Inventory Optimization</h3>
        <CopyablePrompt
          title="Inventory Policy Recommendation"
          tool="Claude"
          prompt={`Based on this ABC analysis summary:
[Paste your Excel analysis summary here]

Recommend an inventory management policy for each ABC class:

For each class (A, B, C), specify:
1. Ordering strategy (JIT, periodic review, min-max, kanban)
2. Safety stock calculation method
3. Supplier management approach
4. Review and counting frequency
5. Technology/system support needed
6. KPIs to track

Also identify:
- Top 5 items for immediate cost reduction (overstocked A items)
- Top 5 items for immediate attention (understocked A items)
- Estimated annual savings from optimizing A-class inventory alone

Context: Bajaj Auto, two-wheeler manufacturing, 500+ SKUs across 4 categories`}
        />
        <CopyablePrompt
          title="Supplier Consolidation Analysis"
          tool="Claude"
          prompt={`Analyze the inventory data to identify supplier consolidation opportunities:

1. How many unique suppliers do we have?
2. Which suppliers provide the most A-class items?
3. Are there overlapping suppliers for similar parts?
4. What is the average lead time by supplier — which suppliers are consistently slow?
5. Recommend a supplier tiering strategy:
   - Strategic partners (A-class items, sole source)
   - Preferred suppliers (multiple A/B class items)
   - Transactional suppliers (C-class items, commodity)
6. Calculate potential savings from consolidating orders with top suppliers

[Paste your inventory data summary]`}
        />
      </div>

      {/* Exercise */}
      <ExerciseCard
        title="Exercise: Identify Overstocked vs Understocked Parts"
        duration="15 min"
        tools={['copilot-excel', 'claude']}
        difficulty="Intermediate"
      >
        <AssignmentBrief
          title="Inventory Optimization Analysis"
          objective="Using the inventory dataset, identify the top overstocked and understocked parts and create actionable recommendations for each."
          deliverables={[
            'List of top 10 overstocked parts with excess inventory value in INR',
            'List of top 10 understocked parts with estimated stockout risk',
            'Recommended actions for each item (reorder, reduce safety stock, negotiate consignment, etc.)',
            'Estimated total inventory cost savings from optimization',
          ]}
          criteria={[
            'Correct ABC classification applied',
            'Reorder points calculated with appropriate safety stock',
            'Recommendations are specific and actionable (not generic)',
            'Financial impact quantified in INR',
          ]}
          duration="15 min"
        />
      </ExerciseCard>
    </div>
  );
}

/* ================================================================
   Section 5.3 — Capacity Optimization
   ================================================================ */
function Section53() {
  return (
    <div>
      <h2 style={styles.sectionHeading}>5.3 Capacity Optimization</h2>
      <p style={styles.sectionSubheading}>
        Learn to use AI for OEE calculation, bottleneck identification, and line balancing
        to optimize production capacity at Bajaj manufacturing facilities.
      </p>

      {/* Dataset */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Dataset: Capacity Planning Data</h3>
        <p style={styles.paragraph}>
          This dataset contains production capacity data for 12 workstations across 2 production
          lines, including availability, performance, and quality metrics for OEE calculation.
        </p>
        <a href="/datasets/capacity-planning.csv" download style={styles.downloadLink}>
          Download capacity-planning.csv
        </a>
        <div style={styles.infoBox}>
          <strong>Dataset columns:</strong> Line_ID, Station_ID, Station_Name, Planned_Hours,
          Actual_Running_Hours, Planned_Downtime_Hours, Unplanned_Downtime_Hours,
          Ideal_Cycle_Time_Sec, Actual_Cycle_Time_Sec, Total_Parts_Produced,
          Good_Parts, Defective_Parts, Shift, Date, Product_Model
        </div>
      </div>

      {/* OEE Calculation */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>OEE Calculation with AI</h3>
        <p style={styles.paragraph}>
          Overall Equipment Effectiveness (OEE) is the gold standard for measuring manufacturing
          productivity. It combines three factors:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
          {[
            ['Availability', '#3b82f6', 'Running Time / Planned Production Time', 'Measures uptime vs planned time'],
            ['Performance', '#f59e0b', 'Ideal Cycle Time × Total Parts / Running Time', 'Measures speed vs designed speed'],
            ['Quality', '#10b981', 'Good Parts / Total Parts', 'Measures yield vs total output'],
          ].map(([name, color, formula, desc]) => (
            <div key={name} style={{
              background: '#f8fafc',
              border: `2px solid ${color}`,
              borderRadius: 12,
              padding: '20px',
              textAlign: 'center',
            }}>
              <div style={{ fontWeight: 800, color, fontSize: 18, marginBottom: 8 }}>{name}</div>
              <div style={{ fontSize: 12, fontFamily: 'monospace', color: '#666', marginBottom: 8, background: '#fff', padding: '8px', borderRadius: 6 }}>{formula}</div>
              <div style={{ fontSize: 13, color: '#666' }}>{desc}</div>
            </div>
          ))}
        </div>
        <div style={{
          background: '#1a1a2e',
          color: '#38bdf8',
          padding: '16px 24px',
          borderRadius: 10,
          textAlign: 'center',
          fontSize: 18,
          fontWeight: 700,
          fontFamily: 'monospace',
          marginBottom: 16,
        }}>
          OEE = Availability x Performance x Quality
        </div>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>OEE Score</th>
              <th style={styles.th}>Rating</th>
              <th style={styles.th}>Interpretation</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['> 85%', 'World Class', 'Benchmark performance, few manufacturers achieve this consistently'],
              ['70-85%', 'Good', 'Typical for well-managed discrete manufacturing'],
              ['55-70%', 'Average', 'Room for improvement, common in many plants'],
              ['< 55%', 'Low', 'Significant improvement opportunities exist'],
            ].map(([score, rating, interp], i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#f8fafc' : '#fff' }}>
                <td style={{ ...styles.td, fontWeight: 700 }}>{score}</td>
                <td style={{ ...styles.td, fontWeight: 700, color: i === 0 ? '#10b981' : i === 1 ? '#3b82f6' : i === 2 ? '#f59e0b' : '#dc2626' }}>{rating}</td>
                <td style={styles.td}>{interp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lab: Capacity Analysis */}
      <div style={styles.cardWhite}>
        <h3 style={styles.h3}>Lab: Capacity Utilization Analysis with AI</h3>
        <Timer minutes={25} />
        <div style={{ marginTop: 20 }}>
          <LabStep step={1} title="Calculate OEE for Each Station" tool="Copilot Excel" duration="8 min">
            <CopyablePrompt
              title="OEE Calculation"
              tool="Copilot Excel"
              prompt={`Calculate OEE for each station in the capacity planning dataset:

1. Availability = (Actual_Running_Hours) / (Planned_Hours - Planned_Downtime_Hours)
2. Performance = (Ideal_Cycle_Time_Sec × Total_Parts_Produced) / (Actual_Running_Hours × 3600)
3. Quality = Good_Parts / Total_Parts_Produced
4. OEE = Availability × Performance × Quality

Create new columns for each metric. Then:
- Calculate average OEE by Station
- Calculate average OEE by Line
- Calculate average OEE by Shift
- Create a color-coded heatmap: Green (>85%), Yellow (70-85%), Orange (55-70%), Red (<55%)
- Identify the station with highest and lowest OEE`}
            />
          </LabStep>

          <LabStep step={2} title="Bottleneck Identification" tool="Claude" duration="8 min">
            <CopyablePrompt
              title="Bottleneck Analysis"
              tool="Claude"
              prompt={`Analyze this production capacity data to identify bottlenecks:

[Paste your OEE summary by station from Excel]

For each production line:
1. Identify the bottleneck station (lowest throughput determines line output)
2. Calculate the theoretical maximum line output if bottleneck is eliminated
3. Quantify the gap: how many additional units/shift could we produce?
4. Break down the bottleneck loss into:
   - Availability losses (downtime, changeover)
   - Performance losses (slow cycles, minor stops)
   - Quality losses (defects, rework)
5. Prioritize which loss category to attack first (biggest bang for buck)
6. Estimate the investment needed vs output gained for each improvement

Present findings as a "Bottleneck Report" suitable for a plant manager review.`}
            />
          </LabStep>

          <LabStep step={3} title="Improvement Opportunities" tool="Claude" duration="9 min">
            <CopyablePrompt
              title="OEE Improvement Plan"
              tool="Claude"
              prompt={`Based on the OEE analysis, create a 90-day OEE improvement plan:

PHASE 1 (Days 1-30): Quick Wins
- Focus on the biggest Availability losses (unplanned downtime)
- What specific actions? Who owns each?
- Expected OEE improvement per station

PHASE 2 (Days 31-60): Performance Optimization
- Address cycle time gaps between ideal and actual
- Reduce minor stops and speed losses
- Expected OEE improvement per station

PHASE 3 (Days 61-90): Quality Focus
- Reduce first-pass defect rate
- Improve changeover quality (first-piece approval time)
- Expected OEE improvement per station

For each phase:
- Estimated investment required (₹)
- Expected additional units per month
- Revenue impact calculation
- Key risks and mitigations

Target: Improve plant OEE from current average to 80% within 90 days.`}
            />
          </LabStep>
        </div>
      </div>

      {/* Exercise: Line Balancing */}
      <ExerciseCard
        title="Exercise: Propose Line Balancing for a New Product Mix"
        duration="20 min"
        tools={['claude', 'copilot-excel']}
        difficulty="Advanced"
      >
        <AssignmentBrief
          title="Line Balancing Challenge"
          objective="Bajaj is introducing a new model variant that shares 70% of components with the existing model. Propose a line balancing strategy that accommodates both models on the same production line."
          deliverables={[
            'Current state analysis: cycle times and utilization per station',
            'Proposed line balance for mixed-model production',
            'Takt time calculation for combined demand',
            'Identification of stations needing redesign or additional resources',
            'Implementation timeline and estimated cost',
          ]}
          criteria={[
            'Takt time correctly calculated for combined demand',
            'All station cycle times within takt time (or justified exceptions)',
            'Changeover time between models accounted for',
            'Quality safeguards for model-specific operations',
            'Financial justification for recommended changes',
          ]}
          duration="20 min"
        />
        <CopyablePrompt
          title="Line Balancing Prompt"
          tool="Claude"
          prompt={`Help me balance a mixed-model production line.

CURRENT STATE:
- Line 1 produces Model A (Pulsar): 800 units/shift, 12 stations
- Takt time: 36 seconds
- Station cycle times: [paste from your OEE analysis]

NEW REQUIREMENT:
- Add Model B (new variant): 200 units/shift on same line
- Model B shares 70% of operations with Model A
- Model B has 3 unique operations: special weld, additional assembly, unique paint
- Combined demand: 1,000 units/shift

Calculate:
1. New takt time for combined 1,000 units/shift
2. Which stations need rebalancing?
3. Where to insert Model B-specific operations?
4. Optimal production sequence (e.g., AAABA pattern)
5. Buffer sizes between stations
6. Total operators needed vs current

Present as a line balance diagram showing old vs new cycle times per station.`}
        />
        <div style={styles.tipBox}>
          <strong>Real-world tip:</strong> Line balancing is an iterative process. Use Claude to generate
          an initial balance, then refine it based on practical constraints (space, tooling availability,
          operator skills) that only shop floor experience can inform.
        </div>
      </ExerciseCard>
    </div>
  );
}

/* ================================================================
   Main Module Component
   ================================================================ */
export default function Module05ProductionPlanning() {
  const [activeSection, setActiveSection] = useState('5.1');

  const renderSection = () => {
    switch (activeSection) {
      case '5.1': return <Section51 />;
      case '5.2': return <Section52 />;
      case '5.3': return <Section53 />;
      default: return <Section51 />;
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <nav style={styles.sidebar}>
        <div style={styles.sidebarTitle}>Day 2 — Module 5</div>
        <div style={styles.sidebarModuleTitle}>Production Planning & Inventory</div>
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
                    ? '#38bdf8'
                    : SUB_MODULES.findIndex(s => s.id === activeSection) > SUB_MODULES.findIndex(s => s.id === sub.id)
                      ? 'rgba(56,189,248,0.4)'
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
