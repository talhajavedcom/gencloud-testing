export const services = [
  {
    slug: 'cloud-infrastructure-management',
    title: 'Cloud Infrastructure',
    category: 'Managed Services',
    shortDescription: 'Ensure high performance and cost efficiency through automated scaling, real-time optimization, and proactive infrastructure support.',
    heroTitle: 'Scalable AWS Operations & Growth Enablement',
    heroBullets: [
      'Automated provisioning and scaling of AWS resources',
      'Continuous performance monitoring and alerting',
      '24/7 support with AWS-certified expertise',
      'Real-time cost optimization to reduce cloud spend'
    ],
    heroStat: '68% of organizations overspend on cloud due to lack of visibility.',
    heroImage: '/icons/scalable-aws-operations-&-growth-enablement.png',
    heroLogos: [],
    description: 'We handle your cloud operations so you can focus on innovation. From uptime monitoring and performance tuning to automated resource scaling, we ensure your infrastructure grows with your business needs.',
    benefits: [
      { title: 'Auto Scaling', description: 'Dynamically adjust compute power based on real-time demand' },
      { title: 'Fault Tolerance', description: 'Ensure high availability with cross-zone redundancy' },
      { title: 'Performance Monitoring', description: 'Track application performance and latency with AWS CloudWatch' }
    ],
    features: [
      'Infrastructure as Code (IaC) support',
      'AWS CloudWatch setup and tuning',
      'Autoscaling group optimization',
      'Tag-based cost tracking'
    ],
    keyCapabilities: [
      'Automated provisioning and scaling of AWS resources',
      'Continuous performance monitoring and alerting',
      '24/7 support with AWS-certified expertise',
      'Real-time cost optimization to reduce cloud spend'
    ],
    infrastructureAdvantages: [
      { title: 'Auto Scaling', description: 'Dynamically adjust compute power based on real-time demand' },
      { title: 'Fault Tolerance', description: 'Ensure high availability with cross-zone redundancy' },
      { title: 'Performance Monitoring', description: 'Track application performance and latency with AWS CloudWatch' }
    ],
    performanceMetrics: [
      '99.99% uptime guaranteed across regions',
      'Up to 45% cost savings via right-sizing',
      'Real-time anomaly detection alerts'
    ],
    costOptimizationFeatures: [
      'Right-sizing resources to match real-time demand',
      'Idle resource cleanup (unused EBS volumes, snapshots, elastic IPs)',
      'Savings plans with reserved capacity for major cost reduction'
    ]
  },
  {
    slug: 'security-and-compliance',
    title: 'Security & Compliance',
    category: 'Managed Services',
    shortDescription: 'Round-the-clock threat detection, compliance enforcement, and policy automation aligned with industry standards like CIS, HIPAA, and GDPR.',
    heroTitle: 'Continuous Security & Compliance Monitoring',
    heroBullets: [
      'Real-time threat detection and mitigation',
      'Compliance frameworks: HIPAA, SOC2, ISO 27001',
      'Security audits and vulnerability scanning',
      '24/7 managed cloud security services'
    ],
    heroStat: '60% of breaches in 2024 occurred due to misconfigured cloud settings.',
    heroImage: '/icons/continuous-security-compliance-monitoring.png',
    heroLogos: [],
    description: 'Security isn\'t optional. We help enforce AWS best practices and implement comprehensive compliance monitoring to protect your data and ensure peace of mind.',
    benefits: [
      { title: 'Threat Detection', description: 'Identify and respond to attacks in real time.' },
      { title: 'Compliance Automation', description: 'Meet regulatory requirements without the manual burden.' },
      { title: 'Continuous Audits', description: 'Always know where you stand with your security posture.' }
    ],
    features: [
      'IAM policy hardening',
      'GuardDuty and AWS Config rules',
      'CloudTrail and audit log review',
      'Data encryption at rest and in transit'
    ],
    coreServices: [
      'Real-time threat detection and mitigation',
      'Compliance frameworks: HIPAA, SOC2, ISO 27001',
      'Security audits and vulnerability scanning',
      '24/7 managed cloud security services'
    ],
    layeredSecurityArchitecture: [
      { title: 'Perimeter Defense', description: 'Firewalls, VPCs, and network ACLs' },
      { title: 'Access Controls', description: 'IAM, MFA, and least privilege policies' },
      { title: 'Data Layer Security', description: 'Encryption, backups, and secure storage protocols' }
    ],
    complianceReadiness: [
      'Harden IAM policies and enforce least privilege',
      'Enable GuardDuty and CloudTrail logging',
      'Automate compliance scanning with AWS Config',
      'Encrypt data at rest and in transit'
    ]
  },
  {
    slug: 'backup-and-disaster-recovery',
    title: 'Disaster Recovery',
    category: 'Managed Services',
    shortDescription: 'Mitigate data loss and downtime with fully managed backup schedules, multi-region replication, and rapid recovery strategies.',
    heroTitle: 'Automated Backup & Disaster Recovery Solutions',
    heroBullets: [
      'Automated backups and scheduled restores',
      'Geographically redundant storage',
      'Rapid failover orchestration',
      'Monthly DR drills and validation'
    ],
    heroStat: '93% of businesses without DR go out of business after a major data loss.',
    heroImage: '/icons/automated-backup-disaster-recovery-solutions.png',
    heroLogos: [],
    description: 'Ensure business continuity by implementing robust AWS-native backup solutions. We test, automate, and manage every aspect of your data recovery process.',
    benefits: [
      { title: 'Multi-Region Backup', description: 'Protect your data with automatic cross-region replication.' },
      { title: 'Disaster Recovery Playbooks', description: 'Get back online fast with predefined recovery steps.' },
      { title: 'Compliance-Ready Backups', description: 'Meet industry standards for retention and integrity.' }
    ],
    features: [
      'AWS Backup setup',
      'RTO/RPO planning',
      'Pilot light and warm standby configurations',
      'Versioned and immutable backups'
    ],
    serviceFeatures: [
      'Automated backups and scheduled restores',
      'Geographically redundant storage',
      'Rapid failover orchestration',
      'Monthly DR drills and validation'
    ]
  },
  {
    slug: 'cloud-gateway',
    title: 'Cloud Gateway',
    category: 'Managed Services',
    shortDescription: 'Connect your on-premises, remote offices, or legacy environments seamlessly to AWS with secure and optimized hybrid networking.',
    heroTitle: 'Hybrid Connectivity & Cloud Integration Services',
    heroBullets: [
      'Low-latency hybrid network design',
      'Secure VPN and Direct Connect setups',
      'PrivateLink and Transit Gateway implementation',
      'Zero-downtime cutovers'
    ],
    heroStat: '70% of enterprises run hybrid workloads across on-prem and cloud.',
    heroImage: '/icons/hybrid-connectivity-cloud-integration-services.png',
    heroLogos: [],
    description: 'Bridge your local and cloud infrastructure with scalable and secure networking solutions. We design high-performance, hybrid-ready architectures.',
    benefits: [
      { title: 'Fast & Secure Connectivity', description: 'Establish encrypted and optimized links between environments.' },
      { title: 'Hybrid Architecture Integration', description: 'Support both legacy and modern apps with unified access.' },
      { title: 'Scalable Networking', description: 'Build for future growth using AWS-native solutions.' }
    ],
    features: [
      'AWS Transit Gateway design',
      'Direct Connect setup and testing',
      'VPN tunnels with redundancy',
      'Cloud-native DNS routing (Route 53)'
    ],
    connectivitySolutions: [
      'Low-latency hybrid network design',
      'Secure VPN and Direct Connect setups',
      'PrivateLink and Transit Gateway implementation',
      'Zero-downtime cutovers'
    ],
    cloudGatewayProcess: [
      { title: 'Connect', description: 'Establish fast, reliable links between local infrastructure and cloud resources' },
      { title: 'Protect', description: 'Secure data in motion with built-in compliance and encryption protocols' },
      { title: 'Transfer', description: 'Move critical workloads with consistent bandwidth and zero disruption' },
      { title: 'Operate', description: 'Gain full visibility and performance insights from unified hybrid infrastructure' }
    ],
    globalCoverage: '30+ global locations with 99.99% uptime'
  },
  {
    slug: 'aws-migration',
    title: 'AWS Migration',
    category: 'Professional Services',
    shortDescription: 'Securely migrate applications, databases, and environments to AWS with minimal downtime and full architectural guidance.',
    heroTitle: 'End-to-End Cloud Migration for Any Workload',
    heroBullets: [
      'Zero-downtime cutovers',
      'Migration assessments and roadmaps',
      'Data and application lift-and-shift strategies',
      'Secure and compliant migration pipelines'
    ],
    heroStat: '82% of cloud adopters migrate existing workloads in phases.',
    heroImage: '/icons/end-to-end-cloud-migration-for-any-workload.png',
    heroLogos: [],
    description: 'We assess, plan, and migrate your applications and data to AWS with minimal disruption. Our team ensures high availability and security every step of the way.',
    benefits: [
      { title: 'End-to-End Planning', description: 'From initial analysis to validation, we cover it all.' },
      { title: 'Downtime Avoidance', description: 'Ensure smooth transitions with intelligent scheduling.' },
      { title: 'Secure Transfer', description: 'Encrypted pipelines and compliance controls.' }
    ],
    features: [
      'AWS Migration Hub integration',
      'Database Migration Service (DMS)',
      'Rehosting and refactoring strategies',
      'Cutover runbooks and rollback plans'
    ],
    migrationFeatures: [
      'Zero-downtime cutovers',
      'Migration assessments and roadmaps',
      'Data and application lift-and-shift strategies',
      'Secure and compliant migration pipelines'
    ],
    fourPhaseMigrationJourney: [
      { title: 'Assess', description: 'Evaluate workloads, dependencies & readiness for migration' },
      { title: 'Mobilize', description: 'Build migration plans, secure stakeholders & define tools' },
      { title: 'Migrate', description: 'Move workloads using proven blueprints and automation' },
      { title: 'Optimize', description: 'Fine-tune cloud resources to boost performance & reduce cost' }
    ],
    migrationBenefits: [
      'Faster time-to-cloud with minimal downtime',
      'Enterprise-grade security with end-to-end encryption',
      'Cost visibility and optimization'
    ]
  },
  {
    slug: 'aws-modernization',
    title: 'App Modernization',
    category: 'Professional Services',
    shortDescription: 'Refactor legacy systems into cloud-native architectures using Kubernetes, Fargate, and AWS Lambda with CI/CD best practices.',
    heroTitle: 'Application Modernization with Containers & Serverless',
    heroBullets: [
      'Microservices architecture design',
      'Lambda, ECS, and EKS integration',
      'CI/CD pipeline modernization',
      'Event-driven scalability'
    ],
    heroStat: '75% of enterprises are shifting to containerized or serverless workloads.',
    heroImage: '/icons/application-modernization-with-containers-serverless.png',
    heroLogos: [],
    description: 'Rebuild legacy apps for modern cloud. We re-architect systems using serverless, containers, and modern pipelines for scalability and cost efficiency.',
    benefits: [
      { title: 'CI/CD-Ready Apps', description: 'Push updates faster with automated pipelines.' },
      { title: 'Cost Savings', description: 'Only pay for compute time with serverless infrastructure.' },
      { title: 'Developer Velocity', description: 'Empower teams with modular, containerized services.' }
    ],
    features: [
      'AWS Lambda orchestration',
      'Docker + ECS/EKS deployment',
      'Cloud-native event queues',
      'GitHub Actions / CodePipeline CI/CD'
    ],
    modernizationServices: [
      'Microservices architecture design',
      'Lambda, ECS, and EKS integration',
      'CI/CD pipeline modernization',
      'Event-driven scalability'
    ],
    modernAwsToolchain: [
      'CI/CD Pipelines for automated deployment',
      'Infrastructure as Code for repeatable provisioning',
      'Microservices for scalable architectures',
      'Monitoring & Logging for operational insights',
      'Security & Compliance built-in'
    ],
    modernizationJourney: [
      'Assess Legacy Systems',
      'Define Modern Architecture',
      'Refactor & Rebuild',
      'Implement DevOps Practices',
      'Optimize & Monitor'
    ]
  },
  {
    slug: 'data-analytics-and-ml',
    title: 'Data & ML',
    category: 'Professional Services',
    shortDescription: 'Unlock the value in your data by building dashboards, ETL pipelines, and ML models on AWS using services like Glue, Redshift, and SageMaker.',
    heroTitle: 'Data Engineering, Analytics & Machine Learning',
    heroBullets: [
      'Real-time dashboards and alerts',
      'Data lakes and lakehouse architecture',
      'ML model development with SageMaker',
      'Data pipeline automation'
    ],
    heroStat: '90% of cloud leaders use data analytics to drive decisions.',
    heroImage: '/icons/data-engineering-analytics-machine-learning.png',
    heroLogos: [],
    description: 'We help you harness the full potential of your data using AWS analytics tools and custom machine learning solutions tailored to your business.',
    benefits: [
      { title: 'Insightful Dashboards', description: 'Visualize key business metrics in real time.' },
      { title: 'Predictive ML Models', description: 'Drive smarter decisions with future-looking data.' },
      { title: 'Automated ETL Pipelines', description: 'Move, clean, and analyze your data reliably.' }
    ],
    features: [
      'Amazon Redshift, QuickSight, Glue',
      'SageMaker model training & deployment',
      'Real-time data ingestion (Kinesis)',
      'Custom ML workflows'
    ],
    analyticsCapabilities: [
      'Real-time dashboards and alerts',
      'Data lakes and lakehouse architecture',
      'ML model development with SageMaker',
      'Data pipeline automation'
    ],
    dataFlowProcess: [
      { title: 'Ingest from Sources', description: 'Collect data from multiple systems' },
      { title: 'Cleanse & Enrich', description: 'Process and enhance data quality' },
      { title: 'Store in Data Lake', description: 'Centralize data storage' },
      { title: 'Run Analytics Jobs', description: 'Execute data processing workflows' },
      { title: 'Visualize & Act', description: 'Create insights and drive decisions' }
    ],
    aiMlApplications: [
      { title: 'Retail Forecasting', description: 'Predict inventory needs based on seasonality and trends' },
      { title: 'Healthcare Diagnostics', description: 'Support doctors with model-assisted scan analysis' },
      { title: 'Financial Anomaly Detection', description: 'Detect fraud in transactions with ML models' }
    ],
    measurableImpact: [
      '3x faster decision speed',
      '25% increase in customer retention',
      '30% reduction in operational costs',
      '92% model accuracy'
    ]
  },
  {
    slug: 'generative-ai',
    title: 'Generative AI',
    category: 'Professional Services',
    shortDescription: 'Design, deploy, and manage Large Language Models (LLMs), chatbots, document intelligence, and other GenAI use cases using Bedrock or SageMaker.',
    heroTitle: 'Custom AI & GenAI Solutions on AWS',
    heroBullets: [
      'Build intelligent assistants and chatbots',
      'Generate code, content, and designs using AI',
      'Private and secure model deployment',
      'Integrate Bedrock, Titan, and custom LLMs'
    ],
    heroStat: 'GenAI will impact 40% of workflows by 2025.',
    heroImage: '/icons/custom-ai-gen-ai-solutions-on-aws.png',
    heroLogos: [],
    description: 'From content creation to virtual agents, we help you build and scale custom generative AI solutions with AWS Bedrock, SageMaker, and beyond.',
    benefits: [
      { title: 'LLM Expertise', description: 'Deploy and fine-tune cutting-edge generative models.' },
      { title: 'Secure Deployments', description: 'Keep your data private with managed infrastructure.' },
      { title: 'Business Applications', description: 'Use AI in marketing, automation, and customer service.' }
    ],
    features: [
      'Amazon Bedrock and custom LLM integration',
      'API-first deployment strategy',
      'Content safety and moderation tools',
      'Use-case exploration workshops'
    ],
    genAiServices: [
      'Build intelligent assistants and chatbots',
      'Generate code, content, and designs using AI',
      'Private and secure model deployment',
      'Integrate Bedrock, Titan, and custom LLMs'
    ],
    generativeAiUseCases: [
      { title: 'Code Generation', description: 'Boost developer productivity with instant boilerplate, scripts, and tests' },
      { title: 'Image Creation', description: 'Generate on-brand visual assets from text input in seconds' },
      { title: 'Chatbots & Support', description: 'Power conversational agents for customer engagement and workflows' },
      { title: 'Knowledge Discovery', description: 'Summarize documents and extract insights using advanced LLMs' }
    ],
    whyChooseGenerativeAi: [
      'Faster time to market with accelerated workflows',
      'Improved productivity through intelligent tooling',
      'Customization at scale with personalized outputs'
    ]
  },
  {
    slug: 'devops-automation',
    title: 'DevOps Automation',
    category: 'Professional Services',
    shortDescription: 'Streamline your development lifecycle with automated CI/CD pipelines, infrastructure as code, and continuous monitoring.',
    heroTitle: 'DevOps Automation & CI/CD Pipeline Excellence',
    heroBullets: [
      'Automated CI/CD pipeline setup and optimization',
      'Infrastructure as Code (IaC) implementation',
      'Container orchestration with Docker and Kubernetes',
      'Monitoring and alerting automation'
    ],
    heroStat: '85% of high-performing teams use automated deployment pipelines.',
    heroImage: '/icons/devops-automation.png',
    heroLogos: [],
    description: 'Accelerate your software delivery with robust DevOps practices. We implement automated pipelines, infrastructure as code, and monitoring solutions to ensure reliable, fast deployments.',
    benefits: [
      { title: 'Faster Deployments', description: 'Reduce deployment time from hours to minutes with automation' },
      { title: 'Improved Quality', description: 'Catch issues early with automated testing and quality gates' },
      { title: 'Scalable Infrastructure', description: 'Manage infrastructure consistently across environments' }
    ],
    features: [
      'GitHub Actions / GitLab CI/CD setup',
      'Terraform and CloudFormation templates',
      'Docker containerization strategies',
      'Kubernetes cluster management'
    ]
  },
  {
    slug: 'multi-cloud-strategy',
    title: 'Multi-Cloud Strategy',
    category: 'Professional Services',
    shortDescription: 'Design and implement multi-cloud architectures across AWS, Azure, and GCP for maximum flexibility and resilience.',
    heroTitle: 'Multi-Cloud Architecture & Strategy',
    heroBullets: [
      'Cross-cloud architecture design and implementation',
      'Cloud-agnostic application development',
      'Unified monitoring and management across clouds',
      'Cost optimization across multiple providers'
    ],
    heroStat: '76% of enterprises use multiple cloud providers to avoid vendor lock-in.',
    heroImage: '/icons/multi-cloud-strategy.png',
    heroLogos: [],
    description: 'Maximize flexibility and minimize risk with a strategic multi-cloud approach. We design architectures that leverage the best of AWS, Azure, and Google Cloud.',
    benefits: [
      { title: 'Vendor Independence', description: 'Avoid lock-in with cloud-agnostic solutions' },
      { title: 'Enhanced Resilience', description: 'Distribute risk across multiple cloud providers' },
      { title: 'Cost Optimization', description: 'Leverage competitive pricing across clouds' }
    ],
    features: [
      'Multi-cloud networking and connectivity',
      'Cross-cloud data synchronization',
      'Unified identity and access management',
      'Cloud-native service abstraction'
    ]
  },
  {
    slug: 'kubernetes-container-services',
    title: 'Kubernetes & Containers',
    category: 'Professional Services',
    shortDescription: 'Deploy, manage, and scale containerized applications with Kubernetes, EKS, and advanced orchestration strategies.',
    heroTitle: 'Kubernetes & Container Orchestration Services',
    heroBullets: [
      'EKS cluster design and management',
      'Container security and compliance',
      'Microservices architecture implementation',
      'Auto-scaling and resource optimization'
    ],
    heroStat: '96% of organizations are using or evaluating Kubernetes.',
    heroImage: '/icons/kubernetes-containers.png',
    heroLogos: [],
    description: 'Transform your applications with container orchestration. We provide end-to-end Kubernetes services from cluster setup to application deployment and management.',
    benefits: [
      { title: 'Scalable Applications', description: 'Automatically scale based on demand' },
      { title: 'Improved Resource Utilization', description: 'Optimize compute resources with containers' },
      { title: 'Faster Development Cycles', description: 'Streamline deployment with container workflows' }
    ],
    features: [
      'Amazon EKS cluster setup',
      'Helm chart development',
      'Service mesh implementation',
      'Container registry management'
    ]
  },
  {
    slug: 'cloud-cost-optimization',
    title: 'Cost Optimization',
    category: 'Managed Services',
    shortDescription: 'Reduce cloud spending by up to 40% through intelligent resource management, rightsizing, and automated cost controls.',
    heroTitle: 'Cloud Cost Optimization & FinOps',
    heroBullets: [
      'Real-time cost monitoring and alerting',
      'Resource rightsizing and optimization',
      'Reserved instance and savings plan management',
      'Cost allocation and chargeback implementation'
    ],
    heroStat: 'Organizations waste 32% of their cloud spend on average.',
    heroImage: '/icons/cost-optimization.png',
    heroLogos: [],
    description: 'Take control of your cloud costs with intelligent optimization strategies. We provide continuous monitoring, rightsizing recommendations, and automated cost controls.',
    benefits: [
      { title: 'Cost Visibility', description: 'Complete transparency into cloud spending patterns' },
      { title: 'Automated Optimization', description: 'Continuous rightsizing and resource cleanup' },
      { title: 'Budget Controls', description: 'Proactive alerts and spending limits' }
    ],
    features: [
      'AWS Cost Explorer and Budgets setup',
      'Automated resource tagging',
      'Spot instance optimization',
      'Cost anomaly detection'
    ]
  }
];
