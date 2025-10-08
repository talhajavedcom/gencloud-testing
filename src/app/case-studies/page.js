import Image from 'next/image';
import { caseStudies } from './case-studies-cards';
import Link from 'next/link';

const CaseStudiesPage = () => {

  return (
    <div className="min-h-screen">
      <section className="relative pt-40 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16" data-aos="fade-up">
            
            {/* Left Content */}
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Case <span className="text-gn-primary dark:text-purple-400">Studies</span>
              </h1>
              <p className="max-w-3xl mx-auto md:mx-0 text-lg text-gray-600 dark:text-gray-300">
                Discover how we've transformed businesses and helped them achieve remarkable results through tailored solutions.
              </p>
            </div>

            {/* Right Image */}
            <div className="relative w-full md:w-auto md:ml-auto animate-fade-in">
              <Image
                src="/icons/case-study.png"
                alt="Case Studies"
                width={500}
                height={500}
                className="object-contain w-full h-auto max-w-lg md:max-w-xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Link
                key={study.id}
                href={`/case-studies/${study.slug}`}
                className="overflow-hidden transition duration-300 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl  transform hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                prefetch
              >
                <div className="relative h-60">
                  <Image 
                    src={`${study.image}`} 
                    alt={study.title} 
                    fill 
                    className="object-cover"
                    loading={index < 3 ? 'eager' : 'lazy'}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={70}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 text-sm font-medium text-gn-primary dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                      {study.project}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{study.duration}</span>
                  </div>
                  <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">{study.title}</h2>
                  <p className="mb-4 text-gray-600 dark:text-gray-300 line-clamp-3">{study.shortDescription}</p>
                  <div className="flex items-center text-gn-primary dark:text-purple-400 group">
                    <span className="px-3 py-1 text-sm font-medium text-white bg-gn-primary rounded-md transition">View Case Study</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default CaseStudiesPage;
