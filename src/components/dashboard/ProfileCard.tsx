import React from 'react';
import { GraduationCap, Mail, Star, TrendingUp, Award, ChevronRight } from 'lucide-react';
import { User, Course, Page } from '../../types';

interface ProfileCardProps {
  user: User;
  courses: Course[];
  onNavigate: (page: Page) => void;
}

export default function ProfileCard({ user, courses, onNavigate }: ProfileCardProps) {
  const avgProgress = Math.round(
    courses.filter(c => c.status === 'active').reduce((acc, c) => acc + c.progress, 0) /
    Math.max(courses.filter(c => c.status === 'active').length, 1)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-fit">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #3B82F6 0%, transparent 60%)' }} />
        <div className="relative z-10">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl mb-3">
            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <h3 className="text-white font-bold text-lg">{user.name}</h3>
          <div className="flex items-center justify-center gap-1.5 mt-1">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 text-xs">{user.email}</span>
          </div>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="bg-blue-500/20 text-blue-300 text-xs font-medium px-3 py-1 rounded-full border border-blue-500/30">
              {user.major}
            </span>
            <span className="bg-slate-700 text-slate-300 text-xs font-medium px-3 py-1 rounded-full">
              {user.year}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="p-5 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'GPA', value: user.gpa, icon: Star, color: 'text-amber-500' },
            { label: 'Active', value: user.enrolledCourses, icon: GraduationCap, color: 'text-blue-500' },
            { label: 'Done', value: user.completedCourses, icon: Award, color: 'text-emerald-500' },
          ].map((s) => (
            <div key={s.label} className="text-center p-3 bg-slate-50 rounded-xl">
              <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-1`} />
              <div className="font-bold text-slate-900 text-lg">{s.value}</div>
              <div className="text-slate-500 text-[11px]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Learning Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              Learning Progress
            </span>
            <span className="text-sm font-bold text-slate-900">{avgProgress}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-700"
              style={{ width: `${avgProgress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">Average across all active courses</p>
        </div>

        <button
          onClick={() => onNavigate('profile')}
          className="w-full flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm bg-blue-50 hover:bg-blue-100 py-2.5 rounded-xl transition-all duration-200 group"
        >
          View Full Profile
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
