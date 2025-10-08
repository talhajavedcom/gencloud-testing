'use client';
import CardSwap, { Card } from './CardSwap';

const ServiceHeroSwap = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0f1b] via-black to-[#1b1b29] overflow-hidden px-4 md:px-12">
      <div className="text-center mb-12 z-10">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-200 animate-fade-in">
          Tools & Brands We Work With
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-gray-300 text-lg">
          Discover scalable, secure, and future-ready solutions tailored for modern businesses.
        </p>
      </div>

      <div style={{ height: '600px', position: 'relative' }} className="z-0">
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          pauseOnHover={false}
        >
          {/* Stack 1 - Intro */}
          <Card>
            <div className="text-white p-6 space-y-4 flex flex-col items-center justify-center h-full">
              <div className="w-12 h-12 rounded-full bg-purple-500/30 backdrop-blur-sm" />
              <h3 className="text-2xl font-semibold">Explore Our Services</h3>
              <p className="text-sm text-gray-300 text-center max-w-sm">
                We provide tailored technology services that help you grow, scale, and transform with confidence.
              </p>
            </div>
          </Card>

          {/* Stack 2 - Managed Services */}
          <Card>
            <div className="text-white p-6 space-y-4 flex flex-col items-center justify-center h-full">
              <div className="w-12 h-12 rounded-full bg-purple-600/40 backdrop-blur-sm" />
              <h3 className="text-2xl font-semibold">Managed Services</h3>
              <p className="text-sm text-gray-300 text-center max-w-sm">
                End-to-end operations support: monitoring, automation, patching, cloud cost optimization & 24/7 support.
              </p>
            </div>
          </Card>

          {/* Stack 3 - Professional Services */}
          <Card>
            <div className="text-white p-6 space-y-4 flex flex-col items-center justify-center h-full">
              <div className="w-12 h-12 rounded-full bg-purple-700/40 backdrop-blur-sm" />
              <h3 className="text-2xl font-semibold">Professional Services</h3>
              <p className="text-sm text-gray-300 text-center max-w-sm">
                Expert-led cloud architecture, consulting, DevOps practices, migrations, and modernization initiatives.
              </p>
            </div>
          </Card>
        </CardSwap>
      </div>
    </section>
  );
};

export default ServiceHeroSwap;
