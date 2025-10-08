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
} from 'lucide-react';
import Image from 'next/image';

export default function SecurityComplianceLayout({ service }) {
  const { 
    heroTitle, 
    heroBullets, 
    heroImage,
    coreServices,
    layeredSecurityArchitecture,
    complianceReadiness
  } = service;

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const keySecurityServices = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Real-time Threat Detection',
      description: 'Advanced threat detection using AWS GuardDuty, Inspector, and custom security monitoring to identify and respond to attacks instantly.',
      features: ['GuardDuty Integration', 'Anomaly Detection', 'Automated Response']
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Compliance Automation',
      description: 'Automated compliance scanning and reporting for major standards including HIPAA, SOC2, ISO 27001, and GDPR requirements.',
      features: ['Automated Scanning', 'Compliance Reports', 'Policy Enforcement']
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: 'Continuous Audits',
      description: 'Proactive monitoring with comprehensive audit trails, IAM policy hardening, and AWS Config rules for ongoing security validation.',
      features: ['Audit Trails', 'IAM Hardening', 'Config Rules']
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Vulnerability Management',
      description: 'Regular vulnerability assessments, patch management, and security posture monitoring to maintain robust defense systems.',
      features: ['Vulnerability Scanning', 'Patch Management', 'Security Posture']
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Incident Response',
      description: '24/7 incident response capabilities with automated containment, investigation, and recovery procedures for security breaches.',
      features: ['24/7 Monitoring', 'Automated Containment', 'Recovery Procedures']
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Security Training',
      description: 'Comprehensive security awareness training and best practices implementation for your development and operations teams.',
      features: ['Security Awareness', 'Best Practices', 'Team Training']
    }
  ];

  const securityLayers = [
    {
      layer: '01',
      title: 'Perimeter Defense',
      description: 'Firewalls, VPCs, and network ACLs protect your cloud boundary from external threats.',
      icon: <Shield className="w-5 h-5" />
    },
    {
      layer: '02',
      title: 'Access Controls',
      description: 'IAM, MFA, and least privilege policies enforce identity and access management rules.',
      icon: <Lock className="w-5 h-5" />
    },
    {
      layer: '03',
      title: 'Data Layer Security',
      description: 'Encryption, backups, and secure storage protocols protect your sensitive data.',
      icon: <Database className="w-5 h-5" />
    },
    {
      layer: '04',
      title: 'Application Security',
      description: 'Code scanning, dependency analysis, and runtime protection for application security.',
      icon: <Code2 className="w-5 h-5" />
    },
    {
      layer: '05',
      title: 'Monitoring & Alerting',
      description: 'Real-time monitoring, alerting, and threat intelligence for proactive security.',
      icon: <Bell className="w-5 h-5" />
    }
  ];

  const complianceStandards = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'GDPR Compliance',
      description: 'Ensure data protection and privacy compliance for European Union regulations.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'HIPAA Compliance',
      description: 'Meet healthcare industry standards for patient data protection and privacy.'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'ISO 27001',
      description: 'International standard for information security management systems.'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'SOC2 Type II',
      description: 'Service Organization Control 2 compliance for security, availability, and confidentiality.'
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
              Unwavering Cloud Security & Compliance
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
              Highlight continuous monitoring, threat detection, and regulatory adherence for comprehensive cloud security.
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
              alt="Continuous Security & Compliance Monitoring"
              width={625}
              height={625}
              className="object-contain w-full h-auto max-w-lg md:max-w-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Security & Compliance Service Details Heading */}
      <section className="pt-12 pb-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
          Security & Compliance Service Details
        </h2>
      </section>

      {/* Key Security Services */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Key Security Services
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Detail real-time threat detection, compliance automation, continuous audits, vulnerability management, and incident response.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {keySecurityServices.map((service, idx) => (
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

      {/* Layered Security Architecture */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Layered Security Architecture
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Explain their multi-faceted approach: perimeter defense, access controls, data encryption, and application security.
          </p>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/20 via-purple-500/40 to-purple-500/20 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {securityLayers.map((layer, idx) => (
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
                      {layer.layer}
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="p-2 rounded-full bg-purple-600/20 text-purple-600 dark:text-purple-200 inline-block">
                        {layer.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                        {layer.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {layer.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Readiness */}
      <section className="py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Compliance Readiness
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Provide information on common compliance standards supported and offer a downloadable "Compliance Checklist."
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {complianceStandards.map((standard, idx) => (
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
                    {standard.icon}
                  </div>
                  <h3 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
                    {standard.title}
                  </h3>
                  <p className="text-sm text-gray-800 dark:text-gray-300">{standard.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Compliance Checklist */}
          <div className="mt-6 mx-auto max-w-2xl text-left p-3 border border-purple-500/20 dark:border-purple-500/20 rounded-xl space-y-2 backdrop-blur-md bg-white/5 dark:bg-white/5">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">Essential Compliance Checklist:</h3>
            {complianceReadiness.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-start gap-3 text-sm text-gray-900 dark:text-gray-200"
              >
                <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Threat Intelligence */}
      <section className="py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/10 dark:from-purple-900/10 dark:to-black">
        <div className="max-w-[1400px] mx-4 md:mx-8 lg:mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-500 dark:from-purple-300 dark:to-purple-100">
            Live Threat Intelligence
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Explain how they leverage threat intelligence to proactively protect clients with real-time signals from AWS GuardDuty, Inspector, and custom security logs.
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
              <div className="flex items-center justify-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-purple-500" />
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Real-time Threat Feed</span>
              </div>
              <div className="space-y-2">
                {[
                  'Port scan detected from IP 213.45.67.89 - Blocked automatically',
                  'S3 bucket "prod-logs" public read access removed - Compliance restored',
                  'GuardDuty triggered: EC2 credential exfiltration attempt - Investigation initiated',
                  'IAM role misconfiguration detected – Remediation triggered automatically',
                  'Unusual API activity detected - Security team notified'
                ].map((alert, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-gray-900 dark:text-gray-200">
                    <Clock className="w-4 h-4 text-purple-400 mt-0.5" />
                    <span>{alert}</span>
                  </div>
                ))}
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
                "Gen Clouds' security monitoring has been transformative for our healthcare platform. We achieved 100% HIPAA compliance, reduced security incidents by 85%, and their threat detection caught a sophisticated attack before it could impact our patients' data. Their 24/7 monitoring gives us complete peace of mind."
              </blockquote>
              <div className="space-y-2">
                <p className="font-semibold text-gray-800 dark:text-white">Dr. Michael Chen</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">CTO, HealthTech Solutions</p>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>• 100% HIPAA compliance</span>
                  <span>• 85% fewer security incidents</span>
                  <span>• 24/7 threat monitoring</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
          Schedule Your Cloud Security Audit
        </h2>
        <p className="mb-3 text-lg max-w-xl mx-auto drop-shadow-sm">
          Ensure your AWS environment is breach-proof and compliant with industry standards.
        </p>
        <ShineButton text="Book Security Audit Now" />
      </section>
    </div>
  );
}
