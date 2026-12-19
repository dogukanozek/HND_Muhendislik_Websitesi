'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { contactFormSchema, type ContactFormInput } from './contact-schema';
import { submitContact } from './submit-contact';

type FormStatus = 'idle' | 'submitting' | 'success' | 'preview' | 'error';

export function ContactForm() {
  const t = useTranslations('contactPage.form');
  const [status, setStatus] = useState<FormStatus>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (values: ContactFormInput) => {
    setStatus('submitting');

    try {
      const result = await submitContact(values);
      if (!result.ok) {
        setStatus('error');
        return;
      }

      reset();
      setStatus(result.previewMode ? 'preview' : 'success');
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'mt-2 w-full border border-border-subtle bg-surface-card px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-brand-navy focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-border-subtle bg-surface-card p-7 md:p-10"
    >
      <h2 className="font-serif text-2xl font-medium text-brand-navy">{t('heading')}</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold tracking-wider text-text-primary uppercase">
            {t('nameLabel')} *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder={t('namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
            {...register('name')}
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs text-red-700">
              {t('errors.name')}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold tracking-wider text-text-primary uppercase">
            {t('companyLabel')}
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            placeholder={t('companyPlaceholder')}
            className={inputClass}
            {...register('company')}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold tracking-wider text-text-primary uppercase">
            {t('emailLabel')} *
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register('email')}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs text-red-700">
              {t('errors.email')}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold tracking-wider text-text-primary uppercase">
            {t('phoneLabel')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder={t('phonePlaceholder')}
            className={inputClass}
            {...register('phone')}
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-subject" className="block text-xs font-semibold tracking-wider text-text-primary uppercase">
          {t('subjectLabel')} *
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder={t('subjectPlaceholder')}
          aria-invalid={Boolean(errors.subject)}
          className={inputClass}
          {...register('subject')}
        />
        {errors.subject && (
          <p role="alert" className="mt-1.5 text-xs text-red-700">
            {t('errors.subject')}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label htmlFor="contact-message" className="block text-xs font-semibold tracking-wider text-text-primary uppercase">
          {t('messageLabel')} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder={t('messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          className={inputClass}
          {...register('message')}
        />
        {errors.message && (
          <p role="alert" className="mt-1.5 text-xs text-red-700">
            {t('errors.message')}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-text-muted">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 shrink-0 border-border-subtle accent-brand-navy"
            aria-invalid={Boolean(errors.consent)}
            {...register('consent')}
          />
          <span>{t('consentLabel')}</span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1.5 text-xs text-red-700">
            {t('errors.consent')}
          </p>
        )}
      </div>

      {status === 'success' && (
        <div role="status" className="mt-6 border border-accent-bronze/50 bg-surface-base p-4 text-sm text-brand-navy">
          {t('successMessage')}
        </div>
      )}

      {status === 'preview' && (
        <div role="status" className="mt-6 border border-accent-bronze/50 bg-surface-base p-4 text-sm text-brand-navy">
          <p>{t('successMessage')}</p>
          <p className="mt-1 text-xs text-text-muted">{t('previewNotice')}</p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="mt-6 border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          {t('errorMessage')}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-8 border border-brand-navy bg-brand-navy px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-surface-base uppercase transition-colors hover:bg-brand-navy-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? t('submitting') : t('submit')}
      </button>
    </form>
  );
}
