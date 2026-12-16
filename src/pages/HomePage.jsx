import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  MapPin,
  Star,
  Compass,
  SlidersHorizontal,
  CalendarCheck,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Mail,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import SearchBar from '../components/SearchBar';
import HotelCard, { formatPrice } from '../components/HotelCard';
import SmartImage from '../components/SmartImage';
import WorldDestinationsMap from '../components/maps/WorldDestinationsMap';
import { useFavorites } from '../context/FavoritesContext';
import { CITIES, getFeaturedHotels, getDealHotels } from '../data/hotels';
import { HERO_IMAGES } from '../data/hotelImages';
import './HomePage.css';

const STEPS = [
  {
    icon: Compass,
    title: 'Destinasyonunu Seç',
    description:
      'İstanbul’dan Paris’e uzanan 8 seçkin şehirdeki 50 oteli tek ekranda keşfet ve şehir bazında incele.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Odanı Karşılaştır',
    description:
      'Standart, Deluxe ve Suit oda seçeneklerini fotoğraf, kişi kapasitesi ve fiyatlarıyla karşılaştır.',
  },
  {
    icon: CalendarCheck,
    title: 'Rezervasyonunu Planla',
    description:
      'Giriş-çıkış tarihlerini ve misafir bilgilerini girerek birkaç saniyede rezervasyon talebini oluştur.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '“Stayora’nın sade arayüzü sayesinde İstanbul ve Kapadokya otellerini fiyat ve oda tipine göre karşılaştırmak çok kolaydı. Görsel düzen gerçekten ferah.”',
    name: 'Selin Kaya',
    meta: 'İstanbul · Stayora Misafiri',
    initials: 'SK',
  },
  {
    quote:
      '“Favoriler listesi ve anlık fiyat hesaplama özelliği seyahat planı yaparken büyük kolaylık sağlıyor. Hem masaüstünde hem mobilde kusursuz çalışıyor.”',
    name: 'Mert Demir',
    meta: 'Antalya · Stayora Misafiri',
    initials: 'MD',
  },
  {
    quote:
      '“Roma ve Paris’teki otelleri tek platformda sade kartlarla görebilmek harika. Oda detayları ve galeri geçişleri çok özenli hissettiriyor.”',
    name: 'Elif Yılmaz',
    meta: 'İzmir · Stayora Misafiri',
    initials: 'EY',
  },
];

export default function HomePage() {
  const dealHotels = getDealHotels();
  const featuredHotels = getFeaturedHotels().slice(0, 6);
  const { isFavorite, toggleFavorite } = useFavorites();

  const [dealOffset, setDealOffset] = useState(0);
  const [cityOffset, setCityOffset] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const visibleDeals = Array.from({ length: 4 }, (_, i) => {
    return dealHotels[(dealOffset + i) % dealHotels.length];
  });

  const visibleCities = Array.from({ length: 4 }, (_, i) => {
    return CITIES[(cityOffset + i) % CITIES.length];
  });

  const handleDealPrev = () =>
    setDealOffset((prev) => (prev - 1 + dealHotels.length) % dealHotels.length);
  const handleDealNext = () =>
    setDealOffset((prev) => (prev + 1) % dealHotels.length);

  const handleCityPrev = () =>
    setCityOffset((prev) => (prev - 1 + CITIES.length) % CITIES.length);
  const handleCityNext = () =>
    setCityOffset((prev) => (prev + 1) % CITIES.length);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];
  const nextTestimonial = TESTIMONIALS[(testimonialIdx + 1) % TESTIMONIALS.length];

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__content">
              <span className="hero__eyebrow">
                <Compass size={14} />
                <span>Seçkin Otel Koleksiyonu · 8 Şehir · 50 Otel</span>
              </span>

              <h1 className="hero__title">
                Unutulmaz <span className="hero__title-accent">konaklama</span>{' '}
                yolculuğunuza bizimle başlayın.
              </h1>

              <p className="hero__subtitle">
                İstanbul’un tarihi Boğaz saraylarından Kapadokya’nın taş süitlerine,
                Paris’ten Dubai’ye kadar dünyanın en seçkin otellerini sade ve güven
                veren bir deneyimle keşfedin.
              </p>

              <div className="hero__actions">
                <Link to="/hotels" className="btn btn--primary btn--lg">
                  <span>Otelleri Keşfet</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/reservation" className="btn btn--outline btn--lg">
                  <span>Hemen Planla</span>
                </Link>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero__visual-backdrop" aria-hidden="true" />
              <div className="hero__image-frame">
                <SmartImage
                  src={HERO_IMAGES[0]}
                  fallbackSrc={HERO_IMAGES[1]}
                  alt="Stayora lüks otel ve sonsuzluk havuzu görünümü"
                  fallbackLabel="Stayora Lüks Konaklama"
                  eager
                />
              </div>

              <div className="hero__badge hero__badge--top">
                <span className="hero__badge-icon">
                  <Award size={18} />
                </span>
                <div>
                  <strong>50 Seçkin Otel</strong>
                  <span>8 Popüler Destinasyon</span>
                </div>
              </div>

              <div className="hero__badge hero__badge--right">
                <span className="hero__badge-icon hero__badge-icon--sand">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Keşfet</strong>
                  <span>Türkiye &amp; Avrupa &amp; Dubai</span>
                </div>
              </div>

              <div className="hero__badge hero__badge--bottom">
                <span className="hero__badge-icon hero__badge-icon--star">
                  <Star size={18} />
                </span>
                <div>
                  <strong>4.8+ Misafir Puanı</strong>
                  <span>Yüksek Memnuniyet</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero__search-wrap">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS / WHY STAYORA */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Nasıl Çalışır</span>
            <h2 className="section-title">
              Planlamanız gereken <span className="accent">her şey</span> tek yerde
            </h2>
            <p className="section-subtitle">
              Karmaşık süreçler olmadan, birkaç adımda hayalinizdeki oteli bulun ve
              konaklamanızı zahmetsizce planlayın.
            </p>
          </div>

          <div className="steps-grid">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="step-card">
                  <div className="step-card__top">
                    <span className="step-card__icon">
                      <Icon size={24} />
                    </span>
                    <span className="step-card__num">0{index + 1}</span>
                  </div>
                  <h3 className="step-card__title">{step.title}</h3>
                  <p className="step-card__desc">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EXCLUSIVE DEALS & DISCOUNTS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Özel Fırsatlar</span>
            <h2 className="section-title">
              Özel <span className="accent-sand">fırsatlar &amp; indirimler</span>
            </h2>
            <p className="section-subtitle">
              Seçili otellerde erken rezervasyon ayrıcalıklarını keşfedin ve
              seyahatinizi şimdiden planlayın.
            </p>
          </div>

          <div className="deals-grid">
            {visibleDeals.map((hotel) => {
              const fav = isFavorite(hotel.id);
              return (
                <article key={hotel.id} className="deal-card">
                  <div className="deal-card__media">
                    <SmartImage
                      src={hotel.image}
                      fallbackSrc={hotel.fallbackImage}
                      alt={`${hotel.name} — ${hotel.city}`}
                      fallbackLabel={hotel.name}
                    />
                    <span className="deal-card__discount">
                      %{hotel.dealDiscount} İndirim
                    </span>
                    <button
                      type="button"
                      className={`deal-card__fav ${fav ? 'is-active' : ''}`}
                      onClick={() => toggleFavorite(hotel.id)}
                      aria-label={fav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                    >
                      <Heart size={16} />
                    </button>
                    <div className="deal-card__overlay">
                      <Link
                        to={`/hotels/${hotel.id}`}
                        className="btn btn--primary btn--sm"
                      >
                        Hemen İncele
                      </Link>
                    </div>
                  </div>

                  <div className="deal-card__body">
                    <div className="deal-card__top">
                      <h3 className="deal-card__title">
                        <Link to={`/hotels/${hotel.id}`}>{hotel.name}</Link>
                      </h3>
                      <span className="deal-card__rating">
                        <Star size={14} />
                        {hotel.rating.toFixed(1)}
                      </span>
                    </div>

                    <div className="deal-card__bottom">
                      <span className="deal-card__city">
                        <MapPin size={14} />
                        {hotel.city}
                      </span>
                      <div className="deal-card__prices">
                        {hotel.originalPrice && (
                          <span className="deal-card__old">
                            {formatPrice(hotel.originalPrice)}
                          </span>
                        )}
                        <span className="deal-card__new">
                          {formatPrice(hotel.pricePerNight)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="carousel-controls carousel-controls--center">
            <button
              type="button"
              className="carousel-btn"
              onClick={handleDealPrev}
              aria-label="Önceki fırsatlar"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn--primary"
              onClick={handleDealNext}
              aria-label="Sonraki fırsatlar"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. POPULAR DESTINATIONS */}
      <section className="section section--white">
        <div className="container">
          <div className="section-row-header">
            <div className="section-header section-header--left">
              <span className="section-eyebrow">8 Eşsiz Rota</span>
              <h2 className="section-title">
                Popüler <span className="accent">destinasyonlar</span>
              </h2>
              <p className="section-subtitle">
                Türkiye’nin gözde tatil bölgelerinden Avrupa ve Orta Doğu’nun en
                prestijli şehirlerine kadar 8 destinasyonu keşfedin.
              </p>
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                onClick={handleCityPrev}
                aria-label="Önceki destinasyonlar"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="carousel-btn carousel-btn--primary"
                onClick={handleCityNext}
                aria-label="Sonraki destinasyonlar"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="destinations-grid">
            {visibleCities.map((city) => (
              <Link
                key={city.name}
                to={`/hotels?city=${encodeURIComponent(city.name)}`}
                className="destination-card"
              >
                <div className="destination-card__media">
                  <SmartImage
                    src={city.image}
                    alt={`${city.name}, ${city.country}`}
                    fallbackLabel={city.name}
                  />
                  <span className="destination-card__count">
                    <Building2 size={13} />
                    {city.count} Otel
                  </span>
                </div>

                <div className="destination-card__body">
                  <div className="destination-card__top">
                    <div>
                      <h3 className="destination-card__name">
                        {city.name}, {city.country}
                      </h3>
                    </div>
                    <span className="destination-card__price">
                      {formatPrice(city.minPrice)}
                    </span>
                  </div>
                  <p className="destination-card__tagline">{city.tagline}</p>
                  <span className="destination-card__link">
                    <span>Otelleri Görüntüle</span>
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="city-pills" aria-label="Tüm şehir kısayolları">
            {CITIES.map((city) => (
              <Link
                key={city.name}
                to={`/hotels?city=${encodeURIComponent(city.name)}`}
                className="city-pill"
              >
                <span>{city.name}</span>
                <small>{city.count}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 INTERACTIVE WORLD MAP */}
      <WorldDestinationsMap />

      {/* 5. FEATURED HOTELS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Editörün Seçimi</span>
            <h2 className="section-title">
              Öne çıkan <span className="accent">oteller</span>
            </h2>
            <p className="section-subtitle">
              Mimarisi, konumu ve konforuyla öne çıkan seçili otelleri inceleyin
              veya tüm koleksiyona göz atın.
            </p>
          </div>

          <div className="hotels-grid">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>

          <div className="featured-hotels-cta">
            <Link to="/hotels" className="btn btn--primary btn--lg">
              <span>Tüm Otelleri Gör</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SHORT ABOUT & TESTIMONIALS */}
      <section className="section section--alt">
        <div className="container">
          <div className="about-split">
            <div className="about-split__left">
              <span className="section-eyebrow">Stayora Hakkında</span>
              <h2 className="section-title">
                Zarafet ve <span className="accent">sadelikle</span> tasarlanmış
                konaklama deneyimi.
              </h2>
              <p className="section-subtitle">
                Stayora; dünyanın önde gelen şehirlerindeki seçkin otelleri yalın bir
                arayüz, akıcı filtreleme araçları ve özenle kurgulanmış oda
                seçenekleriyle bir araya getirir.
              </p>

              <div className="about-split__stats">
                <div>
                  <strong>50</strong>
                  <span>Özel Otel</span>
                </div>
                <div>
                  <strong>8</strong>
                  <span>Seçkin Şehir</span>
                </div>
                <div>
                  <strong>150</strong>
                  <span>Oda Seçeneği</span>
                </div>
              </div>

              <div className="about-split__actions">
                <Link to="/about" className="btn btn--primary">
                  <span>Hakkımızda</span>
                  <ArrowRight size={16} />
                </Link>
                <div className="carousel-controls">
                  <button
                    type="button"
                    className="carousel-btn"
                    onClick={() =>
                      setTestimonialIdx(
                        (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    aria-label="Önceki yorum"
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <button
                    type="button"
                    className="carousel-btn carousel-btn--primary"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                    }
                    aria-label="Sonraki yorum"
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>

            <div className="about-split__right">
              <div className="testimonial-stack">
                <div className="testimonial-card testimonial-card--ghost" aria-hidden="true">
                  <p className="testimonial-card__quote">{nextTestimonial.quote}</p>
                  <div className="testimonial-card__author">
                    <strong>{nextTestimonial.name}</strong>
                    <span>{nextTestimonial.meta}</span>
                  </div>
                </div>

                <div className="testimonial-card">
                  <div className="testimonial-card__avatar" aria-hidden="true">
                    {activeTestimonial.initials}
                  </div>
                  <p className="testimonial-card__quote">{activeTestimonial.quote}</p>
                  <div className="testimonial-card__author">
                    <strong>{activeTestimonial.name}</strong>
                    <span>{activeTestimonial.meta}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER CTA BANNER */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__arcs" aria-hidden="true" />
            <div className="cta-banner__content">
              <h2 className="cta-banner__title">
                Özel fırsatlardan ve yeni rotalardan ilk siz haberdar olun
              </h2>
              <p className="cta-banner__text">
                Seçkin otellerdeki sezonluk ayrıcalıklar ve yeni destinasyon önerileri
                için bültenimize katılın.
              </p>

              {subscribed ? (
                <div className="cta-banner__success" role="status">
                  <CheckCircle2 size={20} />
                  <span>
                    Teşekkürler! Bülten tercihiniz kaydedildi (harici e-posta gönderimi
                    yapılmaz).
                  </span>
                </div>
              ) : (
                <form className="cta-banner__form" onSubmit={handleSubscribe}>
                  <div className="cta-banner__input-wrap">
                    <Mail size={18} aria-hidden="true" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E-posta adresinizi yazın"
                      aria-label="E-posta adresiniz"
                    />
                  </div>
                  <button type="submit" className="btn btn--accent">
                    Abone Ol
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
