import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Products from '@/components/Products';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Developer from '@/components/Developer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Star Mobiles - Mobile Sales & Repair Center | Vadaseri</title>
        <meta 
          name="description" 
          content="Star Mobiles - Your trusted mobile phone sales and repair center in Vadaseri, Tamil Nadu. Expert screen repair, IC repair, accessories, and computer parts. Fast, reliable service with genuine parts." 
        />
        <meta name="keywords" content="mobile repair, phone repair, screen repair, IC repair, mobile accessories, computer parts, Vadaseri, Nagercoil, Star Mobiles" />
        <link rel="canonical" href="https://starmobiles.com" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Products />
          <WhyUs />
          <Testimonials />
          <Contact />
          <Developer />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Index;
