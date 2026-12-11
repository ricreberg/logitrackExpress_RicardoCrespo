import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import type { WarehousePackage } from '../models/package.model';

import PackageCard from './PackageCard';

const packageData: WarehousePackage = {
  id: 'a3140a1c-cd54-4fdc-b027-e78f3b2b65c1',
  trackingCode: 'LTK-4092-ES',
  destinationHub: 'Madrid',
  weightKg: 12.4,
  priority: 'CRITICAL',
  status: 'IN_TRANSIT',
  timestamp: new Date('2026-12-02T07:15:00Z'),
};

test('emits the package id and the new status to the parent', () => {
  const onStatusChange = vi.fn();
  render(<PackageCard packageData={packageData} onStatusChange={onStatusChange} />);

  fireEvent.click(screen.getByLabelText('Marcar LTK-4092-ES como inspeccionado'));

  expect(onStatusChange).toHaveBeenCalledWith({ id: packageData.id, newStatus: 'INSPECTED' });
});

test('disables the quick action that matches the current status', () => {
  render(<PackageCard packageData={{ ...packageData, status: 'REJECTED' }} onStatusChange={vi.fn()} />);

  expect(screen.getByLabelText('Marcar LTK-4092-ES como rechazado')).toHaveProperty('disabled', true);
  expect(screen.getByLabelText('Marcar LTK-4092-ES como inspeccionado')).toHaveProperty('disabled', false);
});
