import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, X, Compass, CalendarCheck } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const NAV_ITEMS = [
  { to: '/', label: 'Ana Sayfa', end: true },
  { to: '/hotels', label: 'Oteller' },
  { to: '/favorites', label: 'Favoriler' },
  { to: '/about', label: 'Hakkımızda' },
  { to: '/contact', label: 'İletişim' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { favoriteCount } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Stayora Ana Sayfa">
          <span className="navbar__brand-mark" aria-hidden="true">
            <Compass size={20} strokeWidth={2.2} />
          </span>
          <span className="navbar__brand-text">Stayora</span>
        </Link>

        <nav className="navbar__nav" aria-label="Ana menü">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'is-active' : ''}`
              }
            >
              {item.label}
              {item.to === '/favorites' && favoriteCount > 0 && (
                <span className="navbar__badge" aria-label={`${favoriteCount} favori otel`}>
                  {favoriteCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <Link
            to="/favorites"
            className="navbar__icon-btn"
            aria-label={`Favorilerim (${favoriteCount})`}
            title="Favorilerim"
          >
            <Heart size={19} />
            {favoriteCount > 0 && (
              <span className="navbar__icon-count">{favoriteCount}</span>
            )}
          </Link>
          <Link to="/reservation" className="btn btn--primary btn--sm navbar__cta">
            <CalendarCheck size={16} />
            <span>Rezervasyon Yap</span>
          </Link>
          <button
            type="button"
            className="navbar__menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile" role="dialog" aria-label="Mobil menü">
          <div className="container navbar__mobile-inner">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `navbar__mobile-link ${isActive ? 'is-active' : ''}`
                }
              >
                <span>{item.label}</span>
                {item.to === '/favorites' && favoriteCount > 0 && (
                  <span className="navbar__badge">{favoriteCount}</span>
                )}
              </NavLink>
            ))}
            <Link to="/reservation" className="btn btn--primary btn--full">
              <CalendarCheck size={17} />
              <span>Rezervasyon Yap</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
