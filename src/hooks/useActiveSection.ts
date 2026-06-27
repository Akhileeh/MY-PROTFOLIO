import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], thresholdValue: number = 0.2) {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      // Find the entries that are currently intersecting
      const intersectingEntries = entries.filter((entry) => entry.isIntersecting);

      if (intersectingEntries.length > 0) {
        // Sort by intersection ratio or proximity to the top of viewport to get the most prominent one
        const sorted = intersectingEntries.sort((a, b) => {
          return b.intersectionRatio - a.intersectionRatio;
        });
        
        setActiveSection(sorted[0].target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: '-20% 0px -40% 0px', // Focus window centered around middle viewport
      threshold: [0, 0.1, 0.2, 0.3, 0.5]
    });

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    // Special case for page scroll at the very top (reset to home)
    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionIds, thresholdValue]);

  return activeSection;
}
