import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import {
  Map as MapIcon,
  MapPin,
  ArrowUpRight,
  Eye,
  EyeOff,
  Compass,
  Info,
} from 'lucide-react';
import { CITY_COORDINATES } from '../../data/hotelCoordinates';
import SmartImage from '../SmartImage';
import { formatPrice } from '../HotelCard';

export default function DestinationHotelsMap({ city, hotels, forwardQuery = '' }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerLayerRef = useRef(null);
  const markersByIdRef = useRef({});

  const [isVisible, setIsVisible] = useState(true);
  const [selectedHotelId, setSelectedHotelId] = useState(
    hotels[0]?.id || null
  );
  const [tileError, setTileError] = useState(false);

  const selectedHotel =
    hotels.find((h) => h.id === selectedHotelId) || hotels[0] || null;

  useEffect(() => {
    if (hotels.length === 0) {
      setSelectedHotelId(null);
    } else if (!hotels.some((h) => h.id === selectedHotelId)) {
      setSelectedHotelId(hotels[0].id);
    }
  }, [hotels, selectedHotelId]);

  // Initialize Leaflet map once when visible
  useEffect(() => {
    if (!isVisible) return;
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const initialCoord =
      city !== 'all' && CITY_COORDINATES[city]
        ? CITY_COORDINATES[city]
        : { lat: 38.5, lng: 27.0, zoom: 4 };

    const map = L.map(container, {
      center: [initialCoord.lat, initialCoord.lng],
      zoom: initialCoord.zoom,
      minZoom: 2,
      maxZoom: 18,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    let failedTiles = 0;
    const tileLayer = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap katkıda bulunanları',
        maxZoom: 18,
      }
    );

    tileLayer.on('tileerror', () => {
      failedTiles += 1;
      if (failedTiles >= 4) setTileError(true);
    });

    tileLayer.on('tileload', () => setTileError(false));
    tileLayer.addTo(map);

    markerLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapInstanceRef.current = null;
      markerLayerRef.current = null;
      markersByIdRef.current = {};
    };
  }, [isVisible]);

  // Render markers & fit bounds when city or filtered hotels change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markerLayerRef.current;
    if (!isVisible || !map || !layer) return;

    layer.clearLayers();
    markersByIdRef.current = {};

    const points = [];

    hotels.forEach((hotel) => {
      const loc = hotel.coordinates;
      if (!loc || typeof loc.lat !== 'number' || typeof loc.lng !== 'number') {
        return;
      }

      points.push([loc.lat, loc.lng]);
      const isSelected = hotel.id === selectedHotel?.id;

      const icon = L.divIcon({
        className: 'stayora-hotel-pin-wrapper',
        html: `<button type="button" class="stayora-hotel-pin ${
          isSelected ? 'is-selected' : ''
        }" aria-label="${hotel.name}">
          <span class="stayora-hotel-pin__inner"></span>
        </button>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([loc.lat, loc.lng], {
        icon,
        zIndexOffset: isSelected ? 600 : 100,
      });

      marker.bindTooltip(hotel.name, {
        direction: 'top',
        offset: [0, -34],
        opacity: 0.94,
      });

      marker.on('click', () => {
        setSelectedHotelId(hotel.id);
      });

      marker.addTo(layer);
      markersByIdRef.current[hotel.id] = marker;
    });

    if (points.length === 1) {
      map.flyTo(points[0], city === 'all' ? 12 : 14, { duration: 0.6 });
    } else if (points.length > 1) {
      const cityTarget = city !== 'all' ? CITY_COORDINATES[city] : null;
      map.fitBounds(points, {
        padding: [42, 42],
        maxZoom: cityTarget ? Math.max(cityTarget.zoom + 2, 14) : 6,
      });
    } else if (city !== 'all' && CITY_COORDINATES[city]) {
      const c = CITY_COORDINATES[city];
      map.flyTo([c.lat, c.lng], c.zoom, { duration: 0.6 });
    }
  }, [city, hotels, isVisible]);

  // Update active pin highlight without resetting zoom when clicking a marker
  useEffect(() => {
    if (!isVisible) return;
    hotels.forEach((hotel) => {
      const marker = markersByIdRef.current[hotel.id];
      if (!marker) return;
      const isSelected = hotel.id === selectedHotel?.id;
      marker.setIcon(
        L.divIcon({
          className: 'stayora-hotel-pin-wrapper',
          html: `<button type="button" class="stayora-hotel-pin ${
            isSelected ? 'is-selected' : ''
          }" aria-label="${hotel.name}">
            <span class="stayora-hotel-pin__inner"></span>
          </button>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        })
      );
      marker.setZIndexOffset(isSelected ? 600 : 100);
    });
  }, [selectedHotel?.id, hotels, isVisible]);

  const activeCityInfo = city !== 'all' ? CITY_COORDINATES[city] : null;
  const detailUrl = selectedHotel
    ? `/hotels/${selectedHotel.id}${forwardQuery}`
    : '/hotels';

  return (
    <section
      className="destination-map-block"
      aria-label="Destinasyon otel haritası"
    >
      <div className="destination-map-bar">
        <div className="destination-map-bar__title">
          <span className="destination-map-bar__icon">
            <MapIcon size={18} />
          </span>
          <div>
            <h2>
              {activeCityInfo
                ? `${activeCityInfo.label} Haritası`
                : 'Tüm Destinasyonlar Haritası'}
            </h2>
            <p>
              Haritada <strong>{hotels.length}</strong> otel konumu gösteriliyor ·
              Detay görmek için bir işaretçiye tıklayın
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => setIsVisible((prev) => !prev)}
          aria-expanded={isVisible}
        >
          {isVisible ? <EyeOff size={15} /> : <Eye size={15} />}
          <span>{isVisible ? 'Haritayı Gizle' : 'Haritayı Göster'}</span>
        </button>
      </div>

      {isVisible && (
        <div className="destination-map-body">
          <div className="destination-map-canvas-wrap">
            <div
              ref={mapContainerRef}
              className="stayora-map-canvas"
              aria-label="Etkileşimli otel konum haritası"
            />
            {tileError && (
              <div className="map-fallback" role="status">
                <span className="map-fallback__icon">
                  <Compass size={24} />
                </span>
                <h3>Harita katmanı yüklenemedi</h3>
                <p>
                  Aşağıdaki otel listesinden tüm tesisleri incelemeye devam
                  edebilirsiniz.
                </p>
              </div>
            )}
          </div>

          <aside
            className="destination-map-card"
            aria-label="Seçili otel özeti"
            aria-live="polite"
          >
            {selectedHotel ? (
              <>
                <div className="destination-map-card__media">
                  <SmartImage
                    src={selectedHotel.image}
                    fallbackSrc={selectedHotel.fallbackImage}
                    alt={`${selectedHotel.name} — ${selectedHotel.city}`}
                    fallbackLabel={selectedHotel.name}
                    eager
                  />
                  <span className="destination-map-card__price-pill">
                    {formatPrice(selectedHotel.pricePerNight)} / gece
                  </span>
                </div>

                <div>
                  <span className="destination-map-card__city">
                    <MapPin size={13} />
                    <span>
                      {selectedHotel.district} · {selectedHotel.city},{' '}
                      {selectedHotel.country}
                    </span>
                  </span>
                  <h3 className="destination-map-card__title">
                    {selectedHotel.name}
                  </h3>
                </div>

                <p className="destination-map-card__desc">
                  {selectedHotel.shortDescription}
                </p>

                {selectedHotel.coordinates?.precision === 'city-approximate' && (
                  <div className="destination-map-card__approx">
                    <p>
                      <Info size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Şehir düzeyinde yaklaşık konum gösterilmektedir.
                    </p>
                    {hotels.filter(
                      (h) =>
                        h.city === selectedHotel.city &&
                        h.coordinates?.precision === 'city-approximate'
                    ).length > 1 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.45rem' }}>
                        {hotels
                          .filter(
                            (h) =>
                              h.city === selectedHotel.city &&
                              h.coordinates?.precision === 'city-approximate'
                          )
                          .map((approxHotel) => (
                            <button
                              key={approxHotel.id}
                              type="button"
                              onClick={() => setSelectedHotelId(approxHotel.id)}
                              style={{
                                padding: '0.22rem 0.55rem',
                                borderRadius: '999px',
                                fontSize: '0.73rem',
                                fontWeight: 600,
                                border: '1px solid var(--color-primary)',
                                backgroundColor:
                                  approxHotel.id === selectedHotel.id
                                    ? 'var(--color-primary)'
                                    : 'var(--color-surface)',
                                color:
                                  approxHotel.id === selectedHotel.id
                                    ? 'var(--color-white)'
                                    : 'var(--color-primary)',
                              }}
                            >
                              {approxHotel.name}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="destination-map-card__actions">
                  <Link
                    to={detailUrl}
                    className="btn btn--primary btn--sm btn--full"
                  >
                    <span>Otel Detaylarını Gör</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </>
            ) : (
              <div className="destination-map-empty">
                <MapPin size={26} />
                <p>Filtre kriterlerine uygun otel bulunamadı.</p>
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
