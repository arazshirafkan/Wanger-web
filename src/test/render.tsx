import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router';
import type { Language } from '@/config/languages';
import { getI18n } from '@/i18n';
import { createRoutes } from '@/routes';

/** Renders the whole application at a URL, with the real routes and translations. */
export function renderApp(url: string) {
  const router = createMemoryRouter(createRoutes(), { initialEntries: [url] });
  return { router, user: userEvent.setup(), ...render(<RouterProvider router={router} />) };
}

export async function renderIn(language: Language, ui: ReactNode) {
  const i18n = await getI18n(language);
  return {
    user: userEvent.setup(),
    ...render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>{ui}</MemoryRouter>
      </I18nextProvider>,
    ),
  };
}
