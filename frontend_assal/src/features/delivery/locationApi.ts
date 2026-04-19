import { AuthSession } from '../auth/types';

export interface LocationUpdate {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: string;
}

const COURSE_SERVICE_API_BASE = '/api';

/**
 * Save location update for a delivery
 */
export const saveLocationUpdate = async (
  session: AuthSession,
  courseId: string,
  location: LocationUpdate
): Promise<void> => {
  const response = await fetch(
    `${COURSE_SERVICE_API_BASE}/courses/${courseId}/location-update/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy: location.accuracy,
        timestamp: location.timestamp,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to save location update');
  }
};

/**
 * Get location history for a delivery
 */
export const getLocationHistory = async (
  session: AuthSession,
  courseId: string
): Promise<LocationUpdate[]> => {
  const response = await fetch(
    `${COURSE_SERVICE_API_BASE}/courses/${courseId}/location-history/`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch location history');
  }

  return response.json();
};

/**
 * Start delivery tracking session
 */
export const startDeliveryTracking = async (
  session: AuthSession,
  courseId: string
): Promise<{ session_id: string }> => {
  const response = await fetch(
    `${COURSE_SERVICE_API_BASE}/courses/${courseId}/start-tracking/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to start delivery tracking');
  }

  return response.json();
};

/**
 * Complete delivery tracking session
 */
export const completeDeliveryTracking = async (
  session: AuthSession,
  courseId: string,
  finalLocation: LocationUpdate
): Promise<{ completed_at: string }> => {
  const response = await fetch(
    `${COURSE_SERVICE_API_BASE}/courses/${courseId}/complete-tracking/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({
        latitude: finalLocation.latitude,
        longitude: finalLocation.longitude,
        accuracy: finalLocation.accuracy,
        timestamp: finalLocation.timestamp,
      }),
    }
  );

  if (!response.ok) {
    throw new Error('Failed to complete delivery tracking');
  }

  return response.json();
};
