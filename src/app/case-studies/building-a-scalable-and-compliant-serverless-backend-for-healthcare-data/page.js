  'use client';
  import Image from 'next/image';

  export default function buildingAScalableAndCompliantServerlessBackendForHealthcareData() {
    return (
      <div className="relative min-h-screen z-10">
        <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
          {/* 1 */}
          <section className="w-full py-12  mt-3 md:py-20 ">
            <div className="mx-auto flex flex-col md:flex-row items-center px-4">
              <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
             <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
             Building a Scalable and Compliant Serverless Backend for Healthcare Data
             </h2>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  PCR is a healthcare-focused platform designed to manage ML-PCR datasets through a secure, serverless web and API backend. The solution provides automated data ingestion, validation, transformation, and retrieval via RESTful APIs while ensuring high performance, scalability, and compliance with healthcare standards.
                </p>
                <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Serverless RESTful APIs
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Event-driven processing
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Compliance & security
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <Image
                  src="/casestudyimages/cs19.png"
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
                PCR is a healthcare-focused platform designed to manage ML-PCR datasets through a secure, serverless web and API backend. The solution provides automated data ingestion, validation, transformation, and retrieval via RESTful APIs while ensuring high performance, scalability, and compliance with healthcare standards.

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
                Healthcare organizations needed a reliable backend to process large volumes of PCR test datasets. Challenges included delays and errors in manual dataset processing, lack of a scalable API layer for analytics/reporting integrations, need for secure compliant handling of sensitive healthcare data, and difficulty deploying consistent dev/prod environments.
              </p>
            </div>

            {/* ✅ Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Complex Quote Forms', icon: '📝',
                  description: 'Drop-offs due to complex or lengthy online quote forms.'
                },
                {
                  title: 'Response Delays', icon: '⏰',
                  description: 'Delays in responding to customer inquiries.'
                },
                {
                  title: 'Lead Management', icon: '📊',
                  description: 'Inefficient lead management and follow-up processes.'
                },
                {
                  title: 'Pricing Challenges', icon: '💰',
                  description: 'Difficulty providing personalized pricing instantly.'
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
                Build a secure serverless web and API backend for automated data processing, validation, and transformation with event-driven triggers, notifications, CDK-based environment separation, and least-privilege security.
              </p>
            </div>
            <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Build a serverless web and API backend for automated data processing.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Implement schema validation, cleaning, and transformation via APIs.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Provide event-driven triggers for real-time processing on dataset upload.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Deliver notifications and status updates via API endpoints.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Deploy infrastructure using AWS CDK (TypeScript) with dev/prod separation.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Ensure least-privilege security and compliance for healthcare data.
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
                ExpertsCloud engineered a serverless web and API backend using AWS services:</p>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'API Layer',
                  description:
                    'Amazon API Gateway exposes RESTful endpoints for dataset ingestion and retrieval.'
                },
                {
                  title: 'Event-Driven Processing',
                  description:
                    'S3 upload triggers EventBridge events, invoking Lambda for validation.'
                },
                {
                  title: 'Data Transformation',
                  description:
                    'AWS Glue and DataBrew clean, transform, and enrich datasets.'
                },
                {
                  title: 'Notifications & Monitoring',
                  description:
                    'SNS alerts notify users of success/failure events.'
                },
                {
                  title: 'Infrastructure Management',
                  description:
                    'AWS CDK (TypeScript) provisions consistent dev and prod environments.'
                },
                {
                  title: 'Security',
                  description:
                    'IAM roles enforce least-privilege; data encrypted at rest and in transit.'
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
                Serverless, event-driven architecture for secure, scalable PCR dataset processing.
              </p>
            </div>
            {/* object 1 */}
            <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
              <div className="w-full  flex flex-col justify-center mb-8 gap-8 md:mb-0">
                <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                  Platform Architecture</h6>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  API-driven, event-triggered workflows with secure storage and notifications.</p>
                <ul className="flex flex-col gap-2" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    API Gateway: RESTful endpoints for ingestion, status, and retrieval
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Event Trigger: S3 + EventBridge rules invoke backend Lambda functions
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Validation & Processing: Lambda (schema validation, quality checks)
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    ETL & Transformation: AWS Glue + DataBrew workflows
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Storage: S3 buckets (Input, Processed, Final datasets)
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Notifications: SNS (email alerts for success/failure)
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Infrastructure as Code: AWS CDK (TypeScript) for deployment
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Security: IAM least-privilege roles, dev/prod isolation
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
                Automated, scalable, and compliant processing with API-driven access improved quality and efficiency.
              </p>

              <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Automation: Event-driven backend triggered automatically on dataset upload via API.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Scalability: Serverless architecture handles varying dataset volumes.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Data Quality: Validation APIs stop invalid files early with feedback.</p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Operational Efficiency: Automated API-driven workflows reduced manual work.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Compliance: Secure handling with least-privilege IAM and encryption.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Integration Ready: API endpoints enable analytics/reporting integrations.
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
                The Serverless Web and API Backend enabled PCR to process healthcare datasets efficiently, securely, and at scale. Leveraging AWS serverless services and CDK for infrastructure, ExpertsCloud delivered an automated, compliant, and highly scalable solution that provides real-time processing, secure data handling, and API-driven access, positioning the client for advanced analytics and ML workflows.
              </p>

            </div>



          </section>
        </div>
      </div>
    );
  }