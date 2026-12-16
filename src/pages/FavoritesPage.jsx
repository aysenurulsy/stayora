import { Link } from 'react-router-dom';
import { Heart, Trash2, Compass } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { HOTELS } from '../data/hotels';
import HotelCard from '../components/HotelCard';
import './FavoritesPage.css';

export default function FavoritesPage() {
  const { favoriteIds, clearFavorites } = useFavorites();

  const favoriteHotels = HOTELS.filter((hotel) =>
    favoriteIds.includes(hotel.id)
  );

  return (
    <div className="favorites-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">
            <Heart size={14} />
            <span>Kayıtlı Listeniz</span>
          </span>
          <h1 className="page-hero__title">Favori Otellerim</h1>
          <p className="page-hero__subtitle">
            Beğendiğiniz otelleri burada saklayabilir, dilediğiniz zaman
            karşılaştırıp rezervasyon adımına geçebilirsiniz.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {favoriteHotels.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <Heart size={28} />
              </div>
              <h2 className="empty-state__title">Henüz favori otel eklemediniz</h2>
              <p className="empty-state__text">
                Otel kartlarındaki kalp ikonuna tıklayarak beğendiğiniz otelleri
                burada toplayabilir ve kolayca karşılaştırabilirsiniz.
              </p>
              <Link to="/hotels" className="btn btn--primary">
                <Compass size={17} />
                <span>Otelleri Keşfet</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="favorites-toolbar">
                <p>
                  Listenizde <strong>{favoriteHotels.length} favori otel</strong>{' '}
                  bulunuyor.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm favorites-clear-btn"
                  onClick={clearFavorites}
                >
                  <Trash2 size={15} />
                  <span>Tümünü Temizle</span>
                </button>
              </div>

              <div className="hotels-grid">
                {favoriteHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
