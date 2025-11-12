
import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';

const Treinamento10KInstagram = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-center lg:text-left">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Como Fazer Seus Primeiros
                  <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    10 Mil Reais
                  </span>
                  com o Instagram
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed">
                  Aprenda o passo a passo pra transformar seu Instagram em uma verdadeira fonte de renda!
                </p>
                <p className="text-lg mb-10 text-gray-200 leading-relaxed">
                  Esse treinamento exclusivo vai te mostrar como crescer sua audiência, gerar engajamento real e transformar seguidores em clientes, faturando seus primeiros R$10.000 mesmo começando do zero.
                </p>
                
                <Button
                  href="https://payment.ticto.app/O8DCEAD08"
                  variant="primary"
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold text-lg px-8 py-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  ➡️ Quero fazer meus primeiros 10 mil!
                </Button>
              </div>

              {/* Right Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <img
                    src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/b6aea6662fe9f93e129d3676cc2eee93.png"
                    alt="Treinamento 10K Instagram"
                    className="w-full max-w-md rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
                  />
                  <div className="absolute -top-4 -right-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    🔥 EXCLUSIVO
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                📘 Você vai aprender:
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: "📝",
                  title: "Como criar conteúdo que vende todos os dias",
                  description: "Estratégias comprovadas para criar posts que convertem seguidores em clientes"
                },
                {
                  icon: "📈",
                  title: "Estratégias de crescimento e posicionamento",
                  description: "Técnicas para aumentar seu alcance e se posicionar como autoridade no seu nicho"
                },
                {
                  icon: "💬",
                  title: "Técnicas pra fechar vendas no Direct",
                  description: "Scripts e abordagens que funcionam para converter conversas em vendas"
                },
                {
                  icon: "💰",
                  title: "Monetização com produtos, serviços e parcerias",
                  description: "Múltiplas formas de gerar renda através do seu perfil no Instagram"
                }
              ].map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 hover:shadow-xl transition-all duration-300">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transform Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              🚀 Transforme seu perfil em uma máquina de vendas
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-gray-100 leading-relaxed">
              e comece a lucrar com o que você já tem nas mãos!
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { number: "1", title: "Aprenda", description: "Estratégias comprovadas" },
                  { number: "2", title: "Aplique", description: "No seu perfil" },
                  { number: "3", title: "Lucre", description: "Seus primeiros R$10.000" }
                ].map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-200">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <Button
              href="https://payment.ticto.app/O8DCEAD08"
              variant="primary"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold text-xl px-12 py-6 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              ➡️ Quero fazer meus primeiros 10 mil!
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Por que escolher nosso treinamento?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "Método Comprovado",
                  description: "Estratégias testadas e aprovadas por milhares de alunos que já faturaram seus primeiros 10K"
                },
                {
                  icon: "⚡",
                  title: "Resultados Rápidos",
                  description: "Veja os primeiros resultados em apenas 30 dias aplicando nossas técnicas"
                },
                {
                  icon: "🎓",
                  title: "Suporte Completo",
                  description: "Acompanhamento e suporte para tirar todas suas dúvidas durante o processo"
                },
                {
                  icon: "📱",
                  title: "Acesso Vitalício",
                  description: "Tenha acesso ao conteúdo para sempre, com todas as atualizações incluídas"
                },
                {
                  icon: "💎",
                  title: "Bônus Exclusivos",
                  description: "Templates, scripts e ferramentas extras para acelerar seus resultados"
                },
                {
                  icon: "🔒",
                  title: "Garantia Total",
                  description: "30 dias de garantia incondicional. Não gostou? Devolvemos seu dinheiro"
                }
              ].map((benefit, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Não perca essa oportunidade!
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-gray-100 leading-relaxed">
              Milhares de pessoas já transformaram suas vidas com nosso método. Agora é a sua vez!
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
              <div className="text-6xl mb-4">⏰</div>
              <h3 className="text-2xl font-bold mb-4">Oferta por tempo limitado!</h3>
              <p className="text-lg text-gray-200">
                Garante sua vaga agora e comece a transformar seu Instagram em uma fonte de renda hoje mesmo!
              </p>
            </div>

            <Button
              href="https://payment.ticto.app/O8DCEAD08"
              variant="primary"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold text-xl px-12 py-6 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse"
            >
              ➡️ QUERO GARANTIR MINHA VAGA AGORA!
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Treinamento10KInstagram;
