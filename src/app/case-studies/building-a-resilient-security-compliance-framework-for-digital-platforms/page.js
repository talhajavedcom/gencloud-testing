  'use client';
  import Image from 'next/image';

  export default function buildingAResilientSecurityComplianceFrameworkForDigitalPlatforms() {
    return (
      <div className="relative min-h-screen z-10">
        <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
          {/* 1 */}
          <section className="w-full py-12  mt-3 md:py-20 ">
            <div className="mx-auto flex flex-col md:flex-row items-center px-4">
              <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
             <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
             Building a Resilient Security & Compliance Framework for Digital Platforms
             </h2>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Alpha Plus, a rapidly growing digital platform, required a robust security and compliance framework to safeguard sensitive customer data, ensure regulatory compliance, and maintain business continuity. The objective was to establish a scalable, resilient, and audit-ready cloud environment that could meet strict regulatory standards while supporting the client’s long-term growth.
                </p>
                <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Robust security & compliance
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Audit-ready, scalable cloud
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Data protection & business continuity
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <Image
                  src="/casestudyimages/cs18.png"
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
                Alpha Plus, a rapidly growing digital platform, required a robust security and compliance framework to safeguard sensitive customer data, ensure regulatory compliance, and maintain business continuity. The objective was to establish a scalable, resilient, and audit-ready cloud environment that could meet strict regulatory standards while supporting the client’s long-term growth.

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
                Before the implementation of a structured security framework, Alpha Plus faced growing cyber threats, compliance gaps (HIPAA, GDPR, PCI DSS), lack of centralized governance and audit readiness, limited real-time visibility into threats, and low security awareness across employees.
              </p>
            </div>

            {/* ✅ Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Cyber Threats', icon: '🛡️',
                  description: 'Increasing risk of attacks and data breaches.'
                },
                {
                  title: 'Compliance Gaps', icon: '📜',
                  description: 'HIPAA, GDPR, PCI DSS requirements not fully met.'
                },
                {
                  title: 'Weak Governance', icon: '🏛️',
                  description: 'No centralized GRC and audit readiness.'
                },
                {
                  title: 'Low Visibility', icon: '👀',
                  description: 'Limited detection of real-time threats and anomalies.'
                },
                {
                  title: 'Human Risk', icon: '👤',
                  description: 'Lack of employee security awareness and training.'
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
                Conduct a full security and risk assessment; align processes with HIPAA, GDPR, PCI DSS, ISO 27001; implement multi-layered cloud security; strengthen data protection (encryption, access controls, DLP); establish continuous monitoring and automated incident response; build GRC policies and audit docs; train employees.
              </p>
            </div>
            <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Conduct a full security and risk assessment of existing infrastructure.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Align business processes with HIPAA, GDPR, PCI DSS, ISO 27001.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Implement a multi-layered cloud security architecture.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Strengthen data protection with encryption, access controls, and DLP strategies.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Establish continuous monitoring, real-time alerts, and automated incident response.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Build GRC policies, audit documentation, and training programs.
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
                ExpertsCloud designed a comprehensive Security & Compliance Framework tailored to Alpha Plus:</p>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Security Assessments',
                  description:
                    'Penetration testing, vulnerability scans, and compliance audits.'
                },
                {
                  title: 'Identity & Access',
                  description:
                    'IAM with least-privilege access and MFA enforcement.'
                },
                {
                  title: 'Encryption & DLP',
                  description:
                    'Encryption at rest/in transit, secure key management, and DLP.'
                },
                {
                  title: 'Network & APIs',
                  description:
                    'Segmented network, firewall rules, secure API integrations.'
                },
                {
                  title: 'SIEM & Detection',
                  description:
                    'Integrated SIEM for continuous monitoring and threat detection.'
                },
                {
                  title: 'IR & Training',
                  description:
                    'Incident response playbooks, automated remediation, and awareness training.'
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
                Architecture spans IAM, encryption, monitoring, compliance alignment, incident response, and governance.
              </p>
            </div>
            {/* object 1 */}
            <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
              <div className="w-full flex flex-col justify-center mb-8 gap-8 md:mb-0">
                <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                  Platform Architecture</h6>
                <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                  Key components across identity, encryption, monitoring, compliance, incident response, and governance.</p>
                <ul className="flex flex-col gap-2" >
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Identity & Access Management: AWS IAM, MFA, role-based access controls
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Encryption & Data Protection: AWS KMS, TLS, backup & DLP policies
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Monitoring & Logging: CloudTrail, GuardDuty, CloudWatch, SIEM integration
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Compliance Frameworks: HIPAA, GDPR, PCI DSS, ISO 27001 alignment
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Incident Response: Automated playbooks with AWS Lambda & alerting
                  </li>
                  <li className="flex items-center text-gray-400 text-sm md:text-base">
                    <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                    Governance: Centralized policies, audit-ready reports, and access logs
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
                The framework improved compliance readiness, security posture, data protection, efficiency, trust, and scalability.
              </p>

              <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Regulatory Compliance: Achieved readiness for HIPAA, GDPR, PCI DSS, and SOC 2 audits.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Improved Security Posture: Proactive threat detection reduced risk exposure.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Data Protection: End-to-end encryption secured sensitive data.</p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Operational Efficiency: Automated monitoring/response minimized downtime.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Customer Trust: Strong security reputation increased confidence.
                </p>
                <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Scalability: Framework scales with business growth.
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
                Through GenClouds’ Security & Compliance Framework, Alpha Plus transformed its cloud infrastructure into a highly secure, compliant, and resilient environment. By combining proactive risk management, continuous monitoring, and global regulatory alignment, Alpha Plus minimized risks, improved audit readiness, and enhanced customer trust—positioning the client for sustainable growth with security as a core strategy.
              </p>

            </div>



          </section>
        </div>
      </div>
    );
  }