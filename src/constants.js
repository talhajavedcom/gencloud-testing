// focus industies
import retail from './assets/retail.svg';
import finance from './assets/finance.svg';
import hardware from './assets/hardware.webp';
//testimonial
import user from './assets/user.png';

export const features = [
  {
    title: 'Frictionless Development',
    description: 'Minimize developer toil with self-service access to fast, secure workflows and GitHub-style actions running on Tekton.',
    icon: (
      <img src="/icons/icon-frictionless.png" alt="Frictionless Development" className="w-14 h-14" />
    ),
  },
  {
    title: 'Faster and Safer',
    description: 'Deliver software faster with built-in security and compliance checks at every stage of development and deployment.',
    icon: (
      <img src="/icons/icon-faster-safer.png" alt="Faster and Safer" className="w-14 h-14" />
    ),
  },
  {
    title: 'Continuously Improved',
    description:
      'Be your best with constant feedback loops across the entire software delivery value stream — no more intelligence gaps and localized insight.',
    icon: (
      <img src="/icons/icon-continuous.png" alt="Continuously Improved" className="w-14 h-14" />
    ),
  },
];

export const testimonials = [
  {
    name: 'Goit Digital',
    image: user,
    rating: 5,
    text: 'GenCloud team was very professional and knowledgeable about their services. They helped our team improve our infrastructure in a very short period of time. We enjoyed working with them and would absolutely recommend them.',
  },
  {
    name: 'Opploans',
    image: user,
    rating: 5,
    text: "I've never worked with a team who was so responsive and so efficient and so professional! GenCloud have done the job so quickly and efficiently, they were amazing.",
  },
  {
    name: 'Rockspring',
    image: user,
    rating: 5,
    text: 'GenCloud team was very skilled using AWS Admin. They helped us migrate to AWS. They were very impressive with how fast and diligent they worked. Extremely happy with GenCloud services.',
  },
  {
    name: 'TechFlow Solutions',
    image: user,
    rating: 5,
    text: 'Working with GenCloud has been a game-changer for our business. Their expertise in cloud solutions is unmatched.',
  },
  {
    name: 'DataVault Inc',
    image: user,
    rating: 5,
    text: 'The team at GenCloud is professional, responsive, and incredibly knowledgeable. Highly recommended!',
  },
  {
    name: 'CloudFirst Corp',
    image: user,
    rating: 5,
    text: 'GenCloud helped us streamline our cloud infrastructure, resulting in significant cost savings and improved performance.',
  },
  {
    name: 'InnovateTech',
    image: user,
    rating: 5,
    text: 'We are extremely satisfied with the services provided by GenCloud. Their team went above and beyond to meet our needs.',
  },
  {
    name: 'ScaleUp Ventures',
    image: user,
    rating: 5,
    text: 'GenCloud’s innovative solutions and expert guidance have been invaluable to our company’s growth.',
  },
  {
    name: 'NextGen Systems',
    image: user,
    rating: 5,
    text: 'The professionalism and dedication of the GenCloud team are truly commendable. A pleasure to work with.',
  },
  {
    name: 'Laura Rodriguez',
    image: user,
    rating: 5,
    text: 'Thanks to GenCloud, our transition to a cloud-native environment was seamless and efficient.',
  },
  {
    name: 'Robert Wilson',
    image: user,
    rating: 5,
    text: 'GenCloud’s expertise and proactive approach have made a significant impact on our operations. Highly recommended.',
  },
  {
    name: 'Linda Green',
    image: user,
    rating: 5,
    text: 'We were impressed by GenCloud’s ability to deliver high-quality solutions tailored to our specific needs.',
  },
  {
    name: 'William Taylor',
    image: user,
    rating: 5,
    text: 'The GenCloud team is a reliable partner that consistently delivers exceptional results. We look forward to future collaborations.',
  },
];

export const stats = [
  {
    number: 'ISO',
    label: 'ISO-27001 enterprise-grade security compliant',
  },
  {
    number: '#1',
    label: 'Visual Collaboration Platform on G2',
  },
  {
    number: '99%',
    label: 'Success rate or effectiveness',
  },
  {
    number: '1,000+',
    label: 'Community- and expert templates',
  },
  {
    number: '45M+',
    label: 'Users around the world',
  },
  {
    number: '100+',
    label: 'Integrations with partners',
  },
];

export const services = [
  {
    icon: (
      <svg className="w-12 h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        />
      </svg>
    ),
    title: 'AWS Cloud Management',
    description: 'Enhance performance, security, and cost-efficiency with our expert AWS Cloud Management service.',
  },
  {
    icon: (
      <svg className="w-12 h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    title: 'AWS Migration',
    description:
      'Seamlessly migrate your infrastructure to AWS with our expert migration services, ensuring minimal downtime and maximum efficiency.',
  },
  {
    icon: (
      <svg className="w-12 h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
    title: 'AWS Modernization',
    description: 'Transform and future-proof your applications with our AWS Modernization service, enhancing scalability and performance.',
  },
  {
    icon: (
      <svg className="w-12 h-12 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    title: 'Data Analytics',
    description: 'Unlock insights and drive decision-making with our advanced Data Analytics services on AWS.',
  },
];

export const industries = [
  {
    title: 'Healthcare & Life Sciences',
    description: 'Digital transformation in healthcare enables better patient care, research acceleration, and regulatory compliance through secure cloud solutions.',
    image: '/icons/healthcare-life-sciences.png',
  },
  {
    title: 'Software & Technology',
    description: 'Empowering tech companies with scalable infrastructure, DevOps automation, and cloud-native development practices for rapid innovation.',
    image: '/icons/software-technology.png',
  },
  {
    title: 'Media, Entertainment & Sports',
    description: 'Streaming platforms, content delivery networks, and interactive experiences powered by high-performance cloud infrastructure.',
    image: '/icons/media- entertainment-sports.png',
  },
  {
    title: 'Retail',
    description: 'Tech-driven retail is transforming the way consumers engage with brands and shop both online and offline.',
    image: retail,
  },
  {
    title: 'Fintech',
    description: 'Fintech innovations simplify transactions, enhance security, and empower smarter financial decisions.',
    image: finance,
  },
  {
    title: 'Hardware',
    description: 'Cutting-edge hardware solutions ensure robust infrastructure, speed, and seamless digital experiences.',
    image: hardware,
  }
];

export const teamMembers = [
  {
    name: 'Jhon Doe',
    role: 'Ceo',
    image: user,
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      github: '#',
    },
  },
  {
    name: 'Jhon Doe',
    role: 'Developer',
    image: user,
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      github: '#',
    },
  },
  {
    name: 'Jhon Doe',
    role: 'Developer',
    image: user,
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      github: '#',
    },
  },
  {
    name: 'Jhon Doe',
    role: 'Developer',
    image: user,
    social: {
      facebook: '#',
      twitter: '#',
      linkedin: '#',
      github: '#',
    },
  },
];

export const awsTools = [
  {
    category: 'Compute Services',
    icon: 'Cpu',
    tools: [
      {
        name: 'Amazon EC2',
        description: 'Elastic Compute Cloud for scalable virtual servers',
        useCase: 'Hosting applications, running workloads, and managing server capacity',
      },
      {
        name: 'AWS Lambda',
        description: 'Serverless compute service',
        useCase: 'Running code without managing servers, event-driven applications',
      },
      {
        name: 'Amazon ECS',
        description: 'Elastic Container Service',
        useCase: 'Running and managing Docker containers at scale',
      },
    ],
  },
  {
    category: 'Storage & Database',
    icon: 'Database',
    tools: [
      {
        name: 'Amazon S3',
        description: 'Simple Storage Service',
        useCase: 'Object storage for files, backup, and static website hosting',
      },
      {
        name: 'Amazon RDS',
        description: 'Relational Database Service',
        useCase: 'Managed relational databases (MySQL, PostgreSQL, etc.)',
      },
      {
        name: 'Amazon DynamoDB',
        description: 'NoSQL database service',
        useCase: 'High-performance, scalable NoSQL database for applications',
      },
    ],
  },
  {
    category: 'Security & Compliance',
    icon: 'Shield',
    tools: [
      {
        name: 'AWS IAM',
        description: 'Identity and Access Management',
        useCase: 'Managing user access and security credentials',
      },
      {
        name: 'AWS WAF',
        description: 'Web Application Firewall',
        useCase: 'Protecting web applications from common web exploits',
      },
      {
        name: 'AWS Shield',
        description: 'DDoS protection service',
        useCase: 'Protecting applications from DDoS attacks',
      },
    ],
  },
  {
    category: 'Networking',
    icon: 'Network',
    tools: [
      {
        name: 'Amazon VPC',
        description: 'Virtual Private Cloud',
        useCase: 'Creating isolated network environments',
      },
      {
        name: 'Amazon Route 53',
        description: 'DNS web service',
        useCase: 'Domain name system and traffic routing',
      },
      {
        name: 'AWS CloudFront',
        description: 'Content delivery network',
        useCase: 'Fast content delivery with low latency',
      },
    ],
  },
  {
    category: 'DevOps & CI/CD',
    icon: 'Code',
    tools: [
      {
        name: 'AWS CodePipeline',
        description: 'Continuous delivery service',
        useCase: 'Automating release pipelines',
      },
      {
        name: 'AWS CodeBuild',
        description: 'Build service',
        useCase: 'Compiling source code and running tests',
      },
      {
        name: 'AWS CodeDeploy',
        description: 'Deployment service',
        useCase: 'Automating code deployments',
      },
    ],
  },
  {
    category: 'Monitoring & Analytics',
    icon: 'BarChart',
    tools: [
      {
        name: 'Amazon CloudWatch',
        description: 'Monitoring and observability service',
        useCase: 'Monitoring resources and applications',
      },
      {
        name: 'AWS X-Ray',
        description: 'Distributed tracing service',
        useCase: 'Analyzing and debugging distributed applications',
      },
      {
        name: 'Amazon QuickSight',
        description: 'Business intelligence service',
        useCase: 'Creating interactive dashboards and visualizations',
      },
    ],
  },
];

export const caseStudies = [
  {
    id: 0,
    title: 'AWS Infrastructure Modernization',
    shortDescription:'Comprehensive AWS infrastructure modernization that transformed legacy systems into scalable, cloud-native solutions.',
    image: 'aws-modernization.jpg',
    industry: 'Enterprise',
    duration: '12 months',
  },
  {
    id: 1,
    title: 'E-Commerce Optimization',
    shortDescription:
      'We helped an e-commerce brand increase sales by 40% through targeted marketing strategies and platform optimizations.',
    fullDescription: `Our team worked with a leading e-commerce brand to implement a comprehensive optimization strategy. 
    The project included:
    • AWS infrastructure optimization
    • Performance tuning of the e-commerce platform
    • Implementation of advanced analytics
    • Integration of automated marketing tools
    
    Results:
    • 40% increase in sales
    • 35% improvement in page load times
    • 50% reduction in cart abandonment
    • 45% increase in customer engagement`,
    image: 'case-study-1.png',
    industry: 'E-Commerce',
    duration: '6 months',
    technologies: ['AWS', 'React', 'Node.js', 'MongoDB'],
  },
  {
    id: 2,
    title: 'Digital Transformation for Enterprises',
    shortDescription:
      'Our team helped a traditional enterprise implement a digital-first strategy, improving operational efficiency by 30%.',
    fullDescription: `We partnered with a traditional enterprise to drive their digital transformation journey. 
    The project included:
    • Cloud migration strategy
    • Digital workflow implementation
    • Employee training programs
    • Process automation
    
    Results:
    • 30% improvement in operational efficiency
    • 40% reduction in manual processes
    • 25% cost savings
    • 60% increase in employee productivity`,
    image: 'case-study-2.png',
    industry: 'Enterprise',
    duration: '12 months',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Python'],
  },
  {
    id: 3,
    title: 'Customer Experience Enhancement',
    shortDescription: 'We helped improve the customer experience for a retail brand, resulting in a 50% increase in customer retention.',
    fullDescription: `Our team revolutionized the customer experience for a major retail brand. 
    The project included:
    • Customer journey mapping
    • Omnichannel integration
    • Personalization engine implementation
    • Customer feedback system
    
    Results:
    • 50% increase in customer retention
    • 45% improvement in customer satisfaction
    • 35% increase in repeat purchases
    • 40% growth in customer lifetime value`,
    image: 'case-study-3.png',
    industry: 'Retail',
    duration: '8 months',
    technologies: ['AWS', 'React', 'Node.js', 'MongoDB'],
  },
  {
    id: 4,
    title: 'Marketing Strategy Revamp',
    shortDescription: 'Our targeted marketing campaigns increased conversions by 20% for a major retail client within 3 months.',
    fullDescription: `We implemented a data-driven marketing strategy for a retail client. 
    The project included:
    • Marketing automation setup
    • Customer segmentation
    • Campaign optimization
    • Analytics implementation
    
    Results:
    • 20% increase in conversions
    • 30% improvement in ROI
    • 25% reduction in customer acquisition cost
    • 40% increase in email engagement`,
    image: 'case-study-4.png',
    industry: 'Retail',
    duration: '3 months',
    technologies: ['AWS', 'Python', 'TensorFlow', 'React'],
  },
  {
    id: 5,
    title: 'Cloud Migration and Optimization',
    shortDescription: 'We migrated a large enterprise to the cloud, improving scalability and reducing operational costs by 25%.',
    fullDescription: `We executed a comprehensive cloud migration for a large enterprise. 
    The project included:
    • Infrastructure assessment
    • Migration strategy development
    • Security implementation
    • Performance optimization
    
    Results:
    • 25% reduction in operational costs
    • 40% improvement in scalability
    • 99.9% uptime
    • 50% faster deployment times`,
    image: 'case-study-5.png',
    industry: 'Enterprise',
    duration: '10 months',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    id: 6,
    title: 'Data-Driven Insights for Growth',
    shortDescription: 'Using data analytics, we helped a startup uncover key insights to accelerate their growth by 50%.',
    fullDescription: `We implemented a comprehensive data analytics solution for a growing startup. 
    The project included:
    • Data warehouse setup
    • Analytics dashboard development
    • Machine learning model implementation
    • Business intelligence tools integration
    
    Results:
    • 50% growth acceleration
    • 35% improvement in decision-making speed
    • 40% increase in market share
    • 45% better resource allocation`,
    image: 'case-study-6.png',
    industry: 'Startup',
    duration: '4 months',
    technologies: ['AWS', 'Python', 'TensorFlow', 'React'],
  },
];
