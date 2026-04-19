export type CoursePriority = 'low' | 'medium' | 'high';
export type CourseRaceType = 'administrative' | 'material';
export type CourseStatus = 'not_assigned' | 'assigned' | 'in_progress' | 'completed';
export type ManagerStatus = 'pending' | 'approved' | 'rejected';
export type ParkAutoStatus = 'pending' | 'confirmed' | 'postponed';

export interface EmployeeCourseInput {
  name: string;
  description: string;
  start_address: string;
  destination_address: string;
  Priority: CoursePriority;
  dimensions: string;
  attachment_url: File | null;
  contact_phone_number: string;
  contact_name: string;
  Estimated_weight: number;
  race_type_id: CourseRaceType;
}

export interface EmployeeCourseRecord {
  id: string;
  name: string;
  description: string;
  start_address: string;
  destination_address: string;
  Priority: CoursePriority;
  dimensions: string;
  attachment_name: string;
  attachment_url: string;
  contact_phone_number: string;
  contact_name: string;
  Estimated_weight: number;
  race_type_id: CourseRaceType;
  manager_status: ManagerStatus;
  manager_comment: string;
  manager_updated_at: string | null;
  manager_id: string | null;
  park_auto_id: string | null;
  park_auto_status: ParkAutoStatus;
  park_auto_comment: string;
  park_auto_updated_at: string | null;
  status: CourseStatus;
  Applicant_id: string;
  employer_id: string | null;
  Courier_id: string | null;
  courier_name: string | null;
  created_at: string;
}

export type CourseValidationErrors = Partial<Record<keyof EmployeeCourseInput, string>>;

