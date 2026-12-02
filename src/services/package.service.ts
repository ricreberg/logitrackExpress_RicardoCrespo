import type { PackageStatusChangeEvent, WarehousePackage } from '../models/package.model';

export const initialPackages: readonly WarehousePackage[] = [
  {
    id: 'a3140a1c-cd54-4fdc-b027-e78f3b2b65c1',
    trackingCode: 'LTK-4092-ES',
    destinationHub: 'Madrid',
    weightKg: 12.4,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-12-02T07:15:00Z'),
  },
  {
    id: '79ed83c5-627b-499e-8e88-782661dd526f',
    trackingCode: 'LTK-4107-ES',
    destinationHub: 'Zaragoza',
    weightKg: 5.2,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date('2026-12-02T07:30:00Z'),
  },
  {
    id: 'de087a81-34d1-4274-8713-5fc11732d78f',
    trackingCode: 'LTK-4153-ES',
    destinationHub: 'Valencia',
    weightKg: 8.6,
    priority: 'LOW',
    status: 'REJECTED',
    timestamp: new Date('2026-12-02T07:42:00Z'),
  },
  {
    id: 'ad835f73-2c2d-4c62-9cbc-0ac7674df6bc',
    trackingCode: 'LTK-4161-ES',
    destinationHub: 'Bilbao',
    weightKg: 3.8,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-12-02T07:55:00Z'),
  },
];

export function updatePackageStatus(
  packages: readonly WarehousePackage[],
  { id, newStatus }: PackageStatusChangeEvent,
  timestamp: Date,
): readonly WarehousePackage[] {
  return packages.map((warehousePackage) =>
    warehousePackage.id === id && warehousePackage.status !== newStatus
      ? { ...warehousePackage, status: newStatus, timestamp }
      : warehousePackage,
  );
}
