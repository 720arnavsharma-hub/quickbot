import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AppProvider } from './context/AppContext.jsx';

import './styles/global.css';
import './styles/components.css';
import './styles/chat.css';
import './styles/dashboard.css';
import './styles/escalation.css';
import './styles/knowledgebase.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>,
);
