import { useLanguage } from '../context/LanguageContext';

const PlaceholderImage = ({ label }) => (
  <div className="aspect-square rounded-xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 gold-border overflow-hidden group">
    <div className="w-full h-full flex flex-col items-center justify-center p-6 transition-transform duration-500 group-hover:scale-105">
      <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
        <svg className="w-7 h-7 text-gold-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <p className="text-charcoal-500 text-sm text-center">{label}</p>
    </div>
  </div>
);

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="section-padding bg-charcoal-800/20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">{t.gallery.title}</h2>
          <p className="section-subtitle mx-auto">{t.gallery.subtitle}</p>
        </div>

        <div className="mb-12">
          <h3 className="font-display text-xl font-semibold text-gold-400 mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-gold-500/40" />
            {t.gallery.events}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <PlaceholderImage key={`event-${i}`} label={t.gallery.placeholder} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold text-gold-400 mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-gold-500/40" />
            {t.gallery.cocktails}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <PlaceholderImage key={`cocktail-${i}`} label={t.gallery.placeholder} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
