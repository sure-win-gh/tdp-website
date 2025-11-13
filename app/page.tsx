import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import InstagramCarousel from '@/components/InstagramCarousel';
import About from '@/components/About';
import WhereToFindUs from '@/components/WhereToFindUs';
import Contact from '@/components/Contact';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <InstagramCarousel />
      <About />
      <WhereToFindUs />
      <Contact />
      <Newsletter />
      <Footer />
    </main>
  );
}

