
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    const targetElement = targetId ? document.querySelector(targetId) : null;
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Integrations', href: '#integrations' },
    { name: 'Delegation', href: '#delegation' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];
  
  const headerClasses = `fixed top-0 w-full z-50 transition-all duration-200`;

  const navContainerClasses = `flex items-baseline space-x-1 rounded-2xl p-2 transition-all duration-300 border border-baby-blue/30 ${
    isScrolled ? 'bg-oxford-blue/50 backdrop-blur-md shadow-lg' : 'bg-transparent'
  }`;
  
  const hamburgerClasses = `inline-flex items-center justify-center p-2 rounded-lg focus:outline-none transition-colors duration-200 ${
    isScrolled
    ? 'text-gray-300 hover:text-white hover:bg-black/30'
    : 'text-gray-200 hover:bg-white/10'
  }`;


  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 relative">
          
          <a
            href="#home"
            onClick={handleNavClick}
            className={`inline-flex items-center gap-2 ml-4 sm:ml-6 transition-opacity duration-300 ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            aria-hidden={isScrolled}
            tabIndex={isScrolled ? -1 : 0}
            aria-label="Operis Home"
          >
            <h1 className="font-script text-4xl text-gray-50 leading-none m-0">
                                        Operis
            </h1>
            {/* Logo to the right of the brand text. Place the file at /public/logo.png or update the src accordingly. */}
            <img
              src="/logo.png"
              alt="Operis logo"
              className="h-10 w-10 object-contain hidden sm:block self-center"
              aria-hidden={false}
            />
          </a>

          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className={navContainerClasses}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`group px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isScrolled 
                    ? 'text-gray-300 hover:text-white' 
                    : 'text-gray-200 hover:text-gray-50'
                  }`}
                >
                  <span className="relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-baby-blue after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-out group-hover:after:scale-x-100">
                    {link.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className={hamburgerClasses}
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="http://www.w3.org/2000/svg" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-oxford-blue/90 backdrop-blur-md rounded-b-lg shadow-xl mx-4" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  handleNavClick(e);
                  setIsMenuOpen(false);
                }}
                className="text-gray-300 hover:bg-black/20 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
