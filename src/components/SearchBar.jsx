import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { CITIES } from '../data/hotels';

function getOffsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export default function SearchBar({ initialValues = {} }) {
  const navigate = useNavigate();
  const [city, setCity] = useState(initialValues.city || '');
  const [checkIn, setCheckIn] = useState(initialValues.checkIn || getOffsetDate(3));
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || getOffsetDate(6));
  const [guests, setGuests] = useState(initialValues.guests || '2');

  const handleCheckInChange = (value) => {
    setCheckIn(value);
    if (checkOut && value >= checkOut) {
      const next = new Date(value);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} aria-label="Otel arama formu">
      <div className="search-bar__field">
        <label htmlFor="hero-city" className="search-bar__label">
          <MapPin size={15} />
          <span>Nereye gitmek istiyorsunuz?</span>
        </label>
        <select
          id="hero-city"
          className="search-bar__control"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">Tüm Destinasyonlar (8 Şehir)</option>
          {CITIES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}, {c.country}
            </option>
          ))}
        </select>
      </div>

      <div className="search-bar__divider" aria-hidden="true" />

      <div className="search-bar__field">
        <label htmlFor="hero-checkin" className="search-bar__label">
          <Calendar size={15} />
          <span>Giriş Tarihi</span>
        </label>
        <input
          id="hero-checkin"
          type="date"
          className="search-bar__control"
          value={checkIn}
          min={getOffsetDate(0)}
          onChange={(e) => handleCheckInChange(e.target.value)}
        />
      </div>

      <div className="search-bar__divider" aria-hidden="true" />

      <div className="search-bar__field">
        <label htmlFor="hero-checkout" className="search-bar__label">
          <Calendar size={15} />
          <span>Çıkış Tarihi</span>
        </label>
        <input
          id="hero-checkout"
          type="date"
          className="search-bar__control"
          value={checkOut}
          min={checkIn || getOffsetDate(1)}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      <div className="search-bar__divider" aria-hidden="true" />

      <div className="search-bar__field search-bar__field--guests">
        <label htmlFor="hero-guests" className="search-bar__label">
          <Users size={15} />
          <span>Misafir</span>
        </label>
        <select
          id="hero-guests"
          className="search-bar__control"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        >
          <option value="1">1 Misafir</option>
          <option value="2">2 Misafir</option>
          <option value="3">3 Misafir</option>
          <option value="4">4 Misafir</option>
          <option value="5">5+ Misafir</option>
        </select>
      </div>

      <button type="submit" className="btn btn--primary search-bar__submit">
        <Search size={17} />
        <span>Otelleri Ara</span>
      </button>
    </form>
  );
}
