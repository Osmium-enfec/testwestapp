import type { TestAttempt, Difficulty, TestStatus, Subject } from '@/types';
const subjects: Subject[] = ['Math', 'Science', 'English', 'Social Studies', 'Computer'];
const difficulties: Difficulty[] = ['EASY', 'MEDIUM', 'HARD'];
const statuses: TestStatus[] = ['ASSIGNED', 'IN_PROGRESS', 'COMPLETED'];
export const getMockTests = (userId: string): TestAttempt[] => Array.from({ length: 18 }).map((_, idx) => ({ id: `${userId}-test-${idx + 1}`, title: `Practice Test ${idx + 1}`, subject: subjects[idx % subjects.length], difficulty: difficulties[idx % difficulties.length], status: statuses[idx % statuses.length], score: 55 + ((idx * 7) % 45), totalQuestions: 20, date: new Date(Date.now() - idx * 86400000).toISOString() }));
