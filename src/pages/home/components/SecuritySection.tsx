
export default function SecuritySection() {
  const paymentMethods = [
    { name: 'Pix', icon: 'ri-smartphone-line', description: 'Pagamento instantâneo' },
    { name: 'Cartão de Crédito', icon: 'ri-bank-card-line', description: 'Todas as bandeiras' },
    { name: 'Cartão de Débito', icon: 'ri-bank-card-2-line', description: 'Débito online' },
    { name: 'Boleto', icon: 'ri-file-text-line', description: 'Boleto bancário' }
  ];

  const securityFeatures = [
    {
      icon: 'ri-shield-check-line',
      title: 'Certificado SSL',
      description: 'Criptografia 256 bits para máxima segurança'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: '100% Garantia',
      description: 'Dinheiro de volta se não ficar satisfeito'
    },
    {
      icon: 'ri-time-line',
      title: 'Entrega em 24h',
      description: 'Resultados garantidos em até 24 horas'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: 'Suporte 24/7',
      description: 'Atendimento especializado sempre disponível'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Segurança e <span className="text-blue-600">Garantia Total</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sua segurança é nossa prioridade. Utilizamos as mais avançadas tecnologias de proteção 
            e oferecemos garantias sólidas para sua total tranquilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Payment Methods */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              <i className="ri-secure-payment-line text-blue-600 mr-2"></i>
              Métodos de Pagamento Seguros
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {paymentMethods.map((method, index) => (
                <div key={index} className="border-2 border-blue-100 rounded-xl p-4 text-center hover:border-blue-300 transition-colors">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className={`${method.icon} text-xl text-blue-600`}></i>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{method.name}</h4>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                <i className="ri-lock-line text-green-500 mr-1"></i>
                Todos os pagamentos são processados com segurança SSL
              </p>
            </div>
          </div>

          {/* Security Features */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              <i className="ri-shield-star-line text-blue-600 mr-2"></i>
              Garantias de Segurança
            </h3>
            
            <div className="space-y-6">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className={`${feature.icon} text-xl text-blue-600`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Por que Confiar na SuperDigitalGram?
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-verified-badge-line text-2xl text-green-600"></i>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Empresa Verificada</h4>
              <p className="text-sm text-gray-600">CNPJ regularizado e certificações válidas</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-user-heart-line text-2xl text-blue-600"></i>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">+10k Clientes</h4>
              <p className="text-sm text-gray-600">Milhares de clientes satisfeitos</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-award-line text-2xl text-purple-600"></i>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">8 Anos</h4>
              <p className="text-sm text-gray-600">De experiência no mercado</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-star-line text-2xl text-yellow-600"></i>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">98% Satisfação</h4>
              <p className="text-sm text-gray-600">Taxa de satisfação dos clientes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
