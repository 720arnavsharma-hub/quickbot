import React from 'react';
import { useAppContext } from '../context/AppContext';

const Sidebar = () => {
  const { currentView, navigateTo, currentUser, setCurrentUser } = useAppContext();

  if (!currentUser) return null;

  return (
    <nav className="sidebar">
      <div className="brand-icon">
        <span className="material-icons-round" style={{ color: 'white', marginTop: '9px', display: 'block', textAlign: 'center' }}>support_agent</span>
      </div>
      <div className="nav-items" style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
        
        {currentUser.role === 'user' && (
          <button 
            className={`nav-btn ${currentView === 'chat' ? 'active' : ''}`} 
            onClick={() => navigateTo('chat')}
            title="Chat"
            style={{ background: 'transparent', border: 'none', color: currentView === 'chat' ? 'var(--accent)' : 'var(--text-secondary)', cursor: 'pointer', padding: '10px' }}
          >
            <span className="material-icons-round">chat</span>
          </button>
        )}

        {currentUser.role === 'agent' && (
          <button 
            className={`nav-btn ${currentView === 'escalation' ? 'active' : ''}`} 
            onClick={() => navigateTo('escalation')}
            title="Live Escaltions Queue"
            style={{ background: 'transparent', border: 'none', color: currentView === 'escalation' ? 'var(--accent)' : 'var(--text-secondary)', cursor: 'pointer', padding: '10px' }}
          >
            <span className="material-icons-round">assignment_late</span>
          </button>
        )}

        {currentUser.role === 'agent' && (
          <button 
            className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`} 
            onClick={() => {
              if (currentView === 'dashboard') return;
              const pwd = window.prompt("Enter Manager Password (hint: admin123):");
              if (pwd === "admin123") {
                navigateTo('dashboard');
              } else if (pwd !== null) {
                alert("Incorrect password");
              }
            }}
            title="Manager Analytics"
            style={{ background: 'transparent', border: 'none', color: currentView === 'dashboard' ? 'var(--accent)' : 'var(--text-secondary)', cursor: 'pointer', padding: '10px' }}
          >
            <span className="material-icons-round">analytics</span>
          </button>
        )}

        {currentUser.role === 'agent' && (
          <button 
            className={`nav-btn ${currentView === 'kb' ? 'active' : ''}`} 
            onClick={() => {
              if (currentView === 'kb') return;
              const pwd = window.prompt("Enter Manager Password to edit KB (hint: admin123):");
              if (pwd === "admin123") {
                navigateTo('kb');
              } else if (pwd !== null) {
                alert("Incorrect password");
              }
            }}
            title="Knowledge Base"
            style={{ background: 'transparent', border: 'none', color: currentView === 'kb' ? 'var(--accent)' : 'var(--text-secondary)', cursor: 'pointer', padding: '10px' }}
          >
            <span className="material-icons-round">library_books</span>
          </button>
        )}

      </div>
      <div style={{ marginTop: 'auto', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
         <button 
            onClick={() => setCurrentUser(null)}
            title="Logout"
            style={{ background: 'transparent', border: 'none', color: '#f06292', cursor: 'pointer', padding: '10px' }}
          >
            <span className="material-icons-round">logout</span>
          </button>
      </div>
    </nav>
  );
};

export default Sidebar;
