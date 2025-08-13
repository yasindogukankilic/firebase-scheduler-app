import PricingSection from '../components/Pricing/PricingSection';
import FloatingNavbar from '../components/Landing/FloatingNavbar';
import ComparisonTable from '../components/Pricing/ComparisonTable';
import PricingFAQ from '../components/Pricing/PricingFAQs';
import Footer from '../components/Landing/Footer';


const Pricing = () => {
  return (
    <div className="min-h-screen bg-black">
      <FloatingNavbar />
      <PricingSection />
      <ComparisonTable />
      <PricingFAQ />
      <Footer />
    </div>
  );
}; 

export default Pricing;