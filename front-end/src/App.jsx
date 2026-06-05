import React from 'react';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LogIn } from 'lucide-react';
import Login from './pages/Login';
import Register from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import FloodAlerts from './pages/FloodAlerts';
import RainfallAnalytics from './pages/RainfallAnalytics';
import Users from './pages/Users';
import Settings from './pages/Settings';


function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/flood-alerts" element={<FloodAlerts />} />
        <Route path="/rainfall-analytics" element={<RainfallAnalytics />} />
        <Route path="/users" element={<Users />} />
        <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;