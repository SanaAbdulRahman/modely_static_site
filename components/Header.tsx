
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Layers3 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Enquiry', path: '/enquiry' },
  ];

  return (
    <header className="bg-brand-primary/80 dark:bg-[#1a1a1a]/80 backdrop-blur-sm sticky top-0 z-50 shadow-md shadow-black/5 dark:shadow-black/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="flex items-center space-x-2 text-2xl font-bold text-brand-text dark:text-white">
            <Layers3 className="w-8 h-8 text-brand-accent" />
            <span>Modely</span>
          </NavLink>
          
          <div className="flex items-center">
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-lg font-medium transition-colors duration-300 ${
                      isActive ? 'text-brand-accent' : 'text-brand-text-secondary hover:text-brand-text dark:hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="hidden md:block border-l border-gray-200 dark:border-gray-700 ml-6 pl-6">
              <ThemeToggle />
            </div>

            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <button onClick={() => setIsOpen(!isOpen)} className="text-brand-text dark:text-white">
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-secondary dark:bg-[#2a2a2a] pb-4">
          <nav className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-medium transition-colors duration-300 ${
                    isActive ? 'text-brand-accent' : 'text-brand-text-secondary hover:text-brand-text dark:hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
