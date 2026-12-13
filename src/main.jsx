import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import '@fontsource/anton/latin-400';
import '@fontsource/anton/latin-ext-400';
import '@fontsource-variable/archivo/wght';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Mode hors ligne : le service worker (build/sw.js, écrit au build) garde le site consultable sans réseau.
// En développement, il n'est pas enregistré, pour toujours voir la dernière version du code.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
