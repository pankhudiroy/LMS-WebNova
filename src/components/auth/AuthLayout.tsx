import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden flex-col justify-between p-12">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-400/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-xl">WebNova</span>
            <span className="text-blue-400 font-bold text-xl"> LMS</span>
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px bg-blue-500/50 flex-1 max-w-16" />
              <span className="text-blue-400 text-sm font-medium tracking-widest uppercase">Learning Platform</span>
            </div>
            <h1 className="text-5xl font-bold text-white leading-tight">
              Unlock Your<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Full Potential
              </span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              Access world-class courses, track your progress, and achieve your academic goals with WebNova's intelligent learning platform.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '12K+', label: 'Students' },
              { value: '350+', label: 'Courses' },
              { value: '98%', label: 'Success Rate' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom testimonial */}
        <br /><br/>
        <div className="relative z-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <div className="flex gap-1 mb-3">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="w-4 h-4 text-yellow-400">★</div>
            ))}
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            "WebNova LMS transformed how I learn. The structured courses and progress tracking kept me motivated throughout my degree."
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
            <div>
              <div className="text-white text-sm font-medium">Alex Thompson</div>
              <div className="text-slate-500 text-xs">CS Graduate, Class of 2025</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 bg-slate-50">
        {/* Mobile Logo */}
        <div className="lg:hidden flex items-center gap-3 mb-8">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-slate-900 font-bold text-lg">WebNova</span>
            <span className="text-blue-600 font-bold text-lg"> LMS</span>
          </div>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
            <p className="text-slate-500 mt-2">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
