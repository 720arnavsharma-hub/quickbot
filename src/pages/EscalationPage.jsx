import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const EscalationPage = () => {
  const { tickets, conversations, resolveTicket, deleteTicket, sendMessageAsAgent } = useAppContext();
  const [activeTicketId, setActiveTicketId] = useState(null);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const activeTicket = tickets.find(t => t.id === activeTicketId);
  const activeConv = activeTicket ? conversations.find(c => c.id === activeTicket.conversationId) : null;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConv) return;
    sendMessageAsAgent(activeConv.id, inputText);
    setInputText('');
  };

  return (
    <div className="escalation-page" style={{ display: 'flex', height: '100vh', background: 'var(--bg-primary)' }}>
      {/* Left Pane: Ticket List */}
      <div className="ticket-list-panel" style={{ width: '360px', borderRight: '1px solid var(--border)', background: 'var(--bg-secondary)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', display: 'flex', flexDirection: 'column' }}>
        <div className="ticket-list-header" style={{ padding: '24px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ margin: 0 }}>Escalation Queue</h2>
        </div>
        <div className="ticket-list" style={{ overflowY: 'auto', flex: 1 }}>
          {tickets.length === 0 ? (
            <div style={{ padding: '32px', color: 'var(--text-secondary)', textAlign: 'center' }}>No pending escalations</div>
          ) : (
            tickets.map(ticket => (
              <div 
                key={ticket.id} 
                onClick={() => setActiveTicketId(ticket.id)}
                className="ticket-card" 
                style={{ 
                  padding: '20px', 
                  borderBottom: '1px solid var(--border)', 
                  cursor: 'pointer', 
                  background: activeTicketId === ticket.id ? 'var(--bg-hover)' : 'transparent',
                  transition: 'background 0.2s' 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <strong style={{ fontSize: '14px', color: ticket.status === 'resolved' ? 'var(--text-secondary)' : 'white' }}>{ticket.id}</strong>
                  <span style={{ 
                    color: ticket.priority === 'high' || ticket.priority === 'critical' ? '#f06292' : 'var(--accent)',
                    background: ticket.priority === 'high' || ticket.priority === 'critical' ? 'rgba(240, 98, 146, 0.1)' : 'rgba(0, 168, 132, 0.1)',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}>
                    {ticket.priority.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Status: <span style={{ color: ticket.status === 'resolved' ? 'var(--accent)' : 'white' }}>{ticket.status}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {ticket.status !== 'resolved' && (
                    <button onClick={(e) => { e.stopPropagation(); resolveTicket(ticket.id); }} style={{ flex: 1, padding: '8px', background: 'var(--text-primary)', color: 'var(--text-inverse)', border: 'none', borderRadius: '16px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Resolve</button>
                  )}
                  <button onClick={(e) => { e.stopPropagation(); deleteTicket(ticket.id); if(activeTicketId === ticket.id) setActiveTicketId(null); }} style={{ flex: ticket.status === 'resolved' ? 1 : 0, padding: '8px 16px', background: 'transparent', color: 'var(--danger)', border: '1px solid var(--danger)', borderRadius: '16px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Pane: Ticket Detail & Chat */}
      <div className="ticket-detail-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {!activeConv ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span className="material-icons-round" style={{ fontSize: '64px', color: 'var(--bg-tertiary)', marginBottom: '16px' }}>assignment</span>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Select a ticket to view conversation and reply as an agent</p>
          </div>
        ) : (
          <>
            <div style={{ padding: '24px', background: 'var(--bg-secondary)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 8px 0' }}>Chat with {activeConv.userName}</h3>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Ticket: {activeTicket.id} | Priority: {activeTicket.priority}</span>
              </div>
            </div>
            
            <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeConv.messages.map(msg => (
                <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-start' : 'flex-end' }}>
                  <div style={{ 
                    maxWidth: '65%', 
                    padding: '12px 16px', 
                    borderRadius: '8px', 
                    background: msg.sender === 'user' ? 'var(--bg-secondary)' : 'var(--accent)',
                    color: msg.sender === 'user' ? 'var(--text-primary)' : 'white'
                  }}>
                    <div style={{ marginBottom: '4px', lineHeight: '1.4', whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                    <div style={{ fontSize: '11px', color: msg.sender === 'user' ? 'var(--text-secondary)' : 'rgba(255,255,255,0.7)', textAlign: 'right' }}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div style={{ padding: '24px', background: 'var(--bg-secondary)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderTop: '1px solid var(--border)' }}>
              <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px' }}>
                <input 
                  type="text" 
                  placeholder={activeTicket.status === 'resolved' ? "Ticket resolved. Cannot reply." : "Type a message to the user..."} 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={activeTicket.status === 'resolved'}
                  style={{ flex: 1, background: 'var(--bg-tertiary)', border: 'none', padding: '16px', borderRadius: '8px', color: 'white', outline: 'none', opacity: activeTicket.status === 'resolved' ? 0.5 : 1 }}
                />
                <button type="submit" disabled={!inputText.trim() || activeTicket.status === 'resolved'} style={{ background: 'var(--accent)', color: 'white', border: 'none', padding: '0 24px', borderRadius: '8px', cursor: inputText.trim() && activeTicket.status !== 'resolved' ? 'pointer' : 'default', opacity: inputText.trim() && activeTicket.status !== 'resolved' ? 1 : 0.5, fontWeight: 'bold' }}>
                  Reply
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EscalationPage;
