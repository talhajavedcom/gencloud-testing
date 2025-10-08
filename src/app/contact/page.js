import Image from 'next/image';

const Contact = () => {
  return (
    <main className="min-h-screen bg-[#f9fafb] pb-0">
      {/* Hero Section */}
      <section className="relative w-full pt-[150px] pb-12 md:pt-[190px] md:pb-20 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Left: Heading and Subheading */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left z-10 group">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 drop-shadow-xl leading-tight transition duration-300">
              Contact GenClouds
            </h1>
            <div className="flex flex-col md:flex-row gap-8 md:gap-16 mt-4">
              <div>
                <h2 className="text-lg font-bold text-white mb-1">United States</h2>
                <div className="text-white text-base leading-relaxed">
                  701 E Franklin Street<br />
                  Suite 105 1796<br />
                  Richmond, VA 23219<br />
                  +1 938 240 3969
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white mb-1">Pakistan</h2>
                <div className="text-white text-base leading-relaxed">
                  Barki Road Green City<br />
                  Lahore, Pakistan<br />
                  +92 334 7681921<br />
                  <a href="mailto:info@genclouds.com" className="text-gn-primary underline">info@genclouds.com</a>
                </div>
              </div>
            </div>
            <p className="text-base md:text-lg lg:text-xl font-medium text-gray-700 dark:text-gray-300 drop-shadow-md max-w-xl mx-auto md:mx-0">
              Ready to transform your business with cloud solutions? Get in touch with our experts today.
            </p>
          </div>
          {/* Right: Icon */}
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <Image
              src="/icons/contact-us.png"
              alt="Contact Us"
              width={600}
              height={600}
              className="object-contain w-[480px] h-[480px] md:w-[600px] md:h-[600px]"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;