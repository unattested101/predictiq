import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import Dashboard from './pages/Dashboard';
import SiteMap from './pages/SiteMap';
import Assets from './pages/Assets';
import AssetDetail from './pages/AssetDetail';
import Alerts from './pages/Alerts';
import WorkOrders from './pages/WorkOrders';
import Analytics from './pages/Analytics';
import AIAssistant from './pages/AIAssistant';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex" style={{ minHeight: '100vh', background: '#0f172a' }}>
        <Sidebar />
        <div className="flex-1 flex flex-col" style={{ marginLeft: '240px' }}>
          <TopBar />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/"             element={<Dashboard />} />
              <Route path="/map"          element={<SiteMap />} />
              <Route path="/assets"       element={<Assets />} />
              <Route path="/assets/:id"   element={<AssetDetail />} />
              <Route path="/alerts"       element={<Alerts />} />
              <Route path="/work-orders"  element={<WorkOrders />} />
              <Route path="/analytics"    element={<Analytics />} />
              <Route path="/ai"           element={<AIAssistant />} />
              <Route path="/settings"     element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
