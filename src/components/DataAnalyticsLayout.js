'use client';

import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  Layers,
  PieChart,
  Cpu,
  DatabaseZap,
  TrendingUp,
  Zap,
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
  Box,
  Settings,
  MonitorSpeaker,
  HardDrive,
  RefreshCw,
  Upload,
  Filter,
  Archive,
  LineChart,
  Microscope,
  CreditCard,
  ShoppingCart,
  Heart,
  TrendingDown,
  UserCheck,
  Percent,
  BarChart2,
  GraduationCap,
  Code,
  Palette
} from 'lucide-react';
import Image from 'next/image';

export default function DataAnalyticsLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    analyticsCapabilities,
    dataFlowProcess,
    aiMlApplications,
    measurableImpact
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const dataJourney = [
    {
      step: '01',
      title: 'Data Ingestion',
      description: 'Collect and ingest data from multiple sources including databases, APIs, files, and real-time streams.',
      icon: <Upload className="w-5 h-5" />,
      details: ['Batch Processing', 'Real-time Streaming', 'API Integration', 'File Processing']
    },
    {
      step: '02',
      title: 'Data Storage',
      description: 'Store data in scalable, cost-effective data lakes and warehouses optimized for analytics workloads.',
      icon: <Database className="w-5 h-5" />,
      details: ['Data Lake Architecture', 'Data Warehousing', 'Partitioning Strategy', 'Compression Optimization']
    },
    {
      step: '03',
      title: 'Data Processing',
      description: 'Clean, transform, and enrich data using automated ETL pipelines and data quality frameworks.',
      icon: <Filter className="w-5 h-5" />,
      details: ['ETL Pipelines', 'Data Cleansing', 'Data Enrichment', 'Quality Validation']
    },
    {
      step: '04',
      title: 'Analysis & Modeling',
      description: 'Apply advanced analytics, machine learning models, and statistical analysis to extract insights.',
      icon: <Brain className="w-5 h-5" />,
      details: ['ML Model Training', 'Statistical Analysis', 'Predictive Modeling', 'Feature Engineering']
    },
    {
      step: '05',
      title: 'Visualization & Action',
      description: 'Create interactive dashboards and automated actions based on data insights and predictions.',
      icon: <BarChart3 className="w-5 h-5" />,
      details: ['Interactive Dashboards', 'Real-time Alerts', 'Automated Actions', 'Business Intelligence']
    }
  ];

  const coreServices = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Business Intelligence (BI)',
      description: 'Comprehensive BI solutions with interactive dashboards, reports, and self-service analytics capabilities.',
      features: ['Interactive Dashboards', 'Self-Service Analytics', 'Automated Reporting']
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Data Lake Architecture',
      description: 'Scalable data lake solutions for storing structured and unstructured data with optimized query performance.',
      features: ['Scalable Storage', 'Multi-format Support', 'Query Optimization']
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'ML Model Training & Deployment',
      description: 'End-to-end machine learning lifecycle management from model development to production deployment.',
      features: ['Model Development', 'Training Pipelines', 'Production Deployment']
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'Cognitive Services',
      description: 'Pre-built AI services for natural language processing, computer vision, and speech recognition.',
      features: ['NLP Services', 'Computer Vision', 'Speech Recognition']
    },
    {
      icon: <PieChart className="w-6 h-6" />,
      title: 'Advanced Data Visualization',
      description: 'Custom visualization solutions with interactive charts, real-time updates, and mobile-responsive design.',
      features: ['Custom Visualizations', 'Real-time Updates', 'Mobile Responsive']
    },
    {
      icon: <DatabaseZap className="w-6 h-6" />,
      title: 'Real-Time Streaming Analytics',
      description: 'Process and analyze streaming data in real-time for immediate insights and automated decision-making.',
      features: ['Stream Processing', 'Real-time Analytics', 'Event-driven Actions']
    }
  ];

  const industryUseCases = [
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: 'Retail Forecasting',
      description: 'Predict inventory needs based on seasonality, trends, and customer behavior patterns.',
      industry: 'Retail & E-commerce',
      benefits: ['Reduced stockouts', 'Optimized inventory', 'Improved margins']
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Healthcare Diagnostics',
      description: 'Support medical professionals with AI-assisted diagnosis and treatment recommendations.',
      industry: 'Healthcare',
      benefits: ['Faster diagnosis', 'Improved accuracy', 'Better outcomes']
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: 'Financial Anomaly Detection',
      description: 'Detect fraudulent transactions and suspicious activities using advanced ML algorithms.',
      industry: 'Financial Services',
      benefits: ['Fraud prevention', 'Risk reduction', 'Compliance automation']
    },
    {
      icon: <Building className="w-6 h-6" />,
      title: 'Manufacturing Optimization',
      description: 'Optimize production processes and predict equipment maintenance needs.',
      industry: 'Manufacturing',
      benefits: ['Reduced downtime', 'Quality improvement', 'Cost optimization']
    }
  ];

  const impactMetrics = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: '3x faster decision speed',
      description: 'Accelerated decision-making through real-time analytics and automated insights.'
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: '25% increase in customer retention',
      description: 'Improved customer satisfaction through personalized experiences and predictive analytics.'
    },
    {
      icon: <TrendingDown className="w-6 h-6" />,
      title: '30% reduction in operational costs',
      description: 'Optimized operations and resource allocation through data-driven insights.'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: '92% model accuracy',
      description: 'High-precision machine learning models delivering reliable predictions and insights.'
    }
  ];

  const expertiseAreas = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'Data Scientists',
      description: 'PhD-level data scientists with expertise in statistical modeling, machine learning, and advanced analytics.'
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'ML Engineers',
      description: 'Experienced ML engineers specializing in model deployment, MLOps, and production-scale machine learning.'
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: 'Cloud Architects',
      description: 'AWS-certified cloud architects designing scalable, secure, and cost-effective data infrastructure.'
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
              Unlock the Power of Your Data: Data Analytics & Machine Learning
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Transform raw data into actionable insights and drive data-driven decision-making across your organization.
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
              alt="Data Engineering, Analytics & Machine Learning"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Data Analytics & ML Service Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          Data Analytics & ML Service Details
        </h2>
      </section>

      {/* The Data Journey */}
      <section className="py-20 px-4 sm:px-6 md:px-8 shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            The Data Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Our comprehensive five-step process transforms raw data into actionable business insights.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {dataJourney.map((step, idx) => (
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

      {/* Core Service Offerings */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Core Service Offerings
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Comprehensive data and AI services covering the entire analytics lifecycle from ingestion to insights.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {coreServices.map((service, idx) => (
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
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIdx) => (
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

      {/* AI/ML in Action */}
      <section className="py-20 px-4 sm:px-6 md:px-8 shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            AI/ML in Action
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Explore specific industry examples and use cases where AI and ML drive measurable business value.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {industryUseCases.map((useCase, idx) => (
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
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left mb-3">
                    {useCase.description}
                  </p>
                  <div className="space-y-1 mb-3">
                    {useCase.benefits.map((benefit, benefitIdx) => (
                      <div key={benefitIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-3 h-3 text-purple-500" />
                        {benefit}
                      </div>
                    ))}
                  </div>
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

      {/* Measurable Impact */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Measurable Impact
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Quantified benefits that demonstrate the real-world value of data analytics and machine learning initiatives.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {impactMetrics.map((metric, idx) => (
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
                    {metric.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {metric.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{metric.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-20 px-4 sm:px-6 md:px-8 shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Our Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            World-class team of data scientists, ML engineers, and cloud architects delivering cutting-edge analytics solutions.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {expertiseAreas.map((area, idx) => (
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
                    {area.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {area.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{area.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success/Case Study */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black shine-button shine-button-violet">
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
                "Gen Clouds transformed our data strategy completely. Their ML models increased our sales forecasting accuracy to 94%, reduced inventory costs by 35%, and enabled real-time personalization that boosted customer engagement by 180%. The ROI was evident within the first quarter."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Maria Gonzalez</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Chief Data Officer, RetailMax Corporation</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 94% forecast accuracy</span>
                  <span>• 35% cost reduction</span>
                  <span>• 180% engagement boost</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Transform Your Data into Insights
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Start your data analytics journey and unlock the full potential of your business data with our expert team.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ShineButton text="Start Your Data Analytics Journey" />
          <button className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-purple-600 rounded-lg transition-colors duration-300">
            Transform Your Data into Insights
          </button>
        </div>
      </section>
    </div>
  );
}