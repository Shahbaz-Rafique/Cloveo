import Header from "../components/Home/Header";
import Hero from "../components/Home/Hero";
import Stats from "../components/Home/Stats";
import Features from "../components/Home/Features";
import Tasks from "../components/Home/Tasks";
import HowItWorks from "../components/Home/HowItWorks";
import Team from "../components/Home/Team";
import CTA from "../components/Home/CTA";
import Footer from "../components/Home/Footer";
import HeroWithHeader from "../components/Home/HeroHome";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <section id="home">
        <HeroWithHeader />
      </section>

      <section id="stats">
        <Stats />
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="tasks">
        <Tasks />
      </section>

      <section id="how-it-works">
        <HowItWorks />
      </section>

      <section id="team">
        <Team />
      </section>

      <section id="cta" className="relative z-20 -mb-32">
        <CTA />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}
