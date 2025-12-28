
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
  activeView: string;
  onViewChange: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, activeView, onViewChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Trang chủ', id: 'home' },
    { name: 'Sản phẩm', id: 'product' },
    { name: 'Lợi ích', id: 'benefits' },
    { name: 'Đặt hàng', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    onViewChange(id);
    setIsOpen(false);
  };

  const isDarkText = isScrolled || activeView !== 'home';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isDarkText ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <button 
          onClick={() => handleLinkClick('home')}
          className={`text-2xl font-bold italic serif tracking-tight transition-colors ${isDarkText ? 'text-amber-800' : 'text-white'}`}
        >
          Mok Anh
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`font-bold text-xs uppercase tracking-[0.2em] transition-all relative py-1
                ${isDarkText ? 'text-stone-700 hover:text-amber-600' : 'text-white hover:text-amber-300'}
                ${activeView === link.id ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-amber-500' : ''}
              `}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${isDarkText ? 'text-amber-800 hover:bg-amber-50' : 'text-white hover:bg-white/10'}`}
        >
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 border-t border-amber-100' : 'max-h-0'}`}>
        <div className="px-6 py-8 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-left font-bold text-sm uppercase tracking-widest transition-colors ${activeView === link.id ? 'text-amber-600' : 'text-stone-700'}`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
