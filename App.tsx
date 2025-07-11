import React, { useState } from 'react';
import { Sidebar, Page } from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import StaffPage from './pages/StaffPage';
import MedicalVisitsPage from './pages/MedicalVisitsPage';
import MedicineInventoryPage from './pages/MedicineInventoryPage';
import FireSafetyPage from './pages/FireSafetyPage';
import SafetyDrillsPage from './pages/SafetyDrillsPage';
import TrainingPage from './pages/TrainingPage';
import CertificatesPage from './pages/CertificatesPage';
import ReportsPage from './pages/ReportsPage';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard setActivePage={setActivePage} />;
      case 'staff':
        return <StaffPage />;
      case 'medicalVisits':
        return <MedicalVisitsPage />;
      case 'medicineInventory':
        return <MedicineInventoryPage />;
      case 'fireSafety':
        return <FireSafetyPage />;
      case 'safetyDrills':
        return <SafetyDrillsPage />;
      case 'training':
        return <TrainingPage />;
      case 'certificates':
        return <CertificatesPage />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-100 text-gray-800" dir="rtl">
      <Toaster position="bottom-center" reverseOrder={false} />
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="mr-20 flex-1 flex flex-col min-h-screen">
        <div className="flex-1 bg-gray-50 p-4 sm:p-6">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;