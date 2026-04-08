import { useNavigate } from 'react-router-dom';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorks from '../components/landing/HowItWorks';
import DemoPreview from '../components/landing/DemoPreview';
import Footer from '../components/landing/Footer';
import useTheme from '../hooks/useTheme';

export default function Landing() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <Navbar navigate={navigate} isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection navigate={navigate} />
        <FeaturesSection />
        <HowItWorks />
        <DemoPreview />
      </main>
      <Footer />
    </div>
  );
}
