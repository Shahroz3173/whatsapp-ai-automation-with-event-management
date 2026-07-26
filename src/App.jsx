import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import AdminLayout from './admin/AdminLayout';
import Overview from './admin/pages/Overview';
import Customers from './admin/pages/Customers';
import Leads from './admin/pages/Leads';
import Conversations from './admin/pages/Conversations';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-white font-sans overflow-x-hidden selection:bg-primary/30">
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="customers" element={<Customers />} />
            <Route path="leads" element={<Leads />} />
            <Route path="conversations" element={<Conversations />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
