import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  Clock3,
  History,
  LogOut,
  Package,
  Route,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { HeaderBar } from '../../components/layout/HeaderBar';
import { MobileTabBar } from '../../components/layout/MobileTabBar';
import { Sidebar } from '../../components/layout/Sidebar';
import { ProgressTracker } from './ProgressTracker';
import { SuccessOverlay } from './SuccessOverlay';
import { DeliveryContent } from './DeliveryContent';
import { useDeliveryStore } from '../../store/useDeliveryStore';
import { useGeoLocation } from '../../hooks/useGeoLocation';
import { saveLocationUpdate, startDeliveryTracking, completeDeliveryTracking } from './locationApi';
import { TabType } from '../../types/navigation';
import { AuthSession } from '../auth/types';
import {
  claimCourseByCourier,
  completeCourseByCourier,
  fetchCourierAssignedCourses,
  fetchCourierAvailableCourses,
} from '../employee/api';
import { EmployeeCourseRecord } from '../employee/types';

interface CourierDashboardProps {
  session: AuthSession;
  onLogout: () => void;
}

const COURIER_ACTIVE_VIEW_STORAGE_KEY = 'courier_dashboard_active_view_v1';

const getInitialCourierActiveView = (sessionId: string): TabType => {
  try {
    const raw = localStorage.getItem(`${COURIER_ACTIVE_VIEW_STORAGE_KEY}:${sessionId}`);
    if (raw === 'available' || raw === 'my-courses' || raw === 'history') {
      return raw as TabType;
    }
  } catch {
    // Ignore storage read errors and keep default view.
  }
  return 'available';
};

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

const getDistanceBetweenCoordinatesKm = (
  start: [number, number],
  end: [number, number],
): number => {
  const earthRadiusKm = 6371;
  const deltaLat = toRadians(end[0] - start[0]);
  const deltaLng = toRadians(end[1] - start[1]);
  const startLat = toRadians(start[0]);
  const endLat = toRadians(end[0]);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(startLat) * Math.cos(endLat) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
};

const COURIER_AVERAGE_SPEED_KMH = 55;

const formatDurationFromHours = (durationHours: number): string => {
  const totalMinutes = Math.max(Math.round(durationHours * 60), 0);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
};

const mapAssignedToDeliveryCourse = (course: EmployeeCourseRecord, index: number) => {
   const startAddress = course.start_address || '';
   const destinationAddress = course.destination_address || '';
   const mappedStatus = course.status === 'completed' ? ('done' as const) : ('active' as const);

   return {
     id: course.id,
     ref: `CRS-${index + 1}-${course.id.slice(0, 6).toUpperCase()}`,
     destination: `${destinationAddress}`,
     startAddress,
     destinationAddress,
     contactName: course.contact_name,
     phone: course.contact_phone_number,
     status: mappedStatus,
     type: course.Priority === 'high' ? ('material' as const) : ('admin' as const),
     description: course.description || 'No details provided.',
     routeLabel: `${startAddress} to ${destinationAddress}`,
     dimensions: course.dimensions,
     estimatedWeight: course.Estimated_weight,
     startCoordinates: [33.5731, -7.5898] as [number, number],
     destinationCoordinates: [33.5731, -7.5898] as [number, number],
     coordinates: [33.5731, -7.5898] as [number, number],
     courier_id: course.Courier_id,
     courier_name: course.courier_name,
   };
 };

export const CourierDashboard: React.FC<CourierDashboardProps> = ({ session, onLogout }) => {
   const [activeTab, setActiveTab] = useState<TabType>(() => getInitialCourierActiveView(session.id));
   const [showSuccess, setShowSuccess] = useState(false);
   const [completedCourseRef, setCompletedCourseRef] = useState('');
   const [isLoading, setIsLoading] = useState(true);
   const [errorMessage, setErrorMessage] = useState('');
   const [showNotifications, setShowNotifications] = useState(false);
   const [availableCourses, setAvailableCourses] = useState<EmployeeCourseRecord[]>([]);
   const [notificationCount, setNotificationCount] = useState(0);
  const [statsCollapsed, setStatsCollapsed] = useState(true);
   const [focusedCourseId, setFocusedCourseId] = useState<string | null>(null);
   const [trackingSessionId, setTrackingSessionId] = useState<string | null>(null);
   const [isSavingLocation, setIsSavingLocation] = useState(false);

   const {
     courses,
     activeCourse,
     setCourses,
     updateCourseStatus,
     setActiveCourse,
     isTracking,
     currentLocation,
     locationHistory,
     startTracking,
     stopTracking,
     updateLocation,
     addToLocationHistory,
     clearLocationHistory,
   } = useDeliveryStore();

   const { location: geoLocation, error: geoError } = useGeoLocation(
    isTracking,
    { updateInterval: 15000 }
  );

  useEffect(() => {
    const loadAssignedCourses = async () => {
      setIsLoading(true);
      setErrorMessage('');
      try {
        const [assignedPayload, availablePayload] = await Promise.all([
          fetchCourierAssignedCourses(session),
          fetchCourierAvailableCourses(session),
        ]);
        setAvailableCourses(availablePayload.courses);
        setNotificationCount(availablePayload.notificationCount);
        const assignedMapped = assignedPayload.courses.map(mapAssignedToDeliveryCourse);
        // Add available courses to the main list so they show with "Pas affecté" and "Affecter" button
        const availableMapped = availablePayload.courses.map((course, index) => 
          mapAssignedToDeliveryCourse(course, assignedPayload.courses.length + index)
        );
        setCourses([...assignedMapped, ...availableMapped]);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unable to load assigned courier courses.';
        setErrorMessage(message);
        setAvailableCourses([]);
        setNotificationCount(0);
        setCourses([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadAssignedCourses();
  }, [session, setCourses]);

  const refreshCourierData = async () => {
    const [assignedPayload, availablePayload] = await Promise.all([
      fetchCourierAssignedCourses(session),
      fetchCourierAvailableCourses(session),
    ]);
    setAvailableCourses(availablePayload.courses);
    setNotificationCount(availablePayload.notificationCount);
    const assignedMapped = assignedPayload.courses.map(mapAssignedToDeliveryCourse);
    // Add available courses to the main list so they show with "Pas affecté" and "Affecter" button
    const availableMapped = availablePayload.courses.map((course, index) => 
      mapAssignedToDeliveryCourse(course, assignedPayload.courses.length + index)
    );
    setCourses([...assignedMapped, ...availableMapped]);
  };

  const handleClaimCourse = async (courseId: string) => {
    try {
      await claimCourseByCourier(session, courseId);
      await refreshCourierData();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to claim course.';
      setErrorMessage(message);
    }
  };

  const openNotificationCourse = (courseId: string) => {
    const targetCourse = courses.find((course) => course.id === courseId);
    const targetTab = targetCourse?.courier_id ? 'my-courses' : 'available';
    setActiveTab(targetTab);
    setFocusedCourseId(courseId);
    setShowNotifications(false);

    setTimeout(() => {
      const element = document.getElementById(`courier-course-${courseId}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  useEffect(() => {
    try {
      localStorage.setItem(
        `${COURIER_ACTIVE_VIEW_STORAGE_KEY}:${session.id}`,
        activeTab,
      );
    } catch {
      // Ignore storage write errors in constrained browser modes.
    }
  }, [activeTab, session.id]);

  // Handle GPS location updates
  useEffect(() => {
    if (!isTracking || !geoLocation) {
      return;
    }

    const locationPoint = {
      latitude: geoLocation.latitude,
      longitude: geoLocation.longitude,
      accuracy: geoLocation.accuracy,
      timestamp: geoLocation.timestamp,
    };

    // Update store with current location
    updateLocation(locationPoint);
    addToLocationHistory(locationPoint);

    // Save location to backend if we have an active course
    if (activeCourse && trackingSessionId) {
      (async () => {
        setIsSavingLocation(true);
        try {
          await saveLocationUpdate(session, activeCourse.id, {
            latitude: geoLocation.latitude,
            longitude: geoLocation.longitude,
            accuracy: geoLocation.accuracy,
            timestamp: new Date(geoLocation.timestamp).toISOString(),
          });
        } catch (error) {
          console.error('Failed to save location:', error);
          // Continue tracking even if save fails
        } finally {
          setIsSavingLocation(false);
        }
      })();
    }
  }, [geoLocation, isTracking, activeCourse, trackingSessionId, updateLocation, addToLocationHistory, session]);

  // Handle geo tracking errors
  useEffect(() => {
    if (geoError) {
      console.error('Geo tracking error:', geoError);
    }
  }, [geoError]);

  const handleStartTracking = async () => {
    if (!activeCourse) {
      return;
    }

    try {
      startTracking();
      clearLocationHistory();

      // Start tracking session on backend
      const response = await startDeliveryTracking(session, activeCourse.id);
      setTrackingSessionId(response.session_id);
    } catch (error) {
      stopTracking();
    }
  };

  const handleStopTracking = async () => {
    if (!activeCourse || !currentLocation) {
      return;
    }

    try {
      stopTracking();

      // Complete tracking session on backend
      await completeDeliveryTracking(session, activeCourse.id, {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        accuracy: currentLocation.accuracy,
        timestamp: new Date(currentLocation.timestamp).toISOString(),
      });

      setTrackingSessionId(null);
      handleCourseComplete(activeCourse.id);
    } catch (error) {
      startTracking(); // Resume tracking on error
    }
  };

  const handleCourseComplete = (courseId: string) => {
    const course = courses.find((item) => item.id === courseId);
    if (!course) {
      return;
    }

    updateCourseStatus(courseId, 'done');
    if (activeCourse?.id === courseId) {
      setActiveCourse(null);
      stopTracking();
      clearLocationHistory();
      setTrackingSessionId(null);
    }

    completeCourseByCourier(session, courseId)
      .then(() => refreshCourierData())
      .catch((error) => {
        const message = error instanceof Error ? error.message : 'Unable to complete course.';
        setErrorMessage(message);
      })
      .finally(() => {
        setCompletedCourseRef(course.ref);
        setShowSuccess(true);
      });
  };

  // Separate courses into available (unassigned), assigned (my courses), and completed
  const availableCoursesList = courses.filter((course) => !course.courier_id && course.status !== 'done');
  const myAssignedCourses = courses.filter((course) => course.courier_id && course.status !== 'done');
  const historyCourses = courses.filter((course) => course.status === 'done');
  
  const displayedCourses = 
    activeTab === 'available' ? availableCoursesList :
    activeTab === 'my-courses' ? myAssignedCourses :
    historyCourses;
  
  const totalCourses = myAssignedCourses.length;
  const deliveredCourses = historyCourses.length;
  const focusedCourse = focusedCourseId ? courses.find((course) => course.id === focusedCourseId) ?? null : null;
  const distanceReferenceCourse = focusedCourse ?? activeCourse ?? myAssignedCourses[0] ?? null;
  const displayedDistanceKm =
    distanceReferenceCourse?.startCoordinates && distanceReferenceCourse?.destinationCoordinates
      ? getDistanceBetweenCoordinatesKm(
          distanceReferenceCourse.startCoordinates,
          distanceReferenceCourse.destinationCoordinates,
        )
      : null;
  const estimatedDurationHours =
    displayedDistanceKm !== null ? displayedDistanceKm / COURIER_AVERAGE_SPEED_KMH : null;
  const formattedTotalDistanceKm =
    displayedDistanceKm !== null ? `${displayedDistanceKm.toFixed(2)} km` : '0.00 km';
  const formattedDuration =
    estimatedDurationHours !== null ? formatDurationFromHours(estimatedDurationHours) : '0h 00m';
  const mobileMenuItems = useMemo(
    () => [
      {
        id: 'available',
        label: 'Available',
        icon: <CalendarRange className="h-4 w-4" />,
        onClick: () => {
          setActiveTab('available');
          setShowNotifications(false);
        },
      },
      {
        id: 'my-courses',
        label: 'My Courses',
        icon: <Package className="h-4 w-4" />,
        onClick: () => {
          setActiveTab('my-courses');
          setShowNotifications(false);
        },
      },
      {
        id: 'history',
        label: 'History',
        icon: <History className="h-4 w-4" />,
        onClick: () => {
          setActiveTab('history');
          setShowNotifications(false);
        },
      },
      {
        id: 'disconnect',
        label: 'Disconnect',
        icon: <LogOut className="h-4 w-4" />,
        onClick: onLogout,
        destructive: true,
      },
    ],
    [onLogout],
  );

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--enosis-navy)]">
      {/* Desktop + Mobile Layout */}
      <div className="lg:flex">
        {/* Desktop Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          availableCount={availableCoursesList.length}
          myCoursesCount={myAssignedCourses.length}
          historyCount={historyCourses.length}
        />

        {/* Main Content Area */}
        <div className="flex-1 lg:pl-72">
          {/* Header Bar with Mobile Menu & Backdrop */}
          <HeaderBar
            notificationCount={notificationCount}
            onNotificationClick={() => setShowNotifications((current) => !current)}
            onNotificationDismiss={() => setShowNotifications(false)}
            notificationDropdown={
              showNotifications ? (
                <section className="rounded-2xl bg-white p-4 shadow-[0_18px_34px_rgba(20,58,102,0.12)]">
                  <p className="text-sm font-semibold text-[var(--enosis-navy)]">
                    Available Courses ({notificationCount})
                  </p>
                  {availableCourses.length === 0 ? (
                    <p className="mt-3 rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-[var(--enosis-muted)]">
                      No new courses available.
                    </p>
                  ) : (
                    <div className="mt-3 max-h-[340px] space-y-2 overflow-y-auto pr-1">
                      {availableCourses.map((course) => (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => openNotificationCourse(course.id)}
                          className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-[var(--enosis-blue-soft)]"
                        >
                          <p className="text-sm font-semibold text-[var(--enosis-navy)]">{course.name}</p>
                          <p className="mt-1 text-xs text-[var(--enosis-muted)]">
                            {course.start_address} to {course.destination_address}
                          </p>
                          <p className="mt-2 text-xs font-semibold text-[var(--enosis-blue)]">View details</p>
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              ) : null
            }
            mobileMenuItems={mobileMenuItems}
            onLogout={onLogout}
            title="Courier Dashboard"
            subtitle="Track and complete assigned deliveries"
            userName={session.fullName}
            roleLabel="Courier"
            showMobileMenuBackdrop={true}
          />

          {/* Fixed Collapsible Statistics Bar */}
          <div className="fixed left-0 right-0 top-[70px] z-20 border-b border-slate-100 bg-white shadow-[0_10px_26px_rgba(20,58,102,0.08)] transition-all duration-300 lg:left-72">
            <div className="w-full px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => setStatsCollapsed((current) => !current)}
                className="flex w-full items-center justify-between gap-4 py-3"
                aria-label={statsCollapsed ? 'Expand statistics' : 'Collapse statistics'}
              >
                <h2 className="text-sm font-semibold text-[var(--enosis-navy)]">Summary Statistics</h2>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-[var(--enosis-muted)] transition-transform duration-300 ${
                    statsCollapsed ? 'rotate-0' : 'rotate-180'
                  }`}
                />
              </button>

              {/* Stats Grid - Animated Collapse */}
              <div
                className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ${
                  statsCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
                }`}
              >
                <div className="min-h-0 overflow-hidden pb-4">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                    {/* Courses Card */}
                    <div className="rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-3 sm:p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase text-slate-600 sm:text-xs">Courses</p>
                        <Package className="h-4 w-4 text-blue-600" />
                      </div>
                      <p className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">{totalCourses}</p>
                    </div>

                    {/* Delivered Card */}
                    <div className="rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 sm:p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase text-slate-600 sm:text-xs">Delivered</p>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      </div>
                      <p className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">{deliveredCourses}</p>
                    </div>

                    {/* Distance Card */}
                    <div className="rounded-lg bg-gradient-to-br from-indigo-50 to-indigo-100 p-3 sm:p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase text-slate-600 sm:text-xs">Distance</p>
                        <Route className="h-4 w-4 text-indigo-600" />
                      </div>
                      <p className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">{formattedTotalDistanceKm}</p>
                    </div>

                    {/* Duration Card */}
                    <div className="rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 p-3 sm:p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase text-slate-600 sm:text-xs">Duration</p>
                        <Clock3 className="h-4 w-4 text-amber-600" />
                      </div>
                      <p className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">{formattedDuration}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <main
            className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6 lg:px-8 lg:pb-8"
            style={{
              paddingTop: statsCollapsed ? '5.5rem' : '8rem',
              transition: 'padding-top 0.3s ease-in-out',
            }}
          >
            {/* Error Message */}
            {errorMessage && (
              <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-rose-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-rose-700">{errorMessage}</p>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
                  <p className="text-sm text-slate-600">Loading courses...</p>
                </div>
              </div>
            )}

            {/* GPS Tracking Section (when active) */}
            {activeCourse && (
              <section className="mb-4 rounded-xl bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">Delivery in Progress</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {activeCourse.destination} • {activeCourse.contactName}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!isTracking ? (
                      <button
                        onClick={handleStartTracking}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
                      >
                        <MapPin className="h-4 w-4" />
                        Track
                      </button>
                    ) : (
                      <button
                        onClick={handleStopTracking}
                        disabled={isSavingLocation}
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {isSavingLocation ? 'Completing...' : 'Complete'}
                      </button>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* Content Areas */}
            <ProgressTracker />
            <DeliveryContent
              activeTab={activeTab}
              displayedCourses={displayedCourses}
              onCourseComplete={handleCourseComplete}
              currentLocation={currentLocation}
              locationHistory={locationHistory}
              onCourseFocusChange={setFocusedCourseId}
              onCourseClaim={activeTab === 'available' ? handleClaimCourse : undefined}
            />
          </main>
        </div>
      </div>

      {/* Mobile Tab Navigation */}
      <MobileTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Success Overlay */}
      <SuccessOverlay
        isVisible={showSuccess}
        onClose={() => setShowSuccess(false)}
        courseRef={completedCourseRef}
      />
    </div>
  );
};
