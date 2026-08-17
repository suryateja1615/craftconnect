import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedCrafts from '../components/FeaturedCrafts';
import FeaturedCreators from '../components/FeaturedCreators';
import HowItWorks from '../components/HowItWorks';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-cream font-body">

      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero */}
      <Hero />

      {/* 3. Categories */}
      <Categories />

      {/* 4. Featured Crafts */}
      <FeaturedCrafts />

      {/* 5. Meet the Makers - Creator Profiles */}
      <FeaturedCreators />

      {/* 6. How It Works */}
      <HowItWorks />

      {/* 7. Start Selling */}
      <CTA />

      {/* 8. Footer */}
      <Footer />

    </div>
  );
}