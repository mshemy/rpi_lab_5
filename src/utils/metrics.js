export function formatMs(value) {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
    return '—';
  }
  return `${Math.round(value)} мс`;
}

export function collectPerformanceMetrics() {
  if (typeof window === 'undefined' || !window.performance) {
    return null;
  }

  const [navEntry] = window.performance.getEntriesByType('navigation');
  const paintEntries = window.performance.getEntriesByType('paint');
  const fcpEntry = paintEntries.find(
    (entry) => entry.name === 'first-contentful-paint'
  );

  return {
    domContentLoaded: navEntry ? navEntry.domContentLoadedEventEnd : null,
    loadComplete: navEntry ? navEntry.loadEventEnd : null,
    firstContentfulPaint: fcpEntry ? fcpEntry.startTime : null,
  };
}
