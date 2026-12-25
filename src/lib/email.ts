const EMAIL = /^[^\s@<>()[\]\\,;:"%?&]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

/** Returns the address when it is a plain, single mailbox, otherwise null. */
export function toEmailAddress(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length <= 254 && EMAIL.test(trimmed) ? trimmed : null;
}

export function buildMailtoUrl(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
