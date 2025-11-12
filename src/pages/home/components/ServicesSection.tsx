
import { useState } from 'react';

export default function ServicesSection() {
  const [activeMainTab, setActiveMainTab] = useState('instagram');

  const scrollToPackages = () => {
    const element = document.getElementById('pacotes');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      name: 'Instagram',
      description: 'Seguidores, curtidas, visualizações e comentários reais',
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      features: ['Seguidores Brasileiros', 'Entrega em 24h', 'Garantia de Reposição', 'Suporte 24/7']
    },
    {
      name: 'Facebook',
      description: 'Curtidas em páginas, posts e seguidores engajados',
      icon: 'ri-facebook-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      gradient: 'from-blue-600 to-blue-700',
      bgGradient: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      features: ['Curtidas Reais', 'Seguidores Ativos', 'Alcance Orgânico', 'Relatórios Detalhados']
    },
    {
      name: 'TikTok',
      description: 'Visualizações, curtidas e seguidores para viral',
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      gradient: 'from-gray-900 to-red-600',
      bgGradient: 'from-gray-50 to-red-50',
      borderColor: 'border-gray-200',
      features: ['Visualizações Rápidas', 'Algoritmo Friendly', 'Engajamento Real', 'Crescimento Viral']
    },
    {
      name: 'YouTube',
      description: 'Visualizações, inscritos e curtidas em vídeos',
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      gradient: 'from-red-600 to-red-700',
      bgGradient: 'from-red-50 to-red-100',
      borderColor: 'border-red-200',
      features: ['Visualizações Reais', 'Inscritos Ativos', 'Tempo de Exibição', 'Monetização Segura']
    },
    {
      name: 'Twitter',
      description: 'Seguidores, retweets e curtidas estratégicas',
      icon: 'ri-twitter-x-fill',
      gradient: 'from-gray-800 to-gray-900',
      bgGradient: 'from-gray-50 to-gray-100',
      borderColor: 'border-gray-200',
      features: ['Seguidores Reais', 'Engajamento Alto', 'Alcance Global', 'Trending Topics']
    },
    {
      name: 'Kwai',
      description: 'Visualizações, curtidas e seguidores para crescimento',
      icon: 'ri-video-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      features: ['Visualizações Rápidas', 'Algoritmo Friendly', 'Engajamento Real', 'Crescimento Viral']
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Oferecemos crescimento real e seguro para todas as principais redes sociais
          </p>
          <p className="text-lg font-semibold text-sky-600">
            "Escolha sua rede social e veja nossos pacotes especiais!"
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => (
            <div
              key={service.name}
              className="relative group cursor-pointer"
              onClick={scrollToPackages}
            >
              <div className={`bg-gradient-to-br ${service.bgGradient} border-2 ${service.borderColor} rounded-3xl p-8 h-full transition-all duration-300 hover:shadow-2xl hover:scale-105`}>
                {/* Icon */}
                <div className={`w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {(service.name === 'Instagram' || service.name === 'Facebook' || service.name === 'TikTok' || service.name === 'YouTube' || service.name === 'Kwai') && service.logo ? (
                    <img 
                      src={service.logo} 
                      alt={`${service.name} Logo`} 
                      className="w-12 h-12 object-contain"
                    />
                  ) : (
                    <i className={`${service.icon} text-white text-3xl`}></i>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <div className={`w-7 h-7 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center mr-3 flex-shrink-0`}>
                        {(service.name === 'Instagram' || service.name === 'Facebook' || service.name === 'TikTok' || service.name === 'YouTube' || service.name === 'Kwai') && service.logo ? (
                          <img 
                            src={service.logo} 
                            alt={`${service.name} Logo`} 
                            className="w-4 h-4 object-contain"
                          />
                        ) : (
                          <i className={`${service.icon} text-white text-sm`}></i>
                        )}
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={scrollToPackages}
                  className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap`}
                >
                  Ver Pacotes
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-2 border-sky-200 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Pronto para Crescer nas Redes Sociais?
          </h3>
          <p className="text-gray-600 mb-6">
            Escolha sua rede social favorita e veja nossos pacotes especiais com preços promocionais
          </p>
          <button
            onClick={scrollToPackages}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            <i className="ri-arrow-down-line mr-2"></i>
            Ver Todos os Pacotes
          </button>
        </div>
      </div>
    </section>
  );
}
