import React from 'react';
import { Calendar, AlertCircle, Clock, ArrowRight } from 'lucide-react';
import { Assignment, Page } from '../../types';

interface UpcomingDeadlinesProps {
  assignments: Assignment[];
  onNavigate: (page: Page) => void;
}

const typeColors: Record<string, string> = {
  project: 'bg-blue-100 text-blue-700',
  quiz: 'bg-violet-100 text-violet-700',
  essay: 'bg-amber-100 text-amber-700',
  lab: 'bg-emerald-100 text-emerald-700',
};

function getDaysUntil(dateStr: string) {
  const now = new Date();
  const due = new Date(dateStr);
  const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

function formatDue(dateStr: string) {
  const days = getDaysUntil(dateStr);
  if (days < 0) return { label: `${Math.abs(days)}d overdue`, color: 'text-red-600 bg-red-50' };
  if (days === 0) return { label: 'Due today', color: 'text-orange-600 bg-orange-50' };
  if (days === 1) return { label: 'Due tomorrow', color: 'text-amber-600 bg-amber-50' };
  return { label: `${days} days left`, color: 'text-slate-600 bg-slate-100' };
}

export default function UpcomingDeadlines({ assignments, onNavigate }: UpcomingDeadlinesProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <div>
          <h2 className="font-bold text-slate-900">Upcoming Deadlines</h2>
          <p className="text-slate-500 text-xs mt-0.5">Tasks requiring your attention</p>
        </div>
        <button
          onClick={() => onNavigate('assignments')}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors group"
        >
          View all
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        {assignments.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No upcoming deadlines</p>
          </div>
        ) : (
          assignments.map((a) => {
            const due = formatDue(a.dueDate);
            return (
              <div
                key={a.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group border border-transparent hover:border-slate-200"
                onClick={() => onNavigate('assignments')}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  a.status === 'overdue' ? 'bg-red-100' : 'bg-slate-100'
                }`}>
                  {a.status === 'overdue'
                    ? <AlertCircle className="w-5 h-5 text-red-500" />
                    : <Clock className="w-5 h-5 text-slate-500" />
                  }
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-900 truncate">{a.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{a.courseName}</p>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${due.color}`}>
                    {due.label}
                  </span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeColors[a.type] || 'bg-slate-100 text-slate-600'}`}>
                    {a.type}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
