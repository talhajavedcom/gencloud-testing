'use client';
import { useRef, useEffect, useState } from 'react';

const ShineButton = ({ children, as: Component = 'button', className = '', shine = true, ...props }) => {
  const elementRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const updateShinePosition = (x, y, opacity) => {
      element.style.setProperty('--shine-x', `${x}px`);
      element.style.setProperty('--shine-y', `${y}px`);
      element.style.setProperty('--shine-opacity', opacity);
    };

    if (!shine) {
      updateShinePosition(0, 0, '0');
      return;
    }

    if (!isHovering) {
      const rect = element.getBoundingClientRect();
      updateShinePosition(rect.width, rect.height / 2, '1');
    }

    const handleMouseMove = e => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      updateShinePosition(x, y, '1');
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isHovering, shine]);

  return (
    <Component ref={elementRef} className={`shine-button ${className}`} {...props}>
      {children}
    </Component>
  );
};

export default ShineButton; 