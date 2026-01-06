import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Programs from '../components/Programs';
import Stats from '../components/Stats';
import Values from '../components/Values';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Programs />
      <Stats />
      <Values />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

export default HomePage;