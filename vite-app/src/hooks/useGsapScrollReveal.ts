import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useGsapScrollReveal<T extends HTMLElement>() {
  const scope = useRef<T | null>(null);

  useEffect(() => {
    if (!scope.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');

      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            y: 36,
            opacity: 0,
            force3D: true
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            delay: index * 0.04,
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return scope;
}
