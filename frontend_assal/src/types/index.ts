export type CourseStatus = 'done' | 'active' | 'pending';

export interface Course {
  id: string;
  ref: string;
  destination: string;
  startCity?: string;
  destinationCity?: string;
  routeLabel?: string;
  contactName: string;
  phone: string;
  status: CourseStatus;
  type: 'admin' | 'material';
  eta?: string;
  deliveredTime?: string;
  description: string;
  department?: string;
  dimensions?: string;
  estimatedWeight?: number;
  managerStatus?: string;
  managerComment?: string;
  parkAutoStatus?: string;
  parkAutoComment?: string;
  proposedDate?: string | null;
  createdByName?: string;
  startCoordinates?: [number, number];
  destinationCoordinates?: [number, number];
  coordinates: [number, number];
  courier_id?: string | null;
  courier_name?: string | null;
}
