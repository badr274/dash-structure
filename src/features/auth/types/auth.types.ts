import type { UserProfile } from '@/stores/auth.store';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserProfile;
}

export interface LoginCredentials {
  email: string;
  password?: string;
}
