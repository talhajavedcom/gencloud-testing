'use client';

import HeroCloudOperations from './HeroCloudOperations';
import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  Server,
  Zap,
  TrendingUp,
  ShieldCheck,
  CheckCircle,
  Cpu,
  GaugeCircle,
  Target,
  BarChart3,
  DollarSign,
  Code2,
  GitPullRequestArrow,
  Settings,
  Users,
  Star,
} from 'lucide-react';
import Image from 'next/image';

export default function CloudInfrastructureLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage, 
    keyCapabilities,
    infrastructureAdvantages,
    performanceMetrics,
    costOptimizationFeatures
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const coreOfferings = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Auto-Scaling',
      description: 'Dynamically adjust compute resources based on real-time demand, ensuring optimal performance during traffic spikes while minimizing costs during low usage periods.',
      features: ['EC2 Auto Scaling Groups', 'Application Load Balancer', 'Target Tracking Policies']
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Fault Tolerance',
      description: 'Implement cross-zone redundancy and multi-region failover strategies to ensure 99.99% uptime and business continuity.',
      features: ['Multi-AZ Deployments', 'Route 53 Health Checks', 'Auto Recovery Systems']
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Performance Monitoring',
      description: 'Comprehensive monitoring with AWS CloudWatch, providing real-time insights into application performance, resource utilization, and proactive alerting.',
      features: ['CloudWatch Dashboards', 'Custom Metrics', 'Anomaly Detection']
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Cost Optimization',
      description: 'Strategic cost management through right-sizing, savings plans, and automated resource cleanup to reduce cloud spend by up to 45%.',
      features: ['Right-sizing Analysis', 'Savings Plans', 'Idle Resource Cleanup']
    }
  ];

  const automationSteps = [
    {
      step: '01',
      title: 'Infrastructure as Code',
      description: 'Write infrastructure blueprints using Terraform or AWS CDK for version-controlled, repeatable deployments.',
      icon: <Code2 className="w-5 h-5" />
    },
    {
      step: '02',
      title: 'CI/CD Integration',
      description: 'Push code to Git repositories, triggering automated pipelines for testing and validation.',
      icon: <GitPullRequestArrow className="w-5 h-5" />
    },
    {
      step: '03',
      title: 'Automated Testing',
      description: 'Run comprehensive tests and validation through IaC tools before deployment.',
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      step: '04',
      title: 'Multi-Environment Deployment',
      description: 'Provision infrastructure across development, staging, and production environments.',
      icon: <Server className="w-5 h-5" />
    },
    {
      step: '05',
      title: 'Post-Deployment Monitoring',
      description: 'Notify teams via Slack/Email and monitor deployment health in real-time.',
      icon: <Settings className="w-5 h-5" />
    }
  ];

  const businessBenefits = [
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Reduced Operational Overhead',
      description: 'Automate routine tasks and eliminate manual infrastructure management, allowing your team to focus on innovation.'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Improved Uptime',
      description: 'Achieve 99.99% uptime with redundant systems and automated failover mechanisms.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Faster Deployment Cycles',
      description: 'Deploy infrastructure changes in minutes instead of hours with automated pipelines.'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Increased Agility',
      description: 'Scale resources up or down instantly to meet changing business demands.'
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
              {heroTitle}
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Ensure high performance and cost efficiency through automated scaling, real-time optimization, and proactive infrastructure support.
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
              alt="Cloud Infrastructure Management"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Cloud Infrastructure Management Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          Cloud Infrastructure Management Details
        </h2>
      </section>

      {/* Core Offerings */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Core Offerings
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Optimized & Scalable AWS Operations. Gen Clouds ensures peak performance, cost efficiency, and unwavering reliability for AWS environments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {coreOfferings.map((offering, idx) => (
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
                    {offering.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {offering.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {offering.description}
                  </p>
                  <div className="space-y-2">
                    {offering.features.map((feature, featureIdx) => (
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

      {/* Infrastructure Automation Journey */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Infrastructure Automation Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Elaborate on the use of Terraform and AWS CDK for building resilient and efficient infrastructure.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {automationSteps.map((step, idx) => (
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

      {/* Business Benefits */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Business Benefits
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Clearly articulate the business advantages of optimized AWS infrastructure management.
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
                "Gen Clouds transformed our AWS infrastructure management completely. We achieved 99.99% uptime, reduced costs by 40%, and our deployment cycles went from hours to minutes. Their automated scaling and monitoring solutions have been game-changing for our business."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Sarah Johnson</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">CTO, TechFlow Solutions</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 40% cost reduction</span>
                  <span>• 99.99% uptime</span>
                  <span>• 90% faster deployments</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Optimize Your AWS Infrastructure Today
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Request a free consultation and discover how we can transform your cloud operations for peak performance and cost efficiency.
        </p>
        <ShineButton text="Request a Free Consultation" />
      </section>
    </div>
  );
}
