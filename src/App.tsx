import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardLayout from './components/layout/DashboardLayout';
import SuperAdminDashboard from './pages/dashboard/SuperAdminDashboard';
import SchoolAdminDashboard from './pages/dashboard/SchoolAdminDashboard';
import TeacherDashboard from './pages/dashboard/TeacherDashboard';
import MyClassesPage from './pages/dashboard/MyClassesPage';
import MyStudentsPage from './pages/dashboard/MyStudentsPage';
import GradesEntryPage from './pages/dashboard/GradesEntryPage';
import HomeworkPage from './pages/dashboard/HomeworkPage';
import ResourcesPage from './pages/dashboard/ResourcesPage';
import StatsPage from './pages/dashboard/StatsPage';
import ParentDashboard from './pages/dashboard/ParentDashboard';
import ChildrenPage from './pages/dashboard/ChildrenPage';
import MessagesPage from './pages/dashboard/MessagesPage';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import MyGradesPage from './pages/dashboard/MyGradesPage';
import CalculatorPage from './pages/dashboard/CalculatorPage';
import RewardsPage from './pages/dashboard/RewardsPage';
import NotificationsPage from './pages/dashboard/NotificationsPage'; // Ajout de l'importation
import SchoolsPage from './pages/dashboard/SchoolsPage';
import UsersPage from './pages/dashboard/UsersPage';
import SubscriptionsPage from './pages/dashboard/SubscriptionsPage';
import AnalyticsPage from './pages/dashboard/AnalyticsPage';
import SupportPage from './pages/dashboard/SupportPage';
import SettingsPage from './pages/dashboard/SettingsPage';
import StudentsPage from './pages/dashboard/StudentsPage';
import TeachersPage from './pages/dashboard/TeachersPage';
import ClassesPage from './pages/dashboard/ClassesPage';
import GradesPage from './pages/dashboard/GradesPage';
import AttendancePage from './pages/dashboard/AttendancePage';
import SchedulePage from './pages/dashboard/SchedulePage';
import PaymentsPage from './pages/dashboard/PaymentsPage';
import ReportsPage from './pages/dashboard/ReportsPage';
import { useThemeStore } from './store/themeStore';
import './styles/globals.css';

function App() {
  const { theme } = useThemeStore();

  return (
    <div className={`${theme} transition-all duration-500`}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-950">
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route path="super-admin" element={<SuperAdminDashboard />} />
              <Route path="school-admin" element={<SchoolAdminDashboard />} />
              <Route path="teacher" element={<TeacherDashboard />} />
              <Route path="my-classes" element={<MyClassesPage />} />
              <Route path="my-students" element={<MyStudentsPage />} />
              <Route path="grades-entry" element={<GradesEntryPage />} />
              <Route path="homework" element={<HomeworkPage />} />
              <Route path="resources" element={<ResourcesPage />} />
              <Route path="stats" element={<StatsPage />} />
              <Route path="parent" element={<ParentDashboard />} />
              <Route path="children" element={<ChildrenPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="student" element={<StudentDashboard />} />
              <Route path="my-grades" element={<MyGradesPage />} />
              <Route path="calculator" element={<CalculatorPage />} />
              <Route path="rewards" element={<RewardsPage />} />
              <Route path="notifications" element={<NotificationsPage />} /> {/* Ajout de la route */}
              <Route path="schools" element={<SchoolsPage />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="subscriptions" element={<SubscriptionsPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="support" element={<SupportPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="students" element={<StudentsPage />} />
              <Route path="teachers" element={<TeachersPage />} />
              <Route path="classes" element={<ClassesPage />} />
              <Route path="grades" element={<GradesPage />} />
              <Route path="attendance" element={<AttendancePage />} />
              <Route path="schedule" element={<SchedulePage />} />
              <Route path="payments" element={<PaymentsPage />} />
              <Route path="reports" element={<ReportsPage />} />
            </Route>
          </Routes>
        </Router>
      </div>
    </div>
  );
}

export default App;