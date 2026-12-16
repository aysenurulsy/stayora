import { Link } from 'react-router-dom';
import {
  Compass,
  Sparkles,
  ShieldCheck,
  Smartphone,
  Layers,
  ArrowRight,
  Globe2,
} from 'lucide-react';
import SmartImage from '../components/SmartImage';
import { HERO_IMAGES } from '../data/hotelImages';
import './AboutPage.css';

const VALUES = [
  {
    icon: Sparkles,
    title: 'Sade ve Premium Arayüz',
    text: 'Karmaşık listeler yerine ferah boşluklar, zarif tipografi uyumu ve dingin renk paletiyle odaklı bir keşif deneyimi.',
  },
  {
    icon: Layers,
    title: '50 Seçkin Otel, 8 Şehir',
    text: 'İstanbul, Antalya, Kapadokya, Bodrum, Roma, Paris, Dubai ve Barcelona’daki 50 özel otel tek bir seçkin koleksiyonda sunulur.',
  },
  {
    icon: Smartphone,
    title: 'Her Cihazda Akıcı Deneyim',
    text: 'Masaüstü deneyimine öncelik verilerek kurgulanan arayüz, tablet ve mobil ekranlarda da aynı konforla çalışır.',
  },
  {
    icon: ShieldCheck,
    title: 'Şeffaf Planlama',
    text: 'Oda karşılaştırması, favori listesi ve anlık fiyat kırılımıyla konaklamanızı net ve güvenilir adımlarla planlamanızı sağlar.',
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">
            <Compass size={14} />
            <span>Stayora Hikayesi</span>
          </span>
          <h1 className="page-hero__title">Hakkımızda</h1>
          <p className="page-hero__subtitle">
            Stayora, dünyanın gözde şehirlerindeki seçkin otelleri yalın, zarif ve
            kullanıcı dostu bir platformda buluşturan modern bir konaklama keşif
            deneyimidir.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-intro">
            <div className="about-intro__media">
              <SmartImage
                src={HERO_IMAGES[1]}
                fallbackSrc={HERO_IMAGES[0]}
                alt="Stayora seçkin otel mimarisi"
                fallbackLabel="Stayora Tasarım Anlayışı"
              />
            </div>

            <div className="about-intro__body">
              <span className="section-eyebrow">Tasarım Felsefemiz</span>
              <h2 className="section-title">
                Güven veren, <span className="accent">dingin</span> ve işlevsel bir
                seyahat platformu
              </h2>
              <p>
                Stayora; modern konaklama arayışını karmaşadan uzaklaştırmak için
                kurgulandı. Koyu zümrüt yeşili, kum beji ve kırık beyaz renk paletiyle
                sıcak, rafine ve zamansız bir atmosfer sunar.
              </p>
              <p>
                Gelişmiş şehir ve fiyat filtreleme araçları, her otele özel 3 farklı
                oda kategorisi, kalıcı favori listesi ve hızlı ön rezervasyon adımıyla
                seyahatinizi zahmetsizce planlamanıza yardımcı olur.
              </p>

              <div className="about-metrics">
                <div>
                  <strong>50</strong>
                  <span>Seçkin Otel</span>
                </div>
                <div>
                  <strong>8</strong>
                  <span>Popüler Şehir</span>
                </div>
                <div>
                  <strong>150</strong>
                  <span>Oda Alternatifi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Temel İlkeler</span>
            <h2 className="section-title">
              Stayora’yı öne çıkaran <span className="accent">özellikler</span>
            </h2>
          </div>

          <div className="values-grid">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article key={val.title} className="value-card">
                  <span className="value-card__icon">
                    <Icon size={22} />
                  </span>
                  <h3>{val.title}</h3>
                  <p>{val.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-demo-panel">
            <div className="about-demo-panel__head">
              <Globe2 size={24} />
              <div>
                <h2>Yeni Rotanızı Keşfetmeye Hazır mısınız?</h2>
                <p>
                  8 destinasyondaki 50 seçkin oteli inceleyin, favorilerinizi kaydedin
                  ve konaklamanızı kolayca planlayın.
                </p>
              </div>
            </div>

            <div className="about-demo-panel__cta">
              <Link to="/hotels" className="btn btn--primary">
                <span>50 Oteli Keşfet</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--outline">
                İletişime Geç
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
