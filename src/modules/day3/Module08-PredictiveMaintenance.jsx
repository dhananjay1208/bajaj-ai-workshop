import React, { useState } from 'react';
import CopyablePrompt from '../../components/CopyablePrompt';
import ToolBadge from '../../components/ToolBadge';
import ExerciseCard from '../../components/ExerciseCard';
import LabStep from '../../components/LabStep';
import Timer from '../../components/Timer';
import AssignmentBrief from '../../components/AssignmentBrief';

const subModules = [
  { id: '8.1', title: 'Sensor Data Analysis' },
  { id: '8.2', title: 'AutoML & Data Preprocessing' },
  { id: '8.3', title: 'Maintenance Decision Framework' },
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

const dataTable = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 13,
};

const th = {
  color: '#e2e8f0',
  textAlign: 'left',
  padding: '10px 12px',
  borderBottom: '2px solid #334155',
  fontWeight: 600,
};

const td = {
  color: '#94a3b8',
  padding: '8px 12px',
  borderBottom: '1px solid #1e293b',
};

const codeBlock = {
  background: '#0f172a',
  border: '1px solid #334155',
  borderRadius: 8,
  padding: 16,
  fontFamily: 'monospace',
  fontSize: 13,
  color: '#4ade80',
  lineHeight: 1.6,
  overflowX: 'auto',
  marginBottom: 16,
  whiteSpace: 'pre-wrap',
};

export default function Module08PredictiveMaintenance() {
  const [activeSection, setActiveSection] = useState('8.1');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <nav style={sidebarStyle}>
        <div style={sidebarTitle}>Module 8</div>
        <div style={{ padding: '0 24px', marginBottom: 24 }}>
          <h3 style={{ color: '#ffffff', fontSize: 16, fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
            Predictive Maintenance with AI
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
        <div style={{ padding: '0 24px', marginTop: 16 }}>
          <div style={{ color: '#64748b', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Datasets
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <a href="#" style={{ color: '#60a5fa', fontSize: 12, textDecoration: 'none' }}>
              press-motor-current.csv
            </a>
            <a href="#" style={{ color: '#60a5fa', fontSize: 12, textDecoration: 'none' }}>
              predictive-output.csv
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={mainArea}>
        {/* ===== 8.1 Sensor Data Analysis ===== */}
        {activeSection === '8.1' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>8.1</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>Sensor Data Analysis</h1>
            <p style={paragraph}>
              Modern manufacturing equipment generates vast amounts of sensor data: motor current,
              vibration levels, temperature readings, pressure values, and cycle counts. The challenge
              is not collecting this data but extracting actionable insights from it. AI tools can
              help you spot patterns that predict equipment failure before it happens.
            </p>

            <h2 style={subHeader}>Dataset: press-motor-current.csv</h2>
            <div style={card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <h4 style={{ color: '#e2e8f0', margin: 0 }}>Press Motor Sensor Data</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, margin: '4px 0 0' }}>
                    500 rows of simulated sensor readings from 4 hydraulic presses
                  </p>
                </div>
                <a href="#" style={{
                  background: '#3b82f6', color: '#fff', padding: '8px 16px',
                  borderRadius: 8, textDecoration: 'none', fontSize: 13, fontWeight: 600,
                }}>
                  Download CSV
                </a>
              </div>
              <table style={dataTable}>
                <thead>
                  <tr>
                    <th style={th}>Column</th>
                    <th style={th}>Description</th>
                    <th style={th}>Unit</th>
                    <th style={th}>Normal Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>timestamp</td>
                    <td style={td}>Reading timestamp</td>
                    <td style={td}>datetime</td>
                    <td style={td}>-</td>
                  </tr>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>press_id</td>
                    <td style={td}>Press machine identifier</td>
                    <td style={td}>string</td>
                    <td style={td}>P01-P04</td>
                  </tr>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>motor_current</td>
                    <td style={td}>Main motor draw current</td>
                    <td style={td}>Amps</td>
                    <td style={td}>85-105 A</td>
                  </tr>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>vibration</td>
                    <td style={td}>Bearing vibration level</td>
                    <td style={td}>mm/s</td>
                    <td style={td}>0.5-4.0</td>
                  </tr>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>temperature</td>
                    <td style={td}>Motor winding temperature</td>
                    <td style={td}>Celsius</td>
                    <td style={td}>45-75</td>
                  </tr>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>cycle_count</td>
                    <td style={td}>Cumulative press cycles</td>
                    <td style={td}>count</td>
                    <td style={td}>0-100,000+</td>
                  </tr>
                  <tr>
                    <td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>oil_pressure</td>
                    <td style={td}>Hydraulic system pressure</td>
                    <td style={td}>bar</td>
                    <td style={td}>280-350</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 style={subHeader}>Understanding Sensor Data Patterns</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div style={{ ...card, borderLeft: '4px solid #22c55e' }}>
                <h4 style={{ color: '#4ade80', margin: '0 0 8px 0' }}>Normal Operation</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Readings within specified ranges</li>
                  <li>Low variation between consecutive readings</li>
                  <li>Consistent patterns across shifts</li>
                  <li>Temperature stable after warm-up period</li>
                </ul>
              </div>
              <div style={{ ...card, borderLeft: '4px solid #ef4444' }}>
                <h4 style={{ color: '#f87171', margin: '0 0 8px 0' }}>Pre-Failure Indicators</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Gradual upward trend in current draw</li>
                  <li>Increasing vibration amplitude</li>
                  <li>Temperature rising beyond normal baseline</li>
                  <li>Sudden spikes in oil pressure or current</li>
                </ul>
              </div>
              <div style={{ ...card, borderLeft: '4px solid #f59e0b' }}>
                <h4 style={{ color: '#fbbf24', margin: '0 0 8px 0' }}>Degradation Patterns</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>Slow drift: parameter moves 1-2% per week</li>
                  <li>Increased variability: standard deviation grows</li>
                  <li>Correlated changes: current and temperature rise together</li>
                  <li>Longer warm-up times needed to stabilize</li>
                </ul>
              </div>
              <div style={{ ...card, borderLeft: '4px solid #8b5cf6' }}>
                <h4 style={{ color: '#a78bfa', margin: '0 0 8px 0' }}>Critical Correlations</h4>
                <ul style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0, paddingLeft: 16 }}>
                  <li>High vibration + high current = bearing wear</li>
                  <li>High temperature + low pressure = hydraulic leak</li>
                  <li>Increasing cycle time + normal current = die wear</li>
                  <li>Pressure drops + temperature rise = pump degradation</li>
                </ul>
              </div>
            </div>

            <h2 style={subHeader}>Lab: Upload Sensor Data to Claude</h2>
            <LabStep step={1} title="Upload the Dataset" tool="Claude" duration="3 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Download the press-motor-current.csv file and upload it to Claude.
                Start with an overview request to understand what the data contains.
              </p>
              <CopyablePrompt
                title="Initial Data Exploration"
                tool="Claude"
                prompt={`I've uploaded sensor data from our press shop. This is from 4 hydraulic presses (P01-P04) with readings every 15 minutes over 2 weeks.

Please analyze this data:
1. Give me a summary: rows, columns, date range, any missing values
2. For each press, calculate: mean, std dev, min, max for each sensor reading
3. Which press shows the most variability in motor current? Is this concerning?
4. Are there any readings that fall outside normal ranges? (Normal: current 85-105A, vibration 0.5-4.0 mm/s, temperature 45-75°C, pressure 280-350 bar)`}
              />
            </LabStep>

            <LabStep step={2} title="Identify Anomaly Patterns" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Anomaly Detection"
                tool="Claude"
                prompt={`Now let's dig deeper into anomaly patterns in the sensor data:

1. For each press, identify readings where ANY parameter exceeds 2 standard deviations from that press's mean
2. Are the anomalies random or do they cluster in time? (Look for consecutive anomalous readings)
3. When one parameter is anomalous, do other parameters also show deviation? (Check for correlated failures)
4. Create a risk ranking: which press has the most anomalous readings, and which sensor type shows the most deviation?

Present the results as a clear table showing: Press ID | Anomaly Count | Most Affected Sensor | Trend Direction | Risk Level (Low/Medium/High)`}
              />
            </LabStep>

            <LabStep step={3} title="Trend Detection & Failure Prediction" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Trend Analysis"
                tool="Claude"
                prompt={`Based on your analysis of the sensor data:

1. For the press with the highest risk, plot the trend of its most anomalous sensor over time (describe what a chart would show)
2. If the current trend continues, when would you predict a failure threshold is reached?
3. What maintenance action would you recommend and by when?
4. Create a simple "Sensor Health Dashboard" view showing each press with a traffic light status:
   - Green: All parameters normal, no trends
   - Yellow: Some parameters trending upward or occasional anomalies
   - Red: Consistent anomalies or clear degradation trend

Format as a dashboard summary a maintenance supervisor could review in 30 seconds.`}
              />
            </LabStep>

            <ExerciseCard
              title="Identify Failure-Preceding Patterns"
              duration="15 min"
              tools={['claude']}
              difficulty="Intermediate"
            >
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Using the sensor data you analyzed in the lab:
              </p>
              <ol style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Identify which press (P01-P04) shows the clearest pre-failure pattern</li>
                <li>Document the specific sequence of sensor changes that indicate impending failure</li>
                <li>Estimate how many hours of advance warning the sensor data provides</li>
                <li>Write a simple rule: "If [sensor] exceeds [value] for [duration], schedule maintenance within [timeframe]"</li>
                <li>Compare your rule with what a traditional time-based schedule would suggest</li>
              </ol>
              <p style={{ color: '#f59e0b', fontSize: 13, marginTop: 12 }}>
                Bonus: Ask Claude to generate a simple decision tree for maintenance prioritization.
              </p>
            </ExerciseCard>
          </div>
        )}

        {/* ===== 8.2 AutoML & Data Preprocessing ===== */}
        {activeSection === '8.2' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>8.2</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>AutoML & Data Preprocessing</h1>
            <p style={paragraph}>
              AutoML (Automated Machine Learning) democratizes predictive analytics by automating
              the complex parts of building ML models. You do not need to be a data scientist.
              With AI-assisted code generation, manufacturing engineers can create data preprocessing
              pipelines and simple predictive models using natural language instructions.
            </p>

            <h2 style={subHeader}>AutoML Concepts for Manufacturing Engineers</h2>
            <div style={card}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>Step 1</div>
                  <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0', fontSize: 14 }}>Data Preparation</h4>
                  <p style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                    Clean, transform, and structure your raw sensor/production data into a format
                    suitable for analysis.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>Step 2</div>
                  <h4 style={{ color: '#a78bfa', margin: '0 0 8px 0', fontSize: 14 }}>Feature Engineering</h4>
                  <p style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                    Calculate derived metrics: rolling averages, rate of change, deviation from
                    baseline — the signals that predict failures.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>Step 3</div>
                  <h4 style={{ color: '#4ade80', margin: '0 0 8px 0', fontSize: 14 }}>Risk Scoring</h4>
                  <p style={{ color: '#94a3b8', fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                    Combine features into a composite risk score that flags equipment needing
                    attention before failure occurs.
                  </p>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Claude Code Demo: Generate Preprocessing Script</h2>
            <p style={paragraph}>
              Claude Code can generate complete, runnable Python scripts from natural language
              descriptions. Below is the prompt and the kind of output you would receive.
              You do not need to know Python to use this — Claude Code writes and explains the
              code for you.
            </p>

            <CopyablePrompt
              title="Generate Data Preprocessing Script"
              tool="Claude Code"
              prompt={`Write a Python script called "sensor_analysis.py" that does the following:

INPUT: A CSV file called "press-motor-current.csv" with columns: timestamp, press_id, motor_current, vibration, temperature, cycle_count, oil_pressure

PROCESSING:
1. Load the CSV and parse timestamps as datetime
2. Handle missing values: forward-fill gaps up to 2 readings, flag remaining nulls
3. For each press_id, calculate:
   - Rolling average (window=10 readings) for motor_current, vibration, temperature
   - Rate of change between consecutive readings
   - Standard deviation over rolling window of 20 readings
4. Flag anomalies: any reading where value > (rolling_mean + 2 * rolling_std)
5. Create a composite risk score (0-100) for each press based on:
   - Number of anomalous readings in last 24 hours (weight: 30%)
   - Maximum deviation from normal range (weight: 30%)
   - Trend direction: is the parameter increasing? (weight: 20%)
   - Time since last normal reading (weight: 20%)

OUTPUT:
1. Save processed data to "press_data_processed.csv"
2. Print a summary table showing each press's current risk score and status
3. Print alerts for any press with risk score > 60

Use pandas and numpy. Add clear comments. Include error handling.
Print progress messages so users know what's happening.`}
            />

            <h2 style={subHeader}>Expected Script Output</h2>
            <div style={codeBlock}>
{`$ python sensor_analysis.py
Loading data from press-motor-current.csv...
  Loaded 500 rows, 7 columns
  Date range: 2024-01-15 to 2024-01-28

Processing press P01... 125 readings
Processing press P02... 125 readings
Processing press P03... 125 readings
Processing press P04... 125 readings

Calculating rolling averages (window=10)... done
Calculating rate of change... done
Flagging anomalies (>2 std dev)... done
Computing risk scores... done

=== PRESS RISK SUMMARY ===
Press  | Risk Score | Status   | Anomalies (24h) | Top Concern
-------|-----------|----------|-----------------|-------------
P01    |    23     | NORMAL   |       1         | -
P02    |    67     | WARNING  |       8         | Motor current trending up
P03    |    41     | CAUTION  |       3         | Vibration spikes
P04    |    82     | CRITICAL |      14         | Temperature + current rising

⚠ ALERT: P04 risk score 82 exceeds threshold (60)
⚠ ALERT: P02 risk score 67 exceeds threshold (60)

Processed data saved to press_data_processed.csv`}
            </div>

            <h2 style={subHeader}>Lab: Build Your Own Preprocessing Script</h2>
            <LabStep step={1} title="Generate the Script with Claude Code" tool="Claude Code" duration="5 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Open Claude Code (or use Claude with artifact generation) and paste the script
                generation prompt above. Review the generated code — you do not need to understand
                every line, but look for:
              </p>
              <ul style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Does it load the correct file?</li>
                <li>Does it handle all the columns mentioned?</li>
                <li>Are the rolling window sizes reasonable?</li>
                <li>Is the risk score calculation logical?</li>
              </ul>
            </LabStep>

            <LabStep step={2} title="Customize the Anomaly Thresholds" tool="Claude Code" duration="5 min">
              <CopyablePrompt
                title="Customize Thresholds"
                tool="Claude Code"
                prompt={`Modify the sensor_analysis.py script:

1. Change the anomaly threshold from 2 standard deviations to 1.5 for vibration (it's more sensitive to bearing wear)
2. Add a new rule: flag if motor_current increases by more than 10% over 24 hours (even if still within normal range)
3. Add a "maintenance urgency" classification:
   - Risk 0-30: "Routine" (standard schedule)
   - Risk 31-50: "Monitor" (increase inspection frequency)
   - Risk 51-70: "Plan" (schedule maintenance within 1 week)
   - Risk 71-100: "Urgent" (maintenance within 24 hours)
4. Add a simple line to export the results as a formatted text report`}
              />
            </LabStep>

            <LabStep step={3} title="Run and Interpret Results" tool="Claude Code" duration="5 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                If you have Python installed, run the script against the sample data. If not, ask
                Claude to simulate the output based on typical press shop sensor patterns.
              </p>
              <CopyablePrompt
                title="Interpret Results"
                tool="Claude"
                prompt={`I ran the sensor analysis script and got these results:

P01: Risk 23 (Routine) - All sensors normal
P02: Risk 67 (Plan) - Motor current trending up 8% over 2 weeks
P03: Risk 41 (Monitor) - Occasional vibration spikes, no clear trend
P04: Risk 82 (Urgent) - Temperature and current both rising, 14 anomalies in 24h

As a maintenance planner, help me:
1. What should I do about P04 immediately?
2. For P02, what specific inspections should I schedule?
3. For P03, what additional data should I collect to understand the vibration spikes?
4. Create a maintenance priority plan for the next 2 weeks covering all 4 presses`}
              />
            </LabStep>

            <ExerciseCard
              title="Modify the Script for Your Sensors"
              duration="15 min"
              tools={['claude-code', 'claude']}
              difficulty="Advanced"
            >
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
                Think about the actual sensors and data your equipment generates. Use Claude Code to
                modify the script for your specific situation:
              </p>
              <ol style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>What sensor types does your equipment have? (current, vibration, temperature, pressure, flow rate, etc.)</li>
                <li>What are YOUR normal operating ranges for each sensor?</li>
                <li>What correlations have you observed between sensor readings and failures?</li>
                <li>Ask Claude Code to modify the script with your specific parameters</li>
                <li>Define your own risk scoring weights based on which sensors matter most</li>
              </ol>
              <div style={warningBox}>
                <p style={{ color: '#f59e0b', margin: 0, fontSize: 13 }}>
                  Remember: You do not need to know Python. Describe what you need in plain language
                  and Claude Code will generate the code. Your role is to provide the domain expertise
                  (what matters, what's normal, what indicates a problem).
                </p>
              </div>
            </ExerciseCard>
          </div>
        )}

        {/* ===== 8.3 Maintenance Decision Framework ===== */}
        {activeSection === '8.3' && (
          <div>
            <div style={{ ...badge, background: '#1e3a5f', color: '#60a5fa' }}>8.3</div>
            <div style={{ ...badge, background: '#14532d', color: '#4ade80' }}>40 min</div>
            <h1 style={sectionHeader}>Maintenance Decision Framework</h1>
            <p style={paragraph}>
              Predictive maintenance is only valuable if it leads to better decisions. This section
              focuses on building a structured decision framework that combines AI-generated risk
              scores with business context: cost of downtime, parts availability, production
              schedules, and safety considerations.
            </p>

            <h2 style={subHeader}>Dataset: predictive-output.csv</h2>
            <div style={card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <h4 style={{ color: '#e2e8f0', margin: 0 }}>Predictive Maintenance Output Data</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, margin: '4px 0 0' }}>
                    Pre-processed risk scores and maintenance recommendations for 20 assets
                  </p>
                </div>
                <a href="#" style={{
                  background: '#3b82f6', color: '#fff', padding: '8px 16px',
                  borderRadius: 8, textDecoration: 'none', fontSize: 13, fontWeight: 600,
                }}>
                  Download CSV
                </a>
              </div>
              <table style={dataTable}>
                <thead>
                  <tr>
                    <th style={th}>Column</th>
                    <th style={th}>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>asset_id</td><td style={td}>Equipment identifier</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>risk_score</td><td style={td}>Composite risk (0-100)</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>failure_probability</td><td style={td}>Estimated probability of failure in next 30 days</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>estimated_cost_of_failure</td><td style={td}>Cost if unplanned breakdown occurs (INR)</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>maintenance_cost</td><td style={td}>Cost of preventive maintenance (INR)</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>production_impact</td><td style={td}>Production loss per hour of downtime (units)</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>last_maintenance</td><td style={td}>Date of last maintenance activity</td></tr>
                  <tr><td style={{ ...td, color: '#60a5fa', fontWeight: 600 }}>criticality</td><td style={td}>Asset criticality rating (A/B/C)</td></tr>
                </tbody>
              </table>
            </div>

            <h2 style={subHeader}>The Decision Matrix: Risk vs. Cost vs. Impact</h2>
            <div style={card}>
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                A good maintenance decision balances three factors:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8, borderTop: '3px solid #ef4444' }}>
                  <h4 style={{ color: '#f87171', margin: '0 0 8px 0' }}>Risk</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    How likely is failure? What are the consequences? Does it affect safety?
                    Consider both probability and severity.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8, borderTop: '3px solid #f59e0b' }}>
                  <h4 style={{ color: '#fbbf24', margin: '0 0 8px 0' }}>Cost</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    Preventive maintenance cost vs. unplanned breakdown cost. Include parts, labor,
                    lost production, quality scrap, and overtime.
                  </p>
                </div>
                <div style={{ padding: 16, background: '#1e293b', borderRadius: 8, borderTop: '3px solid #3b82f6' }}>
                  <h4 style={{ color: '#60a5fa', margin: '0 0 8px 0' }}>Impact</h4>
                  <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    Production volume affected, customer delivery commitments, downstream
                    dependencies, and available backup capacity.
                  </p>
                </div>
              </div>
            </div>

            <h2 style={subHeader}>Lab: Create Maintenance Priority Ranking</h2>
            <LabStep step={1} title="Upload Predictive Output Data" tool="Claude" duration="3 min">
              <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                Upload the predictive-output.csv to Claude and request an initial priority ranking.
              </p>
              <CopyablePrompt
                title="Priority Ranking Request"
                tool="Claude"
                prompt={`I've uploaded our predictive maintenance output data for 20 assets. Each row has: asset_id, risk_score, failure_probability, estimated_cost_of_failure, maintenance_cost, production_impact, last_maintenance, criticality.

Create a maintenance priority ranking using this logic:
1. Priority Score = (risk_score × 0.3) + (failure_probability × 100 × 0.25) + (cost_ratio × 0.25) + (criticality_weight × 0.2)
   where cost_ratio = estimated_cost_of_failure / maintenance_cost (normalized to 0-100)
   and criticality_weight: A=100, B=60, C=30
2. Sort by priority score descending
3. Assign maintenance windows:
   - Top 5: Schedule within 1 week
   - Next 5: Schedule within 2 weeks
   - Next 5: Schedule within 1 month
   - Bottom 5: Standard schedule

Show the ranking as a table with: Rank | Asset | Priority Score | Risk | Cost Ratio | Recommended Action | Deadline`}
              />
            </LabStep>

            <LabStep step={2} title="Add Business Constraints" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Constrained Scheduling"
                tool="Claude"
                prompt={`Good ranking. Now let's add real-world constraints:

Constraints:
- We can only take 2 machines offline per week (maintenance crew capacity)
- Press P04 and P07 cannot be down simultaneously (they feed the same assembly line)
- We have a major customer delivery due in 10 days — Line 2 must run at full capacity
- Budget constraint: max ₹5,00,000 maintenance spend per week
- Weekend maintenance slots available (Saturday 6am-6pm)

Given these constraints, create a realistic 4-week maintenance schedule that:
1. Respects crew capacity limits
2. Avoids conflicting downtimes
3. Protects critical delivery commitments
4. Stays within weekly budget
5. Prioritizes highest-risk assets first

Format as a weekly calendar showing: Week | Day | Asset | Activity | Duration | Cost | Impact on Production`}
              />
            </LabStep>

            <LabStep step={3} title="Generate Decision Report" tool="Claude" duration="5 min">
              <CopyablePrompt
                title="Management Report"
                tool="Claude"
                prompt={`Based on the maintenance priority analysis, generate a one-page management report:

Include:
1. Executive Summary (3 sentences max)
2. Risk Overview: How many assets in each category (Critical/High/Medium/Low)
3. Top 3 Immediate Actions needed
4. Cost-Benefit Analysis: Total preventive cost vs. estimated failure cost avoided
5. 4-Week Maintenance Schedule (summary view)
6. KPI targets: Expected improvement in MTBF, reduction in unplanned downtime

Format this professionally, as if presenting to the Plant Head.
Use a table format for the schedule.
Include specific numbers from the data.`}
              />
            </LabStep>

            <ExerciseCard
              title="Build Your Plant's Decision Framework"
              duration="15 min"
              tools={['claude']}
              difficulty="Advanced"
            >
              <AssignmentBrief
                title="Maintenance Decision Framework"
                objective="Create a customized maintenance decision framework for your plant's most critical assets."
                deliverables={[
                  'List of your top 10 critical assets with current maintenance approach',
                  'Custom risk scoring formula with weights appropriate to your operations',
                  'Decision matrix showing when to use reactive, preventive, or predictive maintenance',
                  'Draft maintenance priority ranking for your assets',
                  'One-page proposal to management for implementing predictive maintenance',
                ]}
                criteria={[
                  'Framework accounts for your specific constraints (crew, budget, production)',
                  'Risk weights reflect actual failure consequences at your plant',
                  'Schedule is realistic and implementable',
                  'Cost-benefit analysis uses plausible numbers from your context',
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
