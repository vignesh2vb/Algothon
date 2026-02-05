import { useState, useEffect } from 'react';

const domains = ['Software', 'Hardware', 'Code Battle'];

const AnimatedText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % domains.length);
        setIsAnimating(false);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-12 md:h-16 flex items-center justify-center overflow-hidden">
      <span
        className={`text-xl md:text-3xl font-display font-semibold text-gradient transition-all duration-300 ${
          isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        {domains[currentIndex]}
      </span>
    </div>
  );
};

export default AnimatedText;
