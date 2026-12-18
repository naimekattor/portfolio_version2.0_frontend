
import { CTA } from '../components/cta';
import { FeaturedProjects } from '../components/featured-projects';
import { Footer } from '../components/footer';
import { Hero } from '../components/hero';
import { Navbar } from '../components/navbar';
import { ProcessSection } from '../components/process-section';
import { ServicesSection } from '../components/services-section';
import { Testimonials } from '../components/testimonials';
import ChatContainer from '../components/ai-chat/chat-container';
import TechnicalExpertise from '../components/technical-expertise';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <Hero />
      <FeaturedProjects />
      <ServicesSection />
      <ProcessSection />
      <TechnicalExpertise />
      <Testimonials />
      <CTA />
      <Footer />
      <ChatContainer />
    </main>
  );
}
