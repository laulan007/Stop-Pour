import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { submitForm } from '../utils/submitForm';

function FormField({ label, error, children, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-charcoal-200 mb-2">
        {label}
        {required && <span className="text-gold-400 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
}

function SuccessMessage({ message }) {
  return (
    <div className="text-center py-12 animate-fade-in">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-500/10 flex items-center justify-center">
        <svg className="w-8 h-8 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <p className="text-lg text-charcoal-200">{message}</p>
    </div>
  );
}

function DetailedForm() {
  const { t, lang } = useLanguage();
  const f = t.mobileBar.detailed;
  const ft = t.form;

  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '',
    guests: '', eventType: '', package: '', location: '', budget: '',
    drinks: '', specialRequests: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = ft.required;
    if (!form.email.trim()) e.email = ft.required;
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = ft.invalidEmail;
    if (!form.date) e.date = ft.required;
    if (!form.guests) e.guests = ft.required;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setSending(true);
    setSubmitError('');

    const eventTypeLabel = form.eventType
      ? f.eventTypes[form.eventType] || form.eventType
      : '—';

    const packageLabel = form.package
      ? f.packageOptions[form.package] || form.package
      : '—';

    try {
      await submitForm({
        subject: `[Stop & Pour] Demande détaillée — ${form.name}`,
        fields: {
          form_type: 'Demande détaillée / Detailed request',
          name: form.name,
          email: form.email,
          phone: form.phone || '—',
          event_date: form.date,
          start_time: form.time || '—',
          guests: form.guests,
          event_type: eventTypeLabel,
          package: packageLabel,
          location: form.location || '—',
          budget: form.budget || '—',
          drinks: form.drinks || '—',
          special_requests: form.specialRequests || '—',
          language: lang.toUpperCase(),
        },
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message === 'NOT_CONFIGURED' ? ft.notConfigured : ft.error);
    } finally {
      setSending(false);
    }
  };

  const update = (field) => (ev) => setForm({ ...form, [field]: ev.target.value });

  if (submitted) return <SuccessMessage message={f.success} />;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <FormField label={f.name} error={errors.name} required>
          <input type="text" className="input-field" value={form.name} onChange={update('name')} disabled={sending} />
        </FormField>
        <FormField label={f.email} error={errors.email} required>
          <input type="email" className="input-field" value={form.email} onChange={update('email')} disabled={sending} />
        </FormField>
        <FormField label={f.phone}>
          <input type="tel" className="input-field" value={form.phone} onChange={update('phone')} disabled={sending} />
        </FormField>
        <FormField label={f.date} error={errors.date} required>
          <input type="date" className="input-field" value={form.date} onChange={update('date')} disabled={sending} />
        </FormField>
        <FormField label={f.time}>
          <input type="time" className="input-field" value={form.time} onChange={update('time')} disabled={sending} />
        </FormField>
        <FormField label={f.guests} error={errors.guests} required>
          <input type="number" min="1" className="input-field" value={form.guests} onChange={update('guests')} disabled={sending} />
        </FormField>
        <FormField label={f.eventType}>
          <select className="input-field" value={form.eventType} onChange={update('eventType')} disabled={sending}>
            <option value="">—</option>
            {Object.entries(f.eventTypes).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </FormField>
        <FormField label={f.package}>
          <select className="input-field" value={form.package} onChange={update('package')} disabled={sending}>
            <option value="">—</option>
            {Object.entries(f.packageOptions).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </FormField>
        <FormField label={f.location}>
          <input type="text" className="input-field" value={form.location} onChange={update('location')} disabled={sending} />
        </FormField>
      </div>

      <FormField label={f.budget}>
        <input type="text" className="input-field" placeholder={f.budgetPlaceholder} value={form.budget} onChange={update('budget')} disabled={sending} />
      </FormField>

      <FormField label={f.drinks}>
        <input type="text" className="input-field" placeholder={f.drinksPlaceholder} value={form.drinks} onChange={update('drinks')} disabled={sending} />
      </FormField>

      <FormField label={f.specialRequests}>
        <textarea
          className="input-field min-h-[120px] resize-y"
          placeholder={f.specialRequestsPlaceholder}
          value={form.specialRequests}
          onChange={update('specialRequests')}
          disabled={sending}
        />
      </FormField>

      {submitError && (
        <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
          {submitError}
        </p>
      )}

      <button type="submit" className="btn-primary w-full md:w-auto disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0" disabled={sending}>
        {sending ? ft.sending : f.submit}
      </button>
    </form>
  );
}

function SimpleForm() {
  const { t, lang } = useLanguage();
  const f = t.mobileBar.simple;
  const ft = t.form;

  const [form, setForm] = useState({
    name: '', email: '', phone: '', preferredContact: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = ft.required;
    if (!form.email.trim()) e.email = ft.required;
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = ft.invalidEmail;
    if (!form.message.trim()) e.message = ft.required;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setSending(true);
    setSubmitError('');

    const contactLabel = form.preferredContact
      ? f.contactMethods[form.preferredContact] || form.preferredContact
      : '—';

    try {
      await submitForm({
        subject: `[Stop & Pour] Première rencontre — ${form.name}`,
        fields: {
          form_type: 'Première rencontre / First meeting',
          name: form.name,
          email: form.email,
          phone: form.phone || '—',
          preferred_contact: contactLabel,
          message: form.message,
          language: lang.toUpperCase(),
        },
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message === 'NOT_CONFIGURED' ? ft.notConfigured : ft.error);
    } finally {
      setSending(false);
    }
  };

  const update = (field) => (ev) => setForm({ ...form, [field]: ev.target.value });

  if (submitted) return <SuccessMessage message={f.success} />;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <FormField label={f.name} error={errors.name} required>
          <input type="text" className="input-field" value={form.name} onChange={update('name')} disabled={sending} />
        </FormField>
        <FormField label={f.email} error={errors.email} required>
          <input type="email" className="input-field" value={form.email} onChange={update('email')} disabled={sending} />
        </FormField>
        <FormField label={f.phone}>
          <input type="tel" className="input-field" value={form.phone} onChange={update('phone')} disabled={sending} />
        </FormField>
        <FormField label={f.preferredContact}>
          <select className="input-field" value={form.preferredContact} onChange={update('preferredContact')} disabled={sending}>
            <option value="">—</option>
            {Object.entries(f.contactMethods).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label={f.message} error={errors.message} required>
        <textarea
          className="input-field min-h-[150px] resize-y"
          placeholder={f.messagePlaceholder}
          value={form.message}
          onChange={update('message')}
          disabled={sending}
        />
      </FormField>

      {submitError && (
        <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
          {submitError}
        </p>
      )}

      <button type="submit" className="btn-primary w-full md:w-auto disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0" disabled={sending}>
        {sending ? ft.sending : f.submit}
      </button>
    </form>
  );
}

export default function MobileBar() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('detailed');

  return (
    <section id="mobile-bar" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">{t.mobileBar.title}</h2>
          <p className="section-subtitle mx-auto mb-4">{t.mobileBar.subtitle}</p>
          <p className="text-charcoal-400 max-w-xl mx-auto">{t.mobileBar.description}</p>
        </div>

        <div className="flex rounded-xl bg-charcoal-800/60 p-1 mb-8 gold-border">
          <button
            onClick={() => setActiveTab('detailed')}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
              activeTab === 'detailed'
                ? 'bg-gold-500/15 text-gold-400 shadow-sm'
                : 'text-charcoal-400 hover:text-charcoal-200'
            }`}
          >
            {t.mobileBar.tabDetailed}
          </button>
          <button
            onClick={() => setActiveTab('simple')}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
              activeTab === 'simple'
                ? 'bg-gold-500/15 text-gold-400 shadow-sm'
                : 'text-charcoal-400 hover:text-charcoal-200'
            }`}
          >
            {t.mobileBar.tabSimple}
          </button>
        </div>

        <div className="card p-8 md:p-10">
          {activeTab === 'detailed' ? (
            <div className="animate-fade-in">
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold text-charcoal-50 mb-2">
                  {t.mobileBar.detailed.title}
                </h3>
                <p className="text-charcoal-400">{t.mobileBar.detailed.subtitle}</p>
              </div>
              <DetailedForm />
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold text-charcoal-50 mb-2">
                  {t.mobileBar.simple.title}
                </h3>
                <p className="text-charcoal-400">{t.mobileBar.simple.subtitle}</p>
              </div>
              <SimpleForm />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
