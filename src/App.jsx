import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import OrderForm from './components/OrderForm';
import TrackingDashboard from './components/TrackingDashboard';
import MetricsView from './components/MetricsView';
import { loadApplications, resetDemoData, saveApplications } from './utils/storage';

export default function App() {
  const [activeView, setActiveView] = useState('landing');
  const [applications, setApplications] = useState(() => loadApplications());
  const [selectedAppId, setSelectedAppId] = useState(() => loadApplications()[0]?.id);

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  const handleOrderCreated = (newApp) => {
    setApplications((prev) => [newApp, ...prev]);
    setSelectedAppId(newApp.id);
    setActiveView('tracking');
  };

  const handleUpdateApp = (updatedApp) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === updatedApp.id ? updatedApp : a))
    );
  };

  const handleResetDemo = () => {
    const initial = resetDemoData();
    setApplications(initial);
    setSelectedAppId(initial[0].id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        onResetDemo={handleResetDemo}
      />

      <main className="flex-1">
        {activeView === 'landing' && (
          <LandingPage
            onStartOrder={() => setActiveView('order')}
            onGoToTracking={() => setActiveView('tracking')}
          />
        )}

        {activeView === 'order' && (
          <OrderForm
            onCancel={() => setActiveView('landing')}
            onOrderCreated={handleOrderCreated}
          />
        )}

        {activeView === 'tracking' && (
          <TrackingDashboard
            applications={applications}
            selectedAppId={selectedAppId}
            onSelectApp={setSelectedAppId}
            onUpdateApp={handleUpdateApp}
          />
        )}

        {activeView === 'metrics' && <MetricsView />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        eSahayak Product Engineer Intern Take-Home Prototype · Simulated frontend state (localStorage), not connected to live GSTN APIs.
      </footer>
    </div>
  );
}
