import React, { useState } from 'react';
import { PlayCircle, CheckCircle, Star, Clock, BookOpen, Users } from 'lucide-react';
import { Course, Page, Notification } from '../../types';
import TopBar from '../layout/TopBar';

interface CoursesPageProps {
  courses: Course[];
  notifications: Notification[];
  onNavigate: (page: Page) => void;
}

const filters = ['All', 'Active', 'Completed'];

export default function CoursesPage({ courses, notifications, onNavigate }: CoursesPageProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = courses.filter(c => {
    if (activeFilter === 'Active') return c.status === 'active';
    if (activeFilter === 'Completed') return c.status === 'completed';
    return true;
  });

  return (
    <div className="flex flex-col min-h-full">
      <TopBar
        title="My Courses"
        subtitle={`${courses.filter(c => c.status === 'active').length} active · ${courses.filter(c => c.status === 'completed').length} completed`}
        notifications={notifications}
        onNavigate={onNavigate}
      />
      <div className="flex-1 p-6">
        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-6">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {f}
              <span className={`ml-1.5 text-[11px] px-1.5 py-0.5 rounded-full ${
                activeFilter === f ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                {f === 'All' ? courses.length : f === 'Active' ? courses.filter(c => c.status === 'active').length : courses.filter(c => c.status === 'completed').length}
              </span>
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer">
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {course.status === 'completed' && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            <CheckCircle className="w-3 h-3" />
            Completed
          </div>
        )}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-700 text-[11px] font-medium px-2.5 py-1 rounded-full">
          {course.category}
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-yellow-400">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span className="text-white text-xs font-semibold">{course.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-slate-900 text-base leading-snug mb-1 group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-slate-500 text-xs mb-4">{course.instructor}</p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-slate-500">
          <span className="flex items-center gap-1.5 text-xs">
            <BookOpen className="w-3.5 h-3.5" />
            {course.totalLessons} lessons
          </span>
          <span className="flex items-center gap-1.5 text-xs">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </span>
        </div>

        {/* Progress */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">{course.completedLessons} of {course.totalLessons} lessons</span>
            <span className="font-bold text-slate-800">{course.progress}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${course.progress}%`, backgroundColor: course.color }}
            />
          </div>
        </div>

        {/* Next lesson */}
        {course.status === 'active' && (
          <p className="text-[11px] text-slate-400 mb-4 truncate">
            Next: <span className="text-slate-600 font-medium">{course.nextLesson}</span>
          </p>
        )}

        <button
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            course.status === 'completed'
              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              : 'text-white hover:-translate-y-0.5 shadow-md'
          }`}
          style={course.status !== 'completed' ? { backgroundColor: course.color, boxShadow: `0 4px 14px ${course.color}40` } : {}}
        >
          {course.status === 'completed' ? (
            <><CheckCircle className="w-4 h-4" /> Review Course</>
          ) : (
            <><PlayCircle className="w-4 h-4" /> Continue Learning</>
          )}
        </button>
      </div>
    </div>
  );
}
