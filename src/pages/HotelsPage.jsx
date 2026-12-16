import { useMemo, useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Star,
  ArrowUpDown,
  MapPin,
  SearchX,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { HOTELS, CITIES } from '../data/hotels';
import HotelCard, { formatPrice } from '../components/HotelCard';
import DestinationHotelsMap from '../components/maps/DestinationHotelsMap';
import './HotelsPage.css';

const HOTELS_PER_PAGE = 17;

const PRICE_RANGES = [
  { id: 'all', label: 'Tüm Fiyatlar', min: 0, max: Infinity },
  { id: 'under-15k', label: '15.000 TL ve altı', min: 0, max: 15000 },
  { id: '15k-20k', label: '15.000 TL – 20.000 TL', min: 15000, max: 20000 },
  { id: '20k-25k', label: '20.000 TL – 25.000 TL', min: 20000, max: 25000 },
  { id: 'over-25k', label: '25.000 TL ve üzeri', min: 25000, max: Infinity },
];

const RATING_OPTIONS = [
  { value: 0, label: 'Tümü' },
  { value: 4.5, label: '4.5+ ve üzeri' },
  { value: 4.7, label: '4.7+ ve üzeri' },
  { value: 4.8, label: '4.8+ ve üzeri' },
  { value: 4.9, label: '4.9+ Mükemmel' },
];

export default function HotelsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [city, setCity] = useState(searchParams.get('city') || 'all');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [priceRange, setPriceRange] = useState('all');
  const [maxPriceSlider, setMaxPriceSlider] = useState(30000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [currentPage, setCurrentPage] = useState(1);
  const resultsTopRef = useRef(null);

  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '';

  useEffect(() => {
    const paramCity = searchParams.get('city');
    if (paramCity && CITIES.some((c) => c.name === paramCity)) {
      setCity(paramCity);
    } else if (!paramCity) {
      setCity('all');
    }
  }, [searchParams]);

  const handleCitySelect = (nextCity) => {
    setCity(nextCity);
    const nextParams = new URLSearchParams(searchParams);
    if (nextCity === 'all') {
      nextParams.delete('city');
    } else {
      nextParams.set('city', nextCity);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleReset = () => {
    setCity('all');
    setQuery('');
    setPriceRange('all');
    setMaxPriceSlider(30000);
    setMinRating(0);
    setSortBy('recommended');
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [city, query, priceRange, maxPriceSlider, minRating, sortBy]);

  const filteredHotels = useMemo(() => {
    const selectedRange =
      PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0];
    const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');

    const matches = HOTELS.filter((hotel) => {
      if (city !== 'all' && hotel.city !== city) return false;
      if (
        hotel.pricePerNight < selectedRange.min ||
        hotel.pricePerNight > selectedRange.max
      ) {
        return false;
      }
      if (hotel.pricePerNight > maxPriceSlider) return false;
      if (hotel.rating < minRating) return false;

      if (normalizedQuery) {
        const haystack =
          `${hotel.name} ${hotel.city} ${hotel.country} ${hotel.district}`.toLocaleLowerCase(
            'tr-TR'
          );
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.pricePerNight - b.pricePerNight);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.pricePerNight - a.pricePerNight);
    }
    if (sortBy === 'rating-desc') {
      return [...matches].sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
      );
    }
    return matches;
  }, [city, query, priceRange, maxPriceSlider, minRating, sortBy]);

  const activeFilterCount =
    (city !== 'all' ? 1 : 0) +
    (query.trim() ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (maxPriceSlider < 30000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredHotels.length / HOTELS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const pageStartIndex = (safePage - 1) * HOTELS_PER_PAGE;
  const paginatedHotels = useMemo(
    () =>
      filteredHotels.slice(pageStartIndex, pageStartIndex + HOTELS_PER_PAGE),
    [filteredHotels, pageStartIndex]
  );

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === safePage) return;
    setCurrentPage(nextPage);
    if (resultsTopRef.current) {
      const top =
        resultsTopRef.current.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const forwardQuery = useMemo(() => {
    const p = new URLSearchParams();
    if (checkIn) p.set('checkIn', checkIn);
    if (checkOut) p.set('checkOut', checkOut);
    if (guests) p.set('guests', guests);
    const str = p.toString();
    return str ? `?${str}` : '';
  }, [checkIn, checkOut, guests]);

  return (
    <div className="hotels-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">
            <MapPin size={14} />
            <span>Stayora Otel Koleksiyonu</span>
          </span>
          <h1 className="page-hero__title">
            {city === 'all' ? 'Tüm Oteller' : `${city} Otelleri`}
          </h1>
          <p className="page-hero__subtitle">
            8 seçkin destinasyonda özenle seçilmiş 50 oteli şehir, fiyat aralığı,
            minimum puan ve otel adına göre filtreleyin.
          </p>
        </div>
      </section>

      <section className="section hotels-content">
        <div className="container">
          {/* Quick City Filter Chips */}
          <div className="city-filter-bar" role="tablist" aria-label="Şehir filtresi">
            <button
              type="button"
              role="tab"
              aria-selected={city === 'all'}
              className={`city-chip ${city === 'all' ? 'is-active' : ''}`}
              onClick={() => handleCitySelect('all')}
            >
              <span>Tümü</span>
              <small>{HOTELS.length}</small>
            </button>
            {CITIES.map((c) => (
              <button
                key={c.name}
                type="button"
                role="tab"
                aria-selected={city === c.name}
                className={`city-chip ${city === c.name ? 'is-active' : ''}`}
                onClick={() => handleCitySelect(c.name)}
              >
                <span>{c.name}</span>
                <small>{c.count}</small>
              </button>
            ))}
          </div>

          {/* Interactive Destination Map synced with City & Filters */}
          <DestinationHotelsMap
            city={city}
            hotels={filteredHotels}
            forwardQuery={forwardQuery}
          />

          <div className="hotels-layout">
            {/* Sidebar Filters */}
            <aside className="filters-panel" aria-label="Otel filtreleri">
              <div className="filters-panel__header">
                <div className="filters-panel__title">
                  <SlidersHorizontal size={18} />
                  <h2>Filtrele</h2>
                </div>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    className="filters-panel__reset"
                    onClick={handleReset}
                  >
                    <RotateCcw size={14} />
                    <span>Temizle</span>
                  </button>
                )}
              </div>

              {/* Name Search */}
              <div className="filter-block">
                <label htmlFor="hotel-search-input" className="filter-block__label">
                  Otel Adı veya Bölge Ara
                </label>
                <div className="search-input-wrap">
                  <Search size={16} aria-hidden="true" />
                  <input
                    id="hotel-search-input"
                    type="text"
                    className="form-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Four Seasons, Belek..."
                  />
                </div>
              </div>

              {/* City Select */}
              <div className="filter-block">
                <label htmlFor="filter-city-select" className="filter-block__label">
                  Şehir
                </label>
                <select
                  id="filter-city-select"
                  className="form-select"
                  value={city}
                  onChange={(e) => handleCitySelect(e.target.value)}
                >
                  <option value="all">Tüm Şehirler (50 Otel)</option>
                  {CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}, {c.country} ({c.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Presets */}
              <div className="filter-block">
                <label htmlFor="filter-price-select" className="filter-block__label">
                  Gecelik Fiyat Aralığı
                </label>
                <select
                  id="filter-price-select"
                  className="form-select"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  {PRICE_RANGES.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Max Price Slider */}
              <div className="filter-block">
                <div className="filter-block__row">
                  <label htmlFor="filter-price-slider" className="filter-block__label">
                    Maksimum Gecelik Fiyat
                  </label>
                  <strong className="filter-block__val">
                    {formatPrice(maxPriceSlider)}
                  </strong>
                </div>
                <input
                  id="filter-price-slider"
                  type="range"
                  min={8000}
                  max={30000}
                  step={500}
                  value={maxPriceSlider}
                  onChange={(e) => setMaxPriceSlider(Number(e.target.value))}
                  className="price-slider"
                />
                <div className="price-slider__ticks">
                  <span>8.000 TL</span>
                  <span>30.000 TL</span>
                </div>
              </div>

              {/* Minimum Rating */}
              <div className="filter-block">
                <span className="filter-block__label">Minimum Puan</span>
                <div className="rating-chips">
                  {RATING_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`rating-chip ${
                        minRating === opt.value ? 'is-active' : ''
                      }`}
                      onClick={() => setMinRating(opt.value)}
                    >
                      {opt.value > 0 && <Star size={13} />}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Results Area */}
            <div className="hotels-results" ref={resultsTopRef}>
              <div className="results-toolbar">
                <div className="results-toolbar__info">
                  <strong>{filteredHotels.length} otel</strong> bulundu
                  {city !== 'all' && <span> · {city}</span>}
                  {filteredHotels.length > 0 && totalPages > 1 && (
                    <span className="results-toolbar__dates">
                      {' '}
                      · {pageStartIndex + 1}–
                      {pageStartIndex + paginatedHotels.length} arası (Sayfa{' '}
                      {safePage} / {totalPages})
                    </span>
                  )}
                  {checkIn && checkOut && (
                    <span className="results-toolbar__dates">
                      {' '}
                      · {checkIn} – {checkOut}
                      {guests ? ` (${guests} misafir)` : ''}
                    </span>
                  )}
                </div>

                <div className="results-toolbar__sort">
                  <ArrowUpDown size={15} aria-hidden="true" />
                  <label htmlFor="sort-hotels" className="sr-only">
                    Sıralama
                  </label>
                  <select
                    id="sort-hotels"
                    className="form-select form-select--compact"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="recommended">Önerilen Sıralama</option>
                    <option value="price-asc">Fiyat: Artan (Düşükten Yükseğe)</option>
                    <option value="price-desc">Fiyat: Azalan (Yüksekten Düşüğe)</option>
                    <option value="rating-desc">Puan: En Yüksek</option>
                  </select>
                </div>
              </div>

              {filteredHotels.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state__icon">
                    <SearchX size={28} />
                  </div>
                  <h3 className="empty-state__title">
                    Aramanıza uygun otel bulunamadı
                  </h3>
                  <p className="empty-state__text">
                    Seçtiğiniz şehir, fiyat aralığı veya minimum puan kriterlerine uyan
                    bir sonuç bulunamadı. Filtreleri sıfırlayarak tüm 50 oteli
                    görüntüleyebilirsiniz.
                  </p>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={handleReset}
                  >
                    <RotateCcw size={16} />
                    <span>Tüm Filtreleri Sıfırla</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className="catalog-grid">
                    {paginatedHotels.map((hotel) => (
                      <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                        searchQuery={forwardQuery}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <nav
                      className="pagination"
                      aria-label="Otel listesi sayfalama"
                    >
                      <button
                        type="button"
                        className="pagination__nav"
                        onClick={() => handlePageChange(safePage - 1)}
                        disabled={safePage === 1}
                        aria-label="Önceki sayfa"
                      >
                        <ChevronLeft size={16} />
                        <span>Önceki</span>
                      </button>

                      <div className="pagination__pages">
                        {Array.from({ length: totalPages }, (_, idx) => {
                          const pageNum = idx + 1;
                          const isActive = pageNum === safePage;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              className={`pagination__page ${
                                isActive ? 'is-active' : ''
                              }`}
                              onClick={() => handlePageChange(pageNum)}
                              aria-current={isActive ? 'page' : undefined}
                              aria-label={`Sayfa ${pageNum}`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        className="pagination__nav"
                        onClick={() => handlePageChange(safePage + 1)}
                        disabled={safePage === totalPages}
                        aria-label="Sonraki sayfa"
                      >
                        <span>Sonraki</span>
                        <ChevronRight size={16} />
                      </button>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
