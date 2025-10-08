  'use client';
  import Image from 'next/image';

  export default function empoweringPatriziaWithDevopsAutomation() {
    return (
      <div className="relative min-h-screen z-10">
        <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
          {/* 1 */}
          <section className="w-full py-12  mt-3 md:py-20 ">
            <div className="mx-auto flex flex-col md:flex-row items-center px-4">
              <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
             <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
             Empowering Patrizia with DevOps Automation
             </h2>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Patrizia, a leading real estate management firm, needed to streamline its reporting workflows and accelerate software delivery. The existing manual deployment processes were time-consuming, error-prone, and lacked automation. The goal was to implement DevOps automation and CI/CD pipelines to improve deployment speed, operational efficiency, and reliability.
                </p>
                <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    CI/CD automation
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Infrastructure as Code
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Monitoring and rollback
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <Image
                  src="/casestudyimages/cs20.png"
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
                Patrizia, a leading real estate management firm, needed to streamline its reporting workflows and accelerate software delivery. The existing manual deployment processes were time-consuming, error-prone, and lacked automation. The goal was to implement DevOps automation and CI/CD pipelines to improve deployment speed, operational efficiency, and reliability.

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
                Prior to DevOps modernization, Patrizia faced manual deployments causing delays and errors, limited collaboration between teams, inconsistent performance across environments, difficulty implementing automated testing and monitoring, and challenges scaling deployment workflows as the platform grew.
              </p>
            </div>

            {/* ✅ Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Manual Deployments', icon: '🛠️', description: 'Delays and frequent errors due to manual steps.' },
                { title: 'Team Silos', icon: '👥', description: 'Limited collaboration between dev and ops.' },
                { title: 'Env Inconsistency', icon: '🌐', description: 'Performance varied across environments.' },
                { title: 'Testing & Monitoring', icon: '🧪', description: 'Hard to automate tests and observability.' },
                { title: 'Scaling Workflows', icon: '📈', description: 'Deployment process didn’t scale with growth.' },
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
                Implement CI/CD pipelines and IaC, improve collaboration, reduce errors and increase release frequency, and integrate monitoring, alerts, and automated rollback for resilience.
              </p>
            </div>
            <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Implement CI/CD pipelines to automate builds, testing, and deployments.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Enable Infrastructure-as-Code (IaC) for repeatable provisioning.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Improve collaboration across development, QA, and operations.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Reduce deployment errors and increase release frequency.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Integrate monitoring, alerts, and automated rollback mechanisms.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Validate addresses accurately using Google Maps API.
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
                ExpertsCloud designed a DevOps automation framework for Patrizia with the following elements:</p>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'CI/CD Pipelines',
                  description:
                    'AWS CodePipeline, CodeBuild, and CodeDeploy automate delivery.'
                },
                {
                  title: 'Infrastructure-as-Code',
                  description:
                    'AWS CloudFormation templates for repeatable deployments.'
                },
                {
                  title: 'Automated Testing',
                  description:
                    'Quality gates at each pipeline stage for reliability.'
                },
                {
                  title: 'Monitoring & Logging',
                  description:
                    'CloudWatch and CloudTrail for visibility and alerting.'
                },
                {
                  title: 'Version Control & Rollback',
                  description:
                    'Branch strategy and automated rollback for HA.'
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
                CI/CD, IaC, monitoring/logging, version control strategy, and security for automated, reliable delivery.
              </p>
            </div>
            {/* object 1 */}
            <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
              <div className="w-full  flex flex-col justify-center mb-8 gap-8 md:mb-0">
                <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                  Platform Architecture</h6>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Key components across automation, infrastructure, observability, collaboration, and security.</p>
                <ul className="flex flex-col gap-2" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    CI/CD & Automation: AWS CodePipeline, CodeBuild, CodeDeploy
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Infrastructure-as-Code: CloudFormation for repeatable deployments
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Monitoring & Logging: CloudWatch, CloudTrail, Lambda for alerts/automation
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Version Control & Collaboration: Git repo management and branch strategy
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Security & Compliance: IAM roles, RBAC, encryption for pipelines/environments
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
                Patrizia realized faster deployments, improved collaboration, higher reliability, greater efficiency, and scalable workflows.
              </p>

              <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Faster Deployments: Release cycles reduced from days to hours.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Improved Collaboration: Dev, QA, and ops now work seamlessly.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Higher Reliability: Automated testing and rollback minimized errors.</p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Operational Efficiency: Less manual intervention and overhead.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Scalability: Workflows scale with platform growth.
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
                The DevOps Automation and CI/CD Enablement project transformed Patrizia’s deployment processes into an automated, reliable, and scalable system. Leveraging AWS DevOps services accelerated software delivery, reduced errors, and improved operational efficiency, positioning Patrizia for continuous innovation and growth.
              </p>
            </div>
          </section>
        </div>
      </div>
    );
  }