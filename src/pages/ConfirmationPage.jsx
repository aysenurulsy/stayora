import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  Printer,
  Calendar,
  MapPin,
  BedDouble,
  Users,
  Mail,
  Phone,
  User,
  CalendarPlus,
  Info,
} from 'lucide-react';
import { useReservation } from '../context/ReservationContext';
import SmartImage from '../components/SmartImage';
import { formatPrice } from '../components/HotelCard';
import './ConfirmationPage.css';

function formatTurkishDate(isoDate) {
  if (!isoDate) return '-';
  const d = new Date(`${isoDate}T00:00:00`);
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export default function ConfirmationPage() {
  const { lastReservation } = useReservation();
  const [copied, setCopied] = useState(false);

  if (!lastReservation) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state__icon">
              <CalendarPlus size={28} />
            </div>
            <h1 className="empty-state__title">Henüz aktif bir rezervasyon talebiniz yok</h1>
            <p className="empty-state__text">
              Rezervasyon özetini görüntülemek için önce bir otel ve oda seçerek
              rezervasyon formunu tamamlayın.
            </p>
            <div className="confirmation-empty-actions">
              <Link to="/reservation" className="btn btn--primary">
                Rezervasyon Oluştur
              </Link>
              <Link to="/hotels" className="btn btn--outline">
                Otelleri İncele
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(lastReservation.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section confirmation-page">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-card__banner">
            <span className="confirmation-card__check">
              <CheckCircle2 size={34} />
            </span>
            <span className="confirmation-card__eyebrow">Rezervasyon Özeti</span>
            <h1 className="confirmation-card__title">
              Rezervasyon talebiniz alındı
            </h1>
            <p className="confirmation-card__sub">
              Sayın {lastReservation.guestInfo.firstName}{' '}
              {lastReservation.guestInfo.lastName}, seçiminize ait ön rezervasyon
              özeti aşağıda yer almaktadır.
            </p>

            <div className="confirmation-code-box">
              <span>Talep Kodu</span>
              <strong>{lastReservation.code}</strong>
              <button
                type="button"
                className="confirmation-copy-btn"
                onClick={handleCopyCode}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
              </button>
            </div>
          </div>

          <div className="confirmation-card__body">
            <div className="confirmation-hotel">
              <div className="confirmation-hotel__img">
                <SmartImage
                  src={lastReservation.hotel.image}
                  alt={lastReservation.hotel.name}
                  fallbackLabel={lastReservation.hotel.name}
                />
              </div>
              <div className="confirmation-hotel__info">
                <span className="confirmation-hotel__loc">
                  <MapPin size={14} />
                  {lastReservation.hotel.district} · {lastReservation.hotel.city},{' '}
                  {lastReservation.hotel.country}
                </span>
                <h2>{lastReservation.hotel.name}</h2>
                <p>
                  <BedDouble size={15} />
                  <span>
                    {lastReservation.room.name} ({lastReservation.room.size})
                  </span>
                </p>
              </div>
            </div>

            <div className="confirmation-details-grid">
              <div className="confirmation-box">
                <h3>Konaklama Detayları</h3>
                <ul>
                  <li>
                    <span>
                      <Calendar size={15} /> Giriş Tarihi
                    </span>
                    <strong>{formatTurkishDate(lastReservation.checkIn)}</strong>
                  </li>
                  <li>
                    <span>
                      <Calendar size={15} /> Çıkış Tarihi
                    </span>
                    <strong>{formatTurkishDate(lastReservation.checkOut)}</strong>
                  </li>
                  <li>
                    <span>
                      <BedDouble size={15} /> Konaklama Süresi
                    </span>
                    <strong>{lastReservation.nights} Gece</strong>
                  </li>
                  <li>
                    <span>
                      <Users size={15} /> Misafir Sayısı
                    </span>
                    <strong>{lastReservation.guests} Kişi</strong>
                  </li>
                </ul>
              </div>

              <div className="confirmation-box">
                <h3>Misafir İletişim Bilgileri</h3>
                <ul>
                  <li>
                    <span>
                      <User size={15} /> Ad Soyad
                    </span>
                    <strong>
                      {lastReservation.guestInfo.firstName}{' '}
                      {lastReservation.guestInfo.lastName}
                    </strong>
                  </li>
                  <li>
                    <span>
                      <Mail size={15} /> E-posta
                    </span>
                    <strong>{lastReservation.guestInfo.email}</strong>
                  </li>
                  <li>
                    <span>
                      <Phone size={15} /> Telefon
                    </span>
                    <strong>{lastReservation.guestInfo.phone}</strong>
                  </li>
                  {lastReservation.guestInfo.notes && (
                    <li>
                      <span>Özel Not</span>
                      <strong>{lastReservation.guestInfo.notes}</strong>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <div className="confirmation-price-box">
              <div>
                <span>
                  {lastReservation.room.name} ({formatPrice(lastReservation.room.pricePerNight)} ×{' '}
                  {lastReservation.nights} gece)
                </span>
                <strong>{formatPrice(lastReservation.pricing.roomSubtotal)}</strong>
              </div>
              <div>
                <span>Hizmet Bedeli &amp; Vergiler (%5)</span>
                <strong>{formatPrice(lastReservation.pricing.serviceFee)}</strong>
              </div>
              <div className="confirmation-price-box__total">
                <span>Tahmini Toplam Tutar</span>
                <strong>{formatPrice(lastReservation.pricing.totalPrice)}</strong>
              </div>
            </div>

            <p className="confirmation-subtle-note" role="note">
              <Info size={15} aria-hidden="true" />
              <span>
                Bu özet yerel olarak oluşturulan bir ön rezervasyon kaydıdır; çevrimiçi
                tahsilat yapılmamıştır ve tesis tarafından kesin onay gerektirir.
              </span>
            </p>

            <div className="confirmation-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => window.print()}
              >
                <Printer size={16} />
                <span>Özeti Yazdır</span>
              </button>
              <Link to="/hotels" className="btn btn--outline">
                Başka Otelleri Keşfet
              </Link>
              <Link to="/" className="btn btn--primary">
                Ana Sayfaya Dön
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
