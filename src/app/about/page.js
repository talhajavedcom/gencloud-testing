'use client';
import Image from 'next/image';
import { Cloud, Shield, Users, Globe, Award, Clock, Linkedin as LinkedIn, Twitter, Github, Mail } from 'lucide-react';
import AOSWrapper from '@/components/AOSWrapper';
import system from '../../assets/system.svg';
import { teamMembers } from '@/constants';

const About = () => {
  return (
    <div className="min-h-screen">
      <AOSWrapper />
      <section className="relative pt-40 overflow-hidden">
        <div className="absolute inset-0 " />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16" data-aos="fade-up">
            
            {/* Left Content */}
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                About <span className=" text-purple-400">GEN CLOUDS</span>
              </h1>
              <p className="max-w-3xl mx-auto md:mx-0 text-lg text-gray-600 dark:text-gray-300">
                Empowering businesses through innovative cloud solutions and digital transformation
              </p>
            </div>

            {/* Right Image */}
            <div className="relative w-full md:w-auto md:ml-auto animate-fade-in">
              <Image
                src="/icons/about-us.png"
                alt="About GEN CLOUDS"
                width={500}
                height={500}
                className="object-contain w-full h-auto max-w-lg md:max-w-xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-center">
            <div className="space-y-6" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Transforming Businesses Through Cloud Innovation</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                GEN CLOUDS is a leading cloud solutions provider, specializing in AWS cloud services, digital transformation, and enterprise
                modernization. We combine technical expertise with business acumen to deliver scalable, secure, and innovative solutions.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-8">
                <div className="flex flex-col items-center gap-3" data-aos="fade-up" data-aos-delay="100">
                  <Award className="w-6 h-6 text-gn-primary dark:text-purple-400" />
                  <span className="text-gray-700 dark:text-gray-300 text-center">AWS Certified Partner</span>
                </div>
                <div className="flex flex-col items-center gap-3" data-aos="fade-up" data-aos-delay="200">
                  <Users className="w-6 h-6 text-gn-primary dark:text-purple-400" />
                  <span className="text-gray-700 dark:text-gray-300 text-center">Expert Team</span>
                </div>
                <div className="flex flex-col items-center gap-3" data-aos="fade-up" data-aos-delay="300">
                  <Globe className="w-6 h-6 text-gn-primary dark:text-purple-400" />
                  <span className="text-gray-700 dark:text-gray-300 text-center">Global Presence</span>
                </div>
                <div className="flex flex-col items-center gap-3" data-aos="fade-up" data-aos-delay="400">
                  <Shield className="w-6 h-6 text-gn-primary dark:text-purple-400" />
                  <span className="text-gray-700 dark:text-gray-300 text-center">Security First</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div
              className="p-8 rounded-2xl shadow-lg bg-white dark:bg-gray-900 transition-all duration-300 hover:shadow-xl"
              data-aos="fade-up"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To empower organizations with cutting-edge cloud solutions that drive innovation, efficiency, and growth. We strive to be
                the trusted partner in every organization's digital transformation journey.
              </p>
            </div>
            <div
              className="p-8 rounded-2xl shadow-lg bg-white dark:bg-gray-900 transition-all duration-300 hover:shadow-xl"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To be the global leader in cloud transformation, setting new standards in innovation, security, and customer success in the
                digital era.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Why to choose <span className=" text-purple-400">GEN CLOUDS</span>
            </h1>{' '}
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
              We combine technical excellence with business understanding to deliver exceptional results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Cloud className="w-8 h-8 text-gn-primary dark:text-purple-400" />,
                title: 'Cloud-Native Expertise',
                description: 'Deep expertise in AWS services, DevOps, and cloud security to accelerate your innovation.',
              },
              {
                icon: <Shield className="w-8 h-8 text-gn-primary dark:text-purple-400" />,
                title: 'Security First',
                description: 'Enterprise-grade security practices and compliance standards to protect your business.',
              },
              {
                icon: <Clock className="w-8 h-8 text-gn-primary dark:text-purple-400" />,
                title: '24/7 Support',
                description: 'Round-the-clock technical support and monitoring to ensure your systems run smoothly.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="mb-4 transform transition-transform duration-300 group-hover:scale-110">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Our <span className=" text-purple-400">Team</span>
            </h1>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">Meet the experts behind our success</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-md flex flex-col items-center p-6 transition-all duration-300 hover:shadow-xl"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative w-28 h-28 mb-4">
                  <Image src={member.image} alt={member.name} fill className="object-cover rounded-full border-4 border-gn-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white text-center mb-1 tracking-wide">{member.name}</h3>
                <p className="text-gn-primary dark:text-purple-400 text-center text-sm mb-3">{member.role}</p>
                <div className="flex justify-center gap-4 mt-2">
                  <a
                    href={member.social.facebook}
                    className="text-gn-primary   dark:hover:text-white   transition-colors"
                    aria-label="Facebook"
                  >
                    <Mail size={22} />
                  </a>
                  <a href={member.social.twitter} className="text-gn-primary  dark:hover:text-white transition-colors" aria-label="Twitter">
                    <Twitter size={22} />
                  </a>
                  <a
                    href={member.social.linkedin}
                    className="text-gn-primary  dark:hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedIn size={22} />
                  </a>
                  <a href={member.social.github} className="text-gn-primary  dark:hover:text-white transition-colors" aria-label="Github">
                    <Github size={22} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default About;
