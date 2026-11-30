import HeroSection from '../../components/HeroSection/HeroSection.jsx';
import FeatureCards from '../../components/FeatureCards/FeatureCards.jsx';

export default function OverviewPage({ onExploreClick }) {
  return (
    <>
      <HeroSection onExploreClick={onExploreClick} />
      <FeatureCards />
    </>
  );
}
