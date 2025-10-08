'use client';

import Image from 'next/image';

const HeroCloudOperations = ({ title, bullets = [], imageSrc }) => {
  return (
    <section className="pt-20 md:pt-28 pb-16 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            {title}
          </h1>

          <ul className="space-y-3 text-lg text-gray-700 dark:text-gray-300">
            {bullets.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-2 h-2 mt-2 rounded-full bg-purple-500 dark:bg-purple-300"></span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="relative w-full h-80 md:h-[420px]">
         <Image
         src={imageSrc}
         alt="Service Illustration"
         fill
         className="object-contain rounded-2xl"
         priority
         />
        </div>
      </div>
    </section>
  );
};

export default HeroCloudOperations;
