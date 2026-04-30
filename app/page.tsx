import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Services } from '@/components/Services';
import { HowWeWork } from '@/components/HowWeWork';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Testimonials } from '@/components/Testimonials';
import { Trust } from '@/components/Trust';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingCTA } from '@/components/FloatingCTA';
import { CookieBanner } from '@/components/CookieBanner';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-x-clip bg-transparent">
        <Hero />
        <Marquee />
        <Services />
        <HowWeWork />
        <Experience />
        <Projects />
        <Testimonials />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
      <CookieBanner />
    </>
  );
}
