import Header from './components/Header/Header.jsx';
import BookingModal from './components/BookingModal/BookingModal.jsx';
import OverviewPage from './pages/OverviewPage/OverviewPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import TechnologiesPage from './pages/TechnologiesPage.jsx';
import PartnersPage from './pages/PartnersPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { useNavigation } from './hooks/useNavigation.js';
import { useModal } from './hooks/useModal.js';
import { NAV_ITEMS } from './utils/navigation.js';
import './App.css';

export default function App() {
  const { activeSection, navigate } = useNavigation();
  const bookingModal = useModal(false);

  const renderSection = () => {
    const commonProps = {
      onBackToOverview: () => navigate('overview'),
      onBookClick: bookingModal.open,
    };

    switch (activeSection) {
      case 'products':
        return <ProductsPage {...commonProps} />;
      case 'technologies':
        return <TechnologiesPage {...commonProps} />;
      case 'partners':
        return <PartnersPage {...commonProps} />;
      case 'blog':
        return <BlogPage {...commonProps} />;
      case 'contact':
        return <ContactPage {...commonProps} />;
      case 'overview':
      default:
        return <OverviewPage onExploreClick={() => navigate('products')} />;
    }
  };

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header
          navItems={NAV_ITEMS}
          activeSection={activeSection}
          onNavigate={navigate}
          onBookClick={bookingModal.open}
        />
        <main className="app-main">{renderSection()}</main>
      </div>

      <BookingModal isOpen={bookingModal.isOpen} onClose={bookingModal.close} />
    </div>
  );
}
