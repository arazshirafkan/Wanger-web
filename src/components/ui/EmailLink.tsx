import { textLinkStyles } from './styles';

/** An email address is always read from left to right, also inside Persian text. */
export function EmailLink({ email }: { readonly email: string }) {
  return (
    <a href={`mailto:${email}`} dir="ltr" className={`${textLinkStyles} break-all`}>
      {email}
    </a>
  );
}
