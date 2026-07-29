'use client';
import { useEffect, useRef, useState } from 'react';

export default function ScrollAnimation({ 
  children, 
  delay = 0, 
  type = 'fade-up', // fade-up, fade-left, fade-right, scale, fade
  threshold = 0.1
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const getAnimationClass = () => {
    switch(type) {
      case 'fade-left': return 'animate-on-scroll-left';
      case 'fade-right': return 'animate-on-scroll-right';
      case 'scale': return 'animate-on-scroll-scale';
      case 'fade': return 'animate-on-scroll-fade';
      default: return 'animate-on-scroll';
    }
  };

  return (
    <div
      ref={ref}
      className={`${getAnimationClass()} ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}