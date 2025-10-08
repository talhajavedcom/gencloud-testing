'use client';
import { features } from '@/constants';
import ShineButton from './ShineButton';
import React from 'react'; // Added missing import for React

const WhyGenClouds = () => {
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16 space-y-6 group">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
            Why Genclouds?
          </h2>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-300 drop-shadow-md">
            Discover unparalleled cloud solutions tailored to your business needs with GEN CLOUDS.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <ShineButton
              as="div"
              shine={false}
              data-aos="fade-up"
              key={index}
              className="shine-button-violet p-6 sm:p-8 bg-white dark:bg-gray-800 border rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-white/20 dark:border-gray-700/20 backdrop-blur-md"
            >
              <div
                className="mb-6 flex items-center justify-start"
              >
                {React.cloneElement(feature.icon, {
                  className: ((feature.icon.props.className || '') + ' max-w-[64px] h-auto').trim(),
                  style: { ...(feature.icon.props.style || {}) },
                })}
              </div>
              <h3 className="text-xl font-semibold text-gn-dark-purple dark:text-white group-hover:text-primary dark:group-hover:text-purple-400 mb-3 transition-colors">
                {feature.title}
              </h3>
              <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </ShineButton>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyGenClouds;
