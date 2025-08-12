import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

// Pamiętaj, aby mieć 5 zdjęć w folderze assets
import couple1 from '../assets/couple1.png';
import couple2 from '../assets/couple2.png';
import couple3 from '../assets/couple3.png';
import couple4 from '../assets/couple4.png';
import couple5 from '../assets/couple5.png';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<number | null>(null);

  const testimonials = [
    { id: 1, quote: "Wynajęcie Buicka Riviery było strzałem w dziesiątkę! Goście byli pod ogromnym wrażeniem, a możliwość poprowadzenia tego klasyka osobiście to wspomnienie na całe życie. Pełen profesjonalizm!", names: "Katarzyna i Piotr", date: "12.08.2025", image: couple1 },
    { id: 2, quote: "Nasz przejazd Cadillakiem De Ville był jak podróż w czasie. Czysta elegancja i luksus w stylu starego Hollywood. Obsługa na najwyższym poziomie, wszystko dopięte na ostatni guzik. Dziękujemy!", names: "Aleksandra i Tomasz", date: "20.07.2025", image: couple2 },
    { id: 3, quote: "Chcieliśmy czegoś oryginalnego i Dodge Dart był idealny. Jedyny taki w Polsce! Samochód zrobił furorę, a my czuliśmy się absolutnie wyjątkowo. Polecamy każdemu, kto szuka czegoś więcej.", names: "Monika i Adam", date: "05.09.2025", image: couple3 },
    { id: 4, quote: "Mercedes CLS był idealnym połączeniem sportu i elegancji na nasze nowoczesne wesele. Samochód prezentował się zjawiskowo, a jazda nim to czysta przyjemność. Profesjonalna obsługa!", names: "Laura i Krzysztof", date: "18.06.2025", image: couple4 },
    { id: 5, quote: "Od pierwszego telefonu aż do dnia ślubu czuliśmy się zaopiekowani. Firma 'Classic Cars' to synonim niezawodności. Samochód był przepiękny, a usługa przebiegła bezstresowo. Gorąco polecamy!", names: "Weronika i Paweł", date: "25.05.2025", image: couple5 }
  ];

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // ZMIANA: Dodany useEffect do obsługi swipe'u na mobile
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || isDesktop) return;

    const handleScroll = () => {
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      scrollTimeout.current = window.setTimeout(() => {
        const cardWidth = container.children[0].clientWidth;
        const gap = 32; // space-x-8 -> 2rem -> 32px
        const newIndex = Math.round(container.scrollLeft / (cardWidth + gap));
        setCurrentIndex(newIndex);
      }, 100);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isDesktop]);

  const scrollToTestimonial = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.children[index] as HTMLElement;
    if (card) {
        container.scrollTo({
            left: card.offsetLeft - container.offsetLeft,
            behavior: 'smooth'
        });
    }
    setCurrentIndex(index);
  };
  
  const lastValidIndex = isDesktop ? testimonials.length - 2 : testimonials.length - 1;

  const nextTestimonial = () => {
    const newIndex = currentIndex >= lastValidIndex ? 0 : currentIndex + 1;
    scrollToTestimonial(newIndex);
  };

  const prevTestimonial = () => {
    const newIndex = currentIndex === 0 ? lastValidIndex : currentIndex - 1;
    scrollToTestimonial(newIndex);
  };
  
  const numDots = isDesktop ? testimonials.length - 1 : testimonials.length;

  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-sans text-5xl md:text-6xl text-gray-900 mb-6 font-bold">
            Historie Naszych <span className="text-gold">Par</span>
          </h2>
          <p className="font-sans text-xl text-gray-600 max-w-2xl mx-auto">
            Prawdziwe doświadczenia, które mówią same za siebie. Zobacz, dlaczego nam zaufano.
          </p>
        </div>
        
        <div className="relative overflow-hidden">
          <div 
            ref={scrollRef}
            className="flex space-x-8 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar p-4 -m-4"
          >
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="flex-shrink-0 w-[90%] md:w-[calc(50%-1rem)] snap-center bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200 flex flex-col"
              >
                <img
                  src={testimonial.image}
                  alt={`Opinia od ${testimonial.names}`}
                  className="w-full h-80 object-cover object-top"
                />
                <div className="p-8 flex flex-col flex-grow">
                  <Quote className="w-10 h-10 text-gold mb-4" />
                  <blockquote className="font-sans text-gray-700 leading-relaxed mb-6 flex-grow">
                    "{testimonial.quote}"
                  </blockquote>
                  <footer className="text-right">
                    <cite className="font-sans text-xl font-semibold text-gray-800 not-italic">
                      — {testimonial.names}
                    </cite>
                    <p className="font-sans text-sm text-gray-500 mt-1">
                      {testimonial.date}
                    </p>
                  </footer>
                </div>
              </div>
            ))}
          </div>
          
          <button
            onClick={prevTestimonial}
            className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gold text-gold hover:text-white rounded-full p-3 transition-all duration-300 shadow-lg border border-gold z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gold text-gold hover:text-white rounded-full p-3 transition-all duration-300 shadow-lg border border-gold z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center mt-8 space-x-3">
          {[...Array(numDots)].map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-gold' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;