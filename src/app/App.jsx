import { Header } from '../shared/layout/Header';
import { Footer } from '../shared/layout/Footer';
import { ThemeToggle } from '../features/theme/ThemeToggle';
import { Hero } from '../features/search/Hero';
import { PopularBakers } from '../features/bakers/PopularBakers';
import { HowItWorks } from '../features/steps/HowItWorks';
import './App.css';

export function App() {
  return (
    <div className="app">
      <Header actions={<ThemeToggle />} />
      <main className="page">
        <Hero />
        <PopularBakers />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
