import React, { useMemo } from 'react';
import { BarChart3, Briefcase, Gauge, Layers3, Timer } from 'lucide-react';
import { EmployeeCourseRecord } from '../types';

interface EmployeeStatsProps {
  courses: EmployeeCourseRecord[];
}

interface StatCard {
  id: string;
  label: string;
  value: string;
  hint: string;
  icon: React.ReactNode;
}

export const EmployeeStats: React.FC<EmployeeStatsProps> = ({ courses }) => {
  const stats = useMemo<StatCard[]>(() => {
    const totalCourses = courses.length;
    const completedCourses = courses.filter((course) => course.status === 'completed').length;
    const highPriority = courses.filter((course) => course.Priority === 'high').length;
    const pendingManagerReview = courses.filter((course) => course.manager_status === 'pending').length;

    return [
      {
        id: 'total',
        label: 'Total Courses',
        value: String(totalCourses),
        hint: 'Overall requests in the table',
        icon: <BarChart3 className="h-5 w-5" />,
      },
      {
        id: 'completed',
        label: 'Completed',
        value: String(completedCourses),
        hint: 'Delivered and completed courses',
        icon: <Briefcase className="h-5 w-5" />,
      },
      {
        id: 'high-priority',
        label: 'High Priority',
        value: String(highPriority),
        hint: 'Urgent courses requiring quick handling',
        icon: <Layers3 className="h-5 w-5" />,
      },
      {
        id: 'pending-manager',
        label: 'Pending Review',
        value: String(pendingManagerReview),
        hint: 'Courses waiting manager feedback',
        icon: <Timer className="h-5 w-5" />,
      },
      {
        id: 'service-health',
        label: 'Service Health',
        value: '94%',
        hint: 'Static KPI for now (can be dynamic later)',
        icon: <Gauge className="h-5 w-5" />,
      },
    ];
  }, [courses]);

  return (
    <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      {stats.map((stat) => (
        <article
          key={stat.id}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)]"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{stat.label}</p>
            <span className="rounded-xl bg-[#f2f8ff] p-2 text-[#1788ff]">{stat.icon}</span>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{stat.value}</p>
          <p className="mt-1 text-xs text-slate-500">{stat.hint}</p>
        </article>
      ))}
    </section>
  );
};
