// Deliberately narrower than the standard: only characters that are safe inside a mailto link.
const EMAIL = /^[a-z0-9._+-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

/** Returns the address when it is a plain, single mailbox, otherwise null. */
export function toEmailAddress(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length <= 254 && EMAIL.test(trimmed) ? trimmed : null;
}

const encode = (value: string) =>
  encodeURIComponent(
    value
      // Half of a surrogate pair, for example from a cut-off emoji, would make encoding throw.
      .replace(/\p{Surrogate}/gu, '\ufffd')
      // RFC 6068: line breaks in a mailto link are CRLF.
      .replace(/\r\n|\r|\n/g, '\r\n'),
  );

export function buildMailtoUrl(to: string, subject: string, body: string): string {
  // A subject is one header line, so it never keeps a line break.
  return `mailto:${to}?subject=${encode(subject.replace(/\s+/g, ' '))}&body=${encode(body)}`;
}
