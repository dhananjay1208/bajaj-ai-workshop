import React from 'react';
import ResourceCard from '../components/ResourceCard';

const datasets = [
  { title: 'Shift Production Data', description: '150 rows — Press/Weld/Assembly lines, Pulsar/Dominar/Chetak products', filename: 'datasets/shift-production-data.csv', type: 'csv', module: 'Module 3' },
  { title: 'Stamping Defects', description: '50 rows — 5-Why/8D analysis context with tool wear data', filename: 'datasets/stamping-defects.csv', type: 'csv', module: 'Module 4' },
  { title: 'Inventory Data', description: '80 parts — ABC classification with supplier & lead time', filename: 'datasets/inventory-data.csv', type: 'csv', module: 'Module 5' },
  { title: 'Capacity Planning', description: '20 line configurations — cycle times & utilization', filename: 'datasets/capacity-planning.csv', type: 'csv', module: 'Module 5' },
  { title: 'Press Motor Current', description: '500 sensor readings — vibration, temperature, failure labels', filename: 'datasets/press-motor-current.csv', type: 'csv', module: 'Module 8' },
  { title: 'Predictive Output', description: '30 assets — risk scores & recommended actions', filename: 'datasets/predictive-output.csv', type: 'csv', module: 'Module 9' },
];

const templates = [
  { title: 'RCCET Prompt Template', description: 'Structured prompt framework worksheet', filename: 'templates/rccet-prompt-template.xlsx', type: 'xlsx' },
  { title: 'Prompt Library Template', description: 'Organize and store effective prompts', filename: 'templates/prompt-library-template.xlsx', type: 'xlsx' },
  { title: 'AI Validation Checklist', description: 'Verify AI outputs before production use', filename: 'templates/ai-validation-checklist.xlsx', type: 'xlsx' },
  { title: '8D Report Template', description: 'Quality 8D investigation report', filename: 'templates/8d-report-template.docx', type: 'docx' },
  { title: 'SOP Template', description: 'Standard Operating Procedure template', filename: 'templates/sop-template.docx', type: 'docx' },
  { title: 'Adoption Roadmap', description: 'AI adoption planning worksheet', filename: 'templates/adoption-roadmap-template.xlsx', type: 'xlsx' },
];

export default function ResourcesPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">Resources & Downloads</h1>
      <p className="text-gray-400 mb-8">All datasets and templates used across the 3-day workshop</p>

      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span>📊</span> Datasets
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {datasets.map(d => <ResourceCard key={d.filename} {...d} />)}
      </div>

      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span>📋</span> Templates
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map(t => <ResourceCard key={t.filename} {...t} />)}
      </div>
    </div>
  );
}
