import React, { useState } from 'react';
import { ClipboardList, Calendar, CheckCircle, AlertCircle, Clock, Upload, Eye, FileText, FlaskConical, PenLine } from 'lucide-react';
import { Assignment, Page, Notification } from '../../types';
import TopBar from '../layout/TopBar';

interface AssignmentsPageProps {
  assignments: Assignment[];
  notifications: Notification[];
  onNavigate: (page: Page) => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700', icon: Clock },
  submitted: { label: 'Submitted', color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
  overdue: { label: 'Overdue', color: 'bg-red-100 text-red-700', icon: AlertCircle },
  graded: { label: 'Graded', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
};

const typeIcons = {
  project: ClipboardList,
  quiz: FileText,
  essay: PenLine,
  lab: FlaskConical,
};

const typeColors = {
  project: 'bg-blue-100 text-blue-700',
  quiz: 'bg-violet-100 text-violet-700',
  essay: 'bg-amber-100 text-amber-700',
  lab: 'bg-emerald-100 text-emerald-700',
};

function getDaysUntil(dateStr: string) {
  const diff = Math.ceil((new Date(dateStr).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const filters = ['All', 'Pending', 'Submitted', 'Graded', 'Overdue'];

export default function AssignmentsPage({ assignments, notifications, onNavigate }: AssignmentsPageProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = assignments.filter(a => {
    if (activeFilter === 'All') return true;
    return a.status === activeFilter.toLowerCase();
  });

  const counts = {
    All: assignments.length,
    Pending: assignments.filter(a => a.status === 'pending').length,
    Submitted: assignments.filter(a => a.status === 'submitted').length,
    Graded: assignments.filter(a => a.status === 'graded').length,
    Overdue: assignments.filter(a => a.status === 'overdue').length,
  };

  return (
    <div className="flex flex-col min-h-full">
      <TopBar
        title="Assignments"
        subtitle={`${counts.Pending} pending · ${counts.Overdue} overdue`}
        notifications={notifications}
        onNavigate={onNavigate}
      />
      <div className="flex-1 p-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total', value: assignments.length, color: 'bg-slate-50 border-slate-200', text: 'text-slate-700' },
            { label: 'Pending', value: counts.Pending, color: 'bg-amber-50 border-amber-200', text: 'text-amber-700' },
            { label: 'Submitted', value: counts.Submitted, color: 'bg-blue-50 border-blue-200', text: 'text-blue-700' },
            { label: 'Graded', value: counts.Graded, color: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
          ].map(s => (
            <div key={s.label} className={`${s.color} border rounded-2xl p-4 text-center`}>
              <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
              <div className="text-slate-500 text-sm mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {f}
              {counts[f as keyof typeof counts] > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                  activeFilter === f ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {counts[f as keyof typeof counts]}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Assignment list */}
        <div className="space-y-3">
          {filtered.map(a => <AssignmentCard key={a.id} assignment={a} />)}
        </div>
      </div>
    </div>
  );
}

function AssignmentCard({ assignment: a }: { assignment: Assignment }) {
  const status = statusConfig[a.status];
  const TypeIcon = typeIcons[a.type];
  const days = getDaysUntil(a.dueDate);

  return (
    <div className={`bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all duration-200 p-5 ${
      a.status === 'overdue' ? 'border-red-200 bg-red-50/30' : 'border-slate-100'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColors[a.type]}`}>
          <TypeIcon className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h3 className="font-semibold text-slate-900 text-base">{a.title}</h3>
              <p className="text-slate-500 text-sm mt-0.5">{a.courseName}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${status.color}`}>
                <status.icon className="w-3 h-3" />
                {status.label}
              </span>
            </div>
          </div>

          <p className="text-slate-500 text-sm mt-2 line-clamp-2">{a.description}</p>

          <div className="flex items-center gap-4 mt-3 flex-wrap">
            <span className={`flex items-center gap-1.5 text-xs font-medium ${
              a.status === 'overdue' ? 'text-red-600' : days <= 1 ? 'text-orange-600' : 'text-slate-500'
            }`}>
              <Calendar className="w-3.5 h-3.5" />
              {a.status === 'overdue'
                ? `Was due ${formatDate(a.dueDate)}`
                : `Due ${formatDate(a.dueDate)}`
              }
            </span>

            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColors[a.type]}`}>
              {a.type}
            </span>

            <span className="text-xs text-slate-400">Max: {a.maxGrade} pts</span>

            {a.status === 'graded' && a.grade !== undefined && (
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                Score: {a.grade}/{a.maxGrade}
                <span className="text-emerald-400 ml-0.5">({Math.round(a.grade / a.maxGrade * 100)}%)</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="text-xs text-slate-400">
          {a.status === 'pending' && days >= 0 && (
            <span className={days <= 2 ? 'text-amber-600 font-medium' : ''}>
              {days === 0 ? 'Due today!' : days === 1 ? 'Due tomorrow' : `${days} days remaining`}
            </span>
          )}
          {a.status === 'overdue' && <span className="text-red-500 font-medium">{Math.abs(days)} days overdue</span>}
          {a.status === 'submitted' && <span className="text-blue-600">Awaiting grade...</span>}
          {a.status === 'graded' && <span className="text-emerald-600">Graded</span>}
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 transition-all">
            <Eye className="w-3.5 h-3.5" />
            View
          </button>
          {(a.status === 'pending' || a.status === 'overdue') && (
            <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-md shadow-blue-500/25">
              <Upload className="w-3.5 h-3.5" />
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
