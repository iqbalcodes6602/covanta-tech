import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Home', href: '/' },
  {
    name: 'About',
    href: '/about',
    submenu: [
      { name: 'Our Story', href: '/about' },
      { name: 'Our Team', href: '/about/team' },
      { name: 'Certifications', href: '/about/certifications' }
    ]
  },
  {
    name: 'Solutions',
    href: '/products',
    submenu: [
      { name: 'Clean Room Solutions', href: '/products/cleanroom' },
      { name: 'Water Treatment', href: '/products/water-treatment' },
      { name: 'Waste Management', href: '/products/waste-management' },
    ]
  },
  {
    name: 'Services',
    href: '/services',
    submenu: [
      { name: 'Consulting Services', href: '/services/consulting-services' },
      { name: 'Maintenance Support', href: '/services/maintenance-support' }
    ]
  },
  {
    name: 'Company',
    submenu: [
      { name: 'Case Studies', href: '/company/projects' },
      { name: 'Our Clients', href: '/company/clients' },
      { name: 'Resources', href: '/company/resources' },
      { name: 'Careers', href: '/company/careers' }
    ]
  },
  { name: 'Contact', href: '/contact' }
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActivePage = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-border'
          : 'bg-transparent'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container-width">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-white font-bold text-xl">C</span>
            </motion.div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-foreground">Covanta</span>
              <span className="text-sm text-muted-foreground block">Technology Pvt Ltd</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.submenu && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.submenu ? (
                  <Link
                    to={item.href ? item.href : '#'}
                    className={`nav-link flex items-center space-x-1 ${isActivePage(item.href) ? 'text-primary font-medium' : ''
                      }`}
                  >
                    <button
                      className={`nav-link flex items-center space-x-1 ${isActivePage(item.href) ? 'text-primary font-medium' : ''
                        }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </Link>
                ) : (
                  <Link
                    to={item.href}
                    className={`nav-link flex items-center space-x-1 ${isActivePage(item.href) ? 'text-primary font-medium' : ''
                      }`}
                  >
                    <span>{item.name}</span>
                  </Link>
                )}

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.submenu && activeDropdown === item.name && (
                    <motion.div
                      className="absolute top-full left-0 pt-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <div className="bg-white rounded-lg shadow-xl border border-border p-2 inline-block whitespace-nowrap">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.href}
                            className="block rounded-sm px-4 py-2 text-sm text-foreground hover:bg-muted/100 transition-colors "
                            onClick={() => setActiveDropdown(null)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/get-quote">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Get Quote
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="hero-button">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-muted/50 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-border animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  {!item.submenu ? (
                    <Link
                      to={item.href}
                      className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActivePage(item.href)
                          ? 'text-primary bg-muted/50'
                          : 'text-foreground hover:bg-muted/50'
                        }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <div className="px-3 py-2 text-base font-medium text-foreground">
                      {item.name}
                    </div>
                  )}
                  {item.submenu && (
                    <div className="ml-4 space-y-1">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-border mt-4">
                <Link to="/get-quote" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full mb-2 border-primary text-primary">
                    Get Quote
                  </Button>
                </Link>
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full hero-button">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </motion.header>
  );
}