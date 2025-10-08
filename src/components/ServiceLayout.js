'use client';

import HeroCloudOperations from './HeroCloudOperations';
import ShineButton from './ShineButton';

// Lucide Icons (for legacy fallback)
import {
  BadgeCheck,
  Eye,
  Target,
  Server,
  Lock,
  Rocket,
} from 'lucide-react';

// --- Custom Layouts ---
import CloudInfrastructureLayout from './CloudInfrastructureLayout'
import DisasterRecoveryLayout from './DisasterRecoveryLayout';
import CloudGatewayLayout from './CloudGatewayLayout';
import AwsMigrationLayout from './AwsMigrationLayout';
import AwsModernizationLayout from './AwsModernizationLayout';
import DataAnalyticsMlLayout from './DataAnalyticsLayout';
import GenerativeAiLayout from './GenerativeAiLayout';
import SecurityComplianceLayout from './SecurityComplianceLayout'; 

// --- Legacy components for specific services ---
import ResourceOptimizerPanel from './ResourceOptimizerPanel';
import ThreatMonitorFeed from './ThreatMonitorFeed';
import RecoveryTimeline from './RecoveryTimeline';
import ResilienceScoreCard from './ResilienceScoreCard';

export default function ServiceLayout({ service }) {
  const {
    heroTitle,
    heroBullets,
    heroImage,
    description,
    slug,
  } = service;

  // --- CUSTOM LAYOUT ROUTES ---
  if (slug === 'cloud-infrastructure-management') {
  return <CloudInfrastructureLayout service={service} />;
  }
  if (slug === 'backup-and-disaster-recovery') {
    return <DisasterRecoveryLayout service={service} />;
  }
  if (slug === 'cloud-gateway') {
    return <CloudGatewayLayout service={service} />;
  }

  if (slug === 'aws-migration') {
    return <AwsMigrationLayout service={service} />;
  }

  if (slug === 'aws-modernization') {
    return <AwsModernizationLayout service={service} />;
  }

  if (slug === 'data-analytics-and-ml') {
    return <DataAnalyticsMlLayout service={service} />;
  }

  if (slug === 'generative-ai') {
    return <GenerativeAiLayout service={service} />;
  }

  if (slug === 'security-and-compliance') {
    return <SecurityComplianceLayout service={service} />;
  }

  // --- DEFAULT FALLBACK ---
  return (
    <div className="min-h-screen dark:bg-black text-neutral-900 dark:text-white pt-[100px]">
      {/* Hero Section */}
      <HeroCloudOperations
        title={heroTitle}
        bullets={heroBullets}
        imageSrc={heroImage}
      />

      {/* Description Section */}
      <section className="py-20 px-6 md:px-10 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200">
            What We Offer
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            {description}
          </p>
        </div>
      </section>

      {/* Legacy Addons by slug */}
      {slug === 'cloud-infrastructure-management' && <ResourceOptimizerPanel />}
      {slug === 'security-and-compliance' && <ThreatMonitorFeed />}
      {slug === 'backup-and-disaster-recovery' && (
        <>
          <RecoveryTimeline />
          <ResilienceScoreCard />
        </>
      )}

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gn-primary to-purple-500 text-white text-center rounded-t-3xl">
        <h2 className="text-3xl font-bold mb-4 drop-shadow-md">
          Let’s Build Something Great
        </h2>
        <p className="mb-6 text-lg max-w-xl mx-auto drop-shadow-sm">
          Schedule your consultation today and start your cloud journey with us.
        </p>
        <ShineButton text="Schedule Now" />
      </section>
    </div>
  );
}
