import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import CurrencyRates from './components/CurrencyRates';
import GlobalTransferSection from './components/GlobalTransferSection';
import PhotoCarousel from './components/PhotoCarousel';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CurrencyRates />
        <GlobalTransferSection />
        <PhotoCarousel />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}