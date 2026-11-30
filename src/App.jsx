import Header from './components/Header/Header.jsx';
import OverviewPage from './pages/OverviewPage/OverviewPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import TechnologiesPage from './pages/TechnologiesPage.jsx';
import PartnersPage from './pages/PartnersPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { useNavigation } from './hooks/useNavigation.js';
import { NAV_ITEMS } from './utils/navigation.js';
import './App.css';

export default function App() {
  const { activeSection, navigate } = useNavigation();

  const renderSection = () => {
    switch (activeSection) {
      case 'products':
        return <ProductsPage />;
      case 'technologies':
        return <TechnologiesPage />;
      case 'partners':
        return <PartnersPage />;
      case 'blog':
        return <BlogPage />;
      case 'contact':
        return <ContactPage />;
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
        />
        <main className="app-main">{renderSection()}</main>
      </div>
    </div>
  );
}
