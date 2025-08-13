import Hero from '../components/Landing/Hero';
import TestimonialSection from '../components/Landing/TestimonialSection';
import NewSection from '../components/Landing/NewSection';
import PhoneNotificationComponent from '../components/Landing/PhoneNotification';
import AIEmailSection from '../components/campaigns/MailFeaturesSection';
import FloatingNavbar from '../components/Landing/FloatingNavbar';
import FeaturesShowcase from '../components/Landing/FeatureShowcase.jsx';
import Footer from '../components/Landing/Footer.jsx';

const Landing = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <FloatingNavbar />
      <Hero />
      
      {/* Testimonial Section */}
      <TestimonialSection />

      <NewSection />

      <PhoneNotificationComponent />

      <AIEmailSection />

      <FeaturesShowcase />

      <Footer/>
    </div>
  );
};

export default Landing;