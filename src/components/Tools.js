'use client';
import Image from 'next/image';
import { useEffect, useState, useMemo, memo } from 'react';

// Optimized static imports
import darklogo1 from '../assets/logos-dark/1.png';
import darklogo2 from '../assets/logos-dark/2.png';
import darklogo3 from '../assets/logos-dark/3.png';
import darklogo4 from '../assets/logos-dark/4.png';
import darklogo5 from '../assets/logos-dark/5.png';
import darklogo6 from '../assets/logos-dark/6.png';
import darklogo7 from '../assets/logos-dark/7.png';
import darklogo8 from '../assets/logos-dark/8.png';
import darklogo9 from '../assets/logos-dark/9.png';
import darklogo11 from '../assets/logos-dark/11.png';
import darklogo12 from '../assets/logos-dark/12.png';
import darklogo13 from '../assets/logos-dark/13.png';

import lightlogo1 from '../assets/new-white-logo/1.png';
import lightlogo2 from '../assets/new-white-logo/2.png';
import lightlogo3 from '../assets/new-white-logo/3.png';
import lightlogo4 from '../assets/new-white-logo/4.png';
import lightlogo5 from '../assets/new-white-logo/5.png';
import lightlogo6 from '../assets/new-white-logo/6.png';
import lightlogo7 from '../assets/new-white-logo/7.png';
import lightlogo8 from '../assets/new-white-logo/8.png';
import lightlogo9 from '../assets/new-white-logo/9.png';
import lightlogo11 from '../assets/new-white-logo/11.png';
import lightlogo12 from '../assets/new-white-logo/12.png';
import lightlogo13 from '../assets/new-white-logo/13.png';


const baseTools = [
  { name: 'AWS', iconDark: darklogo1, iconLight: lightlogo1 },
  { name: 'Azure', iconDark: darklogo2, iconLight: lightlogo2 },
  { name: 'GCP', iconDark: darklogo3, iconLight: lightlogo3 },
  { name: 'Oracle', iconDark: darklogo4, iconLight: lightlogo4 },
  { name: 'Ali Baba', iconDark: darklogo5, iconLight: lightlogo5 },
  { name: 'Kubernetes', iconDark: darklogo6, iconLight: lightlogo6 },
  { name: 'Docker', iconDark: darklogo7, iconLight: lightlogo7 },
  { name: 'Terraform', iconDark: darklogo8, iconLight: lightlogo8 },
  { name: 'CI/CD', iconDark: darklogo9, iconLight: lightlogo9 },
  { name: 'Github', iconDark: darklogo11, iconLight: lightlogo11},
  { name: 'Gitlab', iconDark: darklogo12, iconLight: lightlogo12},
  { name: 'TeamCity', iconDark: darklogo13, iconLight: lightlogo13},
];

// Memoized tool item component for better performance
const ToolItem = memo(({ tool, index }) => (
  <div key={index} className="flex flex-col items-center p-6 min-w-[180px] group">
    <div className="relative" style={{ width: '148px', height: '148px' }}>
      <Image
        src={tool.iconLight}
        alt={tool.name}
        fill
        className="object-contain transition-all duration-300 group-hover:brightness-150 group-hover:drop-shadow-[0_0_16px_rgba(168,85,247,0.7)]"
        sizes="200px"
        priority={index < 12} // Prioritize first 12 images
        loading={index < 12 ? "eager" : "lazy"}
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
      />
    </div>
  </div>
));

ToolItem.displayName = 'ToolItem';

const Tools = () => {
  const [colorScheme, setColorScheme] = useState(null); // Start with null to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  const tools = useMemo(() => [...baseTools, ...baseTools, ...baseTools, ...baseTools], []);
  
  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setColorScheme(mediaQuery.matches);
    const handleChange = e => setColorScheme(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <section className="py-5">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="text-center mb-12 group">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 text-transparent animate-fade-in drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Tools & Brands We Work With
            </h1>
          </div>
          <div className="relative w-full">
            <div className="slider-container w-full flex-nowrap relative overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
              <div className="marqueeSliderLeft flex items-center gap-6">
                {tools.map((tool, index) => (
                  <div key={`${tool.name}-${index}`} className="flex flex-col items-center p-6 min-w-[180px] group">
                    <div className="relative" style={{ width: '148px', height: '148px' }}>
                      <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="text-center mb-12 group">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 text-transparent animate-fade-in drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
            Tools & Brands We Work With
          </h1>
        </div>


        <div className="relative w-full">
          <div className="slider-container w-full flex-nowrap relative overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <div className="marqueeSliderLeft flex items-center gap-6">
              {tools.map((tool, index) => (
                <ToolItem key={`${tool.name}-${index}`} tool={tool} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
