
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import PurchaseNotification from '../../components/feature/PurchaseNotification';
import ChatWidget from '../../components/feature/ChatWidget';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import DifferentialsSection from './components/DifferentialsSection';
import SecuritySection from './components/SecuritySection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import PackagesSection from './components/PackagesSection';
import CTASection from './components/CTASection';
import AboutSection from './components/AboutSection';
import FinalSecuritySection from './components/FinalSecuritySection';

// Add new component import
import Treinamento10KSection from './components/Treinamento10KSection';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroSection />
      <ServicesSection />
      <PackagesSection />
      <AboutSection />
      <DifferentialsSection />
      <SecuritySection />
      <TestimonialsSection />
      <FAQSection />
      <FinalSecuritySection />
      <CTASection />
      
      {/* Add the new section before ContactSection */}
      <Treinamento10KSection />
      
      <ContactSection />
      <Footer />
      <ChatWidget />
      <PurchaseNotification />
    </div>
  );
};

export default Home;
