import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Co dokładnie zawiera usługa wynajmu?",
      answer: "Nasza usługa jest kompleksowa. W ramach pakietu Standardowego zapewniamy wynajem auta z szoferem na 5 godzin, stylową dekorację z kwiatów sztucznych oraz tablice 'Młoda Para' lub 'Nowożeńcy'. Pakiet PREMIUM to usługa bez limitu czasowego, z dekoracją z żywych kwiatów według Państwa sugestii, dedykowanymi tablicami oraz opcją samodzielnego prowadzenia auta."
    },
    {
      question: "Czy istnieje możliwość samodzielnego prowadzenia samochodu?",
      answer: "Tak! To jeden z naszych hitów. W ramach usługi PREMIUM, a także przy wyborze Buicka Riviery, Para Młoda ma możliwość samodzielnego poprowadzenia auta. Oczywiście zapewniamy krótki instruktaż i jazdę próbną w dniu ślubu, abyście czuli się w pełni pewnie i komfortowo za kierownicą tego wspaniałego klasyka."
    },
    {
      question: "Jak wcześnie powinniśmy rezerwować auto?",
      answer: "Zalecamy rezerwację co najmniej 3-6 miesięcy z wyprzedzeniem, szczególnie w szczycie sezonu ślubnego (od maja do października). Nasze samochody są unikatowe i cieszą się dużym zainteresowaniem, więc wcześniejsza rezerwacja to gwarancja dostępności wymarzonego modelu."
    },
    {
      question: "Czy świadczycie usługi na terenie całej Polski?",
      answer: "Zdecydowanie tak. Świadczymy usługi na terenie całego kraju. Kwestia dojazdu i ewentualnych dodatkowych kosztów z tym związanych jest zawsze ustalana indywidualnie i przejrzyście na etapie wyceny, w zależności od odległości od naszej bazy."
    },
    {
      question: "Co w przypadku złej pogody w dniu ślubu?",
      answer: "Bez obaw. Wszystkie nasze samochody, w tym zabytkowe klasyki, są w pełni przystosowane do zmiennych warunków pogodowych i posiadają sprawne ogrzewanie, a Cadillac de Ville również klimatyzację. Nasi doświadczeni szoferzy dowiozą Państwa bezpiecznie i komfortowo bez względu na aurę."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    // ZMIANA TŁA TUTAJ
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-sans text-5xl md:text-6xl text-gray-900 mb-6 font-bold">
            Częste Pytania, <span className="text-gold">Jasne Odpowiedzi</span>
          </h2>
          <p className="font-sans text-xl text-gray-600">
            Wszystko, co musisz wiedzieć o wynajmie naszych klasyków.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              // ZMIANA TŁA KARTY NA BIAŁE DLA KONTRASTU
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-300"
              >
                <h3 className="font-sans text-xl font-semibold text-gray-900 pr-4">{faq.question}</h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-gold transition-transform duration-300" />
                  ) : (
                    <Plus className="w-6 h-6 text-gold transition-transform duration-300" />
                  )}
                </div>
              </button>
              
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="font-sans text-gray-600 leading-relaxed border-t border-gray-200 pt-6 pb-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;