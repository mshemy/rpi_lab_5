import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SECTION,
  getInitialSection,
  getSectionTitle,
  isValidSection,
} from '../utils/navigation.js';

export function useNavigation() {
  const [activeSection, setActiveSection] = useState(getInitialSection);

  const navigate = useCallback((sectionId) => {
    const nextSection = isValidSection(sectionId) ? sectionId : DEFAULT_SECTION;
    setActiveSection(nextSection);

    if (window.location.hash !== `#${nextSection}`) {
      window.history.pushState(null, '', `#${nextSection}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    document.title = getSectionTitle(activeSection);
  }, [activeSection]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(getInitialSection());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return { activeSection, navigate };
}
