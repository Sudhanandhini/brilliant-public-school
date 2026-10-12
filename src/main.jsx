import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tailwind.css';
// Lean Bootstrap: reboot + grid (incl. display/flex/spacing utilities) (no unused component CSS)
import 'bootstrap/dist/css/bootstrap-reboot.min.css';
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import './styles/main.css';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
