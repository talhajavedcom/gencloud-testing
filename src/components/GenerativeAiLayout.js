'use client';

import ShineButton from './ShineButton';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Brain,
  Bot,
  Code2,
  Image as ImageIcon,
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
  Palette,
  MessageSquare,
  Layers,
  Cpu,
  Wand2,
  Rocket,
  PenTool,
  ShoppingBag,
  User,
  Cog,
  BarChart3,
  Repeat,
  Scissors,
  Play
} from 'lucide-react';
import Image from 'next/image';

export default function GenerativeAiLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    genAiServices,
    generativeAiUseCases,
    whyChooseGenerativeAi
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const whatIsGenAI = {
    title: "What is Generative AI?",
    description: "Generative AI is a revolutionary technology that creates new content, code, images, and solutions by learning from vast amounts of data. Unlike traditional AI that analyzes and classifies, generative AI produces original outputs that can transform how businesses operate, innovate, and engage with customers.",
    capabilities: [
      "Creates original content from text prompts",
      "Generates code and automates development tasks", 
      "Produces images, designs, and visual content",
      "Enables natural language conversations",
      "Augments human creativity and productivity"
    ]
  };

  const genAIUseCases = [
    {
      icon: <PenTool className="w-6 h-6" />,
      title: 'Content Creation',
      description: 'Generate marketing copy, reports, documentation, and creative content at scale with consistent brand voice.',
      applications: ['Marketing Copy', 'Technical Documentation', 'Creative Writing'],
      benefits: 'Reduce content creation time by 80%'
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Code Generation & Optimization',
      description: 'Accelerate development with AI-generated code, automated testing, and intelligent code optimization.',
      applications: ['Boilerplate Code', 'Unit Tests', 'Code Optimization'],
      benefits: 'Increase developer productivity by 300%'
    },
    {
      icon: <User className="w-6 h-6" />,
      title: 'Personalized Customer Experiences',
      description: 'Create tailored experiences, recommendations, and interactions for each customer at scale.',
      applications: ['Product Recommendations', 'Personalized Content', 'Dynamic Pricing'],
      benefits: 'Boost customer engagement by 150%'
    },
    {
      icon: <Cog className="w-6 h-6" />,
      title: 'Product Design & Simulation',
      description: 'Generate design variations, simulate product performance, and optimize configurations automatically.',
      applications: ['Design Variations', 'Performance Simulation', 'Configuration Optimization'],
      benefits: 'Accelerate design cycles by 60%'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Data Augmentation',
      description: 'Generate synthetic data to enhance training datasets and improve model performance.',
      applications: ['Synthetic Data Generation', 'Dataset Enhancement', 'Model Training'],
      benefits: 'Improve model accuracy by 25%'
    }
  ];

  const genCloudsApproach = [
    {
      step: '01',
      title: 'Ideation & Discovery',
      description: 'Collaborate with your team to identify high-impact GenAI use cases and define success metrics.',
      icon: <Lightbulb className="w-5 h-5" />,
      details: ['Use Case Identification', 'ROI Assessment', 'Success Metrics', 'Feasibility Analysis']
    },
    {
      step: '02',
      title: 'Model Selection & Fine-tuning',
      description: 'Choose optimal models and fine-tune them with your specific data and requirements.',
      icon: <Settings className="w-5 h-5" />,
      details: ['Model Evaluation', 'Custom Fine-tuning', 'Performance Optimization', 'Quality Assurance']
    },
    {
      step: '03',
      title: 'Integration & Development',
      description: 'Seamlessly integrate GenAI capabilities into your existing systems and workflows.',
      icon: <GitBranch className="w-5 h-5" />,
      details: ['API Integration', 'Workflow Automation', 'User Interface Design', 'System Integration']
    },
    {
      step: '04',
      title: 'Deployment on AWS',
      description: 'Deploy scalable, secure GenAI solutions on AWS with monitoring and optimization.',
      icon: <Rocket className="w-5 h-5" />,
      details: ['AWS Deployment', 'Scalability Setup', 'Security Implementation', 'Performance Monitoring']
    }
  ];

  const genAIBenefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Accelerated Workflows',
      description: 'Automate repetitive tasks and streamline complex processes with intelligent AI assistance.'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Increased Productivity',
      description: 'Empower teams to focus on high-value work while AI handles routine content and code generation.'
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Enhanced Creativity',
      description: 'Unlock new creative possibilities and generate innovative solutions beyond human limitations.'
    },
    {
      icon: <Repeat className="w-6 h-6" />,
      title: 'Scalable Customization',
      description: 'Generate personalized outputs for millions of users while maintaining quality and consistency.'
    }
  ];

  const genAIExpertise = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'Large Language Models (LLMs)',
      description: 'Expertise in GPT, Claude, LLaMA, and custom language models for diverse applications.',
      technologies: ['GPT-4', 'Claude', 'LLaMA', 'Custom Models']
    },
    {
      icon: <ImageIcon className="w-6 h-6" />,
      title: 'Generative AI Frameworks',
      description: 'Proficiency in leading frameworks for building and deploying generative AI solutions.',
      technologies: ['Hugging Face', 'LangChain', 'AWS Bedrock', 'OpenAI API']
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: 'AWS AI Services',
      description: 'Deep knowledge of AWS AI/ML services for scalable generative AI implementations.',
      technologies: ['Amazon Bedrock', 'SageMaker', 'Lambda', 'API Gateway']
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
              Innovate with Generative AI: Custom Solutions on AWS
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Unlock new possibilities and competitive advantages with cutting-edge generative AI solutions tailored to your business.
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
              alt="Custom AI & GenAI Solutions on AWS"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Generative AI Service Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          Generative AI Service Details
        </h2>
      </section>

      {/* What is Generative AI */}
      <section className="py-20 px-4 sm:px-6 md:px-8 shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            {whatIsGenAI.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-4xl mx-auto">
            {whatIsGenAI.description}
          </p>
          
          <div className="mt-6 mx-auto max-w-3xl text-left p-3 border border-purple-500/20 dark:border-purple-500/20 rounded-xl backdrop-blur-md bg-white/5 dark:bg-white/5">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 text-center">Key Capabilities:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {whatIsGenAI.capabilities.map((capability, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-start gap-3 text-sm text-gray-900 dark:text-gray-200"
                >
                  <Sparkles className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span>{capability}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Generative AI Use Cases */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Generative AI Use Cases
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Explore various applications relevant to businesses across industries and functions.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {genAIUseCases.map((useCase, idx) => (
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
                    {useCase.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left mb-3">
                    {useCase.description}
                  </p>
                  <div className="space-y-1 mb-3">
                    {useCase.applications.map((app, appIdx) => (
                      <div key={appIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-3 h-3 text-purple-500" />
                        {app}
                      </div>
                    ))}
                  </div>
                  <div className="p-2 bg-purple-50/50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-xs text-purple-700 dark:text-purple-300 font-medium">
                      {useCase.benefits}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gen Clouds' Approach */}
      <section className="py-20 px-4 sm:px-6 md:px-8 shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Gen Clouds' Approach
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Our proven process for developing custom GenAI solutions from ideation to deployment on AWS.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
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

      {/* Benefits of GenAI Adoption */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Benefits of GenAI Adoption
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Transform your business with accelerated workflows, increased productivity, enhanced creativity, and scalable customization.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {genAIBenefits.map((benefit, idx) => (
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

      {/* Our Generative AI Expertise */}
      <section className="py-20 px-4 sm:px-6 md:px-8 shine-button shine-button-violet">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Our Generative AI Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Showcase our team's skills in various large language models (LLMs) and generative AI frameworks.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {genAIExpertise.map((expertise, idx) => (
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
                    {expertise.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {expertise.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300 text-left mb-3">
                    {expertise.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {expertise.technologies.map((tech, techIdx) => (
                      <span key={techIdx} className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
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
                "Gen Clouds' generative AI solution revolutionized our content creation process. We now generate personalized marketing content 10x faster, reduced content costs by 70%, and increased customer engagement by 250%. The AI-powered chatbot handles 85% of customer inquiries automatically."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Lisa Chen</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">VP of Marketing, Digital Innovations Inc</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 10x faster content creation</span>
                  <span>• 70% cost reduction</span>
                  <span>• 250% engagement increase</span>
                  <span>• 85% automated support</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Explore Custom GenAI Solutions
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Innovate with AI and unlock new possibilities for your business with our custom generative AI solutions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ShineButton text="Innovate with AI" />
          <button className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-purple-600 rounded-lg transition-colors duration-300">
            Explore Custom GenAI Solutions
          </button>
        </div>
      </section>
    </div>
  );
}