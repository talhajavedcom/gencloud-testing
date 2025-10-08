  'use client';
  import Image from 'next/image';

  export default function strengtheningSecurityComplianceForPatriziasAwsInfrastructure() {
    return (
      <div className="relative min-h-screen z-10">
        <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
          {/* 1 */}
          <section className="w-full py-12  mt-3 md:py-20 ">
            <div className="mx-auto flex flex-col md:flex-row items-center px-4">
              <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
             <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
             Strengthening Security & Compliance for Patrizia’s AWS Infrastructure
             </h2>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                Patrizia, a leading real estate management firm, aimed to strengthen the security and compliance posture of its AWS infrastructure. The objective was to implement a robust security and compliance framework to protect sensitive data, enforce governance policies, and ensure adherence to regulatory standards.
                </p>
                <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Security and compliance framework
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Role-based access control (RBAC)
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Encryption and continuous monitoring
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <Image
                  src="/casestudyimages/cs17.png"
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
                Patrizia, a leading real estate management firm, aimed to strengthen the security and compliance posture of its AWS infrastructure. The objective was to implement a robust security and compliance framework to protect sensitive data, enforce governance policies, and ensure adherence to regulatory standards.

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
                Prior to implementing a formal framework, Patrizia faced exposure to security threats and vulnerabilities, difficulty maintaining regulatory compliance for sensitive data, limited visibility into access control, audit trails, and activity logs, and risks from unstandardized security practices across workloads.
              </p>
            </div>

            {/* ✅ Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Threat Exposure', icon: '🛡️',
                  description: 'Potential vulnerabilities across AWS resources.'
                },
                {
                  title: 'Compliance Gaps', icon: '📜',
                  description: 'Challenges maintaining regulatory compliance for sensitive data.'
                },
                {
                  title: 'Limited Visibility', icon: '👀',
                  description: 'Insufficient access control, audit trails, and activity logs.'
                },
                {
                  title: 'Unstandardized Practices', icon: '⚙️',
                  description: 'Inconsistent security configurations across workloads.'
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
                Establish a comprehensive security and compliance framework aligned with AWS best practices; enforce RBAC and least-privilege; ensure encryption at rest and in transit; implement continuous monitoring and auditing; and maintain compliance with regulations and governance policies.
              </p>
            </div>
            <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Establish security/compliance framework aligned with AWS best practices.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Enforce RBAC and least-privilege IAM policies.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Ensure encryption at rest and in transit (KMS, TLS).
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Implement continuous monitoring, logging, and auditing.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Maintain compliance with regulations and internal governance.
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
                ExpertsCloud designed and implemented a security and compliance framework leveraging AWS services:</p>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'IAM Roles & Policies',
                  description:
                    'Defined secure, role-based access and least-privilege controls.'
                },
                {
                  title: 'Encryption Everywhere',
                  description:
                    'S3, RDS, and EBS encrypted with AWS KMS and enforced TLS.'
                },
                {
                  title: 'Audit & Monitoring',
                  description:
                    'CloudTrail and CloudWatch for continuous auditing and observability.'
                },
                {
                  title: 'Network Security',
                  description:
                    'Security groups, VPC segmentation, and network access controls.'
                },
                {
                  title: 'Automated Compliance',
                  description:
                    'Automated reporting and alerts for potential policy violations.'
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
                Architecture spans compute security, encrypted storage, segmented networking, and automated monitoring and compliance.
              </p>
            </div>
            {/* object 1 */}
            <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
              <div className="w-full flex flex-col justify-center mb-8 gap-8 md:mb-0">
                <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                  Platform Architecture</h6>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Key components across compute, storage, networking/security, and monitoring/automation.</p>
                <ul className="flex flex-col gap-2" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Compute & Applications: EC2 secured via security groups and IAM roles
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Storage & Databases: S3, RDS, EBS with KMS encryption and versioning
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Networking & Security: VPC segmentation, IAM policies, Security Groups, NACLs
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Monitoring & Automation: CloudTrail, CloudWatch, AWS Config, Lambda for automated compliance
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Workflow: User → AWS Lex → Pricing Engine → HubSpot → Postmark → Confirmation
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
                The framework improved security, compliance, transparency, efficiency, and scalability.
              </p>

              <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Instant Quotes: Users receive personalized cleaning service pricing in real time.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Lead Management: Automated HubSpot integration improved sales pipeline efficiency.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Email Automation: Instant confirmations reduced drop-offs and improved engagement.</p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  User Experience: Responsive chatbot interface increased interaction and reduced form fatigue.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Address Accuracy: Google Maps API minimized errors in location details.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Conversion Rates: More visitors converted into qualified leads through AI-powered interaction.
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
                The AWS Security and Compliance Framework transformed Patrizia’s infrastructure into a secure, governed, and compliant environment. Leveraging AWS best practices protected sensitive data, enforced policies, and maintained regulatory compliance for trusted operations.
              </p>

            </div>



          </section>
        </div>
      </div>
    );
  }