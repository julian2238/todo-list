import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.tsx'
import useAuthStore from './store/useAuthStore';

useAuthStore.getState().initializeAuth();

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          border: `1px solid var(--border-color)`,
        },
        success: {
          iconTheme: {
            primary: 'var(--text-primary)',
            secondary: 'var(--bg-primary)',
          },
        },
        error: {
          iconTheme: {
            primary: 'var(--error-color)',
            secondary: 'var(--bg-primary)',
          },
        },
      }}
    />
  </BrowserRouter>
)
