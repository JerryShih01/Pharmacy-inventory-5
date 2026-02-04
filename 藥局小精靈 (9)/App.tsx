import React, { useState } from 'react';
import { Header } from './components/Header';
import { RequestForm } from './components/RequestForm';
import { RequestList } from './components/RequestList';
import { ShortageManager } from './components/ShortageManager';
import { ReportView } from './components/ReportView';

const App: React.FC = () => {
  const [currentView, setView] = useState<'form' | 'list' | 'shortage' | 'report'>('form');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header currentView={currentView} setView={setView} />
      
      <main className="flex-grow">
        {currentView === 'form' && <RequestForm />}
        {currentView === 'list' && <RequestList />}
        {currentView === 'shortage' && <ShortageManager />}
        {currentView === 'report' && <ReportView />}
      </main>

      <footer className="bg-slate-800 text-slate-400 py-6 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm">
          <p>© {new Date().getFullYear()} 藥局小精靈 Inventory Helper.</p>
          <p className="mt-2 text-xs opacity-70">
            System Status: Online | Data Sync: Supabase Cloud Database
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;