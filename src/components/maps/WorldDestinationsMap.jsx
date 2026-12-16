import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import {
  Globe2,
  MapPin,
  Building2,
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Compass,
} from 'lucide-react';
import { CITIES, HOTELS } from '../../data/hotels';
import { CITY_COORDINATES } from '../../data/hotelCoordinates';

export default function WorldDestinationsMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  const [selectedCity, setSelectedCity] = useState('İstanbul');
  const [tileError, setTileError] = useState(false);

  const cityObj = CITIES.find((c) => c.name === selectedCity) || CITIES[0];
  const cityHotels = HOTELS.filter((h) => h.city === cityObj.name);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [37.5, 25.0],
      zoom: 4,
      minZoom: 2,
      maxZoom: 12,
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
      if (failedTiles >= 4) {
        setTileError(true);
      }
    });

    tileLayer.on('tileload', () => {
      setTileError(false);
    });

    tileLayer.addTo(map);

    const boundsPoints = [];

    CITIES.forEach((city) => {
      const coord = CITY_COORDINATES[city.name];
      if (!coord) return;
      boundsPoints.push([coord.lat, coord.lng]);

      const icon = L.divIcon({
        className: 'stayora-city-pin-wrapper',
        html: `<button type="button" class="stayora-city-pin ${
          city.name === 'İstanbul' ? 'is-active' : ''
        }" aria-label="${city.name} (${city.count} otel)">
          <span class="stayora-city-pin__dot"></span>
          <span>${city.name}</span>
          <span class="stayora-city-pin__count">${city.count}</span>
        </button>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([coord.lat, coord.lng], { icon }).addTo(map);
      marker.on('click', () => {
        setSelectedCity(city.name);
        map.flyTo([coord.lat, coord.lng], 6, { duration: 0.7 });
      });

      markersRef.current[city.name] = marker;
    });

    if (boundsPoints.length > 0) {
      map.fitBounds(boundsPoints, { padding: [46, 46], maxZoom: 5 });
    }

    mapInstanceRef.current = map;

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Update active marker styling whenever selectedCity changes
  useEffect(() => {
    CITIES.forEach((city) => {
      const marker = markersRef.current[city.name];
      if (!marker) return;
      const isActive = city.name === selectedCity;
      marker.setIcon(
        L.divIcon({
          className: 'stayora-city-pin-wrapper',
          html: `<button type="button" class="stayora-city-pin ${
            isActive ? 'is-active' : ''
          }" aria-label="${city.name} (${city.count} otel)">
            <span class="stayora-city-pin__dot"></span>
            <span>${city.name}</span>
            <span class="stayora-city-pin__count">${city.count}</span>
          </button>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        })
      );
      marker.setZIndexOffset(isActive ? 500 : 100);
    });
  }, [selectedCity]);

  const handleShortcutClick = (cityName) => {
    setSelectedCity(cityName);
    const map = mapInstanceRef.current;
    const coord = CITY_COORDINATES[cityName];
    if (map && coord) {
      map.flyTo([coord.lat, coord.lng], 6, { duration: 0.7 });
    }
  };

  const handleResetView = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const pts = CITIES.map((c) => CITY_COORDINATES[c.name])
      .filter(Boolean)
      .map((c) => [c.lat, c.lng]);
    if (pts.length > 0) {
      map.fitBounds(pts, { padding: [46, 46], maxZoom: 5 });
    }
  };

  return (
    <section className="section world-map-section" id="dunyayi-kesfedin">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Globe2 size={14} />
            <span>Etkileşimli Destinasyon Haritası</span>
          </span>
          <h2 className="section-title">
            Dünyayı <span className="accent">Keşfedin</span>
          </h2>
          <p className="section-subtitle">
            Stayora ile dünyanın farklı noktalarındaki özel konaklama seçeneklerini
            keşfedin.
          </p>
        </div>

        {/* City Quick Jump Pills */}
        <div
          className="world-map-shortcuts"
          role="tablist"
          aria-label="Haritada destinasyon seçin"
        >
          {CITIES.map((city) => (
            <button
              key={city.name}
              type="button"
              role="tab"
              aria-selected={selectedCity === city.name}
              className={`world-map-shortcut ${
                selectedCity === city.name ? 'is-active' : ''
              }`}
              onClick={() => handleShortcutClick(city.name)}
            >
              <span>{city.name}</span>
              <small>{city.count}</small>
            </button>
          ))}
          <button
            type="button"
            className="world-map-shortcut"
            onClick={handleResetView}
            title="Tüm destinasyonları göster"
          >
            <RotateCcw size={13} />
            <span>Tüm Harita</span>
          </button>
        </div>

        <div className="world-map-layout">
          {/* Interactive World Map */}
          <div className="stayora-map-shell world-map-stage">
            <div
              ref={mapContainerRef}
              className="stayora-map-canvas"
              aria-label="Stayora dünya destinasyonları haritası"
            />
            {tileError && (
              <div className="map-fallback" role="status">
                <span className="map-fallback__icon">
                  <Compass size={26} />
                </span>
                <h3>Harita katmanı şu an yüklenemedi</h3>
                <p>
                  Ağ bağlantınız kısıtlı olabilir. Yukarıdaki şehir butonlarından veya
                  yandaki destinasyon panelinden tüm 8 şehirdeki otelleri keşfetmeye
                  devam edebilirsiniz.
                </p>
              </div>
            )}
          </div>

          {/* Selected Destination Details Panel */}
          <aside
            className="world-map-panel"
            aria-label={`${cityObj.name} otel listesi`}
            aria-live="polite"
          >
            <div className="world-map-panel__top">
              <div>
                <span className="world-map-panel__eyebrow">
                  <MapPin size={12} />
                  <span>{cityObj.country}</span>
                </span>
                <h3 className="world-map-panel__title">{cityObj.name}</h3>
              </div>
              <span className="world-map-panel__count">
                <Building2 size={14} />
                <span>{cityObj.count} Otel</span>
              </span>
            </div>

            <p className="world-map-panel__tagline">{cityObj.tagline}</p>

            <div className="world-map-panel__list">
              {cityHotels.map((hotel) => (
                <Link
                  key={hotel.id}
                  to={`/hotels/${hotel.id}`}
                  className="world-map-panel__hotel"
                >
                  <span>{hotel.name}</span>
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>

            <div className="world-map-panel__footer">
              <Link
                to={`/hotels?city=${encodeURIComponent(cityObj.name)}`}
                className="btn btn--primary btn--full"
              >
                <span>Otelleri Keşfet</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
