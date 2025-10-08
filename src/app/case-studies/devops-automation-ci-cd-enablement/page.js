'use client';
import Image from 'next/image';

export default function DevopsAutomationCiCdEnablementPage() {
  return (
    <div className="relative min-h-screen z-10">
      <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
        {/* 1 */}
        <section className="w-full py-12  mt-3 md:py-20 ">
          <div className="mx-auto flex flex-col md:flex-row items-center px-4">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Alpha Plus Scales Innovation with CI/CD Enablement
              </h2>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                Alpha Plus is a digital platform requiring enterprise-grade cloud infrastructure to support its production and development
                environments. The client needed a scalable, secure, and cost-optimized AWS setup capable of handling multiple microservices,
                ensuring zero downtime, and delivering seamless user experiences.
              </p>
              <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8">
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  80% faster
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  40%+ performance boost
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  4-week delivery
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                src="/casestudyimages/cs1.png"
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
              Alpha Plus is a digital platform requiring enterprise-grade cloud infrastructure to support its production and development
              environments. The client needed a scalable, secure, and cost-optimized AWS setup capable of handling multiple microservices,
              ensuring zero downtime, and delivering seamless user experiences.
            </p>
            <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              As the business grew and regulatory environments evolved, the need to modernize their AWS infrastructure became evident to
              support enhanced security, agility, scalability, and long-term cloud sustainability.
            </p>
          </div>
        </section>
        {/* 3 */}
        <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Business Challenge
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              Alpha Plus faced challenges with scalability, resource management, and infrastructure automation. Manual provisioning slowed
              down deployments, while the lack of modular architecture made maintenance complex and costly. Persistent storage for
              data-heavy workloads and secure file transfer solutions were critical requirements. The client needed a cloud-native
              infrastructure that could guarantee high availability, data persistence, and operational efficiency.
            </p>
          </div>

          {/* ✅ Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Design and deploy enterprise-grade AWS infrastructure.',
                icon: '👤',
                description: '',
              },
              {
                title: 'Ensure modular, scalable, and production-ready architecture.',
                icon: '🔁',
                description: '',
              },
              {
                title: 'Implement persistent storage solutions with high availability.',
                icon: '🛡️',
                description: '',
              },
              {
                title: 'Optimize costs with efficient resource provisioning.',
                icon: '📈',
                description: '',
              },
              {
                title: 'Provide secure file transfer and robust network isolation.',
                icon: '☁️',
                description: '',
              },
              {
                title: 'Implement CI/CD pipelines for automated deployments.',
                icon: '⚡',
                description: '',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#1f1d2b] text-left p-6 rounded-xl  shadow hover:shadow-lg transition ">
                <div className="w-10 h-10 flex items-center justify-center rounded-md bg-gn-primary text-white text-lg mb-3">
                  {item.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-300 mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
        {/* 4 */}
        <section className="w-full py-12  md:py-20">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Solution Design
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              Automated CI/CD pipelines for zero-downtime deployments.
            </p>
          </div>
          <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl">
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Modular architecture supporting multiple microservices.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Persistent storage integration with Amazon EFS.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              SFTPGO service integration for secure data persistence.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              AWS CodePipeline and CodeBuild for automated deployments.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              IAM Identity Center for role-based access control.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              AWS Security Hub for centralized monitoring.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Create a foundation for future AI/ML workloads and innovation by modernizing infrastructure in accordance with the AWS
              Well-Architected Framework.
            </p>
          </div>
        </section>
        {/* 5 */}
        <section className="w-full p-12  md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Solution Architecture
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              The solution was designed with a modular, scalable, and secure architecture that supports enterprise cloud operations and
              future expansion.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'IaC',
                description: 'Terraform (managing 109+ AWS resources across dev/prod)',
              },
              {
                title: 'Compute',
                description: 'Amazon ECS (Fargate) for containerized services',
              },
              {
                title: 'Database',
                description: 'Amazon RDS Aurora',
              },
              {
                title: 'Storage',
                description: 'Amazon EFS for persistent storage',
              },
              {
                title: 'Networking',
                description: 'AWS VPC with custom subnets & security groups',
              },

              {
                title: 'Load Balancing',
                description: 'Application Load Balancers for high availability',
              },
              {
                title: 'CI/CD',
                description: 'Automated pipelines for zero-downtime deployments',
              },
              {
                title: 'Security',
                description: 'Security groups, network isolation, IAM roles',
              },
              {
                title: 'Monitoring',
                description: 'AWS monitoring & scaling policies',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#1f1d2b] text-left p-6 rounded-xl  shadow hover:shadow-lg transition ">
                <h3 className="text-lg font-bold text-gn-primary mb-2 text-center">{item.title}</h3>
                <p className="text-gray-400 text-sm">
                  A single-account structure with minimal separation between development, staging, and production environments led to
                  deployment conflicts and increased operational risk.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8 */}
        <section className="w-full p-8 md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl mt-10">
          <div className="mx-auto flex flex-col items-center  px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Results & Outcomes
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              Scalability: Delivered production-ready infrastructure supporting multiple microservices.
            </p>

            <div className="mt-10 py-8 pl-8 pr-8 flex flex-col">
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className=" font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                  Zero Downtime:
                </span>
                Achieved seamless deployments with automated CI/CD pipelines.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className=" font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                  Cost Optimization:
                </span>
                Efficient provisioning minimized infrastructure costs.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className=" font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                  Data Persistence:
                </span>
                Secure EFS storage ensured durability of critical data.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className=" font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                  High Availability:
                </span>
                Load balancers and scaling policies improved uptime and performance.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className=" font-extra  bold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md">
                  Security:
                </span>
                Strong isolation and access controls safeguarded workloads.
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
              Through Terraform-driven automation and AWS best practices, ExpertsCloud successfully delivered a scalable, resilient, and
              cost-optimized infrastructure for Alpha Plus. The solution empowered the client with zero-downtime deployments, persistent
              storage, and enterprise-grade security, positioning Alpha Plus for future growth and innovation in a cloud-native environment.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
