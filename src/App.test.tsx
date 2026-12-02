import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import App from './App';

test('shows the initial warehouse packages', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Recepción de paquetes' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'LTK-4092-ES' })).toBeVisible();
});
