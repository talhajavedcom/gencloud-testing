import servicesPageData from '../servicesPageData';
import { servicesCards } from '../servicesArray';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export function generateStaticParams() {
  return servicesCards.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesCards.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found | GenClouds',
      description: 'The requested service could not be found.',
    };
  }

  return {
    title: `${service.title} | GenClouds - AWS Cloud Services`,
    description: service.shortDescription,
    keywords: `${service.title}, AWS, Cloud Services, GenClouds`,
  };
}

export default async function SingleServicePage({ params }) {
  const { slug } = await params;
  const service = servicesCards.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Find the corresponding service data from the array based on the service index
  const serviceIndex = servicesCards.findIndex((s) => s.slug === slug);
  
  // Get service data - use index 0 as fallback since all data is identical anyway
  const currentServiceData = servicesPageData?.[Math.max(0, serviceIndex)] || servicesPageData?.[0];
  
  // Safety check - if we still don't have data, use a basic fallback
  if (!currentServiceData || !currentServiceData.overview) {
    // Create a fallback service data object
    const fallbackData = {
      serviceTitle: service.title,
      heroImage: service.icon,
      overview: {
        summary: service.shortDescription
      },
      comprehensiveCapabilities: {
        intro: "Our comprehensive capabilities include:",
        items: [
          {
            id: "capability1",
            title: "Expert Consultation",
            description: "We provide expert consultation to help you achieve your goals."
          }
        ]
      },
      whyChooseGenClouds: {
        intro: "Why Choose GenClouds",
        items: [
          {
            id: "reason1",
            title: "Proven Expertise",
            description: "Years of experience in cloud solutions."
          }
        ]
      },
      keyAwsServicesAndTechnologies: {
        intro: "Key AWS Services We Use",
        services: ["AWS Lambda", "Amazon S3", "Amazon EC2"],
        dataServices: ["AWS Glue", "Amazon Redshift"],
        computeAndStorage: ["EC2", "S3"],
        frameworksAndLibraries: ["React", "Node.js"]
      },
      realWorldUseCases: {
        intro: "Real-World Use Cases",
        cases: [
          {
            id: "case1",
            title: "Cloud Migration",
            description: "Successful migration of enterprise applications to AWS."
          }
        ]
      },
      engagementApproach: {
        intro: "Our Engagement Approach",
        steps: [
          {
            id: "step1",
            title: "Discovery",
            description: "Understanding your requirements and current infrastructure."
          }
        ]
      },
      closingAndCta: {
        headline: "Ready to Get Started?",
        message: "Contact us today to discuss your project requirements.",
        nextStep: "Contact Us"
      }
    };
    
    // Use fallback data if no proper data is found
    const serviceData = currentServiceData || fallbackData;
    return renderServicePage(service, serviceData, serviceIndex);
  }
  
  return renderServicePage(service, currentServiceData, serviceIndex);
}

// Helper function to render the service page
function renderServicePage(service, currentServiceData, serviceIndex) {

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 pt-30  pb-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-16">
          {/* Left Content */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10 group">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 text-sm font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                GenClouds Service
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              {service.title}
            </h1>
            <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-lg text-gray-600 dark:text-gray-300 drop-shadow-md">
              {currentServiceData.overview.summary}
            </p>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center items-center w-full md:w-auto md:ml-auto animate-fade-in">
  <Image
    src={currentServiceData.heroImage}
    alt={service.title}
    width={625}
    height={625}
    className="object-contain w-[80%] h-auto max-w-lg md:max-w-xl"
    priority
  />
</div>
        </div>
      </div>

      {/* Comprehensive Capabilities Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-10 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 hover:brightness-150 mb-6">
            Our Comprehensive Capabilities
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            {currentServiceData.comprehensiveCapabilities.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {currentServiceData.comprehensiveCapabilities.items.map((item, index) => (
            <div
              key={item.id}
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-purple-100/5 to-purple-300/10 dark:from-purple-900/5 dark:to-purple-800/10 hover:from-purple-100/10 hover:to-purple-300/20 dark:hover:from-purple-900/10 dark:hover:to-purple-800/20 border border-purple-300/20 hover:border-purple-300/40 dark:border-purple-600/20 dark:hover:border-purple-600/40 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.07)] hover:-translate-y-1"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
              
              <div className="relative">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-100/10 to-purple-300/20 dark:from-purple-900/10 dark:to-purple-800/20 py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 hover:brightness-150 mb-6">
              {currentServiceData.whyChooseGenClouds.intro}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentServiceData.whyChooseGenClouds.items.map((item, index) => (
              <div
                key={item.id}
                className="group relative p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-800/70 border border-purple-300/20 hover:border-purple-300/40 dark:border-purple-600/20 dark:hover:border-purple-600/40 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.07)] hover:-translate-y-1"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
                
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 hover:brightness-150 mb-6">
            {currentServiceData.keyAwsServicesAndTechnologies.intro}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* AI/ML Services */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-100/5 to-blue-300/10 dark:from-blue-900/5 dark:to-blue-800/10 border border-blue-300/20 dark:border-blue-600/20">
            <h3 className="text-lg font-semibold mb-4 text-blue-600 dark:text-blue-400">AI/ML Services</h3>
            <ul className="space-y-2">
              {currentServiceData.keyAwsServicesAndTechnologies.services.map((service, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Data Services */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-green-100/5 to-green-300/10 dark:from-green-900/5 dark:to-green-800/10 border border-green-300/20 dark:border-green-600/20">
            <h3 className="text-lg font-semibold mb-4 text-green-600 dark:text-green-400">Data Services</h3>
            <ul className="space-y-2">
              {currentServiceData.keyAwsServicesAndTechnologies.dataServices.map((service, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Compute & Storage */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-100/5 to-orange-300/10 dark:from-orange-900/5 dark:to-orange-800/10 border border-orange-300/20 dark:border-orange-600/20">
            <h3 className="text-lg font-semibold mb-4 text-orange-600 dark:text-orange-400">Compute & Storage</h3>
            <ul className="space-y-2">
              {currentServiceData.keyAwsServicesAndTechnologies.computeAndStorage.map((service, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Frameworks & Libraries */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-100/5 to-purple-300/10 dark:from-purple-900/5 dark:to-purple-800/10 border border-purple-300/20 dark:border-purple-600/20">
            <h3 className="text-lg font-semibold mb-4 text-purple-600 dark:text-purple-400">Frameworks & Libraries</h3>
            <ul className="space-y-2">
              {currentServiceData.keyAwsServicesAndTechnologies.frameworksAndLibraries.map((framework, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  {framework}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Real-World Use Cases Section */}
      <div className="bg-gradient-to-br from-gray-100/10 to-gray-300/20 dark:from-gray-900/10 dark:to-gray-800/20 py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 hover:brightness-150 mb-6">
              {currentServiceData.realWorldUseCases.intro}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentServiceData.realWorldUseCases.cases.map((useCase, index) => (
              <div
                key={useCase.id}
                className="group relative p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/70 dark:hover:bg-gray-800/70 border border-gray-300/20 hover:border-purple-300/40 dark:border-gray-600/20 dark:hover:border-purple-600/40 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.07)] hover:-translate-y-1"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
                
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                    {useCase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engagement Approach Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 hover:brightness-150 mb-6">
            {currentServiceData.engagementApproach.intro}
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-purple-400 to-purple-600 hidden md:block"></div>
          
          <div className="space-y-12">
            {currentServiceData.engagementApproach.steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}
              >
                <div className="flex-1">
                  <div className={`p-6 rounded-2xl bg-gradient-to-br from-purple-100/5 to-purple-300/10 dark:from-purple-900/5 dark:to-purple-800/10 border border-purple-300/20 dark:border-purple-600/20 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <h3 className="text-xl font-semibold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                {/* Timeline Circle */}
                <div className="hidden md:flex w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full items-center justify-center flex-shrink-0 relative z-10">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 py-20 relative z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
            {currentServiceData.closingAndCta.headline}
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-4xl mx-auto">
            {currentServiceData.closingAndCta.message}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            {currentServiceData.closingAndCta.nextStep}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
