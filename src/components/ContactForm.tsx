import { useRef, useState, type SyntheticEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/i18n/useLanguage';
import { buildMailtoUrl } from '@/lib/email';
import { formatNumber } from '@/lib/format';
import { Alert } from './ui/Alert';
import { Button } from './ui/Button';
import { EmailLink } from './ui/EmailLink';
import { Field } from './ui/Field';

const TOPICS = ['general', 'product', 'partnership', 'press'] as const;
type Topic = (typeof TOPICS)[number];

const NAME_MAX = 80;
const MESSAGE_MIN = 10;
// Some email apps cut off long mailto links, and Persian text grows about six times when encoded.
const MESSAGE_MAX = 1000;

interface ContactFormProps {
  readonly email: string;
  /** Opens the mailto link. Replaced in tests. */
  readonly openUrl?: (url: string) => void;
}

const openInBrowser = (url: string) => {
  window.location.href = url;
};

export function ContactForm({ email, openUrl = openInBrowser }: ContactFormProps) {
  const { t } = useTranslation();
  const language = useLanguage();
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<Topic>('general');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copyResult, setCopyResult] = useState<'copied' | 'copyFailed' | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const limits = {
    min: formatNumber(MESSAGE_MIN, language),
    max: formatNumber(MESSAGE_MAX, language),
  };
  const cleanName = name.trim().replace(/\s+/g, ' ');
  const cleanMessage = message.trim();

  let nameError: string | null = null;
  if (!cleanName) nameError = t('contact.form.errorName');
  else if (cleanName.length > NAME_MAX) {
    nameError = t('contact.form.errorNameLong', { max: formatNumber(NAME_MAX, language) });
  }
  const messageError =
    cleanMessage.length < MESSAGE_MIN || cleanMessage.length > MESSAGE_MAX
      ? t('contact.form.errorMessage', limits)
      : null;

  const subject = `Wanger: ${t(`contact.form.topics.${topic}`)}`;
  const body = `${cleanMessage}\n\n${t('contact.form.greeting', { name: cleanName })}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopyResult('copied');
    } catch {
      // Clipboard access can be missing or refused. The text is still in the form.
      setCopyResult('copyFailed');
    }
  };

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setOpened(false);
    setCopyResult(null);
    if (nameError) {
      nameRef.current?.focus();
      return;
    }
    if (messageError) {
      messageRef.current?.focus();
      return;
    }
    openUrl(buildMailtoUrl(email, subject, body));
    setOpened(true);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <div className="space-y-3">
        <p className="text-ink-muted">{t('contact.form.intro')}</p>
        <p>
          {t('contact.form.direct')} <EmailLink email={email} />
        </p>
      </div>
      <Field label={t('contact.form.name')} error={submitted ? nameError : null}>
        {(control) => (
          <input
            {...control}
            ref={nameRef}
            required
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
        )}
      </Field>
      <Field label={t('contact.form.topic')}>
        {(control) => (
          <select
            {...control}
            value={topic}
            onChange={(event) => {
              setTopic(TOPICS.find((value) => value === event.target.value) ?? 'general');
            }}
          >
            {TOPICS.map((value) => (
              <option key={value} value={value}>
                {t(`contact.form.topics.${value}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field
        label={t('contact.form.message')}
        hint={t('contact.form.messageHint', limits)}
        error={submitted ? messageError : null}
      >
        {(control) => (
          <textarea
            {...control}
            ref={messageRef}
            required
            rows={7}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
            }}
          />
        )}
      </Field>
      <Button type="submit">{t('contact.form.submit')}</Button>
      {/* These regions exist from the start, so screen readers announce what appears in them. */}
      <div role="status">
        {opened && (
          <Alert title={t('contact.form.openedTitle')}>
            <p>{t('contact.form.openedBody')}</p>
          </Alert>
        )}
      </div>
      {opened && (
        <Button variant="secondary" onClick={() => void handleCopy()}>
          {t('contact.form.copy')}
        </Button>
      )}
      <p role="status" className="text-sm">
        {copyResult && t(`contact.form.${copyResult}`)}
      </p>
    </form>
  );
}
