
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
    <section id="promo" ref={ref} className="py-20 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={sectionRef}>
        {/* 
          The container now serves as the background text layer.
          - `whitespace-nowrap` is removed to allow the text to wrap,
            improving responsiveness on mobile and tablet views.
          - Font size is now responsive across breakpoints.
        */}
        <div className="relative inline-block font-playfair text-4xl sm:text-5xl lg:text-6xl text-gray-700">
          {/* Background text content */}
          Allow us to do the hard work for you! ✨🚀
          {/* 
            The animating foreground layer. It overlays the parent's text content.
          */}
          <div
            className={`absolute top-0 left-0 h-full w-full text-gray-50 ${isVisible ? 'animate-karaoke-fill' : ''}`}
            aria-hidden="true"
          >
            Allow us to do the hard work for you! ✨🚀
          </div>
        </div>
      </div>
    </section>
  );
});

export default PromoSection;
