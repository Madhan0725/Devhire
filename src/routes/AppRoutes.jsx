import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// Layouts
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Auth Pages
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import EmailVerification from '../pages/Auth/EmailVerification';

// Dashboard Pages
import Dashboard from '../pages/Dashboard/Dashboard';
import JobTracker from '../pages/JobTracker/JobTracker';
import ResumeBuilder from '../pages/ResumeBuilder/ResumeBuilder';
import AICareerCoach from '../pages/AICareerCoach/AICareerCoach';
import InterviewPrep from '../pages/InterviewPrep/InterviewPrep';
import CalendarView from '../pages/Calendar/CalendarView';
import Analytics from '../pages/Analytics/Analytics';
import Settings from '../pages/Settings/Settings';
import NotFound from '../pages/NotFound/NotFound';

// Protected Route Wrapper (Bypassed)
const ProtectedRoute = ({ children }) => {
  return children;
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* App Routes */}
      <Route
        path="/"
        element={
          <DashboardLayout />
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="job-tracker" element={<JobTracker />} />
        <Route path="resume-builder" element={<ResumeBuilder />} />
        <Route path="ai-career-coach" element={<AICareerCoach />} />
        <Route path="interview-prep" element={<InterviewPrep />} />
        <Route path="calendar" element={<CalendarView />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Standalone Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
