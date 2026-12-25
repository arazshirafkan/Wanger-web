import { useLocation } from 'react-router';
import { Button } from '@/components/ui/Button';
import { LANGUAGE_INFO } from '@/config/languages';
import { parsePath } from '@/config/routes';
import { errorText } from '@/i18n/error-text';

/**
 * Shown when a route cannot load, for example offline or just after a deployment. The language files
 * may be what failed, so this component does not depend on the i18n instance.
 */
export function RouteError() {
  const { language } = parsePath(useLocation().pathname);
  return (
    <main
      lang={language}
      dir={LANGUAGE_INFO[language].direction}
      className="container-page grid min-h-dvh content-center justify-items-start gap-5 py-20"
    >
      <h1 className="text-3xl">{errorText.title[language]}</h1>
      <p className="max-w-xl text-lg text-ink-muted">{errorText.body[language]}</p>
      <Button
        onClick={() => {
          window.location.reload();
        }}
      >
        {errorText.retry[language]}
      </Button>
    </main>
  );
}
