import { useQuery } from '@tanstack/react-query';
import { dashboardRepository } from '@/lib/api/repositories';
export const useStudentDashboard = (userId: string) => useQuery({ queryKey: ['student-dashboard', userId], queryFn: () => dashboardRepository.getStudentDashboard(userId), staleTime: 1000 * 60 * 3 });
