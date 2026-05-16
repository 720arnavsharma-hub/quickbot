import React from 'react';
import { useAppContext } from './context/AppContext';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import ChatPage from './pages/ChatPage';
import DashboardPage from './pages/DashboardPage';
import EscalationPage from './pages/EscalationPage';
import KnowledgeBasePage from './pages/KnowledgeBasePage';

function App() {
  const { currentView, currentUser } = useAppContext();

  if (!currentUser) {
    return <LoginPage />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'chat':
        return <ChatPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'escalation':
        return <EscalationPage />;
      case 'kb':
        return <KnowledgeBasePage />;
      default:
        return currentUser.role === 'user' ? <ChatPage /> : <EscalationPage />;
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <main style={{ flex: 1, position: 'relative', background: 'var(--bg-primary)' }}>
        {renderView()}
      </main>
    </div>
  );
}

export default App;
