import type { Role } from '@/types';

export interface AuthLoginRequest {
  email: string;
  password: string;
}

/** Matches Swagger AuthRegisterRequest + nested profile. */
export interface AuthRegisterRequest {
  email: string;
  password: string;
  role: Role;
  firstName?: string;
  lastName?: string;
  profile?: {
    grade?: number;
    board?: string;
    avatarUrl?: string;
    bio?: string;
    phone?: string;
    city?: string;
    schoolId?: string;
    classId?: string;
    section?: string;
    rollNo?: string;
    subjects?: string[];
    classIds?: string[];
    experienceYears?: number;
  };
}

/** Normalized profile from `/auth/me` (fields depend on backend; extend as needed). */
export interface AuthMeUser {
  id: string;
  email?: string;
  role: Role | string;
  firstName?: string;
  lastName?: string;
  [key: string]: unknown;
}
