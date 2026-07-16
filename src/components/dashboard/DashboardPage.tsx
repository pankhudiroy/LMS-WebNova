import React from 'react';
import { User, Course, Assignment, Notification, Page } from '../../types';
import WelcomeBanner from './WelcomeBanner';
import StatsRow from './StatsRow';
import ProfileCard from './ProfileCard';
import ContinueLearning from './ContinueLearning';
import UpcomingDeadlines from './UpcomingDeadlines';
import TopBar from '../layout/TopBar';

interface DashboardPageProps {
  user: User;
  courses: Course[];
  assignments: Assignment[];
  notifications: Notification[];
  onNavigate: (page: Page) => void;
}

export default function DashboardPage({ user, courses, assignments, notifications, onNavigate }: DashboardPageProps) {
  const activeCourses = courses.filter(c => c.status === 'active');
  const upcomingAssignments = assignments
    .filter(a => a.status === 'pending' || a.status === 'overdue')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 4);

  return (
    <div className="flex flex-col min-h-full">
      <TopBar
        title="Dashboard"
        subtitle={`Welcome back, ${user.name.split(' ')[0]}!`}
        notifications={notifications}
        onNavigate={onNavigate}
      />
      <div className="flex-1 p-6 space-y-6 max-w-[1400px] w-full">
        <WelcomeBanner user={user} courses={courses} onNavigate={onNavigate} />
        <StatsRow user={user} courses={courses} assignments={assignments} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <ContinueLearning courses={activeCourses.slice(0, 3)} onNavigate={onNavigate} />
            <UpcomingDeadlines assignments={upcomingAssignments} onNavigate={onNavigate} />
          </div>
          <div>
            <ProfileCard user={user} courses={courses} onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    </div>
  );
}
