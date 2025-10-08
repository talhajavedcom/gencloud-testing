'use client';

import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  GitPullRequestArrow,
  Code2,
  Layers,
  BarChart3,
  ShieldCheck,
  Settings,
  RefreshCw,
  Wand2,
  Rocket,
  Monitor,
  Spline,
  Zap,
  TrendingUp,
  Target,
  Users,
  Star,
  Activity,
  Cloud,
  Server,
  Database,
  Lock,
  Gauge,
  DollarSign,
  Clock,
  Globe,
  CheckCircle,
  ArrowRight,
  Building,
  Smartphone,
  Cpu,
  Network,
  Shield,
  FileText,
  Download,
  Eye,
  Wrench,
  GitBranch,
  Container,
  Workflow,
  AlertTriangle,
  Lightbulb,
  Briefcase,
  Award,
  Box
} from 'lucide-react';
import Image from 'next/image';

export default function AwsModernizationLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    modernizationServices,
    modernAwsToolchain,
    modernizationJourney
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const migrationVsModernization = [
    {
      type: 'Migration',
      icon: <ArrowRight className="w-6 h-6" />,
      description: 'Lift-and-shift approach that moves applications to the cloud with minimal changes.',
      characteristics: ['Faster initial deployment', 'Lower upfront costs', 'Minimal code changes', 'Limited cloud benefits'],
      outcome: 'Quick cloud adoption but may not fully leverage cloud-native advantages.'
    },
    {
      type: 'Modernization',
      icon: <Rocket className="w-6 h-6" />,
      description: 'Re-architect applications to leverage cloud-native services, containers, and serverless technologies.',
      characteristics: ['Long-term efficiency', 'Enhanced scalability', 'Improved performance', 'Future-proof architecture'],
      outcome: 'Maximum cloud benefits with improved agility, scalability, and cost optimization.'
    }
  ];

  const modernizationSteps = [
    {
      step: '01',
      title: 'Assess Legacy Systems',
      description: 'Comprehensive evaluation of existing applications, dependencies, and technical debt to identify modernization opportunities.',
      icon: <Monitor className="w-5 h-5" />,
      details: ['Application Portfolio Analysis', 'Technical Debt Assessment', 'Dependency Mapping', 'Performance Baseline']
    },
    {
      step: '02',
      title: 'Define Modern Architecture',
      description: 'Design cloud-native architecture patterns using microservices, containers, and serverless technologies.',
      icon: <Spline className="w-5 h-5" />,
      details: ['Architecture Design', 'Technology Selection', 'Service Decomposition', 'Integration Patterns']
    },
    {
      step: '03',
      title: 'Refactor & Rebuild',
      description: 'Transform applications using modern development practices and cloud-native services.',
      icon: <RefreshCw className="w-5 h-5" />,
      details: ['Code Refactoring', 'Service Development', 'API Design', 'Data Migration']
    },
    {
      step: '04',
      title: 'Implement DevOps Practices',
      description: 'Establish CI/CD pipelines, automated testing, and infrastructure as code for continuous delivery.',
      icon: <Wand2 className="w-5 h-5" />,
      details: ['CI/CD Pipelines', 'Automated Testing', 'Infrastructure as Code', 'Deployment Automation']
    },
    {
      step: '05',
      title: 'Optimize & Monitor',
      description: 'Continuous optimization of performance, costs, and operational efficiency with comprehensive monitoring.',
      icon: <TrendingUp className="w-5 h-5" />,
      details: ['Performance Optimization', 'Cost Management', 'Monitoring Setup', 'Continuous Improvement']
    }
  ];

  const modernToolchain = [
    {
      icon: <GitPullRequestArrow className="w-6 h-6" />,
      title: 'CI/CD Pipelines',
      description: 'Automated deployment pipelines for faster, more reliable software delivery with integrated testing and quality gates.',
      features: ['Automated Testing', 'Quality Gates', 'Deployment Automation']
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Infrastructure as Code',
      description: 'Version-controlled infrastructure provisioning using Terraform, CloudFormation, and CDK for repeatable deployments.',
      features: ['Version Control', 'Repeatable Deployments', 'Configuration Management']
    },
    {
      icon: <Box className="w-6 h-6" />,
      title: 'Microservices',
      description: 'Decompose monolithic applications into scalable, independently deployable services for better maintainability.',
      features: ['Service Decomposition', 'Independent Scaling', 'Technology Diversity']
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Serverless Computing',
      description: 'Event-driven architecture using AWS Lambda, API Gateway, and managed services for cost-effective scaling.',
      features: ['Event-Driven Architecture', 'Auto Scaling', 'Pay-per-Use']
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Monitoring & Logging',
      description: 'Comprehensive observability with CloudWatch, X-Ray, and custom dashboards for operational insights.',
      features: ['Real-time Monitoring', 'Distributed Tracing', 'Custom Dashboards']
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Security & Compliance',
      description: 'Built-in security controls, compliance automation, and continuous security monitoring throughout the pipeline.',
      features: ['Security Automation', 'Compliance Monitoring', 'Threat Detection']
    }
  ];

  const modernizationBenefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Enhanced Agility',
      description: 'Accelerate development cycles with microservices architecture and automated deployment pipelines.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Improved Developer Productivity',
      description: 'Empower development teams with modern tools, automated workflows, and self-service capabilities.'
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Reduced Operational Costs',
      description: 'Optimize resource utilization with serverless computing, auto-scaling, and efficient cloud-native services.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Future-Proofing Applications',
      description: 'Build resilient, scalable applications that can adapt to changing business requirements and technologies.'
    }
  ];

  const successStories = [
    {
      icon: <Building className="w-6 h-6" />,
      title: 'E-commerce Platform Transformation',
      description: 'Modernized monolithic e-commerce platform to microservices, achieving 10x faster deployments and 60% cost reduction.',
      metrics: ['10x faster deployments', '60% cost reduction', '99.9% uptime'],
      industry: 'Retail'
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: 'Financial Services Modernization',
      description: 'Transformed legacy banking systems to serverless architecture, improving transaction processing by 5x.',
      metrics: ['5x faster processing', '40% cost savings', '100% compliance'],
      industry: 'Financial Services'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Healthcare Application Upgrade',
      description: 'Modernized patient management system with containers and CI/CD, reducing deployment time from weeks to hours.',
      metrics: ['Weeks to hours deployment', '50% faster development', 'HIPAA compliant'],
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
              Transform Your Legacy: AWS Application Modernization
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Achieve agility, scalability, and resilience through modern cloud architectures with containers and serverless technologies.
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
              alt="Application Modernization with Containers & Serverless"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* AWS Modernization Service Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          AWS Modernization Service Details
        </h2>
      </section>

      {/* Migration vs Modernization */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Migration vs Modernization
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Understand the difference between migration and modernization, and discover the long-term advantages of application modernization.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {migrationVsModernization.map((approach, idx) => (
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
                    {approach.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {approach.type}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left mb-3">
                    {approach.description}
                  </p>
                  <div className="space-y-2 mb-3">
                    {approach.characteristics.map((characteristic, charIdx) => (
                      <div key={charIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-3 h-3 text-purple-500" />
                        {characteristic}
                      </div>
                    ))}
                  </div>
                  <div className="p-2 bg-purple-50/50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-xs text-gray-700 dark:text-gray-300 italic">
                      {approach.outcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Modernization Journey */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            The Modernization Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Our structured approach to transforming legacy applications into modern, cloud-native solutions.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {modernizationSteps.map((step, idx) => (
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
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        {step.description}
                      </p>
                      <div className="space-y-1">
                        {step.details.map((detail, detailIdx) => (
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

      {/* Modern AWS Toolchain */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Modern AWS Toolchain
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Leverage cutting-edge technologies and AWS services to build, deploy, and manage modern applications.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {modernToolchain.map((tool, idx) => (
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
                    {tool.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {tool.description}
                  </p>
                  <div className="space-y-2">
                    {tool.features.map((feature, featureIdx) => (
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

      {/* Benefits of Modernization */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Benefits of Modernization
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Transform your business with enhanced agility, improved productivity, reduced costs, and future-proof applications.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {modernizationBenefits.map((benefit, idx) => (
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

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Success Stories
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Discover how modernization has transformed businesses across different industries.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {successStories.map((story, idx) => (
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
                    {story.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {story.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left mb-3">
                    {story.description}
                  </p>
                  <div className="space-y-1 mb-3">
                    {story.metrics.map((metric, metricIdx) => (
                      <div key={metricIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-3 h-3 text-purple-500" />
                        {metric}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-purple-600 dark:text-purple-400">
                    <Target className="w-3 h-3" />
                    {story.industry}
                  </div>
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
                "Gen Clouds transformed our monolithic application into a modern, containerized microservices architecture. We now deploy 20x faster, reduced our infrastructure costs by 55%, and our development team productivity increased by 300%. The modernization has future-proofed our entire platform."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Alex Thompson</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">CTO, TechInnovate Solutions</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 20x faster deployments</span>
                  <span>• 55% cost reduction</span>
                  <span>• 300% productivity boost</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Modernize Your Applications with AWS Experts
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Accelerate your digital transformation with our proven modernization methodology and AWS expertise.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ShineButton text="Accelerate Your Digital Transformation" />
          <button className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-purple-600 rounded-lg transition-colors duration-300">
            Modernize Your Applications
          </button>
        </div>
      </section>
    </div>
  );
}