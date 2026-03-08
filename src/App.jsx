import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ToolGuidePage from './pages/ToolGuidePage';
import ResourcesPage from './pages/ResourcesPage';
import ProgressPage from './pages/ProgressPage';
import Module01 from './modules/day1/Module01-AIFundamentals';
import Module02 from './modules/day1/Module02-Documentation';
import Module03 from './modules/day1/Module03-DataAnalysis';
import Module04 from './modules/day2/Module04-QualityManagement';
import Module05 from './modules/day2/Module05-ProductionPlanning';
import Module06 from './modules/day2/Module06-SafetyGovernance';
import Module07 from './modules/day3/Module07-AdvancedPrompting';
import Module08 from './modules/day3/Module08-PredictiveMaintenance';
import Module09 from './modules/day3/Module09-DashboardsAutomation';
import Module10 from './modules/day3/Module10-CapstoneAdoption';

const moduleRoutes = [
  { path: '/day1/module1', component: Module01 },
  { path: '/day1/module2', component: Module02 },
  { path: '/day1/module3', component: Module03 },
  { path: '/day2/module4', component: Module04 },
  { path: '/day2/module5', component: Module05 },
  { path: '/day2/module6', component: Module06 },
  { path: '/day3/module7', component: Module07 },
  { path: '/day3/module8', component: Module08 },
  { path: '/day3/module9', component: Module09 },
  { path: '/day3/module10', component: Module10 },
];

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<Layout />}>
        <Route path="/tools" element={<ToolGuidePage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        {moduleRoutes.map(({ path, component: Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Route>
    </Routes>
  );
}

export default App;
