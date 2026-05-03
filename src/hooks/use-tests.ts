import { useQuery } from '@tanstack/react-query';
import { testsRepository } from '@/lib/api/repositories';
export const useTests = (userId: string) => useQuery({ queryKey: ['tests', userId], queryFn: () => testsRepository.getTests(userId), staleTime: 0 });
