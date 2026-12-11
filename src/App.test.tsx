import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';

import App from './App';

test('shows the initial warehouse packages', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Recepción de paquetes' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'LTK-4092-ES' })).toBeVisible();
});

test('updates only the package whose card emitted the change', () => {
  render(<App />);
  const list = screen.getByLabelText('Paquetes');

  fireEvent.click(within(list).getByLabelText('Marcar LTK-4092-ES como inspeccionado'));

  expect(within(list).getByLabelText('Marcar LTK-4092-ES como inspeccionado')).toHaveProperty('disabled', true);
  expect(within(list).getAllByText('Inspeccionado')).toHaveLength(2);
  expect(within(list).getAllByText('En tránsito')).toHaveLength(1);
  expect(within(list).getByText('Rechazado')).toBeInTheDocument();
});
