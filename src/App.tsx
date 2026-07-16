import React, { useState } from 'react';
import { Page, User, Notification } from './types';
import { mockUser, mockCourses, mockAssignments, mockNotifications } from './data/mockData';

import LoginPage from './components/auth/LoginPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';
import Sidebar from './components/layout/Sidebar';
import DashboardPage from './components/dashboard/DashboardPage';
import CoursesPage from './components/courses/CoursesPage';
import AssignmentsPage from './components/assignments/AssignmentsPage';
import NotificationsPage from './components/notifications/NotificationsPage';
import ProfilePage from './components/profile/ProfilePage';

export default function App() {
  const [page, setPage] = useState<Page>('login');
  const [user, setUser] = useState<User>(mockUser);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const handleLogin = () => setPage('dashboard');
  const handleLogout = () => setPage('login');
  const handleNavigate = (p: Page) => setPage(p);

  const handleMarkRead = (id: string) => {
    setNotifications(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  };
  const handleMarkAllRead = () => {
    setNotifications(ns => ns.map(n => ({ ...n, read: true })));
  };
  const handleDeleteNotification = (id: string) => {
    setNotifications(ns => ns.filter(n => n.id !== id));
  };
  const handleUpdateUser = (updates: Partial<User>) => {
    setUser(u => ({ ...u, ...updates }));
  };

  // Auth pages
  if (page === 'login') return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
  if (page === 'forgot-password') return <ForgotPasswordPage onNavigate={handleNavigate} />;

  // App layout
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        currentPage={page}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        notifications={notifications}
        userName={user.name}
        userEmail={user.email}
      />

      {/* Main content area */}
      <main className="flex-1 lg:ml-60 min-h-screen flex flex-col">
        {/* Mobile top offset */}
        <div className="lg:hidden h-14" />

        {page === 'dashboard' && (
          <DashboardPage
            user={user}
            courses={mockCourses}
            assignments={mockAssignments}
            notifications={notifications}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'courses' && (
          <CoursesPage
            courses={mockCourses}
            notifications={notifications}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'assignments' && (
          <AssignmentsPage
            assignments={mockAssignments}
            notifications={notifications}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'notifications' && (
          <NotificationsPage
            notifications={notifications}
            onMarkRead={handleMarkRead}
            onMarkAllRead={handleMarkAllRead}
            onDeleteNotification={handleDeleteNotification}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'profile' && (
          <ProfilePage
            user={user}
            courses={mockCourses}
            notifications={notifications}
            onNavigate={handleNavigate}
            onUpdateUser={handleUpdateUser}
          />
        )}
      </main>
    </div>
  );
}
