'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from 'react';
import { ui } from '@/content/ui';
import { useLocale } from '@/components/LanguageProvider';
import { track } from '@/lib/analytics';
import styles from './SupportModal.module.css';

type SupportModalContextValue = {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

const SupportModalContext = createContext<SupportModalContextValue | null>(null);

type Status = 'idle' | 'sending' | 'success' | 'error';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SupportModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => {
    track('support_modal_open');
    setIsOpen(true);
  }, []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openModal, closeModal }),
    [isOpen, openModal, closeModal]
  );

  return (
    <SupportModalContext.Provider value={value}>
      {children}
      <SupportDialog isOpen={isOpen} onClose={closeModal} />
    </SupportModalContext.Provider>
  );
}

export function useSupportModal(): SupportModalContextValue {
  const ctx = useContext(SupportModalContext);
  if (!ctx) {
    throw new Error('useSupportModal must be used within a SupportModalProvider');
  }
  return ctx;
}

function SupportDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const t = ui[locale];
  const f = t.form;

  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset to a fresh form each time the modal opens; lock body scroll.
  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const validate = (data: Record<string, string>) => {
    const next: Record<string, string> = {};
    if (!data.firstName.trim()) next.firstName = f.errorRequired;
    if (!data.lastName.trim()) next.lastName = f.errorRequired;
    if (!data.email.trim()) next.email = f.errorRequired;
    else if (!EMAIL_RE.test(data.email)) next.email = f.errorEmail;
    if (!data.message.trim()) next.message = f.errorRequired;
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      firstName: String(fd.get('firstName') ?? ''),
      lastName: String(fd.get('lastName') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      message: String(fd.get('message') ?? ''),
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/soutien', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('success');
      track('support_submit_success');
      form.reset();
    } catch {
      setStatus('error');
      track('support_submit_error');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={f.title}
      >
        <button
          type="button"
          className={styles.close}
          aria-label={t.closeMenu}
          onClick={onClose}
        >
          <span className={styles.closeX} aria-hidden="true" />
        </button>

        {status === 'success' ? (
          <div className={styles.success} role="status">
            <div className={styles.successMark} aria-hidden="true">
              ✓
            </div>
            <h3 className={styles.successTitle}>{f.successTitle}</h3>
            <p className={styles.successBody}>{f.successBody}</p>
            <button
              type="button"
              className={`btn-primary btn-lg ${styles.successBtn}`}
              onClick={onClose}
            >
              {f.close}
            </button>
          </div>
        ) : (
          <>
            <header className={styles.head}>
              <h2 className={styles.title}>{f.title}</h2>
              <p className={styles.lede}>{f.lede}</p>
            </header>

            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <div className={styles.row}>
                <Field
                  name="firstName"
                  label={f.firstName}
                  error={errors.firstName}
                  autoComplete="given-name"
                />
                <Field
                  name="lastName"
                  label={f.lastName}
                  error={errors.lastName}
                  autoComplete="family-name"
                />
              </div>

              <div className={styles.row}>
                <Field
                  name="email"
                  type="email"
                  label={f.email}
                  error={errors.email}
                  autoComplete="email"
                />
                <Field
                  name="phone"
                  type="tel"
                  label={`${f.phone} (${f.optional})`}
                  error={errors.phone}
                  autoComplete="tel"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="message">{f.message}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={f.messagePlaceholder}
                  className={errors.message ? styles.invalid : undefined}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className={styles.err}>{errors.message}</span>}
              </div>

              {status === 'error' && (
                <p className={styles.formError} role="alert">
                  {f.errorGeneric}
                </p>
              )}

              <button
                type="submit"
                className={`btn-primary btn-lg ${styles.submit}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? f.sending : f.submit}
                {status !== 'sending' && <span className="arrow">→</span>}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  error,
  type = 'text',
  autoComplete,
}: {
  name: string;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        className={error ? styles.invalid : undefined}
        aria-invalid={Boolean(error)}
      />
      {error && <span className={styles.err}>{error}</span>}
    </div>
  );
}
