import React from 'react';
import { Sparkles, Award, Clock, Heart } from 'lucide-react';

const ExperienceSection = () => {
  const features = [
    {
      icon: <Award className="w-12 h-12 text-gold" />,
      title: "Twój Czerwony Dywan",
      description: "Rozwijamy czerwony dywan na Twoje wielkie wejście i wyjście, zapewniając chwilę godną nagrania i zapamiętania."
    },
    {
      icon: <Clock className="w-12 h-12 text-gold" />,
      title: "Gwarancja Punktualności",
      description: "Nasi szoferzy przyjeżdżają wcześnie i śledzą Twój harmonogram, zapewniając, że nigdy się nie spóźnisz na najważniejsze chwile."
    },
    {
      icon: <Sparkles className="w-12 h-12 text-gold" />,
      title: "Szampan i Udogodnienia",
      description: "Bezpłatny serwis szampana i luksusowe udogodnienia, aby Twoja podróż była tak wyjątkowa jak miejsce docelowe."
    },
    {
      icon: <Heart className="w-12 h-12 text-gold" />,
      title: "Osobiste Podejście",
      description: "Każdy szczegół jest dostosowany do Twoich preferencji, od muzyki po planowanie trasy dla idealnego doświadczenia."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          {/* ZMIANA FONTU TUTAJ */}
          <h2 className="font-sans text-5xl md:text-6xl text-gray-900 mb-6 font-bold">
            Każdy Szczegół <span className="text-gold">Dopracowany</span>
          </h2>
          <p className="font-sans text-xl text-gray-600 max-w-2xl mx-auto">
            Nie tylko zapewniamy transport—tworzymy niezapomniane doświadczenia, które stają się cennymi wspomnieniami
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-gold/30"
            >
              <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              {/* ZMIANA FONTU TUTAJ */}
              <h3 className="font-sans text-2xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
              <p className="font-sans text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;