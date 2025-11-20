
import React, { useState, useEffect } from 'react';

interface SocialIconProps {
  href: string;
  icon: React.ReactNode;
}

const SocialIcon: React.FC<SocialIconProps> = ({ href, icon }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-baby-blue transition-all duration-200 hover:scale-110">
    {icon}
  </a>
);

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/operisva',
    icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg>
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/operisvirtualhub/',
    icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C8.74 2 8.333.017 7.053.072 5.775.127 4.905.333 4.14.63c-.784.305-1.455.717-2.126 1.387C1.344 2.687.932 3.358.627 4.14c-.306.765-.512 1.635-.568 2.913-.054 1.282-.072 1.688-.072 4.947s.018 3.665.072 4.947c.056 1.278.262 2.148.568 2.913.306.784.718 1.455 1.388 2.126.67.67 1.342 1.082 2.126 1.387.765.305 1.635.512 2.913.568 1.282.055 1.688.072 4.947.072s3.665-.017 4.947-.072c1.278-.056 2.148-.262 2.913-.568.784-.305 1.455-.718 2.126-1.387.67-.67 1.082-1.342 1.387-2.126.305-.765.512-1.635.568-2.913.055-1.282.072-1.688.072-4.947s-.017-3.665-.072-4.947c-.056-1.278-.262-2.148-.568-2.913-.305-.784-.718-1.455-1.387-2.126C21.313 1.344 20.642.932 19.86.627c-.765-.305-1.635-.512-2.913-.568C15.667.017 15.26 0 12 0h.092l-.092.002zM12 4.135c3.25 0 3.65.015 4.93.072 1.18.052 1.83.25 2.22.4.45.17.75.39.99.63.24.24.46.54.63.99.15.39.35.94.4 2.22.057 1.28.072 1.68.072 4.93s-.015 3.65-.072 4.93c-.052 1.18-.25 1.83-.4 2.22-.17.45-.39.75-.63.99-.24.24-.54.46-.99.63-.39.15-1.04.35-2.22.4-1.28.057-1.68.072-4.93.072s-3.65-.015-4.93-.072c-1.18-.052-1.83-.25-2.22-.4-.45-.17-.75-.39-.99-.63-.24-.24-.46-.54-.63-.99-.15-.39-.35-1.04-.4-2.22-.057-1.28-.072-1.68-.072-4.93s.015-3.65.072-4.93c.052-1.18.25-1.83.4-2.22.17-.45.39.75.63.99.24-.24.54.46.99-.63.39-.15.94-.35 2.22-.4C8.35 4.15 8.75 4.135 12 4.135zm0 2.43c-2.97 0-5.385 2.415-5.385 5.385S9.03 17.335 12 17.335s5.385-2.415 5.385-5.385S14.97 6.565 12 6.565zm0 8.7c-1.83 0-3.315-1.485-3.315-3.315S10.17 8.635 12 8.635s3.315 1.485 3.315 3.315S13.83 15.265 12 15.265zm4.865-8.87c0 .59-.48.96-1.07.96s-1.07-.37-1.07-.96c0-.59.48-.96 1.07.96s1.07.37 1.07.96z" clipRule="evenodd"></path></svg>
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/operis-virtual-hub-085923353/',
    icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@operisva',
    icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>
  }
];

const Header: React.FC<{
  onNavigateToPage: (page: 'home' | 'blog' | 'careers') => void;
  onNavigateToSection: (selector: string) => void;
}> = ({ onNavigateToPage, onNavigateToSection }) => {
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

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, type: 'section' | 'page', target: string) => {
    e.preventDefault();
    if (type === 'page') {
      if (target === 'blog' || target === 'home' || target === 'careers') {
        onNavigateToPage(target as any);
      }
    } else {
      onNavigateToSection(target);
    }
    // Close mobile menu on click
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Services', href: '#services', type: 'section' as const },
    // Advantage link removed as requested
    { name: 'Delegation', href: '#delegation', type: 'section' as const },
    { name: 'Pricing', href: '#pricing', type: 'section' as const },
    { name: 'Careers', href: 'careers', type: 'page' as const },
    { name: 'Blog', href: 'blog', type: 'page' as const },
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
            onClick={(e) => handleLinkClick(e, 'section', '#home')}
            className={`flex items-center gap-2 transition-opacity duration-300 ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            aria-hidden={isScrolled}
            tabIndex={isScrolled ? -1 : 0}
            aria-label="Operis Home"
          >
            <img 
              src="https://github.com/djayraymundo/opeislogos/blob/cbf020b5027de58fa4cc6a952a85e3e61dd4aca2/2White.png?raw=true" 
              alt="Operis Logo" 
              className="h-9 w-auto"
              width="36"
              height="36"
            />
            <h1 className="font-playfair text-3xl text-gray-50">
              OPERIS
            </h1>
          </a>

          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className={navContainerClasses}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.type, link.href)}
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

          <div className={`hidden md:flex items-center gap-6 transition-opacity duration-300 ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
             aria-hidden={isScrolled}
          >
              {socialLinks.map((link) => (
                  <SocialIcon key={link.name} href={link.href} icon={link.icon} />
              ))}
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
                onClick={(e) => handleLinkClick(e, link.type, link.href)}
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
