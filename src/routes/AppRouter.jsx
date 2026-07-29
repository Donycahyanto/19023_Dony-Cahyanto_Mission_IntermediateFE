import React from 'react';
import './index.css';
import { BrowserRouter, Routes } from 'react-router-dom';
import Approuter from './routes/Approuter';

function App() {
  return (
    <BrowserRouter>
      <Approuter />
    </BrowserRouter>
  );
}

export default App;
