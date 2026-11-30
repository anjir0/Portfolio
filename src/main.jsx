import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider } from './theme.jsx';
import '../styles.css';

const root = document.getElementById('root');
const Page = () => <App page={root.dataset.page || 'home'} />;

createRoot(root).render(
  <React.StrictMode>
    <ThemeProvider><Page /></ThemeProvider>
  </React.StrictMode>,
);
