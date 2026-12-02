import { useCallback, useState } from 'react';

import type { PackageStatusChangeEvent, WarehousePackage } from '../models/package.model';
import { initialPackages, updatePackageStatus } from '../services/package.service';

export function usePackages(): {
  packages: readonly WarehousePackage[];
  changeStatus: (event: PackageStatusChangeEvent) => void;
} {
  const [packages, setPackages] = useState<readonly WarehousePackage[]>(initialPackages);

  const changeStatus = useCallback((event: PackageStatusChangeEvent) => {
    const timestamp = new Date();
    setPackages((currentPackages) => updatePackageStatus(currentPackages, event, timestamp));
  }, []);

  return { packages, changeStatus };
}
