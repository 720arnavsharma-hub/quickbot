import React from 'react';
import { useAppContext } from '../context/AppContext';

const DashboardPage = () => {
  const { metrics, conversations } = useAppContext();

  return (
    <div className="dashboard-page" style={{ padding: '32px', overflowY: 'auto', height: '100vh' }}>
      <h1 style={{ fontSize: '28px', margin: '0 0 8px 0' }}>Dashboard</h1>
      <p className="subtitle" style={{ color: 'var(--text-secondary)', margin: '0 0 32px 0' }}>Overview of bot performance</p>
      
      <div className="metrics-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <div className="metric-card" style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
          <div className="metric-title" style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Total Chats</div>
          <div className="metric-value" style={{ fontSize: '36px', fontWeight: 'bold' }}>{metrics.totalChats}</div>
        </div>
        <div className="metric-card" style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
          <div className="metric-title" style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Resolved</div>
          <div className="metric-value" style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--accent)' }}>{metrics.resolved}</div>
        </div>
        <div className="metric-card" style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
          <div className="metric-title" style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Escalated</div>
          <div className="metric-value" style={{ fontSize: '36px', fontWeight: 'bold', color: '#f06292' }}>{metrics.escalated}</div>
        </div>
        <div className="metric-card" style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
          <div className="metric-title" style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>Avg Response</div>
          <div className="metric-value" style={{ fontSize: '36px', fontWeight: 'bold' }}>{metrics.avgResponseTime}s</div>
        </div>
      </div>

      <h2>Recent Conversations</h2>
      <div className="recent-convs" style={{ background: 'var(--bg-secondary)', borderRadius: '16px', padding: '24px', marginTop: '16px', border: '1px solid var(--border)' }}>
        {conversations.map(conv => (
          <div key={conv.id} style={{ padding: '16px 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {conv.userName.charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>{conv.userName}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{new Date(conv.createdAt).toLocaleString()}</div>
              </div>
            </div>
            <span style={{ 
              color: conv.status === 'escalated' ? '#f06292' : (conv.status === 'resolved' ? 'var(--accent)' : '#64b5f6'),
              background: conv.status === 'escalated' ? 'rgba(240, 98, 146, 0.1)' : (conv.status === 'resolved' ? 'rgba(0, 168, 132, 0.1)' : 'rgba(100, 181, 246, 0.1)'),
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              {conv.status.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
