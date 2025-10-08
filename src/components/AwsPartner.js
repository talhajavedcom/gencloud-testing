'use client';
import Image from 'next/image';
import awsPartnerSelect from '../assets/aws-ps.png';
import awsAIPractitioner from '../assets/aws-p.png';
import awsDeveloper from '../assets/aws-da.png';
import awsSolutionsArchitect from '../assets/aws-sa.png';
import upworkBadge from '../assets/upwork.png';
import ShineButton from './ShineButton';

const certifications = [
  {
    image: awsPartnerSelect,
    alt: 'AWS Partner Select Tier Services',
    title: 'Partner Select Tier',
    description: 'Official AWS Partner with proven expertise',
  },
  {
    image: awsAIPractitioner,
    alt: 'AWS AI Practitioner',
    title: 'AI Practitioner Foundational',
    description: 'Certified in AI & Machine Learning',
  },
  {
    image: awsDeveloper,
    alt: 'AWS Developer Associate',
    title: 'Developer Associate',
    description: 'Expert in AWS development services',
  },
  {
    image: awsSolutionsArchitect,
    alt: 'AWS Solutions Architect',
    title: 'Solutions Architect Associate',
    description: 'Specialized in cloud architecture',
  },
  {
    image: upworkBadge,
    alt: 'Upwork Top Rated Plus',
    title: 'Top Rated Plus',
    description: 'Highest rated cloud service provider',
  },
];

const AwsPartner = () => {
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-fade-in group">
            <ShineButton
              as="div"
              shine={false}
              className="inline-flex items-center gap-2 text-xs uppercase font-semibold text-white bg-gn-primary bg-opacity-80 px-4 py-1 rounded-full"
            >
              AWS Certified Partner
            </ShineButton>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-md heading-glow heading-glow-purple transition duration-300 group-hover:brightness-150">
              Certified Excellence in Cloud Solutions
            </h2>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-xl">
              Our AWS certifications demonstrate our expertise in delivering secure, scalable, and innovative cloud solutions for businesses worldwide.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {certifications.map((cert, index) => (
            <ShineButton
              key={index}
              shine={false}
              className="shine-button-violet group flex flex-col items-center p-6 rounded-xl bg-white/70 dark:bg-gray-800/70 hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all duration-300"
            >
              <div className="relative w-28 h-28 md:w-32 md:h-32 mb-4">
                <Image
                  src={cert.image}
                  alt={cert.alt}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="text-center font-semibold text-gn-primary dark:text-purple-400 mb-2">{cert.title}</h4>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                {cert.description}
              </p>
            </ShineButton>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwsPartner;
