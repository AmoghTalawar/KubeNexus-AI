import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ClusterOverview from './pages/ClusterOverview';
import AlertsManagement from './pages/AlertsManagement';
import AskAI from './pages/AskAI';
import ClusterSettings from './pages/ClusterSettings';
import DependencyGraph from './pages/DependencyGraph';
import DeploymentManagement from './pages/DeploymentManagement';
import IncidentInvestigation from './pages/IncidentInvestigation';
import LivePodResources from './pages/LivePodResources';
import LogExplorer from './pages/LogExplorer';
import MetricExplorer from './pages/MetricExplorer';
import PodAnomalies from './pages/PodAnomalies';
import TopologyGraph from './pages/TopologyGraph';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Redirect root to overview */}
          <Route index element={<Navigate to="/overview" replace />} />
          
          <Route path="overview" element={<ClusterOverview />} />
          <Route path="anomalies" element={<PodAnomalies />} />
          <Route path="topology" element={<TopologyGraph />} />
          <Route path="askai" element={<AskAI />} />
          <Route path="logs" element={<LogExplorer />} />
          <Route path="alerts" element={<AlertsManagement />} />
          
          {/* Other routes that might be linked */}
          <Route path="alerts/incident/:id" element={<IncidentInvestigation />} />
          <Route path="deployments" element={<DeploymentManagement />} />
          <Route path="settings" element={<ClusterSettings />} />
          <Route path="dependencies" element={<DependencyGraph />} />
          <Route path="resources" element={<LivePodResources />} />
          <Route path="metrics" element={<MetricExplorer />} />
          
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/overview" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
