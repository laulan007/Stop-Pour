import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { submitForm } from '../utils/submitForm';

export default function CafeTea() {
  const { t, lang } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!email.trim()) return;

    setSending(true);
    setSubmitError('');

    try {
      await submitForm({
        subject: `[Stop & Pour] Café & Thé — Notification`,
        fields: {
          form_type: 'Café & Thé — Notification / Café & Tea notify',
          email,
          language: lang.toUpperCase(),
        },
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message === 'NOT_CONFIGURED' ? t.form.notConfigured : t.form.error);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="cafe-tea" className="section-padding bg-charcoal-800/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="card p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute top-6 right-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
              {t.cafeTea.comingSoon}
            </span>
          </div>

          <div className="flex justify-center gap-6 mb-8 mt-4">
            <div className="w-16 h-16 rounded-2xl bg-charcoal-700 gold-border flex items-center justify-center">
              <svg className="w-8 h-8 text-gold-400/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h1a4 4 0 110 8h-1M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8z" />
              </svg>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-charcoal-700 gold-border flex items-center justify-center">
              <svg className="w-8 h-8 text-gold-400/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>

          <h2 className="section-title mb-4">{t.cafeTea.title}</h2>
          <p className="text-gold-400 font-medium mb-4">{t.cafeTea.subtitle}</p>
          <p className="text-charcoal-400 max-w-lg mx-auto mb-10 leading-relaxed">
            {t.cafeTea.description}
          </p>

          {!submitted ? (
            <div>
              <p className="text-sm text-charcoal-300 mb-4">{t.cafeTea.notify}</p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  className="input-field flex-1"
                  placeholder={t.cafeTea.emailPlaceholder}
                  value={email}
                  onChange={(ev) => setEmail(ev.target.value)}
                  required
                  disabled={sending}
                />
                <button type="submit" className="btn-primary whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed" disabled={sending}>
                  {sending ? t.form.sending : t.cafeTea.notifyBtn}
                </button>
              </form>
              {submitError && (
                <p className="text-red-400 text-sm mt-3">{submitError}</p>
              )}
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-charcoal-200">{t.cafeTea.notifySuccess}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
