export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  major: string;
  year: string;
  gpa: number;
  enrolledCourses: number;
  completedCourses: number;
  totalHours: number;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  category: string;
  thumbnail: string;
  color: string;
  rating: number;
  nextLesson: string;
  duration: string;
  status: 'active' | 'completed' | 'not-started';
  lastAccessed?: string;
}

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  dueDate: string;
  status: 'submitted' | 'pending' | 'overdue' | 'graded';
  grade?: number;
  maxGrade: number;
  description: string;
  type: 'essay' | 'quiz' | 'project' | 'lab';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'assignment' | 'course' | 'grade' | 'announcement' | 'reminder';
}

export type Page = 'users' | 'login' | 'forgot-password' | 'dashboard' | 'courses' | 'assignments' | 'notifications' | 'profile';
