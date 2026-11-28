import { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // 600px is the approximate height of a standard Hero section
      // You can also change this to window.innerHeight for full-screen hero
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-4 right-4 md:bottom-5 md:right-10 cursor-pointer bg-lime-400 text-stone-950 px-3 py-1.5 md:px-4 md:py-2 skew-x-[-8deg] shadow-lg hover:bg-lime-300 transform hover:-translate-y-2 z-50 transition-all duration-300 ${
        isVisible ? 'opacity-80 scale-100 pointer-events-auto' : 'opacity-0 scale-75 pointer-events-none'
      }`}
      aria-label="Lên đầu trang"
    >
      <span className="inline-flex items-center justify-center skew-x-[8deg]">
        <FiArrowUp className="text-lg stroke-[2.5]" />
      </span>
    </button>
  );
}
