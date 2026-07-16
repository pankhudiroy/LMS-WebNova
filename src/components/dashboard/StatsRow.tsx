import React from 'react';
import { BookOpen, Clock, CheckSquare, Award } from 'lucide-react';
import { User, Course, Assignment } from '../../types';

interface StatsRowProps {
  user: User;
  courses: Course[];
  assignments: Assignment[];
}

export default function StatsRow({ user, courses, assignments }: StatsRowProps) {
  const pendingAssignments = assignments.filter(a => a.status === 'pending' || a.status === 'overdue').length;
  const completedAssignments = assignments.filter(a => a.status === 'submitted' || a.status === 'graded').length;

  const stats = [
    {
      label: 'Active Courses',
      value: courses.filter(c => c.status === 'active').length,
      icon: BookOpen,
      color: 'bg-blue-50 text-blue-600',
      iconBg: 'bg-blue-100',
      change: '+2 this semester',
    },
    {
      label: 'Study Hours',
      value: `${user.totalHours}h`,
      icon: Clock,
      color: 'bg-emerald-50 text-emerald-600',
      iconBg: 'bg-emerald-100',
      change: '+12h this week',
    },
    {
      label: 'Pending Tasks',
      value: pendingAssignments,
      icon: CheckSquare,
      color: 'bg-amber-50 text-amber-600',
      iconBg: 'bg-amber-100',
      change: `${completedAssignments} completed`,
    },
    {
      label: 'Current GPA',
      value: user.gpa,
      icon: Award,
      color: 'bg-violet-50 text-violet-600',
      iconBg: 'bg-violet-100',
      change: 'Excellent standing',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color.split(' ')[1]}`} />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
          <div className="text-sm font-medium text-slate-700 mt-0.5">{stat.label}</div>
          <div className="text-xs text-slate-400 mt-1">{stat.change}</div>
        </div>
      ))}
    </div>
  );
}
