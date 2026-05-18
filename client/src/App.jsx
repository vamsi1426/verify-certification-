import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import VerifyPage from './pages/VerifyPage';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';

import DashboardLayout from './pages/dashboard/DashboardLayout';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import IssueCertificate from './pages/dashboard/IssueCertificate';

// Staff Dashboard Pages
import NewStudent from './pages/dashboard/staff/NewStudent';
import StudentList from './pages/dashboard/staff/StudentList';
import IssuedCertificates from './pages/dashboard/staff/IssuedCertificates';
import AuditLogs from './pages/dashboard/staff/AuditLogs';
import Settings from './pages/dashboard/staff/Settings';

// Student Dashboard Pages
import StudentDashboard from './pages/dashboard/student/StudentDashboard';
import StudentProfile from './pages/dashboard/student/StudentProfile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/verify" element={<VerifyPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Staff Dashboard Routes */}
        <Route path="/dashboard/staff" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="issue" element={<IssueCertificate />} />
          <Route path="certificates" element={<IssuedCertificates />} />
          <Route path="students" element={<StudentList />} />
          <Route path="new-student" element={<NewStudent />} />
          <Route path="audit" element={<AuditLogs />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Student Dashboard Routes */}
        <Route path="/dashboard/student" element={<DashboardLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="profile" element={<StudentProfile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
