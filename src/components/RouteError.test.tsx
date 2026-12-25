import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { expect, it, vi } from 'vitest';
import { RouteError } from './RouteError';

it.each([
  ['/', 'ltr', 'This page could not be loaded', 'Reload the page'],
  ['/fa', 'rtl', 'این صفحه بارگذاری نشد', 'بارگذاری دوباره'],
])('explains a failed page at %s', async (url, direction, title, action) => {
  const silence = vi.spyOn(console, 'error').mockImplementation(() => undefined);
  const router = createMemoryRouter(
    [
      {
        path: '*',
        lazy: () => Promise.reject(new TypeError('Failed to fetch')),
        HydrateFallback: () => null,
        ErrorBoundary: RouteError,
      },
    ],
    { initialEntries: [url] },
  );
  render(<RouterProvider router={router} />);
  expect(await screen.findByRole('heading', { name: title })).toBeInTheDocument();
  expect(screen.getByRole('main')).toHaveAttribute('dir', direction);
  expect(screen.getByRole('button', { name: action })).toBeInTheDocument();
  silence.mockRestore();
});
