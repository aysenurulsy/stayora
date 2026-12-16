import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { ReservationProvider } from './context/ReservationContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import HotelsPage from './pages/HotelsPage';
import HotelDetailPage from './pages/HotelDetailPage';
import ReservationPage from './pages/ReservationPage';
import ConfirmationPage from './pages/ConfirmationPage';
import FavoritesPage from './pages/FavoritesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <h1 className="empty-state__title">Sayfa Bulunamadı (404)</h1>
          <p className="empty-state__text">
            Aradığınız sayfa mevcut değil. Ana sayfaya veya otel kataloğuna
            dönebilirsiniz.
          </p>
          <Link to="/" className="btn btn--primary">
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <ReservationProvider>
          <ScrollToTop />
          <div className="app-shell">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/hotels" element={<HotelsPage />} />
                <Route path="/hotels/:id" element={<HotelDetailPage />} />
                <Route path="/reservation" element={<ReservationPage />} />
                <Route path="/confirmation" element={<ConfirmationPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ReservationProvider>
      </FavoritesProvider>
    </BrowserRouter>
  );
}
