import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/Immanuel-portfolio">
      <ThemeProvider defaultTheme="default" storageKey="immanuel-theme">
        <SmoothScrollProvider>
          <App />
        </SmoothScrollProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
