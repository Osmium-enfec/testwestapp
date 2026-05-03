import type { StudentDashboardData } from '@/types';
import { seededNumber } from './seed';

export const getStudentDashboardMock = (userId: string): StudentDashboardData => ({
  stats: {
    testsTaken: seededNumber(`${userId}-tests`, 8, 42),
    avgScore: seededNumber(userId, 55, 92),
    accuracy: seededNumber(`${userId}-acc`, 60, 96),
    avgTimePerQuestion: seededNumber(`${userId}-time`, 35, 95),
  },
  scoreTrend: Array.from({ length: 10 }).map((_, idx) => ({ date: `T-${9 - idx}`, score: seededNumber(`${userId}-trend-${idx}`, 45, 98) })),
  subjects: ['Math', 'Science', 'English', 'Social Studies', 'Computer'].map((subject) => ({ subject, score: seededNumber(`${userId}-${subject}`, 40, 97) })) as StudentDashboardData['subjects'],
  weakAreas: [
    { topic: 'Fractions', subject: 'Math', confidence: seededNumber(`${userId}-w1`, 20, 70) },
    { topic: 'Chemical Changes', subject: 'Science', confidence: seededNumber(`${userId}-w2`, 30, 72) },
    { topic: 'Grammar Usage', subject: 'English', confidence: seededNumber(`${userId}-w3`, 25, 65) },
  ],
  insights: [
    { id: 'i1', title: 'Consistency matters', description: 'Short daily practice improves retention.' },
    { id: 'i2', title: 'Math focus area', description: 'Spend 20 minutes on fractions before difficult sets.' },
  ],
});
