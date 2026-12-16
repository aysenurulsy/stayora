import { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Star,
  Heart,
  Check,
  Users,
  Maximize2,
  BedDouble,
  CalendarCheck,
  Camera,
  Building2,
  Sparkles,
} from 'lucide-react';
import { getHotelById, HOTELS } from '../data/hotels';
import { useFavorites } from '../context/FavoritesContext';
import SmartImage from '../components/SmartImage';
import HotelCard, { formatPrice } from '../components/HotelCard';
import HotelLocationMap from '../components/maps/HotelLocationMap';
import './HotelDetailPage.css';

export default function HotelDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const hotel = getHotelById(id);

  const [selectedRoomId, setSelectedRoomId] = useState('standart');
  const [galleryView, setGalleryView] = useState({ type: 'hotel', index: 0 });

  useEffect(() => {
    setSelectedRoomId('standart');
    setGalleryView({ type: 'hotel', index: 0 });
  }, [id]);

  if (!hotel) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state__icon">
              <Building2 size={28} />
            </div>
            <h1 className="empty-state__title">Otel bulunamadı</h1>
            <p className="empty-state__text">
              Aradığınız otel kaydı mevcut değil veya bağlantı değişmiş olabilir.
            </p>
            <Link to="/hotels" className="btn btn--primary">
              Tüm Otellere Dön
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const fav = isFavorite(hotel.id);
  const activeRoom =
    hotel.rooms.find((r) => r.id === selectedRoomId) || hotel.rooms[0];

  const handleSelectRoom = (roomId, syncMainGallery = true) => {
    setSelectedRoomId(roomId);
    if (syncMainGallery) {
      setGalleryView({ type: 'room', roomId });
    }
  };

  const mainGalleryPhoto =
    galleryView.type === 'room'
      ? (hotel.rooms.find((r) => r.id === galleryView.roomId) || activeRoom).image
      : hotel.gallery[galleryView.index] || hotel.image;

  const mainGalleryCaption =
    galleryView.type === 'room'
      ? activeRoom.name
      : `${galleryView.index + 1} / ${hotel.gallery.length}`;

  const similarHotels = HOTELS.filter(
    (h) => h.city === hotel.city && h.id !== hotel.id
  ).slice(0, 3);

  const handleReserve = (roomId = activeRoom.id) => {
    const params = new URLSearchParams();
    params.set('hotel', hotel.id);
    params.set('room', roomId);
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');
    const guests = searchParams.get('guests');
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    navigate(`/reservation?${params.toString()}`);
  };

  return (
    <div className="hotel-detail-page">
      <div className="container">
        {/* Breadcrumb & Back */}
        <div className="detail-breadcrumb">
          <Link to="/hotels" className="detail-back">
            <ArrowLeft size={16} />
            <span>Tüm Otellere Dön</span>
          </Link>
          <span className="detail-breadcrumb__sep">/</span>
          <Link to={`/hotels?city=${encodeURIComponent(hotel.city)}`}>
            {hotel.city}
          </Link>
          <span className="detail-breadcrumb__sep">/</span>
          <span className="detail-breadcrumb__current">{hotel.name}</span>
        </div>

        {/* Header Row */}
        <div className="detail-header">
          <div>
            <div className="detail-header__meta">
              <span className="rating-pill" title="Misafir puanı">
                <Star size={14} />
                <span>{hotel.rating.toFixed(1)}</span>
                <small>({hotel.reviewCount} değerlendirme)</small>
              </span>
              <span className="detail-header__location">
                <MapPin size={15} />
                <span>
                  {hotel.district} · {hotel.city}, {hotel.country}
                </span>
              </span>
            </div>
            <h1 className="detail-header__title">{hotel.name}</h1>
          </div>

          <div className="detail-header__actions">
            <button
              type="button"
              className={`btn btn--ghost detail-fav-btn ${fav ? 'is-active' : ''}`}
              onClick={() => toggleFavorite(hotel.id)}
              aria-pressed={fav}
            >
              <Heart size={17} />
              <span>{fav ? 'Favorilerde' : 'Favorilere Ekle'}</span>
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => handleReserve(activeRoom.id)}
            >
              <CalendarCheck size={17} />
              <span>{activeRoom.name} Rezerve Et</span>
            </button>
          </div>
        </div>

        {/* Interactive Photo Gallery */}
        <section className="detail-gallery" aria-label="Otel ve seçili oda fotoğraf galerisi">
          <div className="detail-gallery__main">
            <SmartImage
              src={mainGalleryPhoto}
              fallbackSrc={hotel.fallbackImage}
              alt={`${hotel.name} — ${mainGalleryCaption}`}
              fallbackLabel={
                galleryView.type === 'room' ? activeRoom.name : hotel.name
              }
              eager
            />
            <span className="detail-gallery__caption">
              <Camera size={14} />
              <span>{mainGalleryCaption}</span>
            </span>

            {galleryView.type === 'room' && (
              <button
                type="button"
                className="detail-gallery__mode-btn"
                onClick={() => setGalleryView({ type: 'hotel', index: 0 })}
              >
                Otel Fotoğraflarına Dön
              </button>
            )}
          </div>

          <div className="detail-gallery__thumbs">
            {hotel.gallery.map((photo, idx) => (
              <button
                key={photo + idx}
                type="button"
                className={`detail-gallery__thumb ${
                  galleryView.type === 'hotel' && galleryView.index === idx
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => setGalleryView({ type: 'hotel', index: idx })}
                aria-label={`Otel fotoğrafı ${idx + 1} görüntüle`}
              >
                <SmartImage
                  src={photo}
                  fallbackSrc={hotel.fallbackImage}
                  alt={`${hotel.name} önizleme ${idx + 1}`}
                  fallbackLabel={hotel.city}
                />
              </button>
            ))}
          </div>
        </section>

        {/* Main Detail Grid */}
        <div className="detail-grid">
          <div className="detail-main">
            {/* Overview */}
            <section className="detail-card">
              <h2 className="detail-card__title">Otel Hakkında</h2>
              <p className="detail-card__lead">{hotel.shortDescription}</p>
              <p className="detail-card__text">{hotel.fullDescription}</p>
            </section>

            {/* Amenities */}
            <section className="detail-card">
              <h2 className="detail-card__title">Öne Çıkan Olanaklar</h2>
              <ul className="amenities-grid">
                {hotel.amenities.map((item) => (
                  <li key={item} className="amenity-item">
                    <span className="amenity-item__icon">
                      <Check size={15} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Location Map */}
            <HotelLocationMap hotel={hotel} />

            {/* Room Options */}
            <section className="detail-rooms" id="odalar">
              <div className="detail-rooms__header">
                <div>
                  <h2 className="detail-card__title">Oda Seçenekleri</h2>
                  <p>
                    Standart, Deluxe veya Suit odalardan birini seçin; fotoğraf,
                    kapasite, açıklama ve gecelik fiyat anında güncellensin.
                  </p>
                </div>

                <div
                  className="room-tabs"
                  role="tablist"
                  aria-label="Oda kategorisi seçimi"
                >
                  {hotel.rooms.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      role="tab"
                      aria-selected={activeRoom.id === room.id}
                      className={`room-tab ${
                        activeRoom.id === room.id ? 'is-active' : ''
                      }`}
                      onClick={() => handleSelectRoom(room.id, true)}
                    >
                      {room.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Room Spotlight */}
              <div
                className="room-spotlight"
                aria-live="polite"
                data-selected-room={activeRoom.id}
              >
                <div className="room-spotlight__media">
                  <SmartImage
                    src={activeRoom.image}
                    fallbackSrc={hotel.fallbackImage}
                    alt={`${hotel.name} — ${activeRoom.name}`}
                    fallbackLabel={activeRoom.name}
                    eager
                  />
                  <span className="room-spotlight__badge">
                    <Sparkles size={13} />
                    <span>Seçili Oda · {activeRoom.name}</span>
                  </span>
                </div>

                <div className="room-spotlight__info">
                  <div className="room-spotlight__head">
                    <div>
                      <h3 className="room-spotlight__title">{activeRoom.name}</h3>
                      <div className="room-card__specs">
                        <span>
                          <Users size={14} />
                          En fazla {activeRoom.capacity} kişi
                        </span>
                        <span>
                          <Maximize2 size={13} />
                          {activeRoom.size}
                        </span>
                        <span>
                          <BedDouble size={14} />
                          {activeRoom.bedType}
                        </span>
                      </div>
                    </div>

                    <div className="room-spotlight__price">
                      <strong>{formatPrice(activeRoom.pricePerNight)}</strong>
                      <span>/ gece</span>
                    </div>
                  </div>

                  <p className="room-spotlight__desc">
                    {activeRoom.shortDescription}
                  </p>

                  <div className="room-card__tags">
                    {activeRoom.highlights.map((h) => (
                      <span key={h} className="room-tag">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="room-spotlight__actions">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => handleReserve(activeRoom.id)}
                    >
                      <CalendarCheck size={17} />
                      <span>{activeRoom.name} İçin Rezervasyon Yap</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* All 3 Selectable Room Cards */}
              <div className="rooms-list">
                {hotel.rooms.map((room) => {
                  const isSelected = activeRoom.id === room.id;
                  return (
                    <article
                      key={room.id}
                      className={`room-card ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleSelectRoom(room.id, true)}
                    >
                      <div className="room-card__media">
                        <SmartImage
                          src={room.image}
                          fallbackSrc={hotel.fallbackImage}
                          alt={`${hotel.name} — ${room.name}`}
                          fallbackLabel={room.name}
                        />
                        <span className="room-card__cap-badge">
                          <Users size={13} />
                          <span>En fazla {room.capacity} kişi</span>
                        </span>
                      </div>

                      <div className="room-card__body">
                        <div className="room-card__top">
                          <div>
                            <h3 className="room-card__title">{room.name}</h3>
                            <div className="room-card__specs">
                              <span>
                                <Maximize2 size={13} />
                                {room.size}
                              </span>
                              <span>
                                <BedDouble size={14} />
                                {room.bedType}
                              </span>
                            </div>
                          </div>

                          <div className="room-card__price">
                            <strong>{formatPrice(room.pricePerNight)}</strong>
                            <span>/ gece</span>
                          </div>
                        </div>

                        <p className="room-card__desc">{room.shortDescription}</p>

                        <div className="room-card__tags">
                          {room.highlights.map((h) => (
                            <span key={h} className="room-tag">
                              {h}
                            </span>
                          ))}
                        </div>

                        <div className="room-card__actions">
                          <button
                            type="button"
                            className={`btn btn--sm ${
                              isSelected ? 'btn--accent' : 'btn--ghost'
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectRoom(room.id, true);
                            }}
                          >
                            {isSelected ? 'Seçili Oda' : 'Bu Odayı Seç'}
                          </button>
                          <button
                            type="button"
                            className="btn btn--primary btn--sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReserve(room.id);
                            }}
                          >
                            <span>Rezerve Et</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sticky Booking Summary Sidebar */}
          <aside className="detail-sidebar" aria-label="Hızlı rezervasyon özeti">
            <div className="booking-box">
              <div className="booking-box__preview">
                <SmartImage
                  src={activeRoom.image}
                  fallbackSrc={hotel.fallbackImage}
                  alt={`${hotel.name} — ${activeRoom.name}`}
                  fallbackLabel={activeRoom.name}
                  eager
                />
                <span className="booking-box__preview-badge">
                  {activeRoom.name}
                </span>
              </div>

              <div className="booking-box__top">
                <span className="booking-box__label">
                  {activeRoom.name} · Gecelik
                </span>
                <div className="booking-box__price-row">
                  <strong>{formatPrice(activeRoom.pricePerNight)}</strong>
                  <span>/ gece</span>
                </div>
              </div>

              <div className="booking-box__room-selector">
                <span className="form-label">Oda Tipi Seçin</span>
                <div className="booking-box__pills" role="group" aria-label="Hızlı oda seçimi">
                  {hotel.rooms.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`booking-pill ${
                        activeRoom.id === r.id ? 'is-active' : ''
                      }`}
                      onClick={() => handleSelectRoom(r.id, true)}
                    >
                      {r.name.replace(' Oda', '')}
                    </button>
                  ))}
                </div>
                <label htmlFor="sidebar-room-select" className="sr-only">
                  Oda Tipi Listesi
                </label>
                <select
                  id="sidebar-room-select"
                  className="form-select"
                  value={activeRoom.id}
                  onChange={(e) => handleSelectRoom(e.target.value, true)}
                >
                  {hotel.rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {formatPrice(r.pricePerNight)}
                    </option>
                  ))}
                </select>
              </div>

              <p className="booking-box__room-desc">
                {activeRoom.shortDescription}
              </p>

              <ul className="booking-box__facts">
                <li>
                  <span>Seçili Oda</span>
                  <strong>{activeRoom.name}</strong>
                </li>
                <li>
                  <span>Kapasite</span>
                  <strong>En fazla {activeRoom.capacity} kişi</strong>
                </li>
                <li>
                  <span>Oda Genişliği</span>
                  <strong>{activeRoom.size}</strong>
                </li>
                <li>
                  <span>Yatak Düzeni</span>
                  <strong>{activeRoom.bedType}</strong>
                </li>
                <li>
                  <span>Konum</span>
                  <strong>
                    {hotel.city}, {hotel.country}
                  </strong>
                </li>
              </ul>

              <button
                type="button"
                className="btn btn--primary btn--lg btn--full"
                onClick={() => handleReserve(activeRoom.id)}
              >
                <CalendarCheck size={18} />
                <span>Rezervasyon Ekranına Geç</span>
              </button>

              <p className="booking-box__note">
                Seçtiğiniz {activeRoom.name} bilgisi rezervasyon adımına otomatik
                aktarılır.
              </p>
            </div>
          </aside>
        </div>

        {/* Similar Hotels in Same City */}
        {similarHotels.length > 0 && (
          <section className="detail-similar">
            <div className="section-row-header">
              <div className="section-header section-header--left">
                <span className="section-eyebrow">Aynı Destinasyonda</span>
                <h2 className="section-title">
                  {hotel.city} için diğer <span className="accent">öneriler</span>
                </h2>
              </div>
              <Link
                to={`/hotels?city=${encodeURIComponent(hotel.city)}`}
                className="btn btn--outline btn--sm"
              >
                Tüm {hotel.city} Otelleri
              </Link>
            </div>

            <div className="hotels-grid">
              {similarHotels.map((item) => (
                <HotelCard key={item.id} hotel={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
