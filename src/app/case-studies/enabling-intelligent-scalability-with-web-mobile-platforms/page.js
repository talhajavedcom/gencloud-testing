  'use client';
  import Image from 'next/image';

  export default function enablingIntelligentScalabilityWithWebMobilePlatforms() {
    return (
      <div className="relative min-h-screen z-10">
        <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
          {/* 1 */}
          <section className="w-full py-12  mt-3 md:py-20 ">
            <div className="mx-auto flex flex-col md:flex-row items-center px-4">
              <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
             <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
             Enabling Intelligent Scalability with Web & Mobile Platforms
             </h2>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Accent Assist is an AI-powered platform designed to deliver instant, intelligent responses to organizational queries. The client required a robust and scalable web and mobile solution to ensure seamless performance, high availability, and enterprise-grade security as user demand grew.
                </p>
                <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Scalable cross-platform experiences
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Enterprise-grade security
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Low-latency performance
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <Image
                  src="/casestudyimages/cs9.png"
                  alt="AWS Modernization Illustration"
                  width={520}
                  height={450}
                    className="w-100 h-auto rounded-2xl"
                  priority
                />
              </div>
            </div>
          </section>
          {/* 2 */}
          <section className="w-full py-12  md:py-20">
            <div className="mx-auto flex flex-col items-center text-center px-4">
              <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Client Overview
              </h2>
              <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                Accent Assist is an AI-powered platform designed to deliver instant, intelligent responses to organizational queries. The client required a robust and scalable web and mobile solution to ensure seamless performance, high availability, and enterprise-grade security as user demand grew.

              </p>
            </div>
          </section>
          {/* 3 */}
          <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
            <div className="mx-auto flex flex-col items-center text-center px-4 pb-4">
              <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Business Challenge
              </h2>
              <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
                The client faced challenges with platform scalability and performance due to an expanding user base. Traditional systems lacked flexibility, making it difficult to deliver consistent cross-platform experiences. Additionally, integration with third-party services and the need for enterprise-grade security posed significant hurdles. Accent Assist required a digital platform that could scale effortlessly, support mobile and web users, and guarantee low-latency interactions.
              </p>
            </div>

            {/* ✅ Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Scalability & Performance', icon: '📈',
                  description: 'Expanding user base strained legacy systems and increased latency.'
                },
                {
                  title: 'Cross-Platform Consistency', icon: '🧩',
                  description: 'Difficult to deliver consistent experiences across web and mobile.'
                },
                {
                  title: 'Integrations at Scale', icon: '🔗',
                  description: 'Complexity integrating with third-party APIs and AI engines.'
                },
                {
                  title: 'Enterprise Security', icon: '🔒',
                  description: 'Need for robust access controls and compliance-ready architecture.'
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#1f1d2b] text-left p-6 rounded-xl  shadow hover:shadow-lg transition "
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-md bg-gn-primary text-white text-lg mb-3">
                    {item.icon}
                  </div>

                  <h3 className="text-lg font-bold text-gn-primary mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
          {/* 4 */}
          <section className="w-full py-12  md:py-20">
            <div className="mx-auto flex flex-col items-center text-center px-4">
              <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Engagement Objectives
              </h2>
              <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
                Develop a scalable, secure, cloud-native platform delivering consistent experiences across web and mobile with low-latency interactions and seamless integrations.
              </p>
            </div>
            <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Develop a scalable web and mobile platform to support rapid user growth.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Ensure enterprise-grade security and data protection.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Enable seamless integrations with third-party APIs and AI engines.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Deliver a cross-platform experience (web + mobile).
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Optimize performance for low-latency user interactions.
              </p>
            </div>
          </section>
          {/* 5 */}
          <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
            <div className="mx-auto flex flex-col items-center text-center px-4">
              <h2 className="pb-4  text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Solution Design
              </h2>
              <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
                ExpertsCloud engineered Accent Assist as a cloud-native web and mobile platform optimized for scalability and performance. The solution included:</p>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Cross-Platform Development',
                  description:
                    'React.js (web) and React Native (mobile) for consistent user experiences.'
                },
                {
                  title: 'Cloud-Native Infrastructure',
                  description:
                    'AWS deployment enabling high availability and auto-scaling.'
                },
                {
                  title: 'Backend Services',
                  description:
                    'Node.js modular APIs to support integrations.'
                },
                {
                  title: 'Secure Architecture',
                  description:
                    'IAM roles, encryption, and role-based access controls.'
                },
                {
                  title: 'CI/CD Pipelines',
                  description:
                    'Continuous integration, testing, and automated deployments.'
                },
                {
                  title: 'Performance Optimization',
                  description:
                    'Caching, load balancing, and proactive monitoring.'
                },
              ]
                .map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#1f1d2b] text-left p-6 rounded-xl  shadow hover:shadow-lg transition "
                  >
                    <h3 className="text-lg font-bold text-gn-primary mb-2 text-center">{item.title}</h3>
                    <p className="text-gray-400 text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
            </div>
          </section>
          {/* 6 */}
          <section className="w-full py-12  md:py-20">
            <div className="mx-auto flex flex-col items-center text-center px-4">
              <h2 className="pb-4  text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Solution Architecture
              </h2>
              <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
                A scalable, secure, cloud-native architecture supporting high concurrency and low latency across web and mobile.
              </p>
            </div>
            {/* object 1 */}
            <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
              <div className="w-full flex flex-col justify-center mb-8 gap-8 md:mb-0">
                <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                  Platform Architecture</h6>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Key components across frontend, backend, cloud infrastructure, data stores, CI/CD, security, and monitoring.</p>
                <ul className="flex flex-col gap-2" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Frontend: React.js (Web) and React Native (Mobile)
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Backend: Node.js APIs with modular architecture
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Cloud: AWS (EC2, Lambda, API Gateway, DynamoDB, S3)
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Databases: PostgreSQL + DynamoDB for structured and unstructured data
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    CI/CD: Automated pipelines with GitHub Actions & AWS CodePipeline
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Security: IAM roles, HTTPS, encryption, and secure API gateways
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Monitoring: AWS CloudWatch and auto-scaling policies
                  </li>
                </ul>
           
              </div>
            
            </div>
          </section>

          {/* 8 */}
          <section className="w-full p-8 md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
            <div className="mx-auto flex flex-col items-center  px-4">
              <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Results & Outcomes
              </h2>
              <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
                Accent Assist evolved into a future-ready digital platform through scalable architecture, cloud-native deployment, and cross-platform development.
              </p>

              <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Scalability: Successfully supported thousands of concurrent users with auto-scaling infrastructure.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Cross-Platform Reach: Delivered seamless experiences on both web and mobile.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Performance: Reduced response latency through optimized caching and load balancing.</p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Security: Ensured enterprise-grade compliance with strong access controls.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Efficiency: CI/CD automation accelerated release cycles and reduced manual errors.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Future-Proofing: Cloud-native design prepared the platform for evolving business needs.
                </p>

              </div>
            </div>
          </section>
          {/* 9 */}
          <section className="w-full py-12  md:py-20">
            <div className="mx-auto flex flex-col items-center text-center px-4">
              <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Conclusion
              </h2>
              <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                Through scalable architecture, cloud-native deployment, and cross-platform development, ExpertsCloud transformed Accent Assist into a future-ready digital platform. The solution delivered seamless user experiences, robust security, and enterprise-level scalability — positioning the client to support rapid growth, improve engagement, and maintain performance excellence.
              </p>

            </div>



          </section>
        </div>
      </div>
    );
  }