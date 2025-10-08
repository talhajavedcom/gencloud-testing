'use client';
import Image from 'next/image';

export default function SecurityCompliancePage() {
  return (
    <div className="relative min-h-screen z-10">
      <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
        {/* 1 */}
        <section className="w-full py-12  mt-3 md:py-20 ">
          <div className="mx-auto flex flex-col md:flex-row items-center px-4">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Ensuring Secure and Compliant Operations for HeyEd on AWS</h2>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                A secure and scalable platform for educational organizations, designed to leverage AI/ML capabilities on AWS for smarter data insights and automation.
              </p>
              <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Predictive analytics
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Automated compliance
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  AI-powered insights
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                src="/casestudyimages/cs4.png"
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
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Client Overview
            </h2>
            <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              HeyEd is a secure and scalable platform for educational organizations, designed to leverage AI/ML capabilities on AWS for smarter data insights and automation. The platform enhances administrative efficiency by providing predictive analytics, intelligent document processing, and personalized recommendations while maintaining role-based access and secure cloud-backed storage.

            </p>
          </div>
        </section>
        {/* 3 */}
        <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Business Challenge
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              Educational institutions often face challenges in processing large volumes of staff, venue, and document data manually, requiring secure, scalable AI/ML-enabled solutions to enhance operational efficiency.
            </p>
          </div>

          {/* ✅ Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Manual Workflows', icon: '📝',
                description: 'Time-consuming manual workflows for document management and incident reporting.'
              },
              {
                title: 'Limited Data Analysis', icon: '📊',
                description: 'Limited ability to analyze historical data for predictive insights.'
              },
              {
                title: 'Lack of Personalization', icon: '🎯',
                description: 'Difficulty providing personalized recommendations or alerts to staff and administrators.'
              },
              {
                title: 'Scalability Requirements', icon: '📈',
                description: 'Need for a secure, scalable AI/ML-enabled solution hosted on AWS to enhance operational efficiency.'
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
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Engagement Objectives
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              The engagement focused on implementing AI/ML models and automated workflows to transform educational data processing and administrative operations.
            </p>
          </div>
          <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Implement AI/ML models for predictive analytics on staff and venue data.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Automate document classification, expiry detection, and compliance alerts.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Provide intelligent recommendations for incident management and resource allocation.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Integrate AWS AI/ML services such as SageMaker, Comprehend, and Rekognition.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Ensure secure and scalable AI/ML workflows with role-based access.
            </p>

          </div>
        </section>
        {/* 5 */}
        <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Solution Design
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              ExpertsCloud designed HeyEd as a cloud-native AI/ML-enabled platform with intelligent document processing, predictive analytics, and automated workflows.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'AI-powered Document Processing',
                description:
                  'AI-powered document processing to detect expiries and categorize documents automatically.'
              },
              {
                title: 'Predictive Analytics',
                description:
                  'Predictive analytics for staff performance, venue utilization, and incident trends.'
              },
              {
                title: 'Intelligent Recommendations',
                description:
                  'Intelligent recommendations for administrators to optimize resource allocation.'
              },
              {
                title: 'AWS SageMaker Integration',
                description:
                  'Integration with AWS SageMaker for model training and deployment.'
              },
              {
                title: 'Secure Storage',
                description:
                  'Secure storage of AI/ML processed data on AWS S3 with RBAC access.'
              },
              {
                title: 'Guided Onboarding',
                description:
                  'Guided onboarding and intuitive dashboards for users to interact with AI insights.'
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
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Solution Architecture
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              The architecture integrates AI/ML services with secure cloud infrastructure to deliver intelligent educational data processing and automated administrative workflows.
            </p>
          </div>
          {/* object 1 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                AI/ML-Enabled Platform Architecture</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                The architecture demonstrates how AI/ML services integrate with cloud infrastructure to deliver intelligent educational data processing and automated workflows.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Frontend: React, Tailwind CSS with AI-powered dashboards
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Backend: Node.js / AdonisJS integrating AWS AI/ML APIs
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Storage & Infrastructure: AWS S3 for document storage, AWS SageMaker for ML models
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Authentication: Role-based access controls (RBAC)
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Compliance & Automation: Automated alerts, logging, audit-ready AI workflows
                </li>
              </ul>
            
            </div>
            
          </div>
        </section>

        {/* 8 */}
        <section className="w-full p-8 md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center  px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Results & Outcomes
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              HeyEd successfully integrated AI/ML capabilities into its platform using AWS services, enabling educational institutions to gain predictive insights and automate compliance workflows.
            </p>

            <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Intelligence: AI/ML models provided predictive insights on staff, venues, and incidents.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Efficiency: Automated document classification and compliance checks reduced manual workload.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Decision Support: Administrators received actionable recommendations for resource allocation and incident management.</p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                User Experience: AI-enhanced dashboards and alerts improved adoption and responsiveness.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Scalability: Cloud-native AI/ML infrastructure ensured performance for institutions of all sizes.
              </p>

            </div>
          </div>
        </section>
        {/* 9 */}
        <section className="w-full py-12  md:py-20">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Conclusion
            </h2>
            <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              HeyEd successfully integrated AI/ML capabilities into its platform using AWS services, enabling educational institutions to gain predictive insights, automate compliance workflows, and optimize administrative operations. The solution delivered a secure, scalable, and intelligence-driven environment, helping organizations focus on educational outcomes while reducing manual overhead.
            </p>

          </div>



        </section>
      </div>
    </div>
  );
}