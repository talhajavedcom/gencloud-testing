'use client';
import Image from 'next/image';

export default function WebMobilePlatformPage() {
  return (
    <div className="relative min-h-screen z-10">
      <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
        {/* 1 */}
        <section className="w-full py-12  mt-3 md:py-20 ">
          <div className="mx-auto flex flex-col md:flex-row items-center px-4">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Serverless Verification & Compliance Platform</h2>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                A modern, scalable web and mobile platform for verification and compliance management, built with serverless AWS architecture and mobile-first design.
              </p>
              <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  40% faster verification
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Mobile-first verification
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  60% faster compliance
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                src="/casestudyimages/cs8.png"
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
              VerifiNow is a US-based verification and compliance management company specializing in simplifying and accelerating the verification process for businesses across a range of industries, including healthcare, education, and corporate sectors. Their platform enables organizations to manage verification and compliance workflows with ease. VerifiNow is trusted by HR teams and administrators who value fast, accurate, and secure processing of candidate and employee data.

            </p>
            <a href="https://getverifinow.com" target="_blank" rel="noopener noreferrer" className="mt-4">
              <button className="px-3 py-1  text-white rounded bg-gn-primary">
              Visit Website: getverifinow.com
              </button>
            </a>
          </div>
        </section>  
        {/* 3 */}
        <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Business Challenge
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              VerifiNow had an existing web-based system that was growing increasingly difficult to scale and maintain as user traffic, data volume, and product complexity expanded. The platform's monolithic architecture created performance bottlenecks and lacked support for mobile-first user experiences.
            </p>
          </div>

          {/* ✅ Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Scalability Issues', icon: '📈',
                description: 'Monolithic architecture created performance bottlenecks, limited development agility, and lacked support for mobile-first user experiences.'
              },
              {
                title: 'Manual Processes', icon: '🔁',
                description: 'Manual onboarding processes and document handling introduced delays and were difficult to track and audit.'
              },
              {
                title: 'Limited Mobile Support', icon: '📱',
                description: 'Lack of mobile-first design prevented clients and verifiers from performing tasks on-the-go.'
              },
              {
                title: 'Maintenance Complexity', icon: '🛠️',
                description: 'Growing difficulty to scale and maintain as user traffic, data volume, and product complexity expanded.'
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
              The engagement focused on re-architecting the legacy platform to support scalability, high availability, and modular development with mobile-first design and automated workflows.
            </p>
          </div>
          <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Re-architect the legacy platform to support scalability, high availability, and modular development.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Build responsive web and mobile applications to support clients and end-users on the go.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Enable automated workflows for background verification, document upload, and compliance review.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Implement role-based access controls to separate client, admin, and verifier experiences.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Ensure secure data handling and storage aligned with industry standards.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Set up CI/CD pipelines and observability for smoother operations.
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
              ExpertsCloud collaborated with Paul and his team at VerifiNow to redesign the platform from the ground up using a microservices-based, serverless architecture on AWS for scalability, maintainability, and cost efficiency.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Frontend Applications',
                description:
                  'React-based front-end for web users and React Native mobile apps for iOS and Android.'
              },
              {
                title: 'Serverless Backend',
                description:
                  'Serverless backend with modular APIs built using AWS Lambda and Amazon API Gateway.'
              },
              {
                title: 'Document Processing',
                description:
                  'Real-time document processing and status tracking for clients and verifiers.'
              },
              {
                title: 'Authentication & Authorization',
                description:
                  'Integrated authentication and authorization using Amazon Cognito with multi-tenant support.'
              },
              {
                title: 'Admin Dashboard',
                description:
                  'User-friendly admin dashboard to manage verifications, communications, and audit logs.'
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
              The platform was designed with modern AWS best practices for scalability, security, and performance, featuring serverless APIs, mobile applications, and secure document processing workflows.
            </p>
          </div>
          {/* object 1 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Modern Serverless Platform Architecture</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                The architecture demonstrates a complete serverless platform with mobile applications, API-driven workflows, and secure document processing capabilities.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Frontend: React (Web), React Native (Mobile), hosted on AWS Amplify & Amazon S3 + CloudFront
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Backend: Serverless APIs using AWS Lambda, Amazon API Gateway, and AWS AppSync
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Authentication: Amazon Cognito with role-based access controls
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Database: Amazon DynamoDB (NoSQL user/session data), Amazon RDS (PostgreSQL for transactional records)
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Storage: Amazon S3 for secure document uploads and archiving
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Monitoring: AWS CloudWatch, AWS X-Ray
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  CI/CD: AWS CodePipeline and GitHub integration
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Security: IAM roles, AWS WAF, VPC endpoints for private connectivity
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
              The successful modernization of VerifiNow's platform positioned the company for long-term growth, innovation, and client satisfaction with measurable improvements across all key metrics.
            </p>

            <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Performance and Scalability: VerifiNow's new platform supports thousands of concurrent users without performance degradation.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Reduced Time-to-Hire: Automation of document processing and background checks reduced onboarding time by 40%.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Mobile-First Advantage: Clients and verifiers can now perform tasks on-the-go using native mobile apps.</p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Operational Efficiency: Modular design and CI/CD pipelines accelerated release cycles by over 60%.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Security Compliance: Implementation of AWS security best practices improved audit readiness and trust with enterprise clients.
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
              The successful modernization of VerifiNow's platform positioned the company for long-term growth, innovation, and client satisfaction. By leveraging AWS serverless technologies and scalable architecture patterns, ExpertsCloud enabled VerifiNow to launch a robust, cloud-native platform that supports modern background verification workflows at scale. The engagement also laid the foundation for future innovations in AI-driven document classification and compliance analytics.
            </p>

          </div>



        </section>
      </div>
    </div>
  );
}