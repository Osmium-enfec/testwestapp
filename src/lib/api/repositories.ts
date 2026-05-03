import { apiFetch } from './client';
import { getStudentDashboardMock } from '@/lib/mock/dashboard';
import { getMockTests } from '@/lib/mock/tests';
import type { StudentDashboardData, TestAttempt } from '@/types';

const useMocks = process.env.EXPO_PUBLIC_USE_MOCKS === 'true';

export const dashboardRepository = {
  async getStudentDashboard(userId: string): Promise<StudentDashboardData> {
    if (useMocks) return getStudentDashboardMock(userId);
    return apiFetch<StudentDashboardData>(`/students/${userId}/dashboard`);
  },
};

export const testsRepository = {
  async getTests(userId: string): Promise<TestAttempt[]> {
    if (useMocks) return getMockTests(userId);
    return apiFetch<TestAttempt[]>(`/users/${userId}/tests`);
  },
};
