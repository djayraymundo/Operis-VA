
import React, { useState, useEffect, useRef, forwardRef } from 'react';

const PromoSection = forwardRef<HTMLElement>((props, ref) => {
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
    <section 
      id="promo" 
      ref={ref} 
      className="relative py-28 sm:py-36 text-center overflow-hidden"
    >
      {/* The container for the text needs to be lifted above the pseudo-element gradients */}
      <div ref={sectionRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Animated text container */}
        <div className="relative inline-block font-playfair text-4xl sm:text-5xl lg:text-6xl text-gray-700">
          {/* Background static text */}
          Automate the noise. <br />
          Amplify your signal.
          
          {/* Animating foreground layer */}
          <div
            className={`absolute top-0 left-0 h-full w-full text-gray-50 ${isVisible ? 'animate-karaoke-fill' : ''}`}
            aria-hidden="true"
          >
            Automate the noise. Amplify your signal.
          </div>
        </div>
      </div>
    </section>
  );
});

export default PromoSection;