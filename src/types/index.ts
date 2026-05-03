export type Role = 'STUDENT' | 'PARENT' | 'SCHOOL' | 'ADMIN' | 'TEACHER' | 'SOLO';
export type Board = 'CBSE' | 'ICSE' | 'STATE';
export type Subject = 'Math' | 'Science' | 'English' | 'Social Studies' | 'Computer';
export type QuestionType = 'MCQ' | 'MSQ' | 'FILL_BLANK' | 'SHORT_ANSWER';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type TestStatus = 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';

export interface Student { id: string; name: string; grade: string; section: string; schoolId?: string; }
export type Child = Student;
export interface Parent { id: string; name: string; children: Child[]; }
export interface ScorePoint { date: string; score: number; }
export interface SubjectPerformance { subject: Subject; score: number; }
export interface WeakArea { topic: string; subject: Subject; confidence: number; }
export interface Insight { id: string; title: string; description: string; }
export interface ActivityEntry { id: string; at: string; text: string; }
export interface TestAttempt { id: string; title: string; subject: Subject; difficulty: Difficulty; status: TestStatus; score: number; totalQuestions: number; date: string; }
export interface StudentDashboardData { stats: { testsTaken: number; avgScore: number; accuracy: number; avgTimePerQuestion: number; }; scoreTrend: ScorePoint[]; subjects: SubjectPerformance[]; weakAreas: WeakArea[]; insights: Insight[]; }
export interface ParentDashboardData { childId: string; trend: ScorePoint[]; weakAreas: WeakArea[]; recentActivity: ActivityEntry[]; }
export interface Teacher { id: string; name: string; subjects: Subject[]; classes: string[]; }
export interface ClassSection { id: string; grade: string; section: string; studentCount: number; }
export interface Assignment { id: string; title: string; targetName: string; status: TestStatus; dueDate: string; }
export interface CustomGroup { id: string; name: string; studentIds: string[]; }
export interface Subscription { tier: 'FREE' | 'PLUS' | 'PRO'; billingCycle: 'MONTHLY' | 'YEARLY'; }
