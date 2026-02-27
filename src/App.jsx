import React, { useState } from 'react';
import './index.css';
import { AppProvider } from './store/AppContext';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InstrumentList from './components/InstrumentList';
import SignalList from './components/SignalList';
import CableList from './components/CableList';
import JBList from './components/JBList';
import PanelList from './components/PanelList';
import SkidList from './components/SkidList';
import MountingTypicalList from './components/MountingTypicalList';
import MTOView from './components/MTOView';
import CoordinatedView from './components/CoordinatedView';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'instruments': return <InstrumentList />;
      case 'signals': return <SignalList />;
      case 'cables': return <CableList />;
      case 'jbs': return <JBList />;
      case 'panels': return <PanelList />;
      case 'skids': return <SkidList />;
      case 'typical_mountings': return <MountingTypicalList />;
      case 'mto': return <MTOView />;
      case 'coordinated': return <CoordinatedView />;
      default: return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="app">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
