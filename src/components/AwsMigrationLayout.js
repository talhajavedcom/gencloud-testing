'use client';

import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Rocket,
  Map,
  RefreshCw,
  CheckCircle,
  BarChart3,
  ArrowUpRight,
  Zap,
  TrendingUp,
  Target,
  Users,
  Star,
  Activity,
  Settings,
  Cloud,
  Server,
  Database,
  Lock,
  Gauge,
  DollarSign,
  Clock,
  Globe,
  Layers,
  GitBranch,
  MonitorSpeaker,
  HardDrive,
  Cpu,
  Network,
  Shield,
  FileText,
  Download,
  Eye,
  Wrench,
  Building,
  Smartphone
} from 'lucide-react';
import Image from 'next/image';

export default function AwsMigrationLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    migrationFeatures,
    fourPhaseMigrationJourney,
    migrationBenefits
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const awsBenefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Scalability',
      description: 'Scale resources up or down instantly based on demand without upfront infrastructure investments.',
      features: ['Auto Scaling', 'Elastic Load Balancing', 'On-Demand Resources']
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Flexibility',
      description: 'Choose from a vast array of services and deployment options to match your specific business needs.',
      features: ['Multiple Service Options', 'Hybrid Deployments', 'Custom Configurations']
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Innovation',
      description: 'Access cutting-edge technologies like AI/ML, IoT, and serverless computing to drive business innovation.',
      features: ['AI/ML Services', 'Serverless Computing', 'IoT Integration']
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Cost Efficiency',
      description: 'Pay only for what you use with no upfront costs and benefit from AWS economies of scale.',
      features: ['Pay-as-you-go', 'Reserved Instances', 'Spot Pricing']
    }
  ];

  const genCloudsBenefits = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Faster Time-to-Cloud',
      description: 'Accelerate your migration with proven methodologies and automated tools that reduce project timelines by up to 50%.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise-Grade Security',
      description: 'Ensure data protection with end-to-end encryption, compliance frameworks, and security best practices throughout migration.'
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Cost Visibility & Optimization',
      description: 'Gain complete visibility into cloud costs with detailed analytics and optimization recommendations to maximize ROI.'
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: 'Minimal Business Disruption',
      description: 'Execute migrations with zero-downtime strategies and comprehensive testing to ensure business continuity.'
    }
  ];

  const migrationChecklist = [
    'Baseline your current infrastructure and costs',
    'Define clear business goals for cloud transition',
    'Assess application dependencies and compatibility',
    'Choose appropriate AWS-native migration tools',
    'Establish security baselines and compliance requirements',
    'Create detailed migration timeline and rollback plans',
    'Implement automation for repeatable migration processes',
    'Set up monitoring and alerting for migrated workloads',
    'Optimize compute, storage, and network settings post-migration',
    'Train your team on AWS best practices and operations',
    'Establish ongoing cost monitoring and optimization processes',
    'Document migration lessons learned and best practices'
  ];

  const migrationApproach = [
    {
      phase: 'Assess',
      icon: <Target className="w-5 h-5" />,
      title: 'Discovery & Assessment',
      description: 'Comprehensive evaluation of your current infrastructure, applications, and readiness for cloud migration.',
      details: ['Infrastructure Discovery', 'Application Assessment', 'TCO Analysis', 'Risk Evaluation']
    },
    {
      phase: 'Mobilize',
      icon: <Settings className="w-5 h-5" />,
      title: 'Foundation Setup',
      description: 'Establish the foundation with migration tools, security baselines, and stakeholder alignment.',
      details: ['Foundation Setup', 'Migration Tools', 'Security Baselines', 'Team Training']
    },
    {
      phase: 'Migrate',
      icon: <ArrowUpRight className="w-5 h-5" />,
      title: 'Data & Application Migration',
      description: 'Execute the migration using proven blueprints, automation, and comprehensive testing procedures.',
      details: ['Data Transfer', 'Application Migration', 'Testing & Validation', 'Cutover Planning']
    },
    {
      phase: 'Optimize',
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Performance & Cost Optimization',
      description: 'Fine-tune cloud resources to maximize performance, reduce costs, and ensure ongoing operational excellence.',
      details: ['Performance Tuning', 'Cost Optimization', 'Monitoring Setup', 'Ongoing Support']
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
              Effortless AWS Cloud Migration: Your Journey to the Cloud Starts Here
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Experience a smooth, secure, and cost-effective transition to AWS with our proven migration methodology.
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
              alt="End-to-End Cloud Migration for Any Workload"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* AWS Migration Service Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          AWS Migration Service Details
        </h2>
      </section>

      {/* Why Migrate to AWS */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Why Migrate to AWS?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Discover the transformative benefits of AWS cloud infrastructure for your business growth and innovation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {awsBenefits.map((benefit, idx) => (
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
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {benefit.description}
                  </p>
                  <div className="space-y-2">
                    {benefit.features.map((feature, featureIdx) => (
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

      {/* Gen Clouds' 4-Phase Migration Approach */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Gen Clouds' 4-Phase Migration Approach
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Our proven methodology ensures a structured, secure, and optimized migration journey to AWS.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {migrationApproach.map((phase, idx) => (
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
                        {phase.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                        {phase.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        {phase.description}
                      </p>
                      <div className="space-y-1">
                        {phase.details.map((detail, detailIdx) => (
                          <div key={detailIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                            <CheckCircle className="w-3 h-3 text-purple-500" />
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Choosing Gen Clouds */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Benefits of Choosing Gen Clouds
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Experience the advantages of partnering with migration experts who prioritize your success.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {genCloudsBenefits.map((benefit, idx) => (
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

      {/* Migration Checklist */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Migration Success Checklist
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Essential steps for a successful AWS migration journey - download our comprehensive checklist.
          </p>
          
          <div className="mt-6 mx-auto max-w-4xl text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {migrationChecklist.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-start gap-3 p-3 border border-purple-500/20 dark:border-purple-500/20 rounded-xl backdrop-blur-md bg-white/5 dark:bg-white/5"
                >
                  <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-900 dark:text-gray-200">{item}</span>
                </motion.div>
              ))}
            </div>
            
            {/* Download CTA */}
            <div className="mt-6 text-center">
              <motion.button
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                Download Complete Migration Checklist
              </motion.button>
            </div>
          </div>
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
                "Gen Clouds made our AWS migration seamless and stress-free. They migrated our entire infrastructure in just 6 weeks with zero downtime, reduced our operational costs by 45%, and improved our application performance by 3x. Their expertise and support throughout the process was exceptional."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Robert Kim</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">VP of Engineering, E-commerce Solutions Inc</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 6-week migration</span>
                  <span>• Zero downtime</span>
                  <span>• 45% cost reduction</span>
                  <span>• 3x performance boost</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Start Your AWS Migration Journey
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Get a free migration assessment and discover how we can accelerate your cloud transformation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ShineButton text="Get a Free Migration Assessment" />
          <button className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-purple-600 rounded-lg transition-colors duration-300">
            Start Your AWS Migration Journey
          </button>
        </div>
      </section>
    </div>
  );
}