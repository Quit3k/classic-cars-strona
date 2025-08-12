import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact-final" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-sans text-5xl md:text-6xl text-gray-900 mb-6 font-bold">
            Skontaktuj się <span className="text-gold">z nami</span>
          </h2>
          <p className="font-sans text-xl text-gray-600 max-w-2xl mx-auto">
            Masz pytania lub chcesz zarezerwować termin? Jesteśmy do Twojej dyspozycji. Czekamy na wiadomość od Ciebie!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Lewa kolumna - Kafelki kontaktowe */}
          <div className="space-y-6">
            <a 
              href="tel:509297972"
              className="flex items-center space-x-6 p-6 bg-gray-50 rounded-2xl group hover:bg-gold/10 transition-colors duration-300 border border-gray-200"
            >
              <div className="bg-gold/20 p-4 rounded-xl group-hover:bg-gold transition-colors duration-300">
                <Phone className="w-8 h-8 text-gold group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="font-sans text-gray-900 font-semibold text-xl">Zadzwoń do nas</p>
                <p className="font-sans text-gray-600 text-lg">509 297 972</p>
              </div>
            </a>
            
            <a 
              href="mailto:kontakt@classiccars.pl"
              className="flex items-center space-x-6 p-6 bg-gray-50 rounded-2xl group hover:bg-gold/10 transition-colors duration-300 border border-gray-200"
            >
              <div className="bg-gold/20 p-4 rounded-xl group-hover:bg-gold transition-colors duration-300">
                <Mail className="w-8 h-8 text-gold group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="font-sans text-gray-900 font-semibold text-xl">Napisz maila</p>
                <p className="font-sans text-gray-600 text-lg">kontakt@classiccars.pl</p>
              </div>
            </a>
            
            <div className="flex items-center space-x-6 p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <div className="bg-gold/20 p-4 rounded-xl">
                <MapPin className="w-8 h-8 text-gold" />
              </div>
              <div>
                <p className="font-sans text-gray-900 font-semibold text-xl">Lokalizacja</p>
                <p className="font-sans text-gray-600 text-lg">38-200 Jasło i okolice</p>
              </div>
            </div>
          </div>
          
          {/* Prawa kolumna - Mapa */}
          <div className="w-full h-96 lg:h-full min-h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41348.51398882645!2d21.43916964993352!3d49.74239832104529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473c5245a420b95d%3A0x8613247514a682a2!2sJas%C5%82o!5e0!3m2!1spl!2spl!4v1691761828859!5m2!1spl!2spl"
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;