
export default function FinalSecuritySection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
              100% Seguro & Garantido
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sua segurança e satisfação são nossas prioridades. Trabalhamos com os mais altos 
            padrões de segurança e oferecemos garantia total em todos os nossos serviços.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-check-fill text-green-600 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">SSL Certificado</h3>
            <p className="text-gray-600 text-sm">Conexão 100% segura e criptografada</p>
            <div className="mt-4 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full inline-block">
              VERIFICADO
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shield-star-fill text-blue-600 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Site Blindado</h3>
            <p className="text-gray-600 text-sm">Proteção avançada contra ataques</p>
            <div className="mt-4 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full inline-block">
              ATIVO
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-bank-card-fill text-purple-600 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Pagamento Seguro</h3>
            <p className="text-gray-600 text-sm">Transações protegidas e confiáveis</p>
            <div className="mt-4 px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full inline-block">
              PROTEGIDO
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-file-shield-fill text-orange-600 text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">LGPD Compliance</h3>
            <p className="text-gray-600 text-sm">Seus dados totalmente protegidos</p>
            <div className="mt-4 px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full inline-block">
              CONFORME
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Formas de Pagamento Aceitas</h3>
            <p className="text-gray-600">Pague com segurança através dos métodos mais confiáveis do mercado</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-items-center">
            <div className="bg-gray-50 rounded-xl p-4 w-full h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=Visa%20credit%20card%20logo%20official%20brand%20identity%20blue%20and%20white%20colors%20clean%20background&width=120&height=60&seq=visa-logo&orientation=landscape"
                alt="Visa"
                className="h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-4 w-full h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=Mastercard%20logo%20official%20brand%20identity%20red%20and%20yellow%20circles%20clean%20background&width=120&height=60&seq=mastercard-logo&orientation=landscape"
                alt="Mastercard"
                className="h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-4 w-full h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=PIX%20payment%20system%20logo%20Brazil%20official%20brand%20identity%20teal%20green%20colors%20clean%20background&width=120&height=60&seq=pix-logo&orientation=landscape"
                alt="PIX"
                className="h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-4 w-full h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <div className="text-center">
                <i className="ri-file-text-fill text-blue-600 text-2xl mb-1"></i>
                <div className="text-xs font-semibold text-gray-700">BOLETO</div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 w-full h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=PayPal%20logo%20official%20brand%20identity%20blue%20colors%20clean%20background&width=120&height=60&seq=paypal-logo&orientation=landscape"
                alt="PayPal"
                className="h-8 object-contain"
              />
            </div>
            <div className="bg-gray-50 rounded-xl p-4 w-full h-16 flex items-center justify-center hover:bg-gray-100 transition-colors">
              <img 
                src="https://readdy.ai/api/search-image?query=Mercado%20Pago%20logo%20official%20brand%20identity%20blue%20colors%20clean%20background&width=120&height=60&seq=mercadopago-logo&orientation=landscape"
                alt="Mercado Pago"
                className="h-8 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Security Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="relative">
            <img 
              src="https://readdy.ai/api/search-image?query=Professional%20cybersecurity%20specialist%20working%20on%20multiple%20monitors%20displaying%20security%20dashboards%2C%20digital%20protection%20systems%2C%20SSL%20certificates%2C%20encrypted%20data%20flows%2C%20modern%20security%20operations%20center%20with%20blue%20and%20green%20lighting%2C%20high-tech%20security%20infrastructure%2C%20professional%20business%20environment&width=600&height=400&seq=security-specialist&orientation=landscape"
              alt="Segurança Digital Avançada"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
            
            {/* Floating Security Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <i className="ri-shield-check-fill text-green-600 text-xl"></i>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">100% Seguro</div>
                  <div className="text-xs text-gray-600">Certificado SSL</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Máxima Segurança em Todos os Processos
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                Utilizamos as mais avançadas tecnologias de segurança para proteger seus dados 
                e garantir transações 100% seguras.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-lock-fill text-blue-600 text-xl"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Criptografia de Ponta</h4>
                  <p className="text-gray-600">
                    Todos os dados são protegidos com criptografia AES-256, o mesmo padrão usado por bancos.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-shield-star-fill text-green-600 text-xl"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Monitoramento 24/7</h4>
                  <p className="text-gray-600">
                    Nossa equipe de segurança monitora constantemente todas as transações e atividades.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-file-shield-fill text-purple-600 text-xl"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Compliance Total</h4>
                  <p className="text-gray-600">
                    Seguimos rigorosamente todas as normas LGPD e padrões internacionais de segurança.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-customer-service-2-fill text-orange-600 text-xl"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Suporte Especializado</h4>
                  <p className="text-gray-600">
                    Equipe técnica disponível 24/7 para resolver qualquer questão de segurança.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="bg-gradient-to-r from-blue-600 to-sky-600 rounded-3xl p-12 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-award-fill text-white text-3xl"></i>
            </div>
            
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              Garantia de Satisfação 100%
            </h3>
            
            <p className="text-xl mb-8 opacity-90">
              Se você não ficar completamente satisfeito com nossos serviços, devolvemos 100% do seu dinheiro. 
              Sem perguntas, sem complicações. Essa é nossa garantia de qualidade.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">30 Dias</div>
                <div className="opacity-90">Garantia Total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="opacity-90">Dinheiro de Volta</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">24h</div>
                <div className="opacity-90">Suporte Rápido</div>
              </div>
            </div>
            
            <a
              href="https://go.tribopay.com.br/htcnddmwrq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <i className="ri-shield-check-fill mr-3 text-xl"></i>
              Comprar com Segurança Total
            </a>
          </div>
        </div>

        {/* Logo Section with Background */}
        <div className="mt-20 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
            <div className="text-center mb-12">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e57648a53b36d23bd4c876b348547bc2.png"
                alt="SuperDigitalGram Logo"
                className="w-32 h-32 mx-auto drop-shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer"
              />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Sua Segurança é Nossa <span className="text-blue-600">Prioridade</span>
            </h3>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              A <strong>SuperDigitalGram</strong> trabalha há 8 anos com os mais rigorosos padrões de segurança 
              e qualidade. Sua confiança é nosso maior patrimônio, por isso investimos constantemente em 
              tecnologia e processos que garantem a máxima proteção dos seus dados e investimento.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shield-check-line text-blue-600 text-2xl"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Proteção Total</h4>
                <p className="text-gray-600">Seus dados e pagamentos 100% protegidos</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-award-line text-green-600 text-2xl"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Qualidade Garantida</h4>
                <p className="text-gray-600">8 anos de experiência e excelência</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-customer-service-2-line text-purple-600 text-2xl"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Suporte Dedicado</h4>
                <p className="text-gray-600">Atendimento especializado 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
