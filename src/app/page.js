import HeroSection from '../components/HeroSection';
import FocusIndustries from '../components/FocusIndustries';
import WhyGenClouds from '../components/WhyGenClouds';
import Services from '../components/Services';
import Tools from '../components/Tools';
import Testimonials from '../components/Testimonials';
import AwsPartner from '../components/AwsPartner';
import ServicesPreview from '../components/ServicesPreview';

const Home = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <Tools />
      <AwsPartner />
      <FocusIndustries />
      <WhyGenClouds />
      {/* <Services /> */}
      <ServicesPreview />
      <Testimonials />
    </main>
  );
};

export default Home;
