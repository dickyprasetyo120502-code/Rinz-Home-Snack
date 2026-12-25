import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Products } from './components/Products';
import { Partnership } from './components/Partnership';
import { Contact } from './components/Contact';
import { WhatsAppOrder } from './components/WhatsAppOrder';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF3E6] text-[#1C1209]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <Partnership />
        <Contact />
        <WhatsAppOrder />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
