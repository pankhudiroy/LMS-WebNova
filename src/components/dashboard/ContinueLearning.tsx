import React from 'react';
import { PlayCircle, ChevronRight, ArrowRight } from 'lucide-react';
import { Course, Page } from '../../types';

interface ContinueLearningProps {
  courses: Course[];
  onNavigate: (page: Page) => void;
}

export default function ContinueLearning({ courses, onNavigate }: ContinueLearningProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <div>
          <h2 className="font-bold text-slate-900">Continue Learning</h2>
          <p className="text-slate-500 text-xs mt-0.5">Pick up where you left off</p>
        </div>
        <button
          onClick={() => onNavigate('courses')}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors group"
        >
          View all
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-all duration-200 cursor-pointer group border border-transparent hover:border-slate-200"
            onClick={() => onNavigate('courses')}
          >
            <div className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-900 truncate">{course.title}</h4>
              <p className="text-xs text-slate-500 mt-0.5 truncate">{course.nextLesson}</p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{course.completedLessons}/{course.totalLessons} lessons</span>
                  <span className="text-xs font-semibold text-slate-700">{course.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${course.progress}%`, backgroundColor: course.color }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="text-[10px] text-slate-400 whitespace-nowrap">{course.lastAccessed}</span>
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
