export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';
export type PriorityFilter = 'ALL' | PackagePriority;

export interface WarehousePackage {
  readonly id: string;
  readonly trackingCode: string;
  readonly destinationHub: string;
  readonly weightKg: number;
  readonly priority: PackagePriority;
  readonly status: PackageStatus;
  readonly timestamp: Date;
}

export interface PackageStatusChangeEvent {
  readonly id: WarehousePackage['id'];
  readonly newStatus: Extract<PackageStatus, 'INSPECTED' | 'REJECTED'>;
}
