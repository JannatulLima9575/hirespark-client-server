// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// Router Setup
import { RouterProvider } from 'react-router-dom';
import { router } from './Router/Router.jsx';
// Context Providers
import AuthProvider from './Provider/AuthProvider.jsx';
// Toastify for Notifications
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer position="top-center" autoClose={2000} />
    </AuthProvider>
  </StrictMode>
);