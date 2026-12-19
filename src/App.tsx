import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutDoctorSection } from './components/AboutDoctorSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-navy-900 flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <AboutDoctorSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
