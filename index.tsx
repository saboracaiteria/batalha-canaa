import React from 'react';
import ReactDOM from 'react-dom/client';
import AppMod from './App.tsx';
import './index.css';

let App = AppMod;
while (App && typeof App !== 'function' && App.default) {
  App = App.default;
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}