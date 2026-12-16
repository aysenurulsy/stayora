import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, ArrowUpRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import SmartImage from './SmartImage';

export function formatPrice(amount) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function HotelCard({ hotel, searchQuery = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(hotel.id);

  const detailUrl = searchQuery
    ? `/hotels/${hotel.id}${searchQuery}`
    : `/hotels/${hotel.id}`;

  return (
    <article className="hotel-card">
      <div className="hotel-card__media">
        <Link to={detailUrl} className="hotel-card__image-link" aria-label={hotel.name}>
          <SmartImage
            src={hotel.image}
            fallbackSrc={hotel.fallbackImage}
            alt={`${hotel.name} — ${hotel.city}`}
            fallbackLabel={`${hotel.name} · ${hotel.city}`}
          />
        </Link>

        {hotel.dealDiscount && (
          <span className="hotel-card__tag">%{hotel.dealDiscount} İndirim</span>
        )}

        <button
          type="button"
          className={`hotel-card__fav ${fav ? 'is-active' : ''}`}
          onClick={() => toggleFavorite(hotel.id)}
          aria-label={fav ? `${hotel.name} favorilerden çıkar` : `${hotel.name} favorilere ekle`}
          aria-pressed={fav}
          title={fav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
        >
          <Heart size={18} />
        </button>

        <span className="hotel-card__rating-badge" title="Misafir puanı">
          <Star size={14} />
          <span>{hotel.rating.toFixed(1)}</span>
        </span>
      </div>

      <div className="hotel-card__body">
        <div className="hotel-card__location">
          <MapPin size={14} aria-hidden="true" />
          <span>
            {hotel.city}, {hotel.country}
          </span>
        </div>

        <h3 className="hotel-card__title">
          <Link to={detailUrl}>{hotel.name}</Link>
        </h3>

        <p className="hotel-card__desc">{hotel.shortDescription}</p>

        <div className="hotel-card__footer">
          <div className="hotel-card__price-box">
            <span className="hotel-card__price-label">Gecelik başlangıç</span>
            <div className="hotel-card__price-row">
              {hotel.originalPrice && (
                <span className="hotel-card__price-old">
                  {formatPrice(hotel.originalPrice)}
                </span>
              )}
              <span className="hotel-card__price">{formatPrice(hotel.pricePerNight)}</span>
            </div>
          </div>

          <Link to={detailUrl} className="btn btn--outline btn--sm hotel-card__cta">
            <span>Detayları Gör</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
