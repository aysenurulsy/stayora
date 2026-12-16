import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  CalendarCheck,
  ShieldCheck,
  MapPin,
  Users,
  BedDouble,
  Moon,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { HOTELS, CITIES, getHotelById } from '../data/hotels';
import { useReservation } from '../context/ReservationContext';
import SmartImage from '../components/SmartImage';
import { formatPrice } from '../components/HotelCard';
import './ReservationPage.css';

function getOffsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function calcNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function ReservationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { saveReservation } = useReservation();

  const initialHotelId = getHotelById(searchParams.get('hotel'))
    ? searchParams.get('hotel')
    : HOTELS[0].id;
  const initialRoomId = ['standart', 'deluxe', 'suit'].includes(
    searchParams.get('room')
  )
    ? searchParams.get('room')
    : 'standart';

  const [hotelId, setHotelId] = useState(initialHotelId);
  const [roomId, setRoomId] = useState(initialRoomId);
  const [checkIn, setCheckIn] = useState(
    searchParams.get('checkIn') || getOffsetDate(3)
  );
  const [checkOut, setCheckOut] = useState(
    searchParams.get('checkOut') || getOffsetDate(6)
  );
  const [guests, setGuests] = useState(() => {
    const g = Number(searchParams.get('guests'));
    return g >= 1 && g <= 4 ? g : 2;
  });

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  const selectedHotel = useMemo(
    () => getHotelById(hotelId) || HOTELS[0],
    [hotelId]
  );

  const selectedRoom = useMemo(
    () =>
      selectedHotel.rooms.find((r) => r.id === roomId) ||
      selectedHotel.rooms[0],
    [selectedHotel, roomId]
  );

  const nights = calcNights(checkIn, checkOut);
  const roomSubtotal = selectedRoom.pricePerNight * Math.max(nights, 0);
  const serviceFee = Math.round(roomSubtotal * 0.05);
  const totalPrice = roomSubtotal + serviceFee;

  const today = getOffsetDate(0);

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleRoomChange = (nextRoomId) => {
    setRoomId(nextRoomId);
    const nextRoom = selectedHotel.rooms.find((r) => r.id === nextRoomId);
    if (nextRoom && guests > nextRoom.capacity) {
      setGuests(nextRoom.capacity);
    }
    clearError('guests');
  };

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    clearError('checkIn');
    clearError('checkOut');
    if (checkOut && val >= checkOut) {
      const next = new Date(val);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!checkIn) {
      nextErrors.checkIn = 'Lütfen giriş tarihi seçin.';
    } else if (checkIn < today) {
      nextErrors.checkIn = 'Giriş tarihi bugünden önce olamaz.';
    }

    if (!checkOut) {
      nextErrors.checkOut = 'Lütfen çıkış tarihi seçin.';
    } else if (nights <= 0) {
      nextErrors.checkOut = 'Çıkış tarihi giriş tarihinden en az 1 gün sonra olmalıdır.';
    }

    if (guests < 1 || guests > selectedRoom.capacity) {
      nextErrors.guests = `${selectedRoom.name} için en fazla ${selectedRoom.capacity} kişi seçebilirsiniz.`;
    }

    if (firstName.trim().length < 2) {
      nextErrors.firstName = 'Lütfen geçerli bir ad girin (en az 2 karakter).';
    }

    if (lastName.trim().length < 2) {
      nextErrors.lastName = 'Lütfen geçerli bir soyad girin (en az 2 karakter).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Lütfen geçerli bir e-posta adresi girin.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Lütfen geçerli bir telefon numarası girin (en az 10 rakam).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `STY-${new Date().getFullYear()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    const reservation = {
      code,
      createdAt: new Date().toISOString(),
      hotel: {
        id: selectedHotel.id,
        name: selectedHotel.name,
        city: selectedHotel.city,
        country: selectedHotel.country,
        district: selectedHotel.district,
        image: selectedHotel.image,
      },
      room: {
        id: selectedRoom.id,
        name: selectedRoom.name,
        size: selectedRoom.size,
        capacity: selectedRoom.capacity,
        pricePerNight: selectedRoom.pricePerNight,
        image: selectedRoom.image,
      },
      checkIn,
      checkOut,
      nights,
      guests,
      guestInfo: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        notes: notes.trim(),
      },
      pricing: {
        roomSubtotal,
        serviceFee,
        totalPrice,
      },
    };

    saveReservation(reservation);
    navigate('/confirmation');
  };

  return (
    <div className="reservation-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">
            <CalendarCheck size={14} />
            <span>Rezervasyon</span>
          </span>
          <h1 className="page-hero__title">Konaklamanızı Planlayın</h1>
          <p className="page-hero__subtitle">
            Otel, oda tipi, tarih ve misafir bilgilerinizi seçerek toplam konaklama
            tutarını görüntüleyin ve rezervasyon talebinizi oluşturun.
          </p>
        </div>
      </section>

      <section className="section reservation-section">
        <div className="container">
          <div className="reservation-grid">
            <form
              className="reservation-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Rezervasyon formu"
            >
              {/* Step 1: Hotel & Room */}
              <div className="res-card">
                <div className="res-card__head">
                  <span className="res-step">1</span>
                  <div>
                    <h2>Otel ve Oda Seçimi</h2>
                    <p>50 otel ve her otel için 3 oda kategorisi arasından seçim yapın.</p>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="res-hotel" className="form-label">
                    Otel Seçiniz
                  </label>
                  <select
                    id="res-hotel"
                    className="form-select"
                    value={hotelId}
                    onChange={(e) => setHotelId(e.target.value)}
                  >
                    {CITIES.map((cityGroup) => (
                      <optgroup
                        key={cityGroup.name}
                        label={`${cityGroup.name}, ${cityGroup.country}`}
                      >
                        {HOTELS.filter((h) => h.city === cityGroup.name).map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.name} — {formatPrice(h.pricePerNight)} / gece
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div className="room-picker">
                  <span className="form-label">Oda Tipi</span>
                  <div className="room-picker__grid">
                    {selectedHotel.rooms.map((room) => (
                      <label
                        key={room.id}
                        className={`room-option ${
                          roomId === room.id ? 'is-selected' : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="roomType"
                          value={room.id}
                          checked={roomId === room.id}
                          onChange={() => handleRoomChange(room.id)}
                        />
                        <div className="room-option__top">
                          <strong>{room.name}</strong>
                          <span>{formatPrice(room.pricePerNight)}</span>
                        </div>
                        <small>
                          {room.size} · En fazla {room.capacity} kişi
                        </small>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 2: Dates & Guests */}
              <div className="res-card">
                <div className="res-card__head">
                  <span className="res-step">2</span>
                  <div>
                    <h2>Tarih ve Kişi Sayısı</h2>
                    <p>Giriş-çıkış tarihlerinize göre gece sayısı otomatik hesaplanır.</p>
                  </div>
                </div>

                <div className="form-row-3">
                  <div className="form-group">
                    <label htmlFor="res-checkin" className="form-label">
                      Giriş Tarihi
                    </label>
                    <input
                      id="res-checkin"
                      type="date"
                      min={today}
                      className={`form-input ${
                        errors.checkIn ? 'form-input--error' : ''
                      }`}
                      value={checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                    />
                    {errors.checkIn && (
                      <span className="form-error">{errors.checkIn}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="res-checkout" className="form-label">
                      Çıkış Tarihi
                    </label>
                    <input
                      id="res-checkout"
                      type="date"
                      min={checkIn || today}
                      className={`form-input ${
                        errors.checkOut ? 'form-input--error' : ''
                      }`}
                      value={checkOut}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        clearError('checkOut');
                      }}
                    />
                    {errors.checkOut && (
                      <span className="form-error">{errors.checkOut}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="res-guests" className="form-label">
                      Kişi Sayısı
                    </label>
                    <select
                      id="res-guests"
                      className={`form-select ${
                        errors.guests ? 'form-select--error' : ''
                      }`}
                      value={guests}
                      onChange={(e) => {
                        setGuests(Number(e.target.value));
                        clearError('guests');
                      }}
                    >
                      {Array.from(
                        { length: selectedRoom.capacity },
                        (_, idx) => idx + 1
                      ).map((num) => (
                        <option key={num} value={num}>
                          {num} Misafir
                        </option>
                      ))}
                    </select>
                    <span className="form-hint">
                      {selectedRoom.name} kapasitesi: maks. {selectedRoom.capacity} kişi
                    </span>
                    {errors.guests && (
                      <span className="form-error">{errors.guests}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 3: Guest Details */}
              <div className="res-card">
                <div className="res-card__head">
                  <span className="res-step">3</span>
                  <div>
                    <h2>Misafir Bilgileri</h2>
                    <p>Rezervasyon özetinde yer alacak iletişim bilgilerini girin.</p>
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="res-first-name" className="form-label">
                      Ad *
                    </label>
                    <input
                      id="res-first-name"
                      type="text"
                      autoComplete="given-name"
                      className={`form-input ${
                        errors.firstName ? 'form-input--error' : ''
                      }`}
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        clearError('firstName');
                      }}
                      placeholder="Adınız"
                    />
                    {errors.firstName && (
                      <span className="form-error">{errors.firstName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="res-last-name" className="form-label">
                      Soyad *
                    </label>
                    <input
                      id="res-last-name"
                      type="text"
                      autoComplete="family-name"
                      className={`form-input ${
                        errors.lastName ? 'form-input--error' : ''
                      }`}
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        clearError('lastName');
                      }}
                      placeholder="Soyadınız"
                    />
                    {errors.lastName && (
                      <span className="form-error">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="res-email" className="form-label">
                      E-posta *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      autoComplete="email"
                      className={`form-input ${
                        errors.email ? 'form-input--error' : ''
                      }`}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError('email');
                      }}
                      placeholder="ad.soyad@eposta.com"
                    />
                    {errors.email && (
                      <span className="form-error">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="res-phone" className="form-label">
                      Telefon *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      className={`form-input ${
                        errors.phone ? 'form-input--error' : ''
                      }`}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearError('phone');
                      }}
                      placeholder="05XX XXX XX XX"
                    />
                    {errors.phone && (
                      <span className="form-error">{errors.phone}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="res-notes" className="form-label">
                    Özel Notlar (İsteğe bağlı)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    className="form-textarea"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Erken giriş talebi, yüksek kat tercihi vb."
                  />
                </div>

                {Object.keys(errors).length > 0 && (
                  <div className="form-alert" role="alert">
                    <AlertCircle size={17} />
                    <span>
                      Lütfen formda işaretli eksik veya hatalı alanları kontrol edin.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn--primary btn--lg btn--full"
                >
                  <span>Rezervasyon Talebini Oluştur</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>

            {/* Right Live Summary */}
            <aside className="res-summary" aria-label="Rezervasyon fiyat özeti">
              <div className="res-summary__card">
                <div className="res-summary__media">
                  <SmartImage
                    src={selectedRoom.image}
                    fallbackSrc={selectedHotel.image}
                    alt={`${selectedHotel.name} — ${selectedRoom.name}`}
                    fallbackLabel={selectedHotel.name}
                  />
                  <span className="res-summary__badge">{selectedRoom.name}</span>
                </div>

                <div className="res-summary__body">
                  <Link
                    to={`/hotels/${selectedHotel.id}`}
                    className="res-summary__hotel"
                  >
                    {selectedHotel.name}
                  </Link>
                  <p className="res-summary__loc">
                    <MapPin size={14} />
                    <span>
                      {selectedHotel.district} · {selectedHotel.city},{' '}
                      {selectedHotel.country}
                    </span>
                  </p>

                  <div className="res-summary__meta">
                    <div>
                      <BedDouble size={15} />
                      <span>
                        {selectedRoom.name} ({selectedRoom.size})
                      </span>
                    </div>
                    <div>
                      <Moon size={15} />
                      <span>
                        {nights > 0 ? `${nights} Gece` : 'Geçerli tarih seçiniz'}
                      </span>
                    </div>
                    <div>
                      <Users size={15} />
                      <span>{guests} Misafir</span>
                    </div>
                  </div>

                  <div className="res-summary__breakdown">
                    <div className="res-summary__row">
                      <span>
                        {formatPrice(selectedRoom.pricePerNight)} × {nights} gece
                      </span>
                      <strong>{formatPrice(roomSubtotal)}</strong>
                    </div>
                    <div className="res-summary__row">
                      <span>Hizmet Bedeli &amp; Vergiler (%5)</span>
                      <strong>{formatPrice(serviceFee)}</strong>
                    </div>
                    <div className="res-summary__total">
                      <span>Tahmini Toplam Tutar</span>
                      <strong>{formatPrice(totalPrice)}</strong>
                    </div>
                  </div>

                  <div className="res-summary__trust">
                    <ShieldCheck size={16} />
                    <span>
                      Bu adımda yalnızca ön rezervasyon talebi oluşturulur; kart
                      bilgisi istenmez ve çevrimiçi tahsilat yapılmaz.
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
