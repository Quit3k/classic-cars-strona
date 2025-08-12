import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-gray-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          {/* Kolumna 1 - Logo i opis (center na mobile, left na desktop) */}
          <div className="space-y-4 text-center md:text-left">
            <h3 className="font-sans text-2xl font-bold">
              <span className="text-white">Classic</span>
              <span style={{ color: 'rgb(212, 175, 55)' }}>Cars</span>
            </h3>
            <p className="font-sans text-lg text-gold opacity-80 italic">
              Styl, który pozostaje w pamięci.
            </p>
            <p className="font-sans text-sm text-white opacity-60 leading-relaxed">
              Dzięki naszej flocie unikatowych pojazdów, Twój wyjątkowy dzień zyska oprawę, o jakiej marzysz.
            </p>
          </div>
          
          {/* Kolumna 2 - Szybkie Linki (zawsze na środku) */}
          <div className="space-y-4 text-center">
            <h4 className="font-sans text-xl font-semibold text-white">Nawigacja</h4>
            <nav className="space-y-2">
              <button onClick={() => scrollToSection('hero')} className="block w-full font-sans text-white opacity-80 hover:text-gold hover:opacity-100 transition-all duration-300">
                Strona Główna
              </button>
              <button onClick={() => scrollToSection('fleet-section')} className="block w-full font-sans text-white opacity-80 hover:text-gold hover:opacity-100 transition-all duration-300">
                Nasza Flota
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full font-sans text-white opacity-80 hover:text-gold hover:opacity-100 transition-all duration-300">
                Jak to działa
              </button>
              <button onClick={() => scrollToSection('faq')} className="block w-full font-sans text-white opacity-80 hover:text-gold hover:opacity-100 transition-all duration-300">
                FAQ
              </button>
            </nav>
          </div>
          
          {/* Kolumna 3 - Kontakt (zawsze na środku) */}
          <div className="space-y-4 text-center">
            <h4 className="font-sans text-xl font-semibold text-white">Informacje Kontaktowe</h4>
            <div className="space-y-3 flex flex-col items-center">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                <p className="font-sans text-sm text-white opacity-80">
                  ul. Klasyczna 1, <br />
                  38-200 Jasło
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:509297972" className="font-sans text-sm text-white opacity-80 hover:text-gold transition-colors duration-300">
                  509 297 972
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:kontakt@classiccars.pl" className="font-sans text-sm text-white opacity-80 hover:text-gold transition-colors duration-300">
                  kontakt@classiccars.pl
                </a>
              </div>
            </div>
          </div>
          
          {/* Kolumna 4 - Social Media (center na mobile, right na desktop) */}
          <div className="space-y-4 text-center md:text-right">
            <h4 className="font-sans text-xl font-semibold text-white">Śledź Nas</h4>
            <div className="flex space-x-4 justify-center md:justify-end">
              <a 
                href="https://www.instagram.com/classiccars2012/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-gold group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a 
                href="https://www.facebook.com/samochodyzabytkowe/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-gold group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
            <p className="font-sans text-xs text-white opacity-60 leading-relaxed">
              Zobacz nasze realizacje i bądź na bieżąco z nowościami w naszej flocie.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="font-sans text-sm text-white opacity-60 text-center md:text-left">
            © 2025 ClassicCars. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="font-sans text-sm text-white opacity-60 hover:text-gold hover:opacity-100 transition-all duration-300">
              Polityka Prywatności
            </a>
            <a href="#" className="font-sans text-sm text-white opacity-60 hover:text-gold hover:opacity-100 transition-all duration-300">
              Regulamin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;