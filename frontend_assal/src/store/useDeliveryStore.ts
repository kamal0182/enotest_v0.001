import { create } from 'zustand';
import { Course } from '../types';

export interface LocationPoint {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

interface DeliveryState {
  courses: Course[];
  activeCourse: Course | null;
  totalDelivered: number;
  isTracking: boolean;
  currentLocation: LocationPoint | null;
  locationHistory: LocationPoint[];
  setCourses: (courses: Course[]) => void;
  updateCourseStatus: (courseId: string, status: Course['status']) => void;
  setActiveCourse: (course: Course | null) => void;
  startTracking: () => void;
  stopTracking: () => void;
  updateLocation: (location: LocationPoint) => void;
  addToLocationHistory: (location: LocationPoint) => void;
  clearLocationHistory: () => void;
}

export const useDeliveryStore = create<DeliveryState>((set, get) => ({
  courses: [],
  activeCourse: null,
  totalDelivered: 0,
  isTracking: false,
  currentLocation: null,
  locationHistory: [],

  setCourses: (courses) => {
    const deliveredCount = courses.filter(course => course.status === 'done').length;
    set({ courses, totalDelivered: deliveredCount });
  },

  updateCourseStatus: (courseId, status) => {
    const { courses } = get();
    const updatedCourses = courses.map(course =>
      course.id === courseId
        ? {
            ...course,
            status,
            deliveredTime:
              status === 'done'
                ? new Date().toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : course.deliveredTime,
          }
        : course
    );
    const deliveredCount = updatedCourses.filter(course => course.status === 'done').length;
    set({ courses: updatedCourses, totalDelivered: deliveredCount });
  },

  setActiveCourse: (course) => set({ activeCourse: course }),

  startTracking: () => {
    set({ isTracking: true, locationHistory: [] });
  },

  stopTracking: () => {
    set({ isTracking: false });
  },

  updateLocation: (location) => {
    set({ currentLocation: location });
  },

  addToLocationHistory: (location) => {
    const { locationHistory } = get();
    set({ locationHistory: [...locationHistory, location] });
  },

  clearLocationHistory: () => {
    set({ locationHistory: [], currentLocation: null });
  },
}));
