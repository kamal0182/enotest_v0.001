import { AuthSession } from '../auth/types';
import {
  EmployeeCourseInput,
  EmployeeCourseRecord,
  ManagerStatus,
  ParkAutoStatus,
} from './types';

const COURSE_SERVICE_API_BASE = '/api';
const USERS_SERVICE_API_BASE = '/users-api';

interface CourseFeedbackResponse {
  notification_count?: number;
  courses?: unknown[];
}

interface ManagerNotification {
  course_id: string;
  course_name: string;
  manager_status: ManagerStatus;
  creator_role: string;
  created_by_name: string;
  message: string;
  created_at: string;
}

interface ManagerNotificationsResponse {
  notification_count?: number;
  notifications?: ManagerNotification[];
}

export interface RequesterNotification {
  course_id: string;
  course_name: string;
  manager_status: ManagerStatus;
  manager_comment: string;
  park_auto_status: ParkAutoStatus;
  park_auto_comment: string;
  courier_id: string | null;
  courier_name: string | null;
  message: string;
  updated_at: string;
}

interface RequesterNotificationsResponse {
  notification_count?: number;
  notifications?: RequesterNotification[];
  courses?: unknown[];
}

export interface CourierOption {
  id: string;
  full_name: string;
  email: string;
}

interface ParkAutoCouriersResponse {
  couriers?: CourierOption[];
}

interface CourierAssignedResponse {
  notification_count?: number;
  courses?: unknown[];
}

const buildHeaders = (session: AuthSession): HeadersInit => {
  return {
    Authorization: `Bearer ${session.accessToken}`,
  };
};

const parseNullableText = (value: unknown): string | null => {
  if (value === null || value === undefined) {
    return null;
  }
  const text = String(value).trim();
  return text.length > 0 ? text : null;
};

const parseCourse = (raw: unknown): EmployeeCourseRecord => {
  const payload = raw as Record<string, unknown>;
  const managerComment = parseNullableText(payload.manager_comment);
  const parkAutoComment = parseNullableText(payload.park_auto_comment);
  return {
    id: String(payload.id ?? ''),
    name: String(payload.name ?? ''),
    description: String(payload.description ?? ''),
    start_address: String(payload.start_address ?? ''),
    destination_address: String(payload.destination_address ?? ''),
    Priority: (payload.Priority as EmployeeCourseRecord['Priority']) ?? 'medium',
    dimensions: String(payload.dimensions ?? ''),
    attachment_name: String(payload.attachment_name ?? ''),
    attachment_url: String(payload.attachment_url ?? ''),
    contact_phone_number: String(payload.contact_phone_number ?? ''),
    contact_name: String(payload.contact_name ?? ''),
    Estimated_weight: Number(payload.Estimated_weight ?? 0),
    race_type_id: (payload.race_type_id as EmployeeCourseRecord['race_type_id']) ?? 'administrative',
    manager_status: (payload.manager_status as ManagerStatus) ?? 'pending',
    manager_comment: managerComment ?? '',
    manager_updated_at:
      payload.manager_updated_at === null || payload.manager_updated_at === undefined
        ? null
        : String(payload.manager_updated_at),
    manager_id: parseNullableText(payload.manager_id),
    park_auto_id: parseNullableText(payload.park_auto_id),
    park_auto_status: (payload.park_auto_status as ParkAutoStatus) ?? 'pending',
    park_auto_comment: parkAutoComment ?? '',
    park_auto_updated_at:
      payload.park_auto_updated_at === null || payload.park_auto_updated_at === undefined
        ? null
        : String(payload.park_auto_updated_at),
    status: (payload.status as EmployeeCourseRecord['status']) ?? 'not_assigned',
    Applicant_id: String(payload.Applicant_id ?? ''),
    employer_id: parseNullableText(payload.employer_id),
    Courier_id: parseNullableText(payload.Courier_id),
    courier_name: parseNullableText(payload.courier_name),
    created_at: String(payload.created_at ?? ''),
  };
};

const handleJsonResponse = async (response: Response): Promise<unknown> => {
  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type');
  let body: unknown;

  // Check if response is actually JSON
  if (contentType && contentType.includes('application/json')) {
    body = (await response.json()) as unknown;
  } else {
    // If not JSON, get text and throw error with more info
    const text = await response.text();
    if (!response.ok) {
      throw new Error(
        `Request failed with status ${response.status}. Expected JSON but got ${contentType || 'unknown content type'}. Response: ${text.substring(0, 200)}`
      );
    }
    throw new Error(
      `Invalid response type: expected JSON but got ${contentType || 'unknown content type'}`
    );
  }

  if (!response.ok) {
    const message =
      typeof body === 'object' && body !== null && 'message' in body
        ? String((body as Record<string, unknown>).message)
        : 'Request failed.';
    throw new Error(message);
  }
  return body;
};

export const fetchMyCourses = async (session: AuthSession): Promise<EmployeeCourseRecord[]> => {
  console.log('[COURSE FETCH] Fetching user courses...', { userId: session.id });
  try {
    const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/mine/`, {
      headers: buildHeaders(session),
    });
    const payload = (await handleJsonResponse(response)) as unknown[];
    const courses = Array.isArray(payload) ? payload.map(parseCourse) : [];
    console.log('[COURSE FETCH] Courses fetched successfully', { count: courses.length, statuses: courses.map(c => ({ id: c.id, name: c.name, status: c.status })) });
    return courses;
  } catch (error) {
    console.error('[COURSE FETCH] Error fetching courses', { error: error instanceof Error ? error.message : String(error) });
    throw error;
  }
};

export const createCourse = async (
  session: AuthSession,
  input: EmployeeCourseInput,
): Promise<EmployeeCourseRecord> => {
  console.log('[COURSE CREATE] Starting course creation...', { userId: session.id, userName: session.fullName });

  const formData = new FormData();
  formData.append('name', input.name.trim());
  formData.append('description', input.description.trim());
  formData.append('start_address', input.start_address.trim());
  formData.append('destination_address', input.destination_address.trim());
  formData.append('Priority', input.Priority);
  formData.append('dimensions', input.dimensions.trim());
  formData.append('contact_phone_number', input.contact_phone_number.trim());
  formData.append('contact_name', input.contact_name.trim());
  formData.append('Estimated_weight', String(input.Estimated_weight));
  formData.append('race_type_id', input.race_type_id);
  if (input.attachment_url) {
    formData.append('attachment_url', input.attachment_url);
  }

  console.log('[COURSE CREATE] Form data prepared', {
    name: input.name,
    description: input.description,
    start_address: input.start_address,
    destination_address: input.destination_address,
    Priority: input.Priority,
    race_type_id: input.race_type_id,
    contact_name: input.contact_name,
    contact_phone: input.contact_phone_number,
    hasAttachment: !!input.attachment_url
  });

  try {
    console.log('[COURSE CREATE] Sending POST request to /api/courses/');
    const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/`, {
      method: 'POST',
      headers: buildHeaders(session),
      body: formData,
    });

    console.log('[COURSE CREATE] Response received', { status: response.status, statusText: response.statusText });

    const result = parseCourse(await handleJsonResponse(response));
    console.log('[COURSE CREATE] Course created successfully', { courseId: result.id, courseName: result.name, status: result.status });
    return result;
  } catch (error) {
    console.error('[COURSE CREATE] Error during course creation', { error: error instanceof Error ? error.message : String(error) });
    throw error;
  }
};

export const updateMyCourse = async (
  session: AuthSession,
  courseId: string,
  input: EmployeeCourseInput,
): Promise<EmployeeCourseRecord> => {
  console.log('[COURSE UPDATE] Starting course update...', { userId: session.id, courseId, courseName: input.name });

  const formData = new FormData();
  formData.append('name', input.name.trim());
  formData.append('description', input.description.trim());
  formData.append('start_address', input.start_address.trim());
  formData.append('destination_address', input.destination_address.trim());
  formData.append('Priority', input.Priority);
  formData.append('dimensions', input.dimensions.trim());
  formData.append('contact_phone_number', input.contact_phone_number.trim());
  formData.append('contact_name', input.contact_name.trim());
  formData.append('Estimated_weight', String(input.Estimated_weight));
  formData.append('race_type_id', input.race_type_id);
  if (input.attachment_url) {
    formData.append('attachment_url', input.attachment_url);
  }

  console.log('[COURSE UPDATE] Form data prepared', {
    name: input.name,
    start_address: input.start_address,
    destination_address: input.destination_address,
    Priority: input.Priority,
  });

  try {
    console.log('[COURSE UPDATE] Sending PUT request to /api/courses/{courseId}/');
    const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/${courseId}/`, {
      method: 'PUT',
      headers: buildHeaders(session),
      body: formData,
    });

    console.log('[COURSE UPDATE] Response received', { status: response.status });
    const result = parseCourse(await handleJsonResponse(response));
    console.log('[COURSE UPDATE] Course updated successfully', { courseId: result.id, status: result.status });
    return result;
  } catch (error) {
    console.error('[COURSE UPDATE] Error during course update', { courseId, error: error instanceof Error ? error.message : String(error) });
    throw error;
  }
};

export const deleteMyCourse = async (session: AuthSession, courseId: string): Promise<void> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/${courseId}/`, {
    method: 'DELETE',
    headers: buildHeaders(session),
  });
  await handleJsonResponse(response);
};

export const fetchManagerInbox = async (session: AuthSession): Promise<EmployeeCourseRecord[]> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/manager/inbox/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as unknown[];
  return Array.isArray(payload) ? payload.map(parseCourse) : [];
};

export const updateCourseByManager = async (
  session: AuthSession,
  courseId: string,
  manager_status: ManagerStatus,
  manager_comment: string,
): Promise<EmployeeCourseRecord> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/${courseId}/manager-update/`, {
    method: 'PATCH',
    headers: {
      ...buildHeaders(session),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      manager_status,
      manager_comment: manager_comment.trim(),
    }),
  });
  return parseCourse(await handleJsonResponse(response));
};

export const fetchManagerFeedback = async (
  session: AuthSession,
): Promise<{ notificationCount: number; courses: EmployeeCourseRecord[] }> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/feedback/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as CourseFeedbackResponse;
  const courses = Array.isArray(payload.courses) ? payload.courses.map(parseCourse) : [];
  return {
    notificationCount: Number(payload.notification_count ?? courses.length),
    courses,
  };
};

export const fetchManagerNotifications = async (
  session: AuthSession,
): Promise<{ notificationCount: number; notifications: ManagerNotification[] }> => {
  const response = await fetch(`${USERS_SERVICE_API_BASE}/notifications/?scope=manager`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as ManagerNotificationsResponse;
  return {
    notificationCount: Number(payload.notification_count ?? 0),
    notifications: Array.isArray(payload.notifications) ? payload.notifications : [],
  };
};

export const fetchRequesterNotifications = async (
  session: AuthSession,
): Promise<{
  notificationCount: number;
  notifications: RequesterNotification[];
  courses: EmployeeCourseRecord[];
}> => {
  const [notificationResponse, requesterHistoryResponse] = await Promise.all([
    fetch(`${USERS_SERVICE_API_BASE}/notifications/?scope=requester`, {
      headers: buildHeaders(session),
    }),
    fetch(`${COURSE_SERVICE_API_BASE}/courses/requester/notifications/`, {
      headers: buildHeaders(session),
    }),
  ]);

  const notificationPayload = (await handleJsonResponse(
    notificationResponse,
  )) as RequesterNotificationsResponse;
  const requesterHistoryPayload = (await handleJsonResponse(
    requesterHistoryResponse,
  )) as RequesterNotificationsResponse;

  const courses = Array.isArray(requesterHistoryPayload.courses)
    ? requesterHistoryPayload.courses.map(parseCourse)
    : [];
  return {
    notificationCount: Number(notificationPayload.notification_count ?? 0),
    notifications: Array.isArray(notificationPayload.notifications)
      ? notificationPayload.notifications
      : [],
    courses,
  };
};

export const fetchParkAutoRequestedCourses = async (
  session: AuthSession,
): Promise<EmployeeCourseRecord[]> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/park-auto/requested/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as unknown[];
  return Array.isArray(payload) ? payload.map(parseCourse) : [];
};

export const fetchParkAutoHistoryCourses = async (
  session: AuthSession,
): Promise<EmployeeCourseRecord[]> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/park-auto/history/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as unknown[];
  return Array.isArray(payload) ? payload.map(parseCourse) : [];
};

export const fetchParkAutoCouriers = async (session: AuthSession): Promise<CourierOption[]> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/park-auto/couriers/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as ParkAutoCouriersResponse;
  return Array.isArray(payload.couriers) ? payload.couriers : [];
};

export const updateCourseByParkAuto = async (
  session: AuthSession,
  courseId: string,
  payload: {
    park_auto_status: ParkAutoStatus;
    park_auto_comment: string;
    courier_id?: string | null;
  },
): Promise<EmployeeCourseRecord> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/${courseId}/park-auto-update/`, {
    method: 'PATCH',
    headers: {
      ...buildHeaders(session),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      park_auto_status: payload.park_auto_status,
      park_auto_comment: payload.park_auto_comment.trim(),
      courier_id: payload.courier_id ?? null,
    }),
  });
  return parseCourse(await handleJsonResponse(response));
};

export const fetchCourierAssignedCourses = async (
  session: AuthSession,
): Promise<{ notificationCount: number; courses: EmployeeCourseRecord[] }> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/courier/assigned/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as CourierAssignedResponse;
  const courses = Array.isArray(payload.courses) ? payload.courses.map(parseCourse) : [];
  return {
    notificationCount: Number(payload.notification_count ?? courses.length),
    courses,
  };
};

export const fetchCourierAvailableCourses = async (
  session: AuthSession,
): Promise<{ notificationCount: number; courses: EmployeeCourseRecord[] }> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/courier/available/`, {
    headers: buildHeaders(session),
  });
  const payload = (await handleJsonResponse(response)) as CourierAssignedResponse;
  const courses = Array.isArray(payload.courses) ? payload.courses.map(parseCourse) : [];
  return {
    notificationCount: Number(payload.notification_count ?? courses.length),
    courses,
  };
};

export const claimCourseByCourier = async (
  session: AuthSession,
  courseId: string,
): Promise<EmployeeCourseRecord> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/${courseId}/courier-claim/`, {
    method: 'PATCH',
    headers: buildHeaders(session),
  });
  return parseCourse(await handleJsonResponse(response));
};

export const completeCourseByCourier = async (
  session: AuthSession,
  courseId: string,
): Promise<EmployeeCourseRecord> => {
  const response = await fetch(`${COURSE_SERVICE_API_BASE}/courses/${courseId}/courier-complete/`, {
    method: 'PATCH',
    headers: buildHeaders(session),
  });
  return parseCourse(await handleJsonResponse(response));
};
