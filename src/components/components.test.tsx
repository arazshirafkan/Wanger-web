import { fireEvent, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { PRODUCT_STATUSES } from '@/content/products';
import { renderIn } from '@/test/render';
import { ContactForm } from './ContactForm';
import { StatusBadge } from './product/StatusBadge';
import { Alert } from './ui/Alert';
import { Button } from './ui/Button';
import { ExternalLink } from './ui/ExternalLink';
import { Field } from './ui/Field';
import { Modal } from './ui/Modal';

describe('StatusBadge', () => {
  it.each([
    ['en', ['Planned', 'In development', 'Beta', 'Live', 'Maintenance']],
    ['fa', ['برنامه‌ریزی‌شده', 'در حال توسعه', 'آزمایشی', 'منتشرشده', 'در حال نگهداری']],
  ] as const)('names every status in %s', async (language, labels) => {
    await renderIn(
      language,
      PRODUCT_STATUSES.map((status) => <StatusBadge key={status} status={status} />),
    );
    for (const label of labels) expect(screen.getByText(label)).toBeInTheDocument();
  });
});

describe('ExternalLink', () => {
  it('opens safely in a new tab and says so', async () => {
    await renderIn('en', <ExternalLink href="https://example.com/">Docs</ExternalLink>);
    const link = screen.getByRole('link', { name: 'Docs (opens in a new tab)' });
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it.each([null, 'javascript:alert(1)', 'http://example.com'])(
    'renders nothing for %s',
    async (href) => {
      await renderIn('en', <ExternalLink href={href}>Docs</ExternalLink>);
      expect(screen.queryByText('Docs')).not.toBeInTheDocument();
    },
  );
});

describe('Button', () => {
  it('does not submit forms unless asked to', async () => {
    await renderIn('en', <Button>Go</Button>);
    expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('type', 'button');
  });
});

describe('Alert', () => {
  it('is announced only when it reacts to an action', async () => {
    const { rerender } = await renderIn('en', <Alert title="Note">Text</Alert>);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    rerender(
      <Alert title="Note" live>
        Text
      </Alert>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Note');
  });
});

describe('Field', () => {
  it('connects the label, hint and error to the control', async () => {
    await renderIn(
      'en',
      <Field label="Name" hint="As you like" error="Required">
        {(control) => <input {...control} />}
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription('As you like Required');
  });
});

describe('Modal', () => {
  function Example() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button
          onClick={() => {
            setOpen(true);
          }}
        >
          Open
        </Button>
        <Modal
          open={open}
          title="Picture"
          onClose={() => {
            setOpen(false);
          }}
        >
          <p>Content</p>
        </Modal>
      </>
    );
  }

  it('opens with a name and closes with its button or the backdrop', async () => {
    const { user } = await renderIn('en', <Example />);
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('dialog', { name: 'Picture' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByText('Content')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent.click(screen.getByRole('dialog'));
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });
});

describe('ContactForm', () => {
  it('explains what is wrong and moves focus to it', async () => {
    const openUrl = vi.fn();
    const { user } = await renderIn('en', <ContactForm email="a@example.com" openUrl={openUrl} />);
    await user.click(screen.getByRole('button', { name: 'Continue in your email app' }));
    expect(screen.getByRole('textbox', { name: 'Your name' })).toHaveFocus();
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Write a message of 10 to 1,000 characters.')).toBeInTheDocument();
    expect(openUrl).not.toHaveBeenCalled();
  });

  it('hands a valid message to the email app without claiming it was sent', async () => {
    const openUrl = vi.fn<(url: string) => void>();
    const { user } = await renderIn('fa', <ContactForm email="a@example.com" openUrl={openUrl} />);
    await user.type(screen.getByRole('textbox', { name: 'نام شما' }), 'سارا');
    await user.type(screen.getByRole('textbox', { name: 'پیام' }), 'سلام، یک پرسش دارم.');
    await user.click(screen.getByRole('button', { name: 'ادامه در برنامه‌ی ایمیل' }));
    const url = new URL(openUrl.mock.calls[0]?.[0] ?? '');
    expect(url.pathname).toBe('a@example.com');
    expect(url.searchParams.get('body')).toBe('سلام، یک پرسش دارم.\n\nاز طرف: سارا');
    expect(screen.getByRole('status')).toHaveTextContent('ارسال نمی‌شود');
  });
});
