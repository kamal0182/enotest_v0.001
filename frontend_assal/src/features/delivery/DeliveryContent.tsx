import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { Course } from '../../types';
import { TabType } from '../../types/navigation';
import { LocationPoint } from '../../store/useDeliveryStore';
import { CourseCard } from './CourseCard';
import { DeliveryMap } from './DeliveryMap';

interface DeliveryContentProps {
  activeTab: TabType;
  displayedCourses: Course[];
  onCourseComplete: (courseId: string) => void;
  currentLocation?: LocationPoint | null;
  locationHistory?: LocationPoint[];
  onCourseFocusChange?: (courseId: string | null) => void;
  onCourseClaim?: (courseId: string) => void;
}

export const DeliveryContent: React.FC<DeliveryContentProps> = ({
  activeTab,
  displayedCourses,
  onCourseComplete,
  currentLocation,
  locationHistory,
  onCourseFocusChange,
  onCourseClaim,
}) => {
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  useEffect(() => {
    if (!expandedCourseId) {
      return;
    }
    const stillVisible = displayedCourses.some((course) => course.id === expandedCourseId);
    if (!stillVisible) {
      setExpandedCourseId(null);
      onCourseFocusChange?.(null);
    }
  }, [displayedCourses, expandedCourseId, onCourseFocusChange]);

  const handleToggleCourse = (courseId: string) => {
    setExpandedCourseId((current) => {
      if (current === courseId) {
        onCourseFocusChange?.(null);
        return null;
      }
      onCourseFocusChange?.(courseId);
      return courseId;
    });
  };

  return (
    <section className="space-y-6 pt-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {displayedCourses.map((course) => (
          <div id={`courier-course-${course.id}`} key={course.id}>
            <CourseCard
              course={course}
              isExpanded={expandedCourseId === course.id}
              onToggle={handleToggleCourse}
              detailMap={
                expandedCourseId === course.id ? (
                  <DeliveryMap
                    activeCourse={course}
                    currentLocation={currentLocation}
                    locationHistory={locationHistory}
                  />
                ) : undefined
              }
              onComplete={onCourseComplete}
              onClaim={onCourseClaim}
            />
          </div>
        ))}
      </div>

      {displayedCourses.length === 0 && (
        <div className="rounded-2xl bg-white px-6 py-12 text-center shadow-[var(--card-shadow-soft)]">
          <MapPin className="mx-auto mb-4 h-12 w-12 text-[#87a9cc]" />
          <h3 className="mb-2 text-lg font-semibold text-[var(--enosis-navy)]">
            {activeTab === 'history' ? 'No delivery history' : activeTab === 'available' ? 'No available courses' : 'No assigned courses'}
          </h3>
          <p className="text-sm text-[var(--enosis-muted)]">
            {activeTab === 'history'
              ? 'Your completed deliveries will appear here.'
              : activeTab === 'available'
              ? 'All available courses have been claimed.'
              : 'Your completed deliveries will appear here.'}
          </p>
        </div>
      )}
    </section>
  );
};
