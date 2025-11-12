
import { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: 'Marina Silva',
      platform: 'Instagram',
      image: 'https://readdy.ai/api/search-image?query=Professional%20young%20woman%20smiling%20confidently%2C%20business%20casual%20attire%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20modern%20portrait%20photography%20style%2C%20friendly%20expression%2C%20professional%20headshot%20for%20testimonial&width=150&height=150&seq=testimonial-1&orientation=squarish',
      text: 'Incrível! Meu Instagram cresceu 5K seguidores em menos de 24h. Qualidade excepcional e suporte fantástico! Recomendo para todos que querem crescer de verdade.',
      rating: 5
    },
    {
      name: 'Carlos Santos',
      platform: 'TikTok',
      image: 'https://readdy.ai/api/search-image?query=Professional%20young%20man%20smiling%20warmly%2C%20business%20casual%20shirt%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20modern%20portrait%20photography%20style%2C%20confident%20expression%2C%20professional%20headshot%20for%20testimonial&width=150&height=150&seq=testimonial-2&orientation=squarish',
      text: 'SuperDigitalGram é top! Entrega rápida, seguidores reais e engajamento genuíno. Meu TikTok explodiu em visualizações. Recomendo 100%!',
      rating: 5
    },
    {
      name: 'Ana Costa',
      platform: 'YouTube',
      image: 'https://readdy.ai/api/search-image?query=Professional%20young%20woman%20with%20bright%20smile%2C%20modern%20business%20attire%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20contemporary%20portrait%20photography%20style%2C%20approachable%20expression%2C%20professional%20headshot%20for%20testimonial&width=150&height=150&seq=testimonial-3&orientation=squarish',
      text: 'Melhor investimento que fiz! Meu YouTube cresceu absurdamente em inscritos e visualizações. Atendimento nota 10 e resultados incríveis!',
      rating: 5
    },
    {
      name: 'Pedro Oliveira',
      platform: 'Instagram',
      image: 'https://readdy.ai/api/search-image?query=Professional%20middle-aged%20man%20smiling%20confidently%2C%20business%20casual%20polo%20shirt%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20modern%20portrait%20photography%20style%2C%20trustworthy%20expression%2C%20professional%20headshot%20for%20testimonial&width=150&height=150&seq=testimonial-4&orientation=squarish',
      text: 'Resultados surpreendentes! Em 2 dias minha conta do Instagram teve um crescimento que levaria meses para conseguir. Equipe muito profissional.',
      rating: 5
    },
    {
      name: 'Julia Ferreira',
      platform: 'TikTok',
      image: 'https://readdy.ai/api/search-image?query=Professional%20young%20woman%20with%20genuine%20smile%2C%20casual%20blazer%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20modern%20portrait%20photography%20style%2C%20enthusiastic%20expression%2C%20professional%20headshot%20for%20testimonial&width=150&height=150&seq=testimonial-5&orientation=squarish',
      text: 'Simplesmente fantástico! Meu TikTok ganhou milhares de curtidas e seguidores reais. O suporte é excepcional e os resultados são garantidos.',
      rating: 5
    },
    {
      name: 'Roberto Lima',
      platform: 'X (Twitter)',
      image: 'https://readdy.ai/api/search-image?query=Professional%20mature%20man%20with%20warm%20smile%2C%20business%20shirt%2C%20clean%20white%20background%2C%20natural%20lighting%2C%20modern%20portrait%20photography%20style%2C%20reliable%20expression%2C%20professional%20headshot%20for%20testimonial&width=150&height=150&seq=testimonial-6&orientation=squarish',
      text: 'Excelente serviço! Meu perfil no X cresceu rapidamente com seguidores de qualidade. Processo transparente e resultados acima das expectativas.',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            O que nossos <span className="text-blue-600">clientes dizem</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mais de 10.000 clientes satisfeitos já transformaram suas redes sociais conosco. 
            Veja alguns depoimentos reais de quem confia no nosso trabalho.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl border-2 border-blue-100">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 bg-white p-8 md:p-12">
                  <div className="text-center">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mx-auto mb-6 object-cover border-4 border-blue-100"
                    />
                    
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="ri-star-fill text-yellow-400 text-xl"></i>
                      ))}
                    </div>
                    
                    <blockquote className="text-lg md:text-xl text-gray-700 mb-6 italic leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>
                    
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-blue-600 font-medium">{testimonial.platform}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center hover:border-blue-400 transition-colors shadow-lg"
          >
            <i className="ri-arrow-left-line text-blue-600 text-xl"></i>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center hover:border-blue-400 transition-colors shadow-lg"
          >
            <i className="ri-arrow-right-line text-blue-600 text-xl"></i>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
