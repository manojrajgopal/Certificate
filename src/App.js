// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CertificatePage from './CertificatePage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="https://www.excerptech.com" replace />} />
          <Route path="/certificate/:regNo" element={<CertificatePage />} />
          <Route path="/certificate" element={<CertificatePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;