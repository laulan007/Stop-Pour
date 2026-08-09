import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import MobileBar from '../components/MobileBar';
import CafeTea from '../components/CafeTea';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <MobileBar />
      <CafeTea />
    </>
  );
}
