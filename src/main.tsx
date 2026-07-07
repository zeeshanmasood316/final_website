// ============================================================
// APP ENTRY POINT - CineFest
// ============================================================
// This is where the React app starts
// The TRPCProvider wraps the app for API calls
// BrowserRouter handles page navigation
// ---------------------------------------------------------------

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';
import { TRPCProvider } from '@/providers/trpc';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TRPCProvider>
        {/* 
          App Container:
          - Centers the app on desktop
          - Full width on mobile
          - Max width 430px for phone-like experience
        */}
        <div className="app-container">
          <App />
        </div>
      </TRPCProvider>
    </BrowserRouter>
  </StrictMode>,
);
