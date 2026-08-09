import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const PackageCard = ({ pkg, isPremium }) => {
  const { t } = useLanguage();

  return (
    <div className={`card p-8 md:p-10 flex flex-col relative ${isPremium ? 'border-gold-500/40' : ''}`}>
      {isPremium && (
        <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-gold-500 text-charcoal-950 text-xs font-semibold uppercase tracking-wide">
          {t.services.premium.badge}
        </span>
      )}
      <h3 className="font-display text-2xl font-semibold text-charcoal-50 mb-1">{pkg.name}</h3>
      <p className="text-gold-400 text-sm font-medium mb-4">{pkg.tagline}</p>
      <p className="text-charcoal-300 leading-relaxed mb-6">{pkg.desc}</p>
      <ul className="space-y-3 mb-8 flex-1">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-charcoal-300 text-sm">
            <svg className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <a href="#mobile-bar" className={isPremium ? 'btn-primary text-center' : 'btn-secondary text-center'}>
        {t.services.cta}
      </a>
    </div>
  );
};

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="services" className="section-padding bg-charcoal-800/20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">{s.title}</h2>
          <p className="section-subtitle mx-auto">{s.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <PackageCard pkg={s.essential} />
          <PackageCard pkg={s.premium} isPremium />
        </div>

        <div className="text-center">
          <Link to="/cocktails" className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors font-medium">
            {s.viewCocktails}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
