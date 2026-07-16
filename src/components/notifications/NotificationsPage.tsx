import React, { useState } from 'react';
import { Bell, BookOpen, Award, ClipboardList, Megaphone, Clock, CheckCheck, Trash2 } from 'lucide-react';
import { Notification, Page } from '../../types';
import TopBar from '../layout/TopBar';

interface NotificationsPageProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDeleteNotification: (id: string) => void;
  onNavigate: (page: Page) => void;
}

const typeConfig = {
  grade: { icon: Award, color: 'bg-emerald-100 text-emerald-600', label: 'Grade' },
  course: { icon: BookOpen, color: 'bg-blue-100 text-blue-600', label: 'Course' },
  assignment: { icon: ClipboardList, color: 'bg-amber-100 text-amber-600', label: 'Assignment' },
  announcement: { icon: Megaphone, color: 'bg-violet-100 text-violet-600', label: 'Announcement' },
  reminder: { icon: Clock, color: 'bg-orange-100 text-orange-600', label: 'Reminder' },
};

export default function NotificationsPage({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onDeleteNotification,
  onNavigate,
}: NotificationsPageProps) {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const unreadCount = notifications.filter(n => !n.read).length;

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;

  return (
    <div className="flex flex-col min-h-full">
      <TopBar
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
        notifications={notifications}
        onNavigate={onNavigate}
      />
      <div className="flex-1 p-6 max-w-3xl w-full">
        {/* Actions bar */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === 'all'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === 'unread'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </button>
          )}
        </div>

        {/* Notification list */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
              <Bell className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No notifications</p>
              <p className="text-slate-400 text-sm mt-1">You're all caught up!</p>
            </div>
          ) : (
            filtered.map(n => (
              <NotificationItem
                key={n.id}
                notification={n}
                onMarkRead={() => onMarkRead(n.id)}
                onDelete={() => onDeleteNotification(n.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationItem({
  notification: n,
  onMarkRead,
  onDelete,
}: {
  notification: Notification;
  onMarkRead: () => void;
  onDelete: () => void;
}) {
  const config = typeConfig[n.type];
  const Icon = config.icon;

  return (
    <div
      className={`flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200 group ${
        n.read
          ? 'bg-white border-slate-100 hover:border-slate-200'
          : 'bg-blue-50/50 border-blue-100 hover:border-blue-200'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${config.color}`}>
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-semibold text-slate-900 text-sm">{n.title}</span>
          {!n.read && (
            <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
          )}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">{n.message}</p>
        <div className="flex items-center gap-3 mt-2">
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${config.color}`}>
            {config.label}
          </span>
          <span className="text-slate-400 text-xs">{n.time}</span>
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        {!n.read && (
          <button
            onClick={onMarkRead}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-100 text-blue-600 transition-colors"
            title="Mark as read"
          >
            <CheckCheck className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={onDelete}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-100 text-red-500 transition-colors"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
