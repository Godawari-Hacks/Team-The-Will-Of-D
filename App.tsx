import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';
import ServiceCard from './components/ServiceCard';
import BMICalculator from './components/BMICalculator';
import Telemedicine from './components/Telemedicine';
import Ecommerce from './components/Ecommerce';
import HospitalFinder from './components/HospitalFinder';
import About from './components/About';
import { Calculator, Video, ShoppingBag, Building2, ArrowLeft } from 'lucide-react';
import { Language, Theme } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [theme, setTheme] = useState<Theme>('light');
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeService, setActiveService] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  // Mock components for other services
  const PlaceholderService = ({ title }: { title: string }) => (
    <div className={`flex flex-col items-center justify-center min-h-[50vh] p-8 text-center ${theme === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <p>{t.common.loading}</p>
      <button
        onClick={() => setActiveService(null)}
        className="mt-8 flex items-center text-cyan-600 hover:underline"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> {t.common.back}
      </button>
    </div>
  );

  const renderContent = () => {
    // If a service is active, show that service
    if (activeService === 'bmi') return <BMICalculator language={language} theme={theme} onBack={() => setActiveService(null)} />;
    if (activeService === 'telemedicine') return <Telemedicine language={language} theme={theme} onBack={() => setActiveService(null)} />;
    if (activeService === 'ecommerce') return <Ecommerce language={language} theme={theme} onBack={() => setActiveService(null)} />;
    if (activeService === 'hospitals') return <HospitalFinder language={language} theme={theme} onBack={() => setActiveService(null)} />;

    // Main Page Navigation
    if (currentPage === 'about') {
      return <About language={language} theme={theme} />;
    }

    if (currentPage === 'contact') {
      return (
        <div className={`max-w-2xl mx-auto p-8 rounded-lg shadow mt-8 ${theme === 'light' ? 'bg-white' : 'bg-gray-800 text-white'}`}>
          <h1 className="text-3xl font-bold mb-4" style={{ color: '#2E7D32' }}>{t.nav.contact}</h1>
          <div className="space-y-4">
            <div className="p-4 border rounded" style={{ borderColor: '#E0E0E0' }}>
              <h3 className="font-bold">Headquarters</h3>
              <p>Kathmandu, Nepal</p>
            </div>
            <div className="p-4 border rounded" style={{ borderColor: '#E0E0E0' }}>
              <h3 className="font-bold">Email</h3>
              <p>info@graminswasthya.org</p>
            </div>
            <div className="p-4 border rounded" style={{ borderColor: '#E0E0E0' }}>
              <h3 className="font-bold">Phone</h3>
              <p>+977-1-4XXXXXX</p>
            </div>
          </div>
        </div>
      );
    }

    // Default: Home Page with Hero and Grid
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl md:text-6xl font-extrabold mb-4 ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>
            <span style={{ color: '#1F6CB0' }}>
              {t.nav.title}</span>
          </h1>
          <p className={`text-xl md:text-3xl mb-8 max-w-6xl mx-auto font-black leading-tight ${theme === 'light' ? 'text-gray-950' : 'text-white'}`}>
            {t.hero.tagline}
          </p>
          <p className={`text-xl md:text-2xl mb-8 font-bold ${theme === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
            {t.hero.subTagline}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <ServiceCard
            title={t.services.bmi}
            icon={<Calculator className="h-8 w-8" />}
            onClick={() => setActiveService('bmi')}
            theme={theme}
            colorVariant="primary"
          />
          <ServiceCard
            title={t.services.telemedicine}
            icon={<Video className="h-8 w-8" />}
            onClick={() => setActiveService('telemedicine')}
            theme={theme}
            colorVariant="secondary"
          />
          <ServiceCard
            title={t.services.ecommerce}
            icon={<ShoppingBag className="h-8 w-8" />}
            onClick={() => setActiveService('ecommerce')}
            theme={theme}
            colorVariant="accent"
          />
          <ServiceCard
            title="Hospital Finder"
            icon={<Building2 className="h-8 w-8" />}
            onClick={() => setActiveService('hospitals')}
            theme={theme}
            colorVariant="teal"
          />
        </div>
      </main>
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-300`} style={{ backgroundColor: theme === 'light' ? '#F3F6F9' : '#1a1a1a' }}>
      <Navbar
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
        onNavigate={(page) => {
          setCurrentPage(page);
          setActiveService(null);
        }}
      />

      {renderContent()}

      <ChatWidget language={language} theme={theme} />
      <Footer language={language} theme={theme} />
    </div>
  );
};

export default App;