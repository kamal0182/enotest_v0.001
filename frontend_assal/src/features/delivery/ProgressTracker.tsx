import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useDeliveryStore } from '../../store/useDeliveryStore';

export const ProgressTracker: React.FC = () => {
  const { totalDelivered, courses } = useDeliveryStore();
  const totalCourses = courses.length;
  const progressPercentage = totalCourses > 0 ? (totalDelivered / totalCourses) * 100 : 0;

  return (
    <section className="rounded-2xl bg-white px-4 py-4 shadow-[var(--card-shadow-soft)]">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-[var(--enosis-navy)]">Delivery Progress</span>
        <span className="text-sm text-[var(--enosis-muted)]">{totalDelivered}/{totalCourses}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200">
        <motion.div
          className="h-2 rounded-full bg-gradient-to-r from-[#1788ff] to-[#3ea0ff] shadow-[0_0_12px_rgba(23,136,255,0.45)]"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="mt-3 overflow-x-auto pb-1">
        <div className="flex min-w-max items-center gap-2 sm:justify-between sm:gap-0">
          {Array.from({ length: totalCourses }, (_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  i < totalDelivered ? 'bg-[var(--enosis-blue)]' : 'bg-slate-300'
                }`}
              >
                {i < totalDelivered && <CheckCircle className="h-4 w-4 text-white" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
