import { Link } from 'react-router-dom';
import { Compass, Instagram, Globe, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <Link to="/" className="navbar__brand">
              <span className="navbar__brand-mark" aria-hidden="true">
                <Compass size={20} strokeWidth={2.2} />
              </span>
              <span className="navbar__brand-text">Stayora</span>
            </Link>
            <p className="footer__tagline">
              Dünyanın en seçkin 8 destinasyonunda özenle derlenmiş 50 konaklama
              deneyimini modern ve sade bir arayüzle keşfedin.
            </p>
            <div className="footer__socials" aria-label="Sosyal bağlantılar">
              <a
                href="#stayora-social"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="#stayora-web"
                onClick={(e) => e.preventDefault()}
                aria-label="Web"
                title="Web"
              >
                <Globe size={17} />
              </a>
              <Link to="/contact" aria-label="İletişim" title="İletişim">
                <Mail size={17} />
              </Link>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Keşfet</h3>
            <ul className="footer__links">
              <li>
                <Link to="/">Ana Sayfa</Link>
              </li>
              <li>
                <Link to="/hotels">Tüm Oteller (50)</Link>
              </li>
              <li>
                <Link to="/favorites">Favorilerim</Link>
              </li>
              <li>
                <Link to="/reservation">Rezervasyon</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Destinasyonlar</h3>
            <ul className="footer__links">
              <li>
                <Link to="/hotels?city=İstanbul">İstanbul Otelleri</Link>
              </li>
              <li>
                <Link to="/hotels?city=Antalya">Antalya Otelleri</Link>
              </li>
              <li>
                <Link to="/hotels?city=Kapadokya">Kapadokya Otelleri</Link>
              </li>
              <li>
                <Link to="/hotels?city=Bodrum">Bodrum Otelleri</Link>
              </li>
              <li>
                <Link to="/hotels?city=Paris">Paris &amp; Avrupa</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Kurumsal</h3>
            <ul className="footer__links">
              <li>
                <Link to="/about">Hakkımızda</Link>
              </li>
              <li>
                <Link to="/contact">İletişim &amp; Destek</Link>
              </li>
              <li>
                <Link to="/hotels">Seçkin Koleksiyon</Link>
              </li>
            </ul>
            <p className="footer__address">
              <MapPin size={14} aria-hidden="true" />
              <span>Beşiktaş, İstanbul · Türkiye</span>
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Stayora. Tüm hakları saklıdır.</p>
          <p className="footer__demo-note">Seçkin Otel Koleksiyonu &amp; Konaklama Rehberi</p>
        </div>
      </div>
    </footer>
  );
}
