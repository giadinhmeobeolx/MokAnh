
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Benefits from './components/Benefits';
import Contact from './components/Contact';
import AIConsultant from './components/AIConsultant';

type ViewMode = 'home' | 'product' | 'benefits' | 'contact';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeView, setActiveView] = useState<ViewMode>('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderContent = () => {
    switch (activeView) {
      case 'product':
        return (
          <div className="py-24 animate-in fade-in duration-700 mt-16 bg-white min-h-[80vh]">
            <About />
          </div>
        );
      case 'benefits':
        return (
          <div className="py-24 animate-in fade-in duration-700 mt-16 bg-amber-50/50 min-h-[80vh]">
            <Benefits />
          </div>
        );
      case 'contact':
        return (
          <div className="py-24 animate-in fade-in duration-700 mt-16 bg-white min-h-[80vh]">
            <Contact />
          </div>
        );
      case 'home':
      default:
        return (
          <>
            <section id="trang-chu">
              <Hero onNavigate={(view) => setActiveView(view as ViewMode)} />
            </section>
            <section id="gioi-thieu" className="py-24 bg-white">
              <About />
            </section>
            <section id="loi-ich" className="py-24 bg-amber-50/50">
              <Benefits />
            </section>
            <section id="lien-he" className="py-24 bg-white">
              <Contact />
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800 selection:bg-amber-200">
      <Navbar 
        isScrolled={isScrolled} 
        activeView={activeView} 
        onViewChange={(view) => {
          setActiveView(view as ViewMode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
      />
      
      <main>
        {renderContent()}
      </main>

      <footer className="bg-stone-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-3xl font-bold mb-4 tracking-tighter italic serif text-amber-400">Mok Anh</div>
          <p className="text-stone-400 mb-6 italic font-light">"Gói trọn chân tình trong từng lát gừng."</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 transition-all"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 transition-all"><i className="fab fa-tiktok"></i></a>
            <a href={`tel:0932900200`} className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 transition-all"><i className="fas fa-phone-alt"></i></a>
          </div>
          <div className="border-t border-stone-800 pt-8 text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Mok Anh. Đặc sản Tp. Long Xuyên, An Giang.
          </div>
        </div>
      </footer>

      <AIConsultant />
    </div>
  );
};

export default App;
