'use client';
import Image from 'next/image';

export default function IotDeviceManagementAndDataProcessingPage() {
  return (
    <div className="relative min-h-screen z-10">
      <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
        {/* 1 */}
        <section className="w-full py-12  mt-3 md:py-20 ">
          <div className="mx-auto flex flex-col md:flex-row items-center px-4">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Real-Time Backup Power Management for Electrafy</h2>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                An IoT-powered mobile application enabling users to monitor and manage backup power systems in real time through intelligent device management and cloud-based data processing.
              </p>
              <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Real-time monitoring
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Instant alerts
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Energy analytics
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                src="/casestudyimages/cs3.png"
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
              Electrafy is an IoT-powered mobile application enabling users to monitor and manage backup power systems in real time. The platform combines intelligent IoT device management with cloud-based data processing to provide instant alerts, battery health updates, and energy usage analytics. Designed with a modern, intuitive UI, Electrafy ensures seamless hardware-to-cloud-to-app integration for reliable energy monitoring.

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
              Managing backup power systems manually created challenges such as delayed responses to power outages, difficulty processing IoT data in real time, and ensuring secure connectivity between devices and mobile app.
            </p>
          </div>

          {/* ✅ Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Delayed Response Times', icon: '⏰',
                description: 'Delayed responses to power outages and battery issues.'
              },
              {
                title: 'Real-time Data Processing', icon: '📊',
                description: 'Difficulty collecting, processing, and analyzing IoT data in real time.'
              },
              {
                title: 'Secure Connectivity', icon: '🔒',
                description: 'Ensuring secure and reliable connectivity between IoT devices and mobile app.'
              },
              {
                title: 'Scalability Concerns', icon: '📈',
                description: 'Scalability concerns for adding more devices and users in the future.'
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
              The engagement focused on creating a comprehensive IoT solution that would enable real-time monitoring, secure data processing, and scalable device management for backup power systems.
            </p>
          </div>
          <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Implement real-time IoT device management for monitoring backup systems.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Collect, process, and store IoT-generated data securely in the cloud.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Provide instant alerts for battery changes and system activations.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Enable detailed analytics for energy usage and device performance.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Ensure scalable, reliable, and secure device-to-cloud-to-app workflows.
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
              ExpertsCloud developed Electrafy as a cloud-connected IoT platform with mobile integration, featuring real-time device management, cloud-based data processing, and secure communication protocols.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Real-time IoT Device Management',
                description:
                  'Real-time IoT device management, including status monitoring and configuration updates.'
              },
              {
                title: 'Cloud-based Data Processing',
                description:
                  'Cloud-based data processing pipelines for energy usage and battery health analytics.'
              },
              {
                title: 'Push Notifications',
                description:
                  'Push notifications for instant alerts and system events.'
              },
              {
                title: 'Secure Communication',
                description:
                  'Secure communication protocols between IoT hardware, cloud, and mobile app.'
              },
              {
                title: 'Data Visualization',
                description:
                  'Data visualization tools for historical trends and performance insights.'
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
              The architecture integrates IoT devices with cloud infrastructure and mobile applications, ensuring secure data flow from hardware to cloud to app for comprehensive energy monitoring.
            </p>
          </div>
          {/* object 1 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full  flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                IoT to Cloud Architecture</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                The architecture demonstrates the complete data flow from IoT devices through cloud processing pipelines to mobile applications, ensuring real-time monitoring and analytics.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Frontend: React Native mobile app with dashboards and notifications
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Backend: Node.js APIs handling IoT data ingestion and processing
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  IoT Integration: Cloud-based communication for device management
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Infrastructure: Cloud pipelines for real-time processing and storage
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Security: Encrypted data transfer and secure device authentication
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
              The IoT Device Management and Data Processing solution successfully enhanced Electrafy's capabilities by combining intelligent device control with cloud analytics.
            </p>

            <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Real-Time Device Management: Administrators and users can monitor and control devices instantly.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Proactive Alerts: Immediate notifications improved response to outages and battery issues.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Data Processing & Insights: Analytics on energy usage and device health supported optimization decisions.</p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                User Experience: Intuitive mobile app interface enhanced adoption and engagement.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Scalability: Cloud-based IoT architecture supports growing device networks and future enhancements.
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
              The IoT Device Management and Data Processing solution successfully enhanced Electrafy's capabilities by combining intelligent device control with cloud analytics. Users gained real-time monitoring, proactive alerts, and actionable insights, while the platform's scalable architecture ensures readiness for future IoT expansions and advanced data-driven innovations.
            </p>

          </div>



        </section>
      </div>
    </div>
  );
}