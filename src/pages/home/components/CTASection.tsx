
import Button from '../../../components/base/Button';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="container mx-auto px-4">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Junte-se aos Nossos Clientes Satisfeitos!
          </h2>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Mais de <span className="font-bold">10.000 pessoas</span> já transformaram suas redes sociais conosco. 
            Não perca tempo, comece seu crescimento digital hoje mesmo!
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">+50k</h3>
              <p className="opacity-90">Projetos Entregues</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">+10M</h3>
              <p className="opacity-90">Seguidores Gerados</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">98%</h3>
              <p className="opacity-90">Taxa de Satisfação</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2">24h</h3>
              <p className="opacity-90">Entrega Garantida</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://go.tribopay.com.br/htcnddmwrq"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group px-10 py-5 bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700 text-white font-bold text-xl rounded-xl transition-all duration-300 shadow-2xl hover:shadow-3xl hover:shadow-blue-300 text-center overflow-hidden"
            >
              <div className="absolute inset-0 opacity-25">
                <img 
                  src="https://readdy.ai/api/search-image?query=social%20media%20success%20celebration%2C%20digital%20marketing%20achievement%2C%20growth%20charts%20and%20analytics%2C%20blue%20gradient%20background%2C%20modern%20business%20success%20visualization%2C%20upward%20trending%20graphs&width=500&height=250&seq=success-cta-bg&orientation=landscape" 
                  alt="" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-rocket-fill text-xl"></i>
                </div>
                <span>🚀 Começar Crescimento Agora</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-white/20 to-blue-400/0 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
            </a>
            
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-xl rounded-xl transition-all duration-300 shadow-2xl hover:shadow-3xl hover:shadow-green-300 text-center overflow-hidden"
            >
              <div className="absolute inset-0 opacity-25">
                <img 
                  src="https://readdy.ai/api/search-image?query=professional%20customer%20service%20team%2C%20expert%20consultants%20with%20headsets%2C%20modern%20call%20center%20environment%2C%20green%20and%20blue%20corporate%20colors%2C%20friendly%20business%20support%20specialists%2C%20high-tech%20office%20setting&width=500&height=250&seq=expert-cta-bg&orientation=landscape" 
                  alt="" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-customer-service-2-fill text-xl"></i>
                </div>
                <span>💬 Falar com Especialista</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-white/20 to-green-400/0 transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
            </a>
          </div>

          <div className="mt-8 text-sm opacity-75">
            <p>✓ Sem compromisso • ✓ Resultados garantidos • ✓ Suporte 24/7</p>
          </div>
        </div>
      </div>
    </section>
  );
}
