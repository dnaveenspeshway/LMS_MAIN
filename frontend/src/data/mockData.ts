import { Course, User, Enrollment, Certificate, DashboardStats } from '../types/lms';

export const mockUsers: User[] = [];

export const mockCourses: Course[] = [];

export const mockEnrollments: Enrollment[] = [];

export const mockCertificates: Certificate[] = [];

export const mockDashboardStats: DashboardStats = {
  totalCourses: 0,
  totalStudents: 0,
  totalEnrollments: 0,
  totalRevenue: 0,
  recentEnrollments: [],
  popularCourses: [],
};

export const categories = ['All'];
