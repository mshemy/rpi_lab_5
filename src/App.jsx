import Header from './components/Header/Header.jsx';
import OverviewPage from './pages/OverviewPage/OverviewPage.jsx';
import './App.css';

export default function App() {
  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />
        <main className="app-main">
          <OverviewPage />
        </main>
      </div>
    </div>
  );
}
