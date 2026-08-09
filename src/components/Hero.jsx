import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900 via-charcoal-950 to-charcoal-950" />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-600/10 rounded-full blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(196,154,46,0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-slide-up">
        <p className="text-gold-400 tracking-[0.3em] uppercase text-sm mb-6 font-medium">
          {t.hero.subtitle}
        </p>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-charcoal-50 mb-6 leading-tight">
          Stop <span className="gold-gradient-text">&</span> Pour
        </h1>

        <p className="text-xl md:text-2xl text-charcoal-300 mb-12 font-light max-w-2xl mx-auto">
          {t.hero.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#mobile-bar" className="btn-primary">
            {t.hero.cta}
          </a>
          <a href="#services" className="btn-secondary">
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-charcoal-500 hover:text-gold-400 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
