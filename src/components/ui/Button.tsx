import type { ComponentProps } from 'react';
import { buttonStyles, type ButtonVariant } from './styles';

interface ButtonProps extends Omit<ComponentProps<'button'>, 'className'> {
  readonly variant?: ButtonVariant;
}

export function Button({ variant = 'primary', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles(variant)} {...props} />;
}
