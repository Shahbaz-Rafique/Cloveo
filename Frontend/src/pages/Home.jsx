import Header from '../components/Home/Header';
import Hero from '../components/Home/Hero';
import Stats from '../components/Home/Stats';
import Features from '../components/Home/Features';
import Tasks from '../components/Home/Tasks';
import HowItWorks from '../components/Home/HowItWorks';
import Team from '../components/Home/Team';
import CTA from '../components/Home/CTA';
import Footer from '../components/Home/Footer';
import HeroWithHeader from '../components/Home/HeroHome';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Stats />
      <Features />
      <Tasks />
      <HowItWorks />
      <Team />

      <div className="relative z-20 -mb-32">
        <CTA />
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

