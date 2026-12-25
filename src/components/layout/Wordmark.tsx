/**
 * Temporary text wordmark. There is no approved Wanger logo; see docs/design-system/overview.md.
 * The name is always written in Latin letters, so it is isolated from right-to-left text.
 */
export function Wordmark() {
  return (
    <span
      lang="en"
      dir="ltr"
      translate="no"
      className="text-[1.375rem] leading-none font-bold tracking-[-0.04em]"
    >
      Wanger
    </span>
  );
}
