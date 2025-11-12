
import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Qual é o prazo de entrega?',
      answer: 'Nossos serviços são entregues em até 24 horas após a confirmação do pagamento. Para pacotes maiores, o prazo pode ser de até 48 horas para garantir a qualidade e segurança da entrega.'
    },
    {
      question: 'Vocês oferecem garantia?',
      answer: 'Sim! Oferecemos 100% de garantia em todos os nossos serviços. Se não ficar satisfeito com os resultados, devolvemos seu dinheiro ou refazemos o serviço sem custo adicional.'
    },
    {
      question: 'Existe risco da minha conta ser bloqueada?',
      answer: 'Não! Utilizamos métodos 100% seguros que respeitam os termos de uso de todas as plataformas. Nossos 8 anos de experiência garantem total segurança para sua conta.'
    },
    {
      question: 'Como funciona o suporte ao cliente?',
      answer: 'Nosso suporte funciona 24 horas por dia, 7 dias por semana. Você pode entrar em contato via WhatsApp, Instagram ou através do nosso formulário de contato. Nossa equipe especializada está sempre pronta para ajudar.'
    },
    {
      question: 'Os seguidores somem?',
      answer: 'Não! Trabalhamos apenas com seguidores reais e de qualidade. Oferecemos garantia de reposição por 30 dias caso haja alguma queda natural, que é muito rara em nossos serviços.'
    },
    {
      question: 'Vocês aceitam Pix?',
      answer: 'Sim! Aceitamos Pix, cartão de crédito, cartão de débito e boleto bancário. O Pix é nossa forma de pagamento mais rápida, com confirmação instantânea e início imediato do serviço.'
    },
    {
      question: 'Como funciona o processo de compra?',
      answer: 'É muito simples: 1) Escolha seu pacote, 2) Faça o pagamento, 3) Envie o link do seu perfil, 4) Receba os resultados em até 24h. Todo o processo é acompanhado por nossa equipe especializada.'
    },
    {
      question: 'Trabalham com todas as redes sociais?',
      answer: 'Sim! Atendemos Instagram, TikTok, YouTube, X (Twitter), Kwai e Facebook. Cada rede social tem pacotes específicos otimizados para suas características e algoritmos.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Perguntas <span className="text-blue-600">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tire todas suas dúvidas sobre nossos serviços. Se não encontrar a resposta que procura, 
            entre em contato conosco!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className={`ri-${openIndex === index ? 'subtract' : 'add'}-line text-blue-600 text-xl`}></i>
                  </div>
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto border-2 border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-gray-600 mb-6">
              Nossa equipe de especialistas está pronta para esclarecer todas suas questões 
              e ajudar você a escolher o melhor pacote para suas necessidades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <i className="ri-whatsapp-line mr-2"></i>
                WhatsApp
              </a>
              <a 
                href="https://go.tribopay.com.br/htcnddmwrq" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <i className="ri-customer-service-2-line mr-2"></i>
                Falar com Especialista
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
