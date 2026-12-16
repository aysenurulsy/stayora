import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, ExternalLink, Compass, Info, Landmark } from 'lucide-react';

export default function HotelLocationMap({ hotel }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [tileError, setTileError] = useState(false);

  const coords = hotel.coordinates;
  const isVerified = coords?.precision === 'verified';
  const lat = coords?.lat;
  const lng = coords?.lng;
  const defaultZoom = isVerified ? 15 : 12;

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || typeof lat !== 'number' || typeof lng !== 'number') return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    setTileError(false);

    const map = L.map(container, {
      center: [lat, lng],
      zoom: defaultZoom,
      minZoom: 4,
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

    const icon = L.divIcon({
      className: 'stayora-hotel-pin-wrapper',
      html: `<div class="stayora-hotel-pin is-selected" aria-label="${hotel.name}">
        <span class="stayora-hotel-pin__inner"></span>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    const marker = L.marker([lat, lng], { icon }).addTo(map);
    marker.bindTooltip(
      isVerified ? hotel.name : `${hotel.city} (Şehir merkezi)`,
      {
        direction: 'top',
        offset: [0, -40],
      }
    );

    mapInstanceRef.current = map;

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [hotel.id, hotel.name, hotel.city, lat, lng, isVerified, defaultZoom]);

  if (typeof lat !== 'number' || typeof lng !== 'number') {
    return null;
  }

  const osmUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${defaultZoom}/${lat}/${lng}`;

  return (
    <section className="hotel-location-card" id="konum" aria-label="Otel konumu">
      <div className="hotel-location-head">
        <div>
          <h2 className="detail-card__title" style={{ marginBottom: '0.35rem' }}>
            Konum
          </h2>
          <p className="hotel-location-head__sub">
            <MapPin size={15} />
            <span>
              {hotel.district} · {hotel.city}, {hotel.country}
            </span>
          </p>
        </div>

        <a
          href={osmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline btn--sm"
        >
          <span>Haritayı Yeni Sekmede Aç</span>
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="hotel-location-map-wrap">
        <div
          ref={mapContainerRef}
          className="stayora-map-canvas"
          aria-label={`${hotel.name} konum haritası`}
        />
        {tileError && (
          <div className="map-fallback" role="status">
            <span className="map-fallback__icon">
              <Compass size={24} />
            </span>
            <h3>Harita şu an yüklenemedi</h3>
            <p>
              {hotel.district}, {hotel.city}, {hotel.country} ({lat.toFixed(4)},{' '}
              {lng.toFixed(4)})
            </p>
            <a
              href={osmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <span>OpenStreetMap’te Görüntüle</span>
              <ExternalLink size={14} />
            </a>
          </div>
        )}
      </div>

      {!isVerified && (
        <div className="hotel-location-precision" role="note">
          <Info size={16} />
          <span>
            Şehir düzeyinde yaklaşık konum: Bu tesis için kesin bina koordinatı
            doğrulanmadığından {hotel.city} şehir merkezi işaretlenmiştir.
          </span>
        </div>
      )}

      {isVerified && Array.isArray(coords.nearby) && coords.nearby.length > 0 && (
        <div className="hotel-location-nearby">
          <h3>Yakındaki Önemli Noktalar</h3>
          <div className="hotel-location-nearby__list">
            {coords.nearby.map((place) => (
              <span key={place} className="hotel-location-nearby__pill">
                <Landmark size={13} />
                <span>{place}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
