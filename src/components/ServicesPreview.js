'use client';
import { services } from '@/constants';

const ServicesPreview = () => {
  const previewServices = services.slice(0, 4); // Only first 4 services

  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
            Our Services
          </h2>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-300 drop-shadow-md">
            Your success is our success and together we help our society to become a better place to live and work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {previewServices.map((service, index) => (
            <div
              key={index}
              data-aos="fade-up"
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-purple-100/5 to-purple-300/10
                         dark:from-purple-900/5 dark:to-purple-800/10
                         hover:from-purple-100/10 hover:to-purple-300/20
                         dark:hover:from-purple-900/10 dark:hover:to-purple-800/20
                         border border-purple-300/20 hover:border-purple-300/40
                         dark:border-purple-600/20 dark:hover:border-purple-600/40
                         backdrop-blur-sm transition-all duration-300
                         hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.07)]
                         hover:-translate-y-1"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>

              <div className="relative flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center">
                  <img 
                    src={`/icons/${service.title.toLowerCase().replace(/\s+/g, '-')}.png`} 
                    alt={service.title} 
                    className="w-20 h-20" 
                  />
                </div>

                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-semibold dark:text-white">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
