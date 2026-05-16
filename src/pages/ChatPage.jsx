import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const ChatPage = () => {
  const { conversations, activeConversationId, sendMessageToBot } = useAppContext();
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const activeConv = conversations.find(c => c.id === activeConversationId);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessageToBot(inputText);
    setInputText('');
  };

  // seamless escalation, no modal required.

  return (
    <div className="chat-page" style={{ position: 'relative' }}>


      <div className="chat-list-panel">
        <div className="chat-list-header">
          <h2>Chats</h2>
        </div>
        <div className="chat-list" style={{ overflowY: 'auto' }}>
          {conversations.map(conv => (
            <div key={conv.id} className={`chat-list-item ${conv.id === activeConversationId ? 'active' : ''}`} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', gap: '12px', cursor: 'pointer', background: conv.id === activeConversationId ? 'var(--bg-hover)' : 'transparent' }}>
              <div className="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {conv.userName.charAt(0)}
              </div>
              <div className="chat-list-info" style={{ flex: 1 }}>
                <div className="name-time" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="name" style={{ fontWeight: '600' }}>{conv.userName}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {conv.messages.length > 0 ? new Date(conv.messages[conv.messages.length - 1].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                  </span>
                </div>
                <div className="preview" style={{ fontSize: '13px', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {conv.messages[conv.messages.length - 1]?.text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="chat-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
        <div className="chat-header" style={{ padding: '16px', background: 'var(--bg-secondary)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="avatar bot-avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="material-icons-round" style={{ color: 'white', fontSize: '24px' }}>support_agent</span>
            </div>
            <div className="bot-info">
              <h2 style={{ fontSize: '16px', margin: 0 }}>QuickBot</h2>
              <span className="status" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Online</span>
            </div>
          </div>
        </div>
        <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {activeConv?.messages.map((msg, idx) => (
            <div key={msg.id} className={`message-wrapper ${msg.sender === 'user' ? 'outgoing' : 'incoming'}`} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              <div className="message-bubble" style={{ maxWidth: '65%', padding: '8px 12px', borderRadius: '8px', background: msg.sender === 'user' ? 'var(--bg-outgoing)' : 'var(--bg-incoming)' }}>
                <div style={{ marginBottom: '4px', lineHeight: '1.4', whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                <div className="timestamp" style={{ fontSize: '11px', color: 'var(--text-secondary)', textAlign: 'right' }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
                </div>
              </div>
              
              {msg.quickReplies && idx === activeConv.messages.length - 1 && activeConv.status !== 'escalated' && (
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                  {msg.quickReplies.map((reply, i) => (
                    <button 
                      key={i} 
                      onClick={() => sendMessageToBot(reply)}
                      style={{ background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)', padding: '6px 12px', borderRadius: '16px', fontSize: '12px', cursor: 'pointer', transition: 'background 0.2s' }}
                      onMouseOver={(e) => { e.target.style.background = 'rgba(0, 168, 132, 0.1)'; }}
                      onMouseOut={(e) => { e.target.style.background = 'transparent'; }}
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          {/* Seamless Agent Transfer Badge */}
          {activeConv?.status === 'escalated' && (
             <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
               <div style={{ background: 'rgba(0, 168, 132, 0.15)', color: 'var(--accent)', border: '1px solid rgba(0, 168, 132, 0.3)', padding: '8px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                 <span className="material-icons-round" style={{ fontSize: '16px' }}>support_agent</span>
                 You are connected to a Live Agent
               </div>
             </div>
          )}

          <div ref={chatEndRef} />
        </div>
        <div className="chat-input-area" style={{ padding: '16px', background: 'var(--bg-secondary)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}>
          <form onSubmit={handleSend} className="input-form" style={{ display: 'flex', gap: '12px' }}>
            <input 
              type="text" 
              placeholder="Type a message" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="message-input"
              style={{ flex: 1, background: 'var(--bg-tertiary)', border: 'none', padding: '12px 16px', borderRadius: '8px', color: 'white', outline: 'none' }}
            />
            <button type="submit" className="send-btn" disabled={!inputText.trim()} style={{ background: 'var(--accent)', color: 'white', border: 'none', width: '44px', height: '44px', borderRadius: '50%', cursor: inputText.trim() ? 'pointer' : 'default', opacity: inputText.trim() ? 1 : 0.5 }}>
              <span className="material-icons-round">send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
