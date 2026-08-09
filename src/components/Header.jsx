import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { t, lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const homeLinks = [
    { href: '/#about', label: t.nav.about },
    { href: '/#services', label: t.nav.services },
    { href: '/#gallery', label: t.nav.gallery },
    { href: '/#mobile-bar', label: t.nav.mobileBar },
    { href: '/#cafe-tea', label: t.nav.cafeTea },
  ];

  const NavLink = ({ href, label, className }) => {
    if (isHome && href.startsWith('/#')) {
      return (
        <a href={href.replace('/', '')} className={className}>
          {label}
        </a>
      );
    }
    return (
      <Link to={href} className={className}>
        {label}
      </Link>
    );
  };

  const linkClass = 'text-sm text-charcoal-300 hover:text-gold-400 transition-colors duration-200 tracking-wide';
  const mobileLinkClass = 'text-lg text-charcoal-200 hover:text-gold-400 transition-colors py-2';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-charcoal-950/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/20 group-hover:shadow-gold-500/40 transition-shadow">
            <span className="text-charcoal-950 font-display font-bold text-lg">S</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-display text-lg font-semibold text-charcoal-50">Stop & Pour</span>
            <span className="block text-xs text-gold-400 tracking-widest uppercase">Bar mobile</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {homeLinks.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} className={linkClass} />
          ))}
          <Link
            to="/cocktails"
            className={`${linkClass} ${location.pathname === '/cocktails' ? 'text-gold-400' : ''}`}
          >
            {t.nav.cocktails}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-charcoal-600 hover:border-gold-500/40 text-sm transition-colors"
            aria-label="Toggle language"
          >
            <span className={lang === 'fr' ? 'text-gold-400 font-medium' : 'text-charcoal-400'}>FR</span>
            <span className="text-charcoal-600">|</span>
            <span className={lang === 'en' ? 'text-gold-400 font-medium' : 'text-charcoal-400'}>EN</span>
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-charcoal-200 transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-charcoal-200 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-charcoal-200 transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden bg-charcoal-950/98 backdrop-blur-md border-t border-charcoal-800 animate-fade-in">
          <div className="px-6 py-6 flex flex-col gap-4">
            {homeLinks.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} className={mobileLinkClass} />
            ))}
            <Link
              to="/cocktails"
              className={`${mobileLinkClass} ${location.pathname === '/cocktails' ? 'text-gold-400' : ''}`}
            >
              {t.nav.cocktails}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
