import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { cocktails, categories } from '../data/cocktails';

function CocktailCard({ cocktail, lang }) {
  return (
    <div className="card overflow-hidden group hover:border-gold-500/40 transition-all duration-300">
      <div className="aspect-[4/3] bg-gradient-to-br from-charcoal-700 to-charcoal-800 relative overflow-hidden">
        {cocktail.image ? (
          <img src={cocktail.image} alt={cocktail.name[lang]} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-12 h-12 text-gold-400/30 group-hover:text-gold-400/50 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-xl font-semibold text-charcoal-50">{cocktail.name[lang]}</h3>
          <span className="text-xs text-gold-400/80 bg-gold-500/10 px-2 py-1 rounded-full whitespace-nowrap">
            {cocktail.baseSpirit[lang]}
          </span>
        </div>
        <p className="text-charcoal-400 text-sm leading-relaxed">{cocktail.description[lang]}</p>
      </div>
    </div>
  );
}

function PackageSummary({ lang, t }) {
  const s = t.services;

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-16">
      <div className="card p-6 md:p-8">
        <h3 className="font-display text-xl font-semibold text-charcoal-50 mb-1">{s.essential.name}</h3>
        <p className="text-gold-400 text-sm mb-3">{s.essential.tagline}</p>
        <p className="text-charcoal-400 text-sm leading-relaxed">{s.essential.desc}</p>
      </div>
      <div className="card p-6 md:p-8 border-gold-500/30">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-display text-xl font-semibold text-charcoal-50">{s.premium.name}</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-gold-500/15 text-gold-400 border border-gold-500/30">
            {s.premium.badge}
          </span>
        </div>
        <p className="text-gold-400 text-sm mb-3">{s.premium.tagline}</p>
        <p className="text-charcoal-400 text-sm leading-relaxed">{s.premium.desc}</p>
      </div>
    </div>
  );
}

export default function CocktailsPage() {
  const { t, lang } = useLanguage();
  const cp = t.cocktailsPage;

  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <Link to="/" className="inline-flex items-center gap-2 text-charcoal-400 hover:text-gold-400 transition-colors text-sm mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              {cp.backHome}
            </Link>
            <h1 className="section-title mb-4">{cp.title}</h1>
            <p className="section-subtitle mb-4">{cp.subtitle}</p>
            <p className="text-charcoal-400 max-w-3xl leading-relaxed">{cp.intro}</p>
          </div>

          <h2 className="font-display text-2xl font-semibold text-charcoal-50 mb-6">{cp.packagesTitle}</h2>
          <PackageSummary lang={lang} t={t} />

          {categories.map((category) => {
            const items = cocktails.filter((c) => c.category === category.id);
            if (items.length === 0) return null;

            return (
              <div key={category.id} className="mb-14">
                <h2 className="font-display text-2xl font-semibold text-charcoal-50 mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-gold-500/40" />
                  {category.label[lang]}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((cocktail) => (
                    <CocktailCard key={cocktail.id} cocktail={cocktail} lang={lang} />
                  ))}
                </div>
              </div>
            );
          })}

          {cocktails.length === 0 && (
            <div className="card p-12 text-center">
              <p className="text-charcoal-400 mb-2">{cp.emptyCategory}</p>
              <p className="text-charcoal-500 text-sm font-mono">{cp.addMore}</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/#mobile-bar" className="btn-primary">
              {cp.cta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
