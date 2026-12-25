import React from 'react';
import ReactDOM from 'react-dom/client';
import { MasterApp } from './MasterApp';
import './suites/top40/preview/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MasterApp />
  </React.StrictMode>
);
