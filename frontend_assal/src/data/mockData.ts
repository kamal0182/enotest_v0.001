import { Course } from '../types';

export const mockCourses: Course[] = [
  {
    id: '1',
    ref: 'DEL-001',
    destination: 'Casablanca, Morocco',
    contactName: 'Ahmed Bennani',
    phone: '+212 6 12 34 56 78',
    status: 'done',
    type: 'admin',
    deliveredTime: '10:30',
    description: 'Administrative documents delivery',
    coordinates: [33.5731, -7.5898]
  },
  {
    id: '2',
    ref: 'DEL-002',
    destination: 'Rabat, Morocco',
    contactName: 'Fatima Alaoui',
    phone: '+212 6 98 76 54 32',
    status: 'active',
    type: 'material',
    eta: '14:00',
    description: 'Office supplies and equipment',
    coordinates: [34.0209, -6.8416]
  },
  {
    id: '3',
    ref: 'DEL-003',
    destination: 'Marrakech, Morocco',
    contactName: 'Youssef Tazi',
    phone: '+212 6 55 44 33 22',
    status: 'pending',
    type: 'admin',
    description: 'Contract documents',
    coordinates: [31.6295, -7.9811]
  },
  {
    id: '4',
    ref: 'DEL-004',
    destination: 'Fes, Morocco',
    contactName: 'Amina Idrissi',
    phone: '+212 6 77 88 99 00',
    status: 'pending',
    type: 'material',
    description: 'IT equipment and accessories',
    coordinates: [34.0331, -5.0003]
  },
  {
    id: '5',
    ref: 'DEL-005',
    destination: 'Tangier, Morocco',
    contactName: 'Karim El Fassi',
    phone: '+212 6 11 22 33 44',
    status: 'pending',
    type: 'admin',
    description: 'Legal documents and certificates',
    coordinates: [35.7595, -5.8340]
  }
];