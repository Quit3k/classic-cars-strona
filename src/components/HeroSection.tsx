import React from 'react';
import { Star } from 'lucide-react';
import limoImage from '../assets/lim0.png';

const HeroSection = () => {
  const scrollToFleet = () => {
    const fleetSection = document.getElementById('fleet-section');
    fleetSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToOffer = () => {
    const offerSection = document.getElementById('experience');
    offerSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="bg-white min-h-screen flex items-center overflow-x-hidden pt-24 lg:pt-0">
      <div className="w-full mx-auto">
        {/* Zmieniamy layout na flex-col na mobile i grid na desktopie */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Prawa kolumna (Zdjęcie) - teraz pierwsza w kolejności na mobile */}
          <div className="relative transform lg:translate-x-8 block order-1 lg:order-2 w-full px-4 lg:px-0 lg:w-[70%]">
            <img
              src={limoImage}
              alt="Elegancka limuzyna czeka na parę młodą"
              className="w-full object-cover rounded-2xl shadow-2xl"
            />
            {/* Ten element jest ukryty na mobile (hidden) i widoczny na desktopie (lg:flex) */}
            <div className="hidden lg:flex absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-lg z-10 items-center space-x-4">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-white fill-current" />
              </div>
              <div>
                <div className="font-serif text-lg font-bold text-gray-900">Perfekcyjna Obsługa</div>
                <div className="font-sans text-sm text-gray-600">Gwarancja zadowolenia</div>
              </div>
            </div>
          </div>

          {/* Lewa kolumna (Treść) - teraz druga w kolejności na mobile */}
          <div className="flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="space-y-8 text-center lg:text-left px-4 sm:px-6 lg:pl-8 lg:max-w-2xl transform lg:-translate-x-8">
              {/* Ta sekcja jest ukryta na mobile (hidden) i widoczna na desktopie (lg:flex) */}
              <div className="hidden lg:flex items-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-current" />
                ))}
                <span className="font-sans text-gray-600 ml-2">Najwyżej oceniana usługa</span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-tight">
                Klasykiem do Ślubu
              </h1>

              <p className="font-serif text-2xl text-gold">
                Spełnij marzenie w ten wyjątkowy dzień.
              </p>
              
              {/* Ten paragraf jest ukryty na mobile (hidden) i widoczny na desktopie (lg:block) */}
              <p className="hidden lg:block font-sans text-xl text-gray-600 leading-relaxed">
                Odkryj naszą kolekcję unikatowych, zabytkowych samochodów i pozwól, aby podróż do ołtarza stała się równie niezapomniana, co sama ceremonia.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={scrollToFleet}
                  className="bg-gold hover:bg-gold-light text-white font-sans font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                >
                  Zobacz Naszą Flotę
                </button>
                
                <button
                  onClick={scrollToOffer}
                  className="border-2 border-gold text-gold hover:bg-gold hover:text-white font-sans font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Sprawdź jakie to proste</span>
                </button>
              </div>
              
              {/* Te statystyki są ukryte na mobile (hidden) i widoczne na desktopie (lg:grid) */}
              <div className="hidden lg:grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="font-serif text-3xl text-gold font-bold">500+</div>
                  <div className="font-sans text-sm text-gray-600">Szczęśliwych Par</div>
                </div>
                <div className="text-center">
                  <div className="font-serif text-3xl text-gold font-bold">10+</div>
                  <div className="font-sans text-sm text-gray-600">Lat Doświadczenia</div>
                </div>
                <div className="text-center">
                  <div className="font-serif text-3xl text-gold font-bold">24/7</div>
                  <div className="font-sans text-sm text-gray-600">Dostępność</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default HeroSection;