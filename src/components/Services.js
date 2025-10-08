'use client';
import { services } from '@/constants';
import ShineButton from './ShineButton';

const Services = () => {
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple">
            Our Services
          </h2>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-300 drop-shadow-md">
            Your success is our success and together we help our society to become a better place to live and work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ShineButton
              as="div"
              shine={false}
              data-aos="fade-up"
              key={index}
              className="shine-button-violet group relative p-6 rounded-2xl bg-transparent
                         border border-purple-300/20 hover:border-purple-300/40
                         dark:border-purple-600/20 dark:hover:border-purple-600/40
                         backdrop-blur-sm transition-all duration-300
                         hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.07)]
                         hover:-translate-y-1"
            >
              <div className="relative flex items-start gap-4">
                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-semibold dark:text-white">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></div>
            </ShineButton>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
