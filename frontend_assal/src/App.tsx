import React, { useState } from 'react';
import { CourierDashboard } from './features/delivery/CourierDashboard';
import { EmployeeDashboard } from './features/employee/EmployeeDashboard';
import { LoginPage } from './features/auth/LoginPage';
import { AuthSession, DashboardRole } from './features/auth/types';

const SESSION_STORAGE_KEY = 'auth_session_v1';
const USERS_API_BASE = '/users-api';

interface LoginResponse {
  access: string;
  refresh: string;
  user: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    role_name?: string;
    manager?: string | null;
    manager_id?: string | null;
    department_id?: string;
    department_name?: string;
  };
}

const mapRoleNameToDashboardRole = (roleName?: string): DashboardRole => {
  const normalizedRole = roleName?.trim().toLowerCase();

  if (['courier', 'coursier', 'courseier'].includes(normalizedRole || '')) {
    return 'courier';
  }

  if (normalizedRole === 'manager') {
    return 'manager';
  }

  if (['park_auto', 'parkauto', 'park auto'].includes(normalizedRole || '')) {
    return 'park_auto';
  }

  return 'employee';
};

const getInitialSession = (): AuthSession | null => {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed.id || !parsed.accessToken || !parsed.role) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

const App: React.FC = () => {
  const [session, setSession] = useState<AuthSession | null>(getInitialSession);

  const handleLogin = async (credentials: {
    email: string;
    password: string;
  }): Promise<void> => {
    const response = await fetch(`${USERS_API_BASE}/auth/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const contentType = response.headers.get('content-type');
    let payload: Partial<LoginResponse> & {
      detail?: string;
      non_field_errors?: string[];
    };

    if (contentType && contentType.includes('application/json')) {
      payload = (await response.json()) as Partial<LoginResponse> & {
        detail?: string;
        non_field_errors?: string[];
      };
    } else {
      const text = await response.text();
      throw new Error(
        `Login service error: expected JSON but got ${contentType || 'unknown content type'}. Response: ${text.substring(0, 200)}`
      );
    }

    if (!response.ok) {
      const errorMessage =
        payload.non_field_errors?.[0] ||
        payload.detail ||
        'Login failed. Check your credentials.';
      throw new Error(errorMessage);
    }

    if (!payload.access || !payload.refresh || !payload.user?.email || !payload.user?.id) {
      throw new Error('Invalid login response from server.');
    }

    const roleName = payload.user.role_name ?? 'employee';
    const dashboardRole = mapRoleNameToDashboardRole(roleName);
    const fullName = `${payload.user.first_name ?? ''} ${payload.user.last_name ?? ''}`.trim();

    const nextSession: AuthSession = {
      id: payload.user.id,
      accessToken: payload.access,
      refreshToken: payload.refresh,
      role: dashboardRole,
      roleName,
      managerId: payload.user.manager_id ?? payload.user.manager ?? null,
      email: payload.user.email,
      fullName: fullName || payload.user.email,
      firstName: payload.user.first_name,
      lastName: payload.user.last_name,
      departmentId: payload.user.department_id,
      departmentName: payload.user.department_name,
    };

    setSession(nextSession);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  if (!session) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen">
      {session.role === 'courier' && <CourierDashboard session={session} onLogout={handleLogout} />}
      {session.role === 'employee' && <EmployeeDashboard session={session} onLogout={handleLogout} />}
      {session.role === 'manager' && <EmployeeDashboard session={session} onLogout={handleLogout} />}
      {session.role === 'park_auto' && <div className="flex h-screen items-center justify-center"><p className="text-lg">Park Auto Dashboard - Coming Soon</p></div>}
    </div>
  );
};

export default App;
