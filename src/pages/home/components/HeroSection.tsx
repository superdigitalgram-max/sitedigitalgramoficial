
import Button from '../../../components/base/Button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Neural Network Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-blue-300 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-blue-400 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-blue-300 rounded-full"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-blue-400 rounded-full"></div>
        
        {/* Connecting lines */}
        <svg className="absolute inset-0 w-full h-full">
          <line x1="10%" y1="20%" x2="80%" y2="40%" stroke="#3A9DFF" strokeWidth="1" opacity="0.3" />
          <line x1="25%" y1="70%" x2="70%" y2="30%" stroke="#3A9DFF" strokeWidth="1" opacity="0.3" />
          <line x1="15%" y1="50%" x2="85%" y2="80%" stroke="#3A9DFF" strokeWidth="1" opacity="0.3" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-200 rounded-full">
              <i className="ri-rocket-line text-blue-600 mr-2"></i>
              <span className="text-sm font-medium text-blue-700">
                #1 Plataforma de Crescimento Digital no Brasil
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gray-900">Transforme Suas</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
                Redes Sociais
              </span>
              <br />
              <span className="text-gray-900">em Máquinas de</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
                Sucesso
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Revolucione sua presença digital com nossa tecnologia de IA avançada. 
              Seguidores reais, engajamento autêntico e crescimento exponencial garantido 
              em todas as principais redes sociais.
            </p>

            {/* Special Offer */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="ri-gift-line text-white text-sm"></i>
                </div>
                <span className="text-green-700 font-bold text-lg">OFERTA ESPECIAL DE LANÇAMENTO</span>
              </div>
              <p className="text-green-800 font-semibold text-xl mb-2">
                Teste 100 Seguidores por apenas R$ 12,90
              </p>
              <p className="text-green-700 text-sm">
                + Receba 100 curtidas GRÁTIS no seu primeiro pedido! 
                <span className="font-semibold"> Válido apenas hoje!</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://go.tribopay.com.br/htcnddmwrq"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group px-8 py-4 bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700 text-white font-bold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-300 text-center overflow-hidden"
              >
                <div className="absolute inset-0 opacity-30">
                  <img 
                    src="https://readdy.ai/api/search-image?query=social%20media%20growth%20chart%20with%20upward%20trending%20arrows%2C%20digital%20marketing%20success%20visualization%2C%20blue%20gradient%20background%2C%20modern%20analytics%20dashboard%2C%20instagram%20followers%20increase%20graph&width=400&height=200&seq=growth-bg&orientation=landscape" 
                    alt="" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative z-10 flex items-center justify-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-rocket-fill text-lg"></i>
                  </div>
                  <span>🚀 Começar Agora - R$ 12,90</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-white/20 to-blue-400/0 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
              </a>
              
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-green-300 text-center overflow-hidden"
              >
                <div className="absolute inset-0 opacity-25">
                  <img 
                    src="https://readdy.ai/api/search-image?query=professional%20customer%20service%20specialist%20with%20headset%20in%20modern%20office%20environment%2C%20friendly%20expert%20consultant%20helping%20clients%2C%20high-tech%20support%20center%2C%20green%20and%20blue%20corporate%20colors%2C%20professional%20business%20atmosphere&width=400&height=200&seq=specialist-hero-bg&orientation=landscape" 
                    alt="" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative z-10 flex items-center justify-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-customer-service-2-fill text-lg"></i>
                  </div>
                  <span>💬 Falar com Especialista</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-white/20 to-green-400/0 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">+50.000</div>
                <div className="text-sm text-gray-600">Clientes Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">24h</div>
                <div className="text-sm text-gray-600">Entrega Garantida</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Seguro & Confiável</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative z-10">
              <img 
                src="https://readdy.ai/api/search-image?query=Futuristic%20digital%20marketing%20dashboard%20with%20social%20media%20analytics%2C%20holographic%20interface%20displaying%20Instagram%20TikTok%20YouTube%20growth%20charts%2C%20modern%20blue%20technology%20background%20with%20neural%20network%20patterns%2C%20professional%20business%20person%20using%20advanced%20AI%20tools%20for%20social%20media%20management%2C%20sleek%20minimalist%20design%20with%20floating%20data%20visualizations%20and%20engagement%20metrics&width=600&height=700&seq=hero-main&orientation=portrait"
                alt="Plataforma de Crescimento Digital Futurista"
                className="w-full h-auto rounded-3xl shadow-2xl object-cover"
              />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-500 to-sky-500 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
              <i className="ri-instagram-fill text-white text-2xl"></i>
            </div>

            <div className="absolute top-20 -right-6 w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png"
                alt="TikTok Logo"
                className="w-6 h-6 object-contain"
              />
            </div>

            <div className="absolute -bottom-6 left-10 w-28 h-28 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png"
                alt="YouTube Logo"
                className="w-6 h-6 object-contain"
              />
            </div>

            {/* Stats Cards */}
            <div className="absolute top-1/4 -left-8 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">+2.847</div>
                  <div className="text-xs text-gray-600">Seguidores hoje</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-1/4 -right-8 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">+15.2k</div>
                  <div className="text-xs text-gray-600">Curtidas/hora</div>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-sky-400/10 rounded-3xl blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
