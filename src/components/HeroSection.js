'use client';
import { Cloud } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import Modal from './Modal';
import ContactForm from './ContactForm';
import ShineButton from './ShineButton';
import heroRobot from '../assets/hero-robot.png';

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative w-full pt-[150px] pb-20 md:pt-[190px] md:pb-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10 group">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 animate-fade-in drop-shadow-xl leading-tight transition duration-300 group-hover:brightness-150">
            Empower Your Cloud Native
            <br />
            Transformation with Us
          </h1>

          <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 animate-fade-in drop-shadow-md max-w-xl mx-auto md:mx-0">
            Deliver better, more secure and compliant cloud native software faster than ever.
          </p>

          <div className="mt-4 animate-fade-in">
            <ShineButton
              onClick={() => setIsModalOpen(true)}
              className="px-8 md:px-12 py-3 md:py-4 text-base md:text-lg font-bold text-white transition rounded-full bg-gn-primary dark:bg-purple-700 dark:hover:bg-purple-600 flex items-center justify-center hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Talk to an Expert
            </ShineButton>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full max-w-lg animate-fade-in robot-bob">
  <Image
    src={heroRobot}
    alt="A robot throwing a paper plane"
    width={500}
    height={500}
    className="object-contain w-full h-auto"
    priority
  />
</div>

      </div>

      {/* Modal */}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <ContactForm onClose={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </section>
  );
};

export default Hero;
