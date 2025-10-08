'use client';

import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  Eye,
  AlertTriangle,
  CheckCircle,
  Activity,
  Database,
  Shield,
  Zap,
  Users,
  Target,
  BarChart3,
  Code2,
  GitPullRequestArrow,
  Settings,
  Star,
  FileText,
  Globe,
  Clock,
  Bell,
  RefreshCw,
  HardDrive,
  Cloud,
  ArrowRight,
  Calendar,
  TrendingUp,
  Archive,
  RotateCcw,
  Download,
  Upload,
  Server,
  Wifi,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';

export default function DisasterRecoveryLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    serviceFeatures
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const understandingDR = [
    {
      icon: <HardDrive className="w-6 h-6" />,
      title: 'Data Protection',
      description: 'Protect critical business data from loss, corruption, and cyber threats with comprehensive backup strategies.',
      features: ['Automated Backup Schedules', 'Data Encryption', 'Version Control']
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Business Continuity',
      description: 'Minimize downtime and ensure your business operations continue seamlessly during unexpected disruptions.',
      features: ['Rapid Recovery Times', 'Zero Data Loss', '24/7 Availability']
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Compliance & Security',
      description: 'Meet regulatory requirements and maintain data security standards across all backup and recovery processes.',
      features: ['Regulatory Compliance', 'Security Audits', 'Access Controls']
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Scalable Solutions',
      description: 'Scale your backup and recovery infrastructure as your business grows without compromising performance.',
      features: ['Auto-scaling', 'Cost Optimization', 'Performance Monitoring']
    }
  ];

  const genCloudsApproach = [
    {
      step: '01',
      title: 'Assessment & Planning',
      description: 'Evaluate your current infrastructure and design a comprehensive DR strategy tailored to your business needs.',
      icon: <Target className="w-5 h-5" />
    },
    {
      step: '02',
      title: 'Automated Backup Setup',
      description: 'Implement automated, policy-driven backup solutions with AWS-native services for maximum reliability.',
      icon: <RefreshCw className="w-5 h-5" />
    },
    {
      step: '03',
      title: 'Multi-Region Replication',
      description: 'Deploy geographically distributed backup storage to ensure data availability across multiple regions.',
      icon: <Globe className="w-5 h-5" />
    },
    {
      step: '04',
      title: 'Recovery Testing',
      description: 'Regular testing and validation of recovery procedures to ensure your DR plan works when needed.',
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      step: '05',
      title: 'Ongoing Management',
      description: 'Continuous monitoring, maintenance, and optimization of your backup and recovery infrastructure.',
      icon: <Settings className="w-5 h-5" />
    }
  ];

  const keyFeatures = [
    {
      icon: <Archive className="w-6 h-6" />,
      title: 'Incremental Backups',
      description: 'Efficient backup strategy that only stores changed data, reducing storage costs and backup times.'
    },
    {
      icon: <RotateCcw className="w-6 h-6" />,
      title: 'Point-in-Time Recovery',
      description: 'Recover your data to any specific point in time with granular recovery options and minimal data loss.'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Automated Testing',
      description: 'Regular automated testing of backup integrity and recovery procedures to ensure reliability.'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Comprehensive Reporting',
      description: 'Detailed reports on backup status, recovery times, and compliance metrics for complete visibility.'
    }
  ];

  const businessBenefits = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Business Continuity',
      description: 'Ensure your business operations continue seamlessly with minimal downtime during disruptions.'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Reduced Data Loss',
      description: 'Minimize data loss with comprehensive backup strategies and rapid recovery capabilities.'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Compliance Adherence',
      description: 'Meet industry standards and regulatory requirements for data protection and retention.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Peace of Mind',
      description: 'Focus on your core business knowing your data is protected and recoverable at all times.'
    }
  ];

  const customDRPlans = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'RPO/RTO Analysis',
      description: 'Define Recovery Point Objectives (RPO) and Recovery Time Objectives (RTO) based on your business requirements.'
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: 'Infrastructure Assessment',
      description: 'Evaluate your current infrastructure and identify critical systems that require protection.'
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      title: 'Network Connectivity',
      description: 'Design redundant network connectivity to ensure access to backup systems during disasters.'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Geographic Distribution',
      description: 'Distribute backup infrastructure across multiple geographic locations for maximum resilience.'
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
              Bulletproof Your Business: Automated Backup & Disaster Recovery
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Emphasize minimizing downtime and protecting critical data with comprehensive backup and disaster recovery solutions.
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
              alt="Automated Backup & Disaster Recovery Solutions"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Disaster Recovery & Backup Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          Disaster Recovery & Backup Details
        </h2>
      </section>

      {/* Understanding DR */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Understanding Disaster Recovery
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Explain the importance of robust backup and disaster recovery in today's digital landscape.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {understandingDR.map((item, idx) => (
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
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {item.description}
                  </p>
                  <div className="space-y-2">
                    {item.features.map((feature, featureIdx) => (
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

      {/* Gen Clouds' Approach */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Gen Clouds' Approach
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Detail their automated, policy-driven backup solutions, rapid recovery strategies, and geographically resilient disaster recovery plans.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {genCloudsApproach.map((step, idx) => (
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
                      {step.step}
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="p-2 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                        {step.icon}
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
            Highlight incremental backups, point-in-time recovery, automated testing, and comprehensive reporting.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {keyFeatures.map((feature, idx) => (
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
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{feature.description}</p>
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
            Focus on business continuity, reduced data loss, compliance adherence, and peace of mind.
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

      {/* Custom DR Plans */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Custom DR Plans
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Explain how they tailor solutions to specific business needs and RPO/RTO objectives.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {customDRPlans.map((plan, idx) => (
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
                    {plan.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{plan.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success/Case Study */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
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
                "Gen Clouds' disaster recovery solution saved our business during a major ransomware attack. Their automated backup system and rapid recovery procedures had us back online in under 2 hours with zero data loss. The peace of mind knowing our data is protected 24/7 is invaluable."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">David Rodriguez</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">IT Director, Financial Services Corp</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 2-hour recovery time</span>
                  <span>• Zero data loss</span>
                  <span>• 24/7 protection</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Safeguard Your Data
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Build your disaster recovery plan and ensure your business is protected against any disruption.
        </p>
        <ShineButton text="Build Your Disaster Recovery Plan" />
      </section>
    </div>
  );
}
