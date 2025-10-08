'use client';
import Link from 'next/link';
import Image from 'next/image';
import { servicesCards } from './servicesArray';

const page = () => {

  return (
   
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-20">
        {/* Main Heading */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-16">
          {/* Left Content */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10 group">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Our Services
            </h2>
            <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-lg text-gray-600 dark:text-gray-300 drop-shadow-md">
              Your success is our success together we help society become a better place to live and work.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative w-full md:w-auto md:ml-auto animate-fade-in">
            <Image
              src="/icons/services.png"
              alt="Our Services"
              width={500}
              height={500}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>

    
        <div className="mb-20 text-center">
          {/* <h3 className="text-3xl md:text-4xl font-semibold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 hover:brightness-150">
             Cloud Services
          </h3> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesCards.map((service, index) => (
              <Link
                key={service.slug}
              href={`/services/${service.slug}`}
              className="group relative block p-6 rounded-2xl bg-gradient-to-br from-purple-100/5 to-purple-300/10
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
                <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                  <Image src={service.icon} alt="heroTitle" fill className="object-contain" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-xl font-semibold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                    {service.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {service.shortDescription}
                  </p>
                </div>
              </div>
            </Link>
            ))}
          </div>
        </div>
      </div>
  );
};

export default page;
