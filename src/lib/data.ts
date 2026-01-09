import { subDays, format } from 'date-fns';

export type Requisition = {
  id: string;
  branch: string;
  requisitionType: 'Mensual' | 'Directa' | 'Otra';
  user: string;
  submissionDate: string; // YYYY-MM-DD
  authorizationDate: string | null; // YYYY-MM-DD
  purchaseOrderDate: string | null; // YYYY-MM-DD
  status: 'Pendiente de autorización' | 'Pendiente de OC' | 'Completada';
};

const usersList = [
  'Juan Pérez',
  'Maria Garcia',
  'Carlos Rodríguez',
  'Ana Martinez',
  'Luis Hernandez',
  'Sofia Gomez',
  'Jorge Diaz',
  'Laura Torres',
];

const branchesList = ['Norte', 'Sur', 'Este', 'Oeste', 'Central'];

export const users = usersList.sort().map(u => ({ value: u, label: u }));
export const branches = branchesList.map(b => ({ value: b, label: b }));

const today = new Date();

export const requisitions: Requisition[] = [
  {
    id: 'REQ-001',
    branch: 'Norte',
    requisitionType: 'Directa',
    user: 'Juan Pérez',
    submissionDate: format(subDays(today, 2), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 1), 'yyyy-MM-dd'),
    purchaseOrderDate: null,
    status: 'Pendiente de OC',
  },
  {
    id: 'REQ-002',
    branch: 'Sur',
    requisitionType: 'Mensual',
    user: 'Maria Garcia',
    submissionDate: format(subDays(today, 5), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 4), 'yyyy-MM-dd'),
    purchaseOrderDate: null,
    status: 'Pendiente de OC',
  },
  {
    id: 'REQ-003',
    branch: 'Norte',
    requisitionType: 'Directa',
    user: 'Carlos Rodríguez',
    submissionDate: format(subDays(today, 1), 'yyyy-MM-dd'),
    authorizationDate: null,
    purchaseOrderDate: null,
    status: 'Pendiente de autorización',
  },
  {
    id: 'REQ-004',
    branch: 'Este',
    requisitionType: 'Otra',
    user: 'Ana Martinez',
    submissionDate: format(subDays(today, 10), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 8), 'yyyy-MM-dd'),
    purchaseOrderDate: format(subDays(today, 5), 'yyyy-MM-dd'),
    status: 'Completada',
  },
  {
    id: 'REQ-005',
    branch: 'Central',
    requisitionType: 'Mensual',
    user: 'Juan Pérez',
    submissionDate: format(subDays(today, 4), 'yyyy-MM-dd'),
    authorizationDate: null,
    purchaseOrderDate: null,
    status: 'Pendiente de autorización',
  },
  {
    id: 'REQ-006',
    branch: 'Oeste',
    requisitionType: 'Directa',
    user: 'Luis Hernandez',
    submissionDate: format(subDays(today, 8), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 6), 'yyyy-MM-dd'),
    purchaseOrderDate: null,
    status: 'Pendiente de OC',
  },
  {
    id: 'REQ-007',
    branch: 'Sur',
    requisitionType: 'Directa',
    user: 'Sofia Gomez',
    submissionDate: format(subDays(today, 20), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 18), 'yyyy-MM-dd'),
    purchaseOrderDate: format(subDays(today, 15), 'yyyy-MM-dd'),
    status: 'Completada',
  },
  {
    id: 'REQ-008',
    branch: 'Norte',
    requisitionType: 'Otra',
    user: 'Maria Garcia',
    submissionDate: format(subDays(today, 3), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 3), 'yyyy-MM-dd'),
    purchaseOrderDate: null,
    status: 'Pendiente de OC',
  },
  {
    id: 'REQ-009',
    branch: 'Central',
    requisitionType: 'Mensual',
    user: 'Jorge Diaz',
    submissionDate: format(subDays(today, 12), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 10), 'yyyy-MM-dd'),
    purchaseOrderDate: format(subDays(today, 2), 'yyyy-MM-dd'),
    status: 'Completada',
  },
  {
    id: 'REQ-010',
    branch: 'Este',
    requisitionType: 'Directa',
    user: 'Laura Torres',
    submissionDate: format(subDays(today, 6), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 2), 'yyyy-MM-dd'),
    purchaseOrderDate: null,
    status: 'Pendiente de OC',
  },
    {
    id: 'REQ-011',
    branch: 'Norte',
    requisitionType: 'Mensual',
    user: 'Juan Pérez',
    submissionDate: format(subDays(today, 1), 'yyyy-MM-dd'),
    authorizationDate: null,
    purchaseOrderDate: null,
    status: 'Pendiente de autorización',
  },
  {
    id: 'REQ-012',
    branch: 'Sur',
    requisitionType: 'Directa',
    user: 'Maria Garcia',
    submissionDate: format(subDays(today, 7), 'yyyy-MM-dd'),
    authorizationDate: format(subDays(today, 6), 'yyyy-MM-dd'),
    purchaseOrderDate: null,
    status: 'Pendiente de OC',
  },
];
