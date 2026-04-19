export type DashboardRole = 'employee' | 'courier' | 'manager' | 'park_auto';

export interface AuthSession {
  id: string;
  accessToken: string;
  refreshToken: string;
  role: DashboardRole;
  roleName: string;
  managerId?: string | null;
  email: string;
  fullName: string;
  firstName?: string;
  lastName?: string;
  departmentId?: string;
  departmentName?: string;
}

