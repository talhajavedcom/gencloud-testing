'use client';
import Image from 'next/image';
import { testimonials } from '@/constants';
import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';

const Testimonials = () => {
  const duplicatedTestimonials = useMemo(() => [...testimonials, ...testimonials], []);

  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="mb-16 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold drop-shadow-xl bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 text-transparent animate-fade-in drop-shadow-md heading-glow heading-glow-purple">
            Feedback and Testimonials
          </h1>
          <p className="max-w-3xl mt-4 mx-auto text-gray-500 dark:text-gray-400 drop-shadow-md">
            Discover what our clients say about their experience working with us and how we've helped them achieve their cloud
            infrastructure goals.
          </p>
        </div>

        <div className="slider-container relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <motion.div
            className="flex gap-8"
            animate={{
              x: ['0%', '-100%'],
              transition: {
                ease: 'linear',
                duration: 150,
                repeat: Infinity,
              },
            }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 transition-all duration-300 border bg-white/5 dark:bg-gray-800/5 backdrop-blur-sm rounded-2xl border-gray-200/0 dark:border-gray-700/0 hover:border-purple-500/30 dark:hover:border-purple-400/30 shadow-lg hover:shadow-xl hover:shadow-purple-500/10 dark:hover:shadow-purple-400/5 min-w-[350px] md:min-w-[400px]"
                data-aos="fade-up"
              >
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold dark:text-white">{testimonial.name}</h3>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="leading-relaxed text-gray-400 dark:text-gray-300">"{testimonial.text}"</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
