'use client';

import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  Cable,
  Cloud,
  ShieldCheck,
  UploadCloud,
  Wifi,
  BarChart3,
  Globe,
  Router,
  Signal,
  Zap,
  Lock,
  TrendingUp,
  CheckCircle,
  Server,
  Network,
  ArrowRight,
  Building,
  Database,
  Users,
  Target,
  Star,
  Activity,
  Settings,
  MapPin,
  Shield,
  Gauge,
  Link,
  HardDrive,
  CloudLightning,
  Layers,
  MonitorSpeaker,
  Cpu,
  GitBranch
} from 'lucide-react';
import Image from 'next/image';

export default function CloudGatewayLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    connectivitySolutions,
    cloudGatewayProcess,
    globalCoverage
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const hybridChallenges = [
    {
      icon: <Network className="w-6 h-6" />,
      title: 'Network Complexity',
      description: 'Managing multiple network connections, VPNs, and routing protocols creates operational overhead and potential security gaps.',
      features: ['Complex Routing', 'Multiple Protocols', 'Security Gaps']
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      title: 'Performance Issues',
      description: 'Inconsistent latency, bandwidth limitations, and network bottlenecks impact application performance and user experience.',
      features: ['High Latency', 'Bandwidth Limits', 'Network Bottlenecks']
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Security Concerns',
      description: 'Data in transit between on-premises and cloud environments requires robust encryption and compliance controls.',
      features: ['Data Exposure', 'Compliance Risks', 'Access Control']
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: 'Management Overhead',
      description: 'Separate management tools for on-premises and cloud infrastructure create visibility gaps and operational inefficiencies.',
      features: ['Tool Fragmentation', 'Visibility Gaps', 'Operational Complexity']
    }
  ];

  const keyFeatures = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Low-Latency Network Design',
      description: 'Optimized routing and dedicated connections ensure minimal latency for critical applications and real-time workloads.',
      features: ['Dedicated Connections', 'Optimized Routing', 'Real-time Performance']
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Secure VPN & Direct Connect',
      description: 'Enterprise-grade encryption and AWS Direct Connect provide secure, reliable connectivity between environments.',
      features: ['Enterprise Encryption', 'Direct Connect', 'Secure Tunnels']
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: 'Zero-Downtime Cutovers',
      description: 'Seamless migration and failover capabilities ensure business continuity during network changes and maintenance.',
      features: ['Seamless Migration', 'Automatic Failover', 'Business Continuity']
    },
    {
      icon: <MonitorSpeaker className="w-6 h-6" />,
      title: 'Unified Network Intelligence',
      description: 'Comprehensive monitoring and analytics provide real-time visibility into network performance and health.',
      features: ['Real-time Monitoring', 'Performance Analytics', 'Health Dashboards']
    }
  ];

  const businessBenefits = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Improved Performance',
      description: 'Optimized network paths and dedicated connections deliver consistent, high-performance connectivity for all applications.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Enhanced Security',
      description: 'End-to-end encryption and secure tunnels protect data in transit while maintaining compliance requirements.'
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Simplified Management',
      description: 'Unified management interface provides single-pane-of-glass visibility across hybrid infrastructure.'
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'Reduced Complexity',
      description: 'Streamlined network architecture eliminates the need for multiple tools and complex routing configurations.'
    }
  ];

  const useCases = [
    {
      icon: <Building className="w-6 h-6" />,
      title: 'Data Center Extension',
      description: 'Seamlessly extend on-premises data centers to AWS cloud for additional capacity and disaster recovery capabilities.',
      industry: 'Enterprise IT'
    },
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: 'Hybrid Applications',
      description: 'Enable applications that span both on-premises and cloud environments with consistent, low-latency connectivity.',
      industry: 'Software Development'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Database Replication',
      description: 'Maintain real-time database synchronization between on-premises and cloud environments for high availability.',
      industry: 'Financial Services'
    },
    {
      icon: <HardDrive className="w-6 h-6" />,
      title: 'Disaster Recovery',
      description: 'Implement robust disaster recovery solutions with automated failover to cloud-based backup systems.',
      industry: 'Healthcare'
    }
  ];

  return (
    <div className="min-h-screen dark:bg-black text-neutral-900 dark:text-white">
      {/* Main Heading Section - Matching Home Page Style */}
      <section className="relative w-full pt-[180px] pb-6 md:pt-[220px] md:pb-8 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          
          {/* Left Content */}
          <div className="w-full md:w-1/2 space-y-4 text-center md:text-left z-10 group">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 animate-fade-in drop-shadow-xl leading-tight transition duration-300 group-hover:brightness-150">
              Seamless Hybrid Connectivity with Cloud Gateway
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Secure, efficient, and low-latency integration between your on-premises infrastructure and AWS cloud environments.
            </p>

            <div className="mt-4 animate-fade-in">
              <ul className="space-y-2 text-base md:text-lg text-gray-700 dark:text-gray-300">
                {heroBullets.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-500 dark:bg-purple-300 flex-shrink-0"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Image - Aligned to right edge */}
          <div className="relative w-full md:w-auto md:ml-auto animate-fade-in">
            <Image
              src={heroImage}
              alt="Hybrid Connectivity & Cloud Integration Services"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Cloud Gateway Service Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          Cloud Gateway Service Details
        </h2>
      </section>

      {/* The Hybrid Challenge */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            The Hybrid Challenge
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Address the common pain points businesses face when integrating on-premise and cloud environments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {hybridChallenges.map((challenge, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group relative p-3 rounded-2xl bg-transparent border border-purple-300/20 dark:border-purple-600/20 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative z-10 space-y-2">
                  <div className="p-3 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                    {challenge.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {challenge.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {challenge.description}
                  </p>
                  <div className="space-y-2">
                    {challenge.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-3 h-3 text-purple-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How Cloud Gateway Works */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            How Cloud Gateway Works
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Detail the "Connect," "Protect," "Transfer," and "Operate" phases of our Cloud Gateway solution.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {cloudGatewayProcess.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="show"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: idx * 0.1 } },
                  }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="relative z-10 bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-lg border border-purple-300/20 dark:border-purple-600/20 hover:shadow-xl transition-all duration-300">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="p-2 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                        {idx === 0 && <Link className="w-5 h-5" />}
                        {idx === 1 && <Shield className="w-5 h-5" />}
                        {idx === 2 && <ArrowRight className="w-5 h-5" />}
                        {idx === 3 && <Activity className="w-5 h-5" />}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Key Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Highlight low-latency network design, secure VPN and Direct Connect setups, zero-downtime cutovers, unified network intelligence, and global coverage.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {keyFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group relative p-3 rounded-2xl bg-transparent border border-purple-300/20 dark:border-purple-600/20 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative z-10 space-y-2">
                  <div className="p-3 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {feature.description}
                  </p>
                  <div className="space-y-2">
                    {feature.features.map((item, featureIdx) => (
                      <div key={featureIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-3 h-3 text-purple-500" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Business Benefits
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Focus on improved performance, enhanced security, simplified network management, and reduced operational complexity.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {businessBenefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="group relative p-3 rounded-2xl bg-transparent border border-purple-300/20 dark:border-purple-600/20 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative z-10 space-y-2">
                  <div className="p-3 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Use Cases
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Provide examples of how Cloud Gateway benefits various industries and scenarios.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {useCases.map((useCase, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="group relative p-3 rounded-2xl bg-transparent border border-purple-300/20 dark:border-purple-600/20 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative z-10 space-y-2">
                  <div className="p-3 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                    {useCase.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{useCase.description}</p>
                  <div className="flex items-center gap-2 text-xs text-purple-600 dark:text-purple-400">
                    <Target className="w-3 h-3" />
                    {useCase.industry}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Coverage */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Global Coverage
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Operate with minimal latency anywhere in the world with our globally distributed cloud gateway infrastructure.
          </p>
          <motion.div
            initial="hidden"
            whileInView="show"
            variants={fadeInUp}
            viewport={{ once: true }}
            className="relative p-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-purple-300/20 dark:border-purple-600/20"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-center gap-4 mb-3">
                <Globe className="w-8 h-8 text-purple-500" />
                <span className="text-xl font-semibold text-gray-600 dark:text-gray-400">Global Network Infrastructure</span>
              </div>
              <div className="flex items-center justify-center gap-8 text-lg text-gray-900 dark:text-gray-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-purple-400" />
                  <span>{globalCoverage}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Success/Case Study */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Client Success Story
          </h2>
          <motion.div
            initial="hidden"
            whileInView="show"
            variants={fadeInUp}
            viewport={{ once: true }}
            className="relative p-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-purple-300/20 dark:border-purple-600/20"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
            <div className="relative z-10 space-y-2">
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg text-gray-800 dark:text-gray-200 italic">
                "Gen Clouds' Cloud Gateway solution transformed our hybrid infrastructure. We achieved 60% faster data transfer speeds, reduced network complexity by 75%, and our applications now perform seamlessly across on-premises and cloud environments. The zero-downtime cutover was flawless."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Jennifer Martinez</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Network Operations Manager, Global Manufacturing Corp</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 60% faster transfers</span>
                  <span>• 75% reduced complexity</span>
                  <span>• Zero downtime</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Unify Your Network with Gen Clouds
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Discover hybrid cloud integration that delivers performance, security, and simplicity for your business.
        </p>
        <ShineButton text="Discover Hybrid Cloud Integration" />
      </section>
    </div>
  );
}