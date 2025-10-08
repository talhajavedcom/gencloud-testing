'use client';
import { industries } from '@/constants';
import Image from 'next/image';
import ShineButton from './ShineButton';

const cardStickyStyle = idx => ({
  position: 'sticky',
  top: `${300 + idx * 50}px`,
  zIndex: idx + 1,
});

const FocusIndustries = () => (
  <section className="py-20">
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
      <div className="text-center space-y-6 mb-16 group" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
          Industries We Empower
        </h2>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 dark:text-gray-300 drop-shadow-md">
          At the intersection of technology and innovation, we focus on industries that are shaping the future.
        </p>
      </div>

      <div className="flex flex-col gap-10 items-center justify-center">
        {industries.map((industry, idx) => (
          <ShineButton
            as="div"
            shine={false}
            key={idx}
            style={cardStickyStyle(idx)}
            className="shine-button-violet flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-10 p-6 sm:p-10 w-full transition-all duration-300 border rounded-2xl shadow-sm bg-white/60 dark:bg-gray-800/60 border-white/30 dark:border-gray-700/30 backdrop-blur-lg hover:shadow-2xl"
          >
            <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
              <Image src={industry.image} alt={industry.title} fill className="object-contain" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-semibold text-[#1E0B32] dark:text-white mb-1">
                {industry.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                {industry.description}
              </p>
            </div>
          </ShineButton>
        ))}
      </div>
    </div>
  </section>
);

export default FocusIndustries;
