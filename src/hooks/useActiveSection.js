import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    let frameId;

    const update = () => {
      frameId = undefined;
      const marker = window.innerHeight * 0.35;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = sectionIds[0];

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      });

      setActiveSection(atBottom ? sectionIds[sectionIds.length - 1] : current);
    };

    const onScroll = () => {
      if (frameId === undefined) {
        frameId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId !== undefined) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [sectionIds]);

  return activeSection;
}
