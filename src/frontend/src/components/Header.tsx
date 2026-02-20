import { useLanguage } from '../contexts/LanguageContext';
import { Languages, Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { useNavigate, useRouterState } from '@tanstack/react-router';

export default function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo and Shop Name */}
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/mobile-care-logo.dim_256x256.png" 
              alt="Mobile Care Logo" 
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-white p-1 shadow-md"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {t('shopName')}
              </h1>
              <p className="text-sm text-blue-100">
                {t('owner')}: Niraj
              </p>
            </div>
          </div>

          {/* Contact and Language Toggle */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <a
              href="https://wa.me/919942874035"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
            >
              <SiWhatsapp className="w-5 h-5" />
              <span className="font-medium">9942874035</span>
            </a>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleLanguage}
              className="bg-white/10 hover:bg-white/20 border-white/30 text-white"
              title={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            >
              <Languages className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex gap-2 justify-center sm:justify-start">
          <Button
            variant={currentPath === '/' ? 'secondary' : 'ghost'}
            onClick={() => navigate({ to: '/' })}
            className={currentPath === '/' ? 'bg-white text-blue-700' : 'text-white hover:bg-white/20'}
          >
            {t('customerView')}
          </Button>
          <Button
            variant={currentPath === '/owner-dashboard' ? 'secondary' : 'ghost'}
            onClick={() => navigate({ to: '/owner-dashboard' })}
            className={currentPath === '/owner-dashboard' ? 'bg-white text-blue-700' : 'text-white hover:bg-white/20'}
          >
            {t('ownerDashboard')}
          </Button>
        </nav>
      </div>
    </header>
  );
}
