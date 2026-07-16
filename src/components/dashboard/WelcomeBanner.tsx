import React from 'react';
import { Rocket, BookOpen, TrendingUp } from 'lucide-react';
import { User, Course, Page } from '../../types';

interface WelcomeBannerProps {
  user: User;
  courses: Course[];
  onNavigate: (page: Page) => void;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function WelcomeBanner({ user, courses, onNavigate }: WelcomeBannerProps) {
  const avgProgress = Math.round(
    courses.filter(c => c.status === 'active').reduce((acc, c) => acc + c.progress, 0) /
    Math.max(courses.filter(c => c.status === 'active').length, 1)
  );

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-7 text-white shadow-xl">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 right-24 w-40 h-40 bg-white/5 rounded-full translate-y-1/2" />
      <div className="absolute top-1/2 right-12 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-blue-200 text-sm font-medium">{getGreeting()},</p>
          <h2 className="text-3xl font-bold">{user.name.split(' ')[0]} 👋</h2>
          <p className="text-blue-100 text-sm mt-2 max-w-md">
            You're making great progress! Your average course completion is{' '}
            <span className="font-semibold text-white">{avgProgress}%</span>. Keep it up!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => onNavigate('courses')}
            className="flex items-center gap-2 bg-white text-blue-700 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            Browse Courses
          </button>
          <button
            onClick={() => onNavigate('assignments')}
            className="flex items-center gap-2 bg-blue-500/30 hover:bg-blue-500/40 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 border border-white/20 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <Rocket className="w-4 h-4" />
            Assignments
          </button>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="relative z-10 mt-6 grid grid-cols-3 gap-4">
        {[
          { label: 'Enrolled Courses', value: user.enrolledCourses, icon: BookOpen, color: 'bg-white/15' },
          { label: 'Avg Progress', value: `${avgProgress}%`, icon: TrendingUp, color: 'bg-white/15' },
          { label: 'Completed', value: user.completedCourses, icon: Rocket, color: 'bg-white/15' },
        ].map((item) => (
          <div key={item.label} className={`${item.color} backdrop-blur-sm border border-white/20 rounded-xl p-3 text-center`}>
            <div className="text-2xl font-bold">{item.value}</div>
            <div className="text-blue-200 text-xs mt-0.5">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
