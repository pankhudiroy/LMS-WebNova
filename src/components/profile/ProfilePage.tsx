import React, { useState } from 'react';
import {
  User, Mail, BookOpen, Award, Lock, Eye, EyeOff,
  Save, Camera, GraduationCap, TrendingUp, Clock, CheckCircle
} from 'lucide-react';
import { User as UserType, Course, Page, Notification } from '../../types';
import TopBar from '../layout/TopBar';

interface ProfilePageProps {
  user: UserType;
  courses: Course[];
  notifications: Notification[];
  onNavigate: (page: Page) => void;
  onUpdateUser: (updates: Partial<UserType>) => void;
}

export default function ProfilePage({ user, courses, notifications, onNavigate, onUpdateUser }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: user.name, email: user.email, major: user.major, year: user.year });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false });
  const [pwError, setPwError] = useState('');
  const [pwSaved, setPwSaved] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);

  const handleSaveProfile = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    onUpdateUser(form);
    setSaving(false);
    setSaved(true);
    setEditMode(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    if (!pwForm.current || !pwForm.newPw || !pwForm.confirm) {
      setPwError('All fields are required.');
      return;
    }
    if (pwForm.newPw.length < 8) {
      setPwError('New password must be at least 8 characters.');
      return;
    }
    if (pwForm.newPw !== pwForm.confirm) {
      setPwError('Passwords do not match.');
      return;
    }
    setPwSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setPwSaving(false);
    setPwSaved(true);
    setPwForm({ current: '', newPw: '', confirm: '' });
    setTimeout(() => setPwSaved(false), 3000);
  };

  const avgProgress = Math.round(
    courses.filter(c => c.status === 'active').reduce((acc, c) => acc + c.progress, 0) /
    Math.max(courses.filter(c => c.status === 'active').length, 1)
  );

  return (
    <div className="flex flex-col min-h-full">
      <TopBar title="Profile" subtitle="Manage your account" notifications={notifications} onNavigate={onNavigate} />
      <div className="flex-1 p-6">
        <div className="max-w-4xl w-full space-y-6">
          {/* Profile header card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="h-28 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 relative">
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, white 0%, transparent 50%)',
              }} />
            </div>
            <div className="px-6 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl border-4 border-white">
                    {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white shadow-md transition-colors">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="pb-1">
                  <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                  <p className="text-slate-500 text-sm">{user.major} · {user.year}</p>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {[
                  { icon: GraduationCap, label: 'Active Courses', value: user.enrolledCourses, color: 'text-blue-600 bg-blue-50' },
                  { icon: CheckCircle, label: 'Completed', value: user.completedCourses, color: 'text-emerald-600 bg-emerald-50' },
                  { icon: TrendingUp, label: 'Avg Progress', value: `${avgProgress}%`, color: 'text-violet-600 bg-violet-50' },
                  { icon: Clock, label: 'Study Hours', value: `${user.totalHours}h`, color: 'text-amber-600 bg-amber-50' },
                ].map(s => (
                  <div key={s.label} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}>
                      <s.icon className="w-4.5 h-4.5 w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-base">{s.value}</div>
                      <div className="text-slate-500 text-[11px]">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tab content */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="border-b border-slate-100 px-6">
              <div className="flex gap-1">
                {[
                  { id: 'info', label: 'Personal Info', icon: User },
                  { id: 'password', label: 'Change Password', icon: Lock },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'info' | 'password')}
                    className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 transition-all ${
                      activeTab === tab.id
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'info' && (
                <div className="space-y-5">
                  {saved && (
                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-xl">
                      <CheckCircle className="w-4 h-4" />
                      Profile updated successfully!
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      label="Full Name"
                      icon={User}
                      value={editMode ? form.name : user.name}
                      onChange={v => setForm(f => ({ ...f, name: v }))}
                      disabled={!editMode}
                    />
                    <FormField
                      label="Email Address"
                      icon={Mail}
                      value={editMode ? form.email : user.email}
                      onChange={v => setForm(f => ({ ...f, email: v }))}
                      disabled={!editMode}
                      type="email"
                    />
                    <FormField
                      label="Major"
                      icon={BookOpen}
                      value={editMode ? form.major : user.major}
                      onChange={v => setForm(f => ({ ...f, major: v }))}
                      disabled={!editMode}
                    />
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-slate-400" />
                        Year
                      </label>
                      {editMode ? (
                        <select
                          value={form.year}
                          onChange={e => setForm(f => ({ ...f, year: e.target.value }))}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        >
                          {['1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate'].map(y => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                      ) : (
                        <div className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 text-sm">
                          {user.year}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    {editMode ? (
                      <>
                        <button
                          onClick={handleSaveProfile}
                          disabled={saving}
                          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-md shadow-blue-500/25"
                        >
                          {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                          {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                          onClick={() => { setEditMode(false); setForm({ name: user.name, email: user.email, major: user.major, year: user.year }); }}
                          className="px-6 py-2.5 rounded-xl text-sm font-medium border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setEditMode(true)}
                        className="flex items-center gap-2 border border-blue-200 text-blue-600 hover:bg-blue-50 font-medium text-sm px-6 py-2.5 rounded-xl transition-all"
                      >
                        <User className="w-4 h-4" />
                        Edit Profile
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'password' && (
                <form onSubmit={handleChangePassword} className="space-y-5 max-w-md">
                  {pwError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                      {pwError}
                    </div>
                  )}
                  {pwSaved && (
                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-xl">
                      <CheckCircle className="w-4 h-4" />
                      Password updated successfully!
                    </div>
                  )}

                  {(
                    [
                      { key: 'current', label: 'Current Password' },
                      { key: 'newPw', label: 'New Password' },
                      { key: 'confirm', label: 'Confirm New Password' },
                    ] as const
                  ).map(({ key, label }) => (
                    <div key={key} className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">{label}</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type={showPw[key] ? 'text' : 'password'}
                          value={pwForm[key]}
                          onChange={e => setPwForm(f => ({ ...f, [key]: e.target.value }))}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-11 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPw(s => ({ ...s, [key]: !s[key] }))}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          {showPw[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  ))}

                  {pwForm.newPw && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-slate-500">Password strength</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            pwForm.newPw.length >= i * 3
                              ? pwForm.newPw.length < 8 ? 'bg-red-400' : pwForm.newPw.length < 12 ? 'bg-amber-400' : 'bg-emerald-500'
                              : 'bg-slate-200'
                          }`} />
                        ))}
                      </div>
                      <p className="text-xs text-slate-400">
                        {pwForm.newPw.length < 8 ? 'Too short' : pwForm.newPw.length < 12 ? 'Good' : 'Strong'}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={pwSaving}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-md shadow-blue-500/25"
                  >
                    {pwSaving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Lock className="w-4 h-4" />}
                    {pwSaving ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({
  label, icon: Icon, value, onChange, disabled, type = 'text'
}: {
  label: string;
  icon: React.ElementType;
  value: string;
  onChange: (v: string) => void;
  disabled: boolean;
  type?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
        <Icon className="w-4 h-4 text-slate-400" />
        {label}
      </label>
      {disabled ? (
        <div className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 text-sm">
          {value}
        </div>
      ) : (
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
        />
      )}
    </div>
  );
}
