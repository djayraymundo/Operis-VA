import React, { useState, useEffect, useRef } from 'react';

const PromoSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When the element is in view, set isVisible to true.
        if (entry.isIntersecting) {
          setIsVisible(true);
          // We can unobserve after it becomes visible to prevent re-triggering
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.5, // trigger when 50% of the element is visible
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative inline-block text-3xl md:text-5xl font-bold tracking-wide text-gray-700">
          <span className="relative z-0">Allow us to do the hardwork for you! ✨🚀</span>
          <div
            className={`absolute top-0 left-0 h-full overflow-hidden text-gray-50 whitespace-nowrap ${isVisible ? 'animate-karaoke-fill' : ''}`}
            aria-hidden="true"
          >
            Allow us to do the hardwork for you! ✨🚀
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;