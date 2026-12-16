import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import './ContactPage.css';

const FAQS = [
  {
    q: 'Rezervasyon talebi oluşturduğumda hemen ödeme alınıyor mu?',
    a: 'Hayır. Stayora üzerinden oluşturulan kayıtlar ön rezervasyon talebi niteliğindedir; bu aşamada kredi kartı bilgisi istenmez ve çevrimiçi tahsilat yapılmaz.',
  },
  {
    q: 'Favori otellerim sayfayı yenileyince kaybolur mu?',
    a: 'Hayır. Favori seçimleriniz tarayıcınızda otomatik olarak saklanır; sayfayı yenileseniz veya tekrar ziyaret etseniz bile listeniz korunur.',
  },
  {
    q: 'Otel detay sayfasında oda seçeneklerini nasıl karşılaştırabilirim?',
    a: 'Her otelin detay sayfasında Standart, Deluxe ve Suit oda seçenekleri bulunur. Bir oda tipini seçtiğinizde ilgili fotoğraf, kapasite, genişlik ve gecelik fiyat anında güncellenir.',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Genel Bilgi');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'Lütfen adınızı ve soyadınızı girin.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Lütfen geçerli bir e-posta adresi girin.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Lütfen en az 10 karakterlik bir mesaj yazın.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">
            <Mail size={14} />
            <span>Bize Ulaşın</span>
          </span>
          <h1 className="page-hero__title">İletişim</h1>
          <p className="page-hero__subtitle">
            Konaklama seçenekleri, rezervasyon talepleri veya önerileriniz için
            iletişim formumuzu kullanarak bize ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-info-card">
                <span className="contact-info-card__icon">
                  <Mail size={20} />
                </span>
                <div>
                  <h3>E-posta</h3>
                  <p>iletisim@stayora.com</p>
                </div>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-card__icon">
                  <Phone size={20} />
                </span>
                <div>
                  <h3>Telefon</h3>
                  <p>+90 (212) 000 00 00</p>
                </div>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-card__icon">
                  <MapPin size={20} />
                </span>
                <div>
                  <h3>Konum</h3>
                  <p>Beşiktaş, İstanbul · Türkiye</p>
                </div>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-card__icon">
                  <Clock size={20} />
                </span>
                <div>
                  <h3>Destek Saatleri</h3>
                  <p>Hafta içi 09:00 – 18:00</p>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <h2>Mesaj Gönderin</h2>
              <p className="contact-form-card__sub">
                Aşağıdaki formu doldurarak konaklama ve rezervasyon süreçleriyle
                ilgili tüm sorularınızı iletebilirsiniz.
              </p>

              {submitted ? (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={32} />
                  <h3>Mesajınız alındı</h3>
                  <p>
                    Geri bildiriminiz için teşekkür ederiz. Bu iletişim ekranı yerel
                    önizleme modunda çalıştığından harici bir sunucuya veri
                    gönderilmemiştir.
                  </p>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Yeni Mesaj Yaz
                  </button>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="İletişim formu"
                >
                  <div className="form-row-2">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">
                        Ad Soyad *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`form-input ${
                          errors.name ? 'form-input--error' : ''
                        }`}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Adınız Soyadınız"
                      />
                      {errors.name && (
                        <span className="form-error">{errors.name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        E-posta *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`form-input ${
                          errors.email ? 'form-input--error' : ''
                        }`}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="ad.soyad@eposta.com"
                      />
                      {errors.email && (
                        <span className="form-error">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">
                      Konu
                    </label>
                    <select
                      id="contact-subject"
                      className="form-select"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    >
                      <option value="Genel Bilgi">Genel Bilgi</option>
                      <option value="Rezervasyon Hakkında">
                        Rezervasyon Hakkında
                      </option>
                      <option value="Öneri ve Geri Bildirim">
                        Öneri ve Geri Bildirim
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Mesajınız *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      className={`form-textarea ${
                        errors.message ? 'form-textarea--error' : ''
                      }`}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Mesajınızı buraya yazabilirsiniz..."
                    />
                    {errors.message && (
                      <span className="form-error">{errors.message}</span>
                    )}
                  </div>

                  <button type="submit" className="btn btn--primary btn--lg">
                    <Send size={16} />
                    <span>Mesajı Gönder</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="faq-section">
            <div className="section-header">
              <span className="section-eyebrow">Sıkça Sorulanlar</span>
              <h2 className="section-title">
                Merak <span className="accent">edilenler</span>
              </h2>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-item__trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={18} />
                    </button>
                    {isOpen && <p className="faq-item__answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
