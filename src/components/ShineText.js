'use client';
import { useRef, useEffect } from 'react';

const ShineText = ({ children, className = '' }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const handleMouseMove = e => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      element.style.setProperty('--shine-x', `${x}px`);
      element.style.setProperty('--shine-y', `${y}px`);
      element.style.setProperty('--shine-opacity', '1');
    };

    const handleMouseLeave = () => {
      element.style.setProperty('--shine-opacity', '0');
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={textRef}
      className={`shine-text-container ${className}`}
    >
      {children}
    </div>
  );
};

export default ShineText; 