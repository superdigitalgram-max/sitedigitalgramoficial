
import Button from '../../../components/base/Button';

export default function Treinamento10KSection() {
  return (
    <section id="treinamento-10k" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                💼 Como Fazer Seus Primeiros{' '}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  10 Mil Reais
                </span>{' '}
                com o Instagram
              </h2>
              
              <p className="text-xl text-gray-700 leading-relaxed">
                Aprenda o passo a passo pra transformar seu Instagram em uma verdadeira fonte de renda!
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Esse treinamento exclusivo vai te mostrar como crescer sua audiência, gerar engajamento real e transformar seguidores em clientes, faturando seus primeiros R$10.000 mesmo começando do zero.
              </p>
            </div>

            {/* Learning Topics */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                <span className="text-2xl mr-3">📘</span>
                Você vai aprender:
              </h3>
              
              <ul className="space-y-3">
                {[
                  'Como criar conteúdo que vende todos os dias',
                  'Estratégias de crescimento e posicionamento',
                  'Técnicas pra fechar vendas no Direct',
                  'Monetização com produtos, serviços e parcerias'
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <i className="ri-check-line text-green-500 text-xl mr-3 mt-1 flex-shrink-0"></i>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Call to Action */}
            <div className="space-y-4">
              <p className="text-lg font-semibold text-gray-800 flex items-center">
                <span className="text-xl mr-3">🚀</span>
                Transforme seu perfil em uma máquina de vendas e comece a lucrar com o que você já tem nas mãos!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://payment.ticto.app/O8DCEAD08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl text-center text-lg whitespace-nowrap"
                >
                  ➡️ Quero fazer meus primeiros 10 mil!
                </a>
                
                <a
                  href="/treinamento-10k-instagram"
                  className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-center text-lg whitespace-nowrap"
                >
                  Saiba Mais
                </a>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/b6aea6662fe9f93e129d3676cc2eee93.png"
                alt="Treinamento 10K Instagram"
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-lg floating-animation">
              💰 R$ 10.000
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full font-bold shadow-lg floating-animation" style={{ animationDelay: '1s' }}>
              📈 Resultados Reais
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
