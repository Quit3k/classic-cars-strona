import React from 'react';
import { ArrowRight } from 'lucide-react';
import lim1 from '../assets/lim1.png';
import lim2 from '../assets/lim2.png';

const PromiseSection = () => {
  
  const steps = [
    {
      number: "01",
      title: "Kontakt i Rezerwacja Terminu",
      description: "Zadzwoń lub napisz do nas, aby sprawdzić dostępność wymarzonego auta w Twoim terminie. Odpowiemy na wszystkie pytania i dokonamy wstępnej rezerwacji."
    },
    {
      number: "02",
      title: "Personalizacja i Ustalenie Szczegółów",
      description: "Dopracujemy razem każdy element usługi – od dekoracji samochodu, przez trasę przejazdu, aż po indywidualne życzenia. Wszystko po to, aby ten dzień był perfekcyjny."
    },
    {
      number: "03",
      title: "Realizacja w Dniu Ślubu",
      description: "W Twój wyjątkowy dzień po prostu ciesz się chwilą. Nasz szofer pojawi się punktualnie w lśniącym, przygotowanym na Twoją cześć samochodzie, gotowym na niezapomnianą podróż."
    }
  ];

  const scrollToFleet = () => {
    document.getElementById('fleet-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 lg:pl-4 lg:pr-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-gray-900 mb-6">
            Zobacz, jakie to <span className="text-gold">proste</span>
          </h2>
          <p className="font-sans text-xl text-gray-600 max-w-2xl mx-auto">
            Twój wymarzony przejazd w trzech prostych krokach.
          </p>
        </div>
        
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative w-full order-2 lg:order-1">
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gold/30"></div>
            
            <div className="space-y-16 pl-0">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-5">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 flex items-center justify-center bg-gray-50 relative">
                      <span className="font-serif text-5xl text-gold">{step.number}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-gray-900 mb-3">{step.title}</h3>
                    <p className="font-sans text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="w-full flex flex-col items-center order-1 lg:order-2">
            <div className="relative w-full max-w-sm h-80">
              <img 
                src={lim1} 
                alt="Klasyczny samochód Buick Riviera" 
                className="absolute top-0 left-0 w-4/5 h-auto object-cover rounded-2xl shadow-xl transform -rotate-6 hover:rotate-0 hover:scale-105 transition-transform duration-300"
              />
              {/* OSTATECZNA ZMIANA: Drugie zdjęcie jeszcze niżej (top-1/2) */}
              <img 
                src={lim2} 
                alt="Elegancki samochód Cadillac de Ville" 
                className="absolute top-1/2 right-0 w-4/5 h-auto object-cover rounded-2xl shadow-xl z-10 transform rotate-3 hover:rotate-0 hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <button 
                onClick={scrollToFleet}
                className="hidden lg:flex font-serif text-xl text-gray-800 hover:text-gold transition-colors duration-300 group mt-12 mb-6 items-center space-x-2"
            >
              <span>Zobacz naszą flotę</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            
            <button
              onClick={scrollToContact}
              className="hidden lg:block bg-gold hover:bg-gold-light text-white font-sans font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            >
              Zarezerwuj Auto
            </button>
          </div>
        </div>
        
        <div className="mt-12 text-center lg:hidden">
            <button
              onClick={scrollToContact}
              className="bg-gold hover:bg-gold-light text-white font-sans font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            >
              Zarezerwuj Auto
            </button>
        </div>
      </div>
    </section>
  );
};

export default PromiseSection;