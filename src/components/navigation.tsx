import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { PlusCircle, Grid, Sparkles, HelpCircle, Menu, X } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

export function Navigation() {
  const location = useLocation();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { 
      path: '/browse', 
      label: 'Browse', 
      fullLabel: 'Browse Prompts', 
      icon: Grid,
      isActive: location.pathname === '/browse' || location.pathname === '/'
    },
    { 
      path: '/create', 
      label: 'Create', 
      fullLabel: 'Create Prompt', 
      icon: PlusCircle,
      isActive: location.pathname === '/create'
    },
    { 
      path: '/how-to-use', 
      label: 'Help', 
      fullLabel: 'How to Use', 
      icon: HelpCircle,
      isActive: location.pathname === '/how-to-use'
    }
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 min-w-0" onClick={closeMobileMenu}>
            <img 
              src="/lovable-uploads/c168a94d-eb75-4365-9a58-f4eefac64cba.png" 
              alt="Prompt Townhall" 
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 object-contain flex-shrink-0"
            />
            <span className="text-sm sm:text-base lg:text-xl font-extrabold bg-gradient-primary bg-clip-text text-transparent tracking-tight uppercase">
              {isMobile ? 'TOWNHALL' : 'PROMPT TOWNHALL'}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {navigationItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button 
                  variant={item.isActive ? 'default' : 'ghost'}
                  className={`${item.isActive ? 'bg-gradient-primary shadow-primary' : ''} h-9 px-3 lg:px-4`}
                  size="sm"
                >
                  <item.icon className="w-4 h-4 lg:mr-2" />
                  <span className="hidden lg:inline">{item.fullLabel}</span>
                  <span className="lg:hidden">{item.label}</span>
                </Button>
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 p-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
            <div className="py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link key={item.path} to={item.path} onClick={closeMobileMenu}>
                  <Button 
                    variant={item.isActive ? 'default' : 'ghost'}
                    className={`${item.isActive ? 'bg-gradient-primary shadow-primary' : ''} w-full justify-start h-12 text-base`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.fullLabel}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}