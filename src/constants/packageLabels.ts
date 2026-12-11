import type { PackageStatus, PriorityFilter } from '../models/package.model';

export const statusLabels: Record<PackageStatus, string> = {
  IN_TRANSIT: 'En tránsito',
  INSPECTED: 'Inspeccionado',
  REJECTED: 'Rechazado',
};

export const priorityLabels: Record<PriorityFilter, string> = {
  ALL: 'Todas',
  CRITICAL: 'Crítica',
  STANDARD: 'Estándar',
  LOW: 'Baja',
};
