// App.js
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CertificatePage from './CertificatePage';
import './App.css';

// Component to force redirect to external URL
const RedirectToExternal = ({ url }) => {
  useEffect(() => {
    window.location.href = url;
  }, [url]);

  return null; // nothing to render
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Redirect / to external site */}
          <Route path="/" element={<RedirectToExternal url="https://www.excerptech.com" />} />

          {/* Keep /certificate/:regNo as is */}
          <Route path="/certificate/:regNo" element={<CertificatePage />} />

          {/* Redirect /certificate to external site */}
          <Route path="/certificate" element={<RedirectToExternal url="https://www.excerptech.com" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
