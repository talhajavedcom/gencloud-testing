'use client';
import Image from 'next/image';

export default function AiPoweredChatbotVirtualAssistantPage() {
  return (
    <div className="relative min-h-screen z-10">
      <div className="max-w-[1400px] mx-auto px-4 py-10 pt-22 z-20">
        {/* 1 */}
        <section className="w-full py-12  mt-3 md:py-20 ">
          <div className="mx-auto flex flex-col md:flex-row items-center px-4">
            <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h2 className="pb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              AI-Driven Knowledge Management & Virtual Assistance
                </h2>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                An AI-powered platform designed to help organizations answer detailed questions about their company, products, and services instantly using ChatGPT technology.
              </p>
              <ul className="flex flex-col sm:flex-row flex-wrap gap-2  sm:gap-8" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Real-time knowledge retrieval
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Context-aware responses
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  24/7 virtual assistance
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <Image
                src="/casestudyimages/cs2.png"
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
              Accent Assist is an AI-powered platform designed to help organizations answer detailed questions about their company, products, and services instantly. Powered by ChatGPT, the solution acts like a virtual team of experts available 24/7, providing intelligent responses, content generation, and messaging support to enhance productivity and customer engagement.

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
              Organizations often struggle with providing consistent, on-demand answers to complex questions related to their business operations, products, and services. Traditional knowledge bases and FAQs lack adaptability, while manual support teams cannot always scale efficiently.
            </p>
          </div>

          {/* ✅ Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Real-time Query Handling', icon: '⏱️',
                description: 'Handle detailed and context-aware queries in real time.'
              },
              {
                title: 'Content Generation', icon: '📝',
                description: 'Generate high-quality content and messaging on demand.'
              },
              {
                title: 'Scalability Requirements', icon: '📈',
                description: 'Scale to support multiple users simultaneously.'
              },
              {
                title: 'User Experience', icon: '👤',
                description: 'Deliver an intuitive and user-friendly experience.'
              },
              {
                title: 'Technology Integration', icon: '🔗',
                description: 'Integrate seamlessly with modern web technologies.'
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
              The client required an AI-driven system that could handle complex queries, generate content, and provide scalable solutions for modern business needs.
            </p>
          </div>
          <div className="mt-10 bg-white py-8 pl-8 pr-8 border border-gray-700 rounded-xl" >
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Design and build an AI-driven Q&A system powered by ChatGPT.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Provide real-time, context-aware responses to business-related queries.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Implement a scalable frontend for intuitive user interaction.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Ensure the backend can efficiently manage requests and serve multiple users.
            </p>
            <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
              Deliver a system that improves content generation workflows for internal and external use.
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
              ExpertsCloud developed Accent Assist using modern web technologies with AI integration at its core. The solution design included ChatGPT integration, React.js frontend, and AdonisJS backend.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'ChatGPT Integration',
                description:
                  'Core engine for handling detailed queries and content generation.'
              },
              {
                title: 'Frontend',
                description:
                  'React.js for a clean, responsive, and user-friendly interface.'
              },
              {
                title: 'Backend',
                description:
                  'AdonisJS (Node.js) to manage API requests, handle sessions, and ensure scalability.'
              },
              {
                title: 'Scalability',
                description:
                  'Optimized backend to handle multiple concurrent AI queries efficiently.'
              },
              {
                title: 'User Experience',
                description:
                  'Intuitive design for employees and clients to quickly interact with the AI.'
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
              The architecture follows a modern web application pattern with AI integration, featuring a React.js frontend, AdonisJS backend, and ChatGPT API integration for intelligent responses.
            </p>
          </div>
          {/* object 1 */}
          <div className="mx-auto flex my-6 px-8 py-12 flex-col md:flex-row items-center bg-[#382e415d]  border rounded-4xl">
            <div className="w-full  flex flex-col justify-center mb-8 gap-8 md:mb-0">
              <h6 className="text-2xl md:text-3xl lg:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
                Application Workflow</h6>
              <p className="max-w-3xl mx-auto md:mx-0 text-base md:text-mdg text-gray-400 dark:text-gray-400 drop-shadow-md">
                The workflow demonstrates how user queries flow through the system: User Query (Frontend) → Backend (AdonisJS) → ChatGPT AI Processing → Response → Frontend Display.</p>
              <ul className="flex flex-col gap-2" >
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Frontend: React.js (UI/UX, real-time interaction)
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Backend: AdonisJS (Node.js APIs, request handling, scalability)
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  AI Engine: ChatGPT API integration for intelligent responses
                </li>
                <li className="flex items-center text-gray-400 text-sm md:text-base">
                  <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                  Security: Secure API calls with authentication and role-based access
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
              The Accent Assist project successfully delivered an AI-powered Q&A platform that transformed how the organization handles business queries and content generation.
            </p>

            <div className="mt-10 py-8 pl-8 pr-8 flex flex-col" >
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Instant Expert Responses: Delivered real-time, AI-powered answers to detailed company, product, and service queries.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Content Generation: Streamlined the creation of messaging, marketing copy, and support responses.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Scalability: Successfully supported multiple users with concurrent queries.</p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                User Engagement: Improved customer and employee interaction through intuitive AI assistance.
              </p>
              <p className="mt-4 text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
                <span className="inline-block w-2 h-2 bg-gn-primary rounded-full mr-2"></span>
                Productivity: Reduced dependency on manual intervention by centralizing expertise into an AI-driven platform.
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
              The Accent Assist project empowered the client with an AI-based solution that consolidated organizational knowledge into a single, scalable platform. By leveraging ChatGPT, React.js, and AdonisJS, ExpertsCloud delivered a system capable of handling complex queries, generating content, and providing real-time expert-level responses.
            </p>

            <p className=" mt-4 max-w-5xl text-base md:text-md text-gray-600 dark:text-gray-400 drop-shadow-md ">
              The project enhanced productivity, improved engagement, and set the foundation for future AI-driven business tools.
            </p>

          </div>



        </section>
      </div>
    </div>
  );
}