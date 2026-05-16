import React, { createContext, useContext, useState, useEffect } from 'react';
import { searchKnowledgeBase, defaultArticles } from '../services/knowledgeBase';
import { processMessage } from '../services/aiEngine';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Auth state
  const [currentUser, setCurrentUser] = useState(null);

  // Navigation state (hash-based routing)
  const [currentView, setCurrentView] = useState('chat'); // chat, dashboard, escalation, kb

  // Knowledge Base state
  const [knowledgeBase, setKnowledgeBase] = useState(defaultArticles);

  // Conversations state
  const [conversations, setConversations] = useState([
    {
      id: 'conv-1',
      userId: 'user-1',
      userName: 'John Doe',
      messages: [
        { id: 'm1', text: 'Hi, I need help.', sender: 'user', timestamp: new Date(Date.now() - 100000).toISOString() },
        { id: 'm2', text: 'Hello John! How can I help you today?', sender: 'bot', timestamp: new Date(Date.now() - 90000).toISOString() }
      ],
      status: 'active', // active, resolved, escalated
      createdAt: new Date().toISOString()
    }
  ]);

  // Current active conversation for the chat view
  const [activeConversationId, setActiveConversationId] = useState('conv-1');

  // Tickets (Escalation) state
  const [tickets, setTickets] = useState([]);

  // Metrics state
  const [metrics, setMetrics] = useState({
    totalChats: 1,
    resolved: 0,
    escalated: 0,
    avgResponseTime: 2.5 // seconds
  });

  // --- Actions ---

  const sendMessageToBot = (text) => {
    // 1. Add user message
    const newMessage = { id: `m-${Date.now()}`, text, sender: 'user', timestamp: new Date().toISOString() };
    
    setConversations(prev => prev.map(conv => {
      if (conv.id === activeConversationId) {
        return { ...conv, messages: [...conv.messages, newMessage] };
      }
      return conv;
    }));

    // If already escalated to human, don't trigger AI responses
    const activeConv = conversations.find(c => c.id === activeConversationId);
    if (activeConv?.status === 'escalated') {
      return;
    }

    // 2. Generate bot response (simulate delay)
    setTimeout(() => {
      const currentMessages = conversations.find(c => c.id === activeConversationId)?.messages || [];
      const result = processMessage(text, knowledgeBase, currentMessages);
      const botMessage = { 
        id: `m-${Date.now()+1}`, 
        text: result.response, 
        sender: 'bot',
        confidence: result.confidence,
        timestamp: new Date().toISOString() 
      };

      setConversations(prev => prev.map(conv => {
        if (conv.id === activeConversationId) {
          return { ...conv, messages: [...conv.messages, botMessage] };
        }
        return conv;
      }));

      // 3. Handle Escalation
      if (result.shouldEscalate) {
        handleEscalation(activeConversationId, text, result.confidence);
      }
    }, 1000);
  };

  const handleEscalation = (conversationId, lastQuery, confidence) => {
    // Mark conversation as escalated
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId ? { ...conv, status: 'escalated' } : conv
    ));

    // Update metrics
    setMetrics(prev => ({ ...prev, escalated: prev.escalated + 1 }));

    // Create ticket
    const newTicket = {
      id: `ticket-${Date.now()}`,
      conversationId,
      status: 'open',
      priority: confidence < 30 ? 'high' : 'medium',
      createdAt: new Date().toISOString(),
      notes: ''
    };
    setTickets(prev => [newTicket, ...prev]);
  };

  const sendMessageAsAgent = (conversationId, text) => {
    const newMessage = { id: `m-${Date.now()}`, text, sender: 'bot', timestamp: new Date().toISOString() };
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return { ...conv, messages: [...conv.messages, newMessage] };
      }
      return conv;
    }));
  };

  const resolveTicket = (ticketId) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: 'resolved' } : t));
    // Optionally resolve the conversation too
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      setConversations(prev => prev.map(conv => 
        conv.id === ticket.conversationId ? { ...conv, status: 'resolved' } : conv
      ));
      setMetrics(prev => ({ ...prev, resolved: prev.resolved + 1 }));
    }
  };

  const deleteTicket = (ticketId) => {
    setTickets(prev => prev.filter(t => t.id !== ticketId));
  };

  const navigateTo = (view) => {
    setCurrentView(view);
  };

  const value = {
    currentUser,
    setCurrentUser,
    currentView,
    navigateTo,
    knowledgeBase,
    setKnowledgeBase,
    conversations,
    activeConversationId,
    setActiveConversationId,
    sendMessageToBot,
    sendMessageAsAgent,
    resolveTicket,
    deleteTicket,
    tickets,
    setTickets,
    metrics,
    setMetrics
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
