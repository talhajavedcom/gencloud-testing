'use client';
import Image from 'next/image';

export default function AwsModernizationPage() {
  return (
    <div className="relative min-h-screen z-10">
      <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
        {/* 1 */}
        <section className="w-full py-12  mt-3 md:py-20 ">
          <div className="mx-auto flex flex-col md:flex-row items-center px-4">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Transforming Patrizia’s Reporting Workflows with AWS</h2>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                Transitioning to a CI/CD-enabled, multi-account AWS & EKS platform with automation, security, and governance at scale.
              </p>
              <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  80% faster reporting
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  40%+ performance boost reporting
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  4-week delivery reporting
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                src="/casestudyimages/cs6.png"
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
              Patrizia SE is a globally recognized real assets investment management firm headquartered in Germany. With a portfolio exceeding <span className='font-bold'>EUR 50 billion in assets under management</span> , the company serves institutional and private investors across Europe and other global markets. Patrizia SE is a global leader in real assets investment management, with a focus on sustainable and responsible investing.
              Patrizia's digital platform plays a mission-critical role in enabling secure, transparent, and efficient financial operations including asset reporting, compliance management, and investor communication.

            </p>
            <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">As the business grew and regulatory environments evolved, the need to modernize their AWS infrastructure became evident to support enhanced security, agility, scalability, and long-term cloud sustainability.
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
              Patrizia had originally adopted AWS through a monolithic EC2 and Elastic Beanstalk-based architecture to host its internal and client-facing digital finance applications. While functional in its early stages, the legacy architecture was increasingly unsuited to the firm’s evolving needs.
            </p>
          </div>

          {/* ✅ Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Lack of Environment Segregation', icon: '👤',
                description: 'Single-account structure with minimal separation between development staging and production environments led to deployment conflicts and increased operational risk.'
              },
              {
                title: 'Manual Operations', icon: '🔁',
                description: 'Infrastructure provisioning and deployments required manual coordination across teams, resulting in delayed releases, misconfigurations, and high operational overhead.'
              },
              {
                title: 'Inconsistent IAM Controls', icon: '🛡️',
                description: 'IAM policies had grown organically and lacked a unified structure, increasing the risk of over-privileged access and non-compliance with internal security standards.'
              },
              {
                title: 'Inconsistent IAM Controls', icon: '📈',
                description: 'As usage grew, EC2-based services lacked the elasticity and efficiency to handle variable load without incurring high costs.'
              },
              {
                title: 'Governance & Security Gaps', icon: '☁️',
                description: 'The existing architecture lacked centralized visibility into security posture, misconfigurations, and threats across the AWS environment.'
              },
              {
                title: 'Performance Issues', icon: '⚡',
                description: 'A single-account structure with minimal separation between development, staging, and production environments led to deployment conflicts and increased operational risk.'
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
                  A single-account structure with minimal separation between development, staging, and production environments led to deployment conflicts and increased operational risk.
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
              Patrizia had originally adopted AWS through a monolithic EC2 and Elastic Beanstalk-based architecture to host its internal and client-facing digital finance applications. While functional in its early stages, the legacy architecture was increasingly unsuited to the firm’s evolving needs.
            </p>
          </div>
          <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Migrate from EC2 to a containerized architecture using Amazon EKS to improve scalability and resource efficiency.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Implement infrastructure as code (IaC) using Terraform to ensure consistency and auditability of cloud infrastructure.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Introduce a multi-account governance model using AWS Control Tower and AWS Organizations for cleaner separation of workloads and centralized policy enforcement.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Establish robust CI/CD pipelines using AWS CodePipeline and CodeBuild to enable automated and reliable deployments.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Redesign identity and access management using IAM Identity Center, enforcing RBAC, MFA, and least privilege access.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Improve visibility into security and compliance with centralized monitoring through AWS Security Hub, GuardDuty, and AWS Config.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Create a foundation for future AI/ML workloads and innovation by modernizing infrastructure in accordance with the AWS Well-Architected Framework.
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
              The solution was designed with a modular, scalable, and secure architecture that supports enterprise cloud operations and future expansion.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Compute Layer',
                description:
                  'Amazon EKS (Elastic Kubernetes Service) deployed in each environment (Dev, Staging, Prod). Managed node groups with autoscaling policies based on load.'
              },
              {
                title: 'Infrastructure as Code (IaC)',
                description:
                  'All infrastructure provisioned via Terraform, stored in a version-controlled repository. GitOps principles applied to maintain audit trails and change control.'
              },
              {
                title: 'CI/CD Automation',
                description:
                  'AWS CodePipeline and CodeBuild used to automate build, test, and deployment workflows. Support for rolling deployments and environment-specific pipelines.'
              },
              {
                title: 'Networking & Security',
                description:
                  'Amazon VPC with segregated public/private subnets and NAT gateways. Network segmentation and strict security groups to control east-west and ingress traffic.'
              },
              {
                title: 'Governance Framework',
                description:
                  'AWS Control Tower deployed to manage baseline configurations and automate account provisioning. AWS Organizations used to create OUs for Dev, Staging, and Prod.'
              },
              {
                title: 'Identity and Access Management',
                description:
                  'IAM Identity Center configured with permission sets per role and team. Legacy IAM users refactored or migrated into Identity Center where feasible.'
              },
              {
                title: 'Observability & Threat Detection',
                description:
                  'AWS CloudWatch and CloudTrail enabled across all accounts for centralized monitoring and logging. AWS Config rules deployed to monitor drift and misconfiguration.'
              },
              {
                title: 'Caching & Performance',
                description: 'Amazon ElastiCache (Redis) introduced to offload frequent queries and improve latency.'
              },
            ]
              .map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#1f1d2b] text-left p-6 rounded-xl  shadow hover:shadow-lg transition "
                >
                  <h3 className="text-lg font-bold text-gn-primary mb-2 text-center">{item.title}</h3>
                  <p className="text-gray-400 text-sm">
                    A single-account structure with minimal separation between development, staging, and production environments led to deployment conflicts and increased operational risk.
                  </p>
                </div>
              ))}
          </div>
        </section>
        {/* 6 */}
        <section className="w-full py-12  md:py-20">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Architecture Overview
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              Patrizia had originally adopted AWS through a monolithic EC2 and Elastic Beanstalk-based architecture to host its internal and client-facing digital finance applications. While functional in its early stages, the legacy architecture was increasingly unsuited to the firm’s evolving needs.
            </p>
          </div>
          {/* object 1 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                High-Level Modernization Architecture</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                This diagram illustrates the complete modernization landscape, showing how various AWS services work together to create a containerized and automated deployment framework.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Migration from EC2/Elastic Beanstalk to Amazon EKS
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  ElastiCache added for caching layer
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Terraform used to provision infrastructure consistently
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  S3 buckets for logs, artifacts, and backups
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Integration with CodePipeline and CodeBuild
                </li>
              </ul>
              <a
                href="https://drive.google.com/file/d/1ECo6ybPZBVxa592q3xX7y40MopLvdtTN/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-3 py-1  text-white rounded bg-gn-primary">
                  View HD Image
                </button>
              </a>
            </div>
            <div className="w-full min-h-96 md:w-1/2 flex justify-center bg-white rounded-2xl">
              <Image
                src="/casestudyimages/image5.png"
                alt="AWS Modernization Illustration"
                width={420}
                height={350}
                className="w-100 h-auto rounded-2xl"
                priority
              />
            </div>
          </div>
          {/* object 2 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full min-h-96 md:w-1/2 flex justify-center bg-white rounded-2xl mr-4">
              <Image
                src="/casestudyimages/image1.png"
                alt="AWS Modernization Illustration"
                width={420}
                height={350}
                className="w-100 h-auto rounded-2xl"
                priority
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Environment Segregation Architecture</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                This diagram depicts the separation of workloads across dedicated Development, Staging, and Production environments.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Use of AWS Organizations and Control Tower to enforce account boundaries
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Organizational Units (OUs) created for each environment
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Dedicated EKS clusters per environment with isolated namespaces
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Distinct pipelines for each stage of development
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  SCPs enforced for least-privilege and compliance
                </li>
              </ul>
              <a
                href="https://drive.google.com/file/d/17p7ZGuS8qMQnfSEJTqeQnjV8BFOuzG4z/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-3 py-1 text-white rounded  bg-gn-primary">
                  View HD Image
                </button>
              </a>
            </div>

          </div>
          {/* object 3 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Network Architecture</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                The network layer ensures that each environment operates in a secure and isolated space, following AWS VPC best practices.
              </p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  VPCs with public and private subnets
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  NAT Gateways and route tables for controlled internet access
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  ALB/NLB for internal and external routing
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  DNS management with Route 53
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Secure service-to-service communication within EKS
                </li>
              </ul>
              <a
                href="https://drive.google.com/file/d/1s_QYSPpnOjGYBxQoa_amgk6LVuGCvSc4/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-3 py-1  text-white rounded bg-gn-primary">
                  View HD Image
                </button>
              </a>
            </div>
            <div className="w-full min-h-96 md:w-1/2 flex justify-center bg-white rounded-2xl">
              <Image
                src="/casestudyimages/image7.png"
                alt="AWS Modernization Illustration"
                width={420}
                height={350}
                className="w-100 h-auto rounded-2xl"
                priority
              />
            </div>
          </div>
          {/* object- 4 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full min-h-96 md:w-1/2 flex justify-center bg-white rounded-2xl mr-4">
              <Image
                src="/casestudyimages/image4.png"
                alt="AWS Modernization Illustration"
                width={420}
                height={350}
                className="w-100 h-auto rounded-2xl"
                priority
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                IAM & Security Architecturee
              </h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                This diagram outlines the identity and security model governing access to AWS accounts, environments, and services.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  IAM Identity Center (formerly AWS SSO) as the central access provider
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Role-based access and permission sets aligned to teams and environments
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Tag-based access control and policy boundaries
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  S3 buckets for logs, artifacts, and backups
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Integration with AWS Secrets Manager for credential storage
                </li>
              </ul>
              <a
                href="https://drive.google.com/file/d/1OoOhr9_uDFIfo1vB0ZVlC761OpR05iD7/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-3 py-1  text-white rounded bg-gn-primary">
                  View HD Image
                </button>
              </a>
            </div>

          </div>
          {/* object 5 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Modernizing Patrizia's AWS Infrastructure</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                This diagram illustrates the complete modernization landscape, showing how various AWS services work together to create a containerized and automated deployment framework.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  CoreDNS, kube-proxy, and VPC CNI plugin for network and service discovery

                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Fluent Bit or Fluentd for log forwarding to CloudWatch or S3

                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Kubernetes namespaces and RBAC enforcement

                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Metrics collected via Prometheus/Grafana (optional)
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Resilience and scaling strategies for high availability workloads

                </li>
              </ul>
              <a
                href="https://drive.google.com/file/d/1x_LJ036zxz-5BO5lL-5GwXhHkpcoUttV/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-3 py-1  text-white rounded bg-gn-primary">
                  View HD Image
                </button>
              </a>
            </div>
            <div className="w-full min-h-96 md:w-1/2 flex justify-center bg-white rounded-2xl">
              <Image
                src="/casestudyimages/image3.png"
                alt="AWS Modernization Illustration"
                width={420}
                height={350}
                className="w-100 h-auto rounded-2xl"
                priority
              />
            </div>
          </div>
        </section>
        {/* 7 */}
        <section className="w-full p-12  md:py-20 ">
          <div className="mx-auto flex flex-col items-center text-center px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Implementation Timeline
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              The solution was designed with a modular, scalable, and secure architecture that supports enterprise cloud operations and future expansion.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {[
              {
                week: "1",
                title: 'Infrastructure Setup',
                description: 'EKS cluster setup, network provisioning, Control Tower deployment'
              },
              {
                week: "2",
                title: 'Infrastructure Setup',
                description: 'Terraform module finalization, IAM Identity Center configuration, containerization of application'
              },

              {
                week: "3",
                title: 'Infrastructure Setup',
                description: 'CI/CD implementation, ElastiCache configuration, security baselining'
              },

              {
                week: "4",
                title: 'Infrastructure Setup',
                description: 'Testing, validation, documentation, and stakeholder handover'
              },
            ]
              .map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#1f1d2b] text-left p-6 rounded-xl  shadow hover:shadow-lg transition "
                >
                  <div className="flex">
                    <div className="w-[15%]">
                      <div className=" w-13 h-13 flex items-center font-bold justify-center rounded-full bg-gn-primary text-white text-lg mb-3">
                        0{item.week}
                      </div>
                    </div>
                    <div className="w-[85%]"> <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div className="w-full sm:w-1/2 text-left">
                        <h1 className="text-xl font-bold text-gray-300 mb-2">{item.title}</h1>
                      </div>
                      <div className="w-full sm:w-1/2 flex justify-end">
                        <div className="w-20 h-8 flex items-center justify-center rounded-full bg-gn-primary text-white text-lg mb-3">
                          Week {item.week}
                        </div>
                      </div>
                    </div>
                      <p className="text-gray-400 text-sm max-w-2xl">
                        A single-account structure with minimal separation between development, staging, and production environments led to deployment conflicts and increased operational risk.
                      </p></div>
                  </div>



                </div>
              ))}
          </div>
        </section>

        {/* 8 */}
        <section className="w-full p-8 md:py-20 bg-[#382e415d] border border-gray-700 rounded-xl">
          <div className="mx-auto flex flex-col items-center  px-4">
            <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Results & Outcomes
            </h2>
            <p className="mt-4 max-w-3xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md text-center">
              The POC successfully achieved all key goals and demonstrated measurable benefits in both operational performance and cloud maturity.
            </p>

            <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                80% reduction in time to provision and configure infrastructure via Terraform
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                30–40% performance improvement observed due to containerization and caching
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Improved security posture with unified access control and automated threat detection</p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Streamlined deployments via CI/CD pipelines reduced release time from days to minutes
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Redesign identity and access management using IAM Identity Center, enforcing RBAC, MFA, and least privilege access.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Full multi-account governance model adopted, enabling better cost tracking, compliance, and resource isolation
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Clear separation of concerns between environments and teams using namespaces, OUs, and RBAC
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
              Through this engagement, Patrizia transformed its legacy infrastructure into a modern, scalable, and secure AWS-native architecture. With a strong foundation in place, the company is now positioned to support ongoing digital initiatives including analytics, AI/ML, and real-time financial operations.
            </p>



            <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              The POC also serves as a replicable blueprint for broader cloud modernization across the enterprise, leveraging GenClouds' proven approach to AWS architecture, DevOps, and security governance.

            </p>

          </div>



        </section>
      </div>
    </div>
  );
}