
export default function AboutSection() {
  const achievements = [
    { number: '8', label: 'Anos de Experiência', icon: 'ri-calendar-line' },
    { number: '+50k', label: 'Projetos Realizados', icon: 'ri-rocket-line' },
    { number: '+10M', label: 'Seguidores Entregues', icon: 'ri-user-heart-line' },
    { number: '98%', label: 'Taxa de Satisfação', icon: 'ri-star-line' }
  ];

  const values = [
    {
      title: 'Missão',
      description: 'Democratizar o crescimento digital, oferecendo soluções acessíveis e eficazes para que qualquer pessoa ou marca possa alcançar seus objetivos nas redes sociais com segurança e qualidade.',
      icon: 'ri-target-line'
    },
    {
      title: 'Visão',
      description: 'Ser reconhecida como a empresa mais confiável e inovadora do Brasil no segmento de crescimento de redes sociais, expandindo nossos serviços para toda América Latina até 2030.',
      icon: 'ri-eye-line'
    },
    {
      title: 'Valores',
      description: 'Transparência, ética, inovação e excelência no atendimento. Priorizamos relacionamentos duradouros, crescimento sustentável e sempre colocamos a satisfação do cliente em primeiro lugar.',
      icon: 'ri-heart-line'
    }
  ];

  const certifications = [
    { name: 'ISO 9001', description: 'Certificação de Qualidade' },
    { name: 'CNPJ', description: 'Empresa Regularizada' },
    { name: 'LGPD', description: 'Compliance de Dados' }
  ];

  const teamStats = [
    { number: '25+', label: 'Especialistas Certificados', icon: 'ri-team-line' },
    { number: '24/7', label: 'Suporte Disponível', icon: 'ri-customer-service-line' },
    { number: 'Top 3', label: 'Ranking Brasil', icon: 'ri-trophy-line' },
    { number: '+10k', label: 'Avaliações 5 Estrelas', icon: 'ri-star-fill' }
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Sobre a <span className="text-blue-600">SuperDigitalGram</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-4">
            Conheça a história por trás da SuperDigitalGram e descubra como nos tornamos referência nacional em crescimento de redes sociais.
          </p>
          <div className="inline-flex items-center bg-blue-50 border border-blue-200 rounded-full px-6 py-3">
            <i className="ri-calendar-check-line text-blue-600 mr-2"></i>
            <span className="text-blue-700 font-semibold">8 Anos de Mercado - Experiência comprovada em resultados</span>
          </div>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${achievement.icon} text-2xl text-blue-600`}></i>
              </div>
              <h3 className="text-3xl font-bold text-blue-600 mb-2">{achievement.number}</h3>
              <p className="text-gray-600 font-medium">{achievement.label}</p>
            </div>
          ))}
        </div>

        {/* Nossa História */}
        <div className="bg-gradient-to-br from-blue-50 to-sky-50 border-2 border-blue-200 rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Nossa <span className="text-blue-600">História</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                A <strong>SuperDigitalGram nasceu em 2016</strong> da paixão por conectar pessoas e marcas ao mundo digital. 
                Fundada por especialistas em marketing digital, nossa empresa surgiu da necessidade de oferecer soluções 
                reais e eficazes para o crescimento orgânico nas redes sociais.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Ao longo de nossos <strong>8 anos de história</strong>, evoluímos constantemente para acompanhar as mudanças 
                do cenário digital. Começamos focados apenas no Instagram e hoje atendemos todas as principais plataformas: 
                <strong> TikTok, YouTube, X (Twitter), Kwai e Facebook</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Nossa trajetória é marcada pela constante inovação, compromisso com a excelência e pela satisfação completa 
                dos nossos clientes. Desenvolvemos estratégias personalizadas que garantem crescimento orgânico e sustentável 
                para cada perfil, sempre priorizando a <strong>segurança e autenticidade</strong>.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Happy%20diverse%20people%20using%20smartphones%20and%20social%20media%20apps%2C%20young%20adults%20smiling%20while%20checking%20Instagram%20TikTok%20YouTube%20notifications%2C%20colorful%20social%20media%20icons%20floating%20around%20them%2C%20modern%20lifestyle%20photography%2C%20bright%20natural%20lighting%2C%20people%20celebrating%20social%20media%20growth%20and%20engagement%2C%20authentic%20joy%20and%20excitement%20expressions&width=600&height=400&seq=social-media-users&orientation=landscape"
                alt="Pessoas usando redes sociais com alegria"
                className="rounded-xl shadow-lg w-full object-cover"
              />
            </div>
          </div>

          {/* Timeline da História */}
          <div className="mb-12">
            <h4 className="text-2xl font-bold text-center text-gray-900 mb-8">
              Marcos da Nossa <span className="text-blue-600">Jornada</span>
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 border border-blue-200 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-rocket-line text-xl text-blue-600"></i>
                </div>
                <h5 className="font-bold text-blue-600 text-lg mb-2">2016</h5>
                <p className="text-gray-600 text-sm">Fundação da empresa focada em Instagram</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-blue-200 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-trophy-line text-xl text-green-600"></i>
                </div>
                <h5 className="font-bold text-green-600 text-lg mb-2">2019</h5>
                <p className="text-gray-600 text-sm">Expansão para TikTok e YouTube</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-blue-200 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-award-line text-xl text-purple-600"></i>
                </div>
                <h5 className="font-bold text-purple-600 text-lg mb-2">2022</h5>
                <p className="text-gray-600 text-sm">Reconhecimento Top 3 do Brasil</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-blue-200 text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-star-fill text-xl text-yellow-600"></i>
                </div>
                <h5 className="font-bold text-yellow-600 text-lg mb-2">2024</h5>
                <p className="text-gray-600 text-sm">+50k projetos e 10M seguidores</p>
              </div>
            </div>
          </div>

          {/* Equipe Trabalhando */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-8">
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20diverse%20team%20working%20together%20in%20modern%20office%2C%20young%20specialists%20collaborating%20on%20social%20media%20marketing%20campaigns%2C%20multiple%20monitors%20showing%20Instagram%20TikTok%20analytics%2C%20laptops%20tablets%20smartphones%20on%20desk%2C%20team%20meeting%20discussing%20growth%20strategies%2C%20modern%20workspace%20with%20plants%20and%20natural%20lighting%2C%20collaborative%20atmosphere&width=600&height=400&seq=team-collaboration&orientation=landscape"
                alt="Equipe SuperDigitalGram trabalhando"
                className="rounded-xl shadow-lg w-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-6">
                <span className="text-blue-600">Equipe Especializada</span> em Ação
              </h4>
              <p className="text-gray-700 leading-relaxed mb-6">
                Nossa equipe de <strong>25+ especialistas</strong> trabalha incansavelmente para entregar os melhores 
                resultados. Cada projeto é tratado com dedicação exclusiva, utilizando as mais avançadas ferramentas 
                de análise e estratégias personalizadas.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <i className="ri-user-star-line text-blue-600 mr-3"></i>
                  <span className="text-gray-700">Analistas de redes sociais certificados</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-line-chart-line text-blue-600 mr-3"></i>
                  <span className="text-gray-700">Especialistas em growth hacking</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-shield-check-line text-blue-600 mr-3"></i>
                  <span className="text-gray-700">Equipe de segurança e compliance</span>
                </div>
              </div>
            </div>
          </div>

          {/* Conquistas em Números */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {teamStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center border border-blue-200 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-xl text-blue-600`}></i>
                </div>
                <h4 className="text-2xl font-bold text-blue-600 mb-2">{stat.number}</h4>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Credibilidade e Equipe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Credibilidade Total */}
          <div className="bg-white border-2 border-green-200 rounded-2xl p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Credibilidade <span className="text-green-600">Total</span>
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6 text-center">
              8 anos construindo relacionamentos sólidos e duradouros, com mais de 50 mil projetos realizados 
              com sucesso e garantia total em todos os nossos serviços.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <i className="ri-award-line text-green-600 mr-3"></i>
                <span className="text-gray-700">Certificação ISO 9001</span>
              </div>
              <div className="flex items-center">
                <i className="ri-building-line text-green-600 mr-3"></i>
                <span className="text-gray-700">Empresa registrada no CNPJ</span>
              </div>
              <div className="flex items-center">
                <i className="ri-shield-user-line text-green-600 mr-3"></i>
                <span className="text-gray-700">Compliance total com LGPD</span>
              </div>
            </div>
          </div>

          {/* Equipe Especializada */}
          <div className="bg-white border-2 border-purple-200 rounded-2xl p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-team-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Equipe <span className="text-purple-600">Especializada</span>
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6 text-center">
              Contamos com uma equipe de 25+ especialistas certificados em marketing digital, análise de dados, 
              atendimento ao cliente e desenvolvimento tecnológico.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <i className="ri-line-chart-line text-purple-600 mr-3"></i>
                <span className="text-gray-700">Analistas de Redes Sociais</span>
              </div>
              <div className="flex items-center">
                <i className="ri-rocket-line text-purple-600 mr-3"></i>
                <span className="text-gray-700">Especialistas em Growth Hacking</span>
              </div>
              <div className="flex items-center">
                <i className="ri-customer-service-2-line text-purple-600 mr-3"></i>
                <span className="text-gray-700">Suporte técnico 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reclame Aqui - Excelência em Atendimento */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-8 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-star-fill text-2xl text-orange-600"></i>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    Excelência no <span className="text-orange-600">Reclame Aqui</span>
                  </h3>
                  <p className="text-orange-700 font-semibold">Reputação ÓTIMA comprovada</p>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Nossa reputação no <strong>Reclame Aqui é ÓTIMA</strong>, reflexo do nosso compromisso com a 
                excelência no atendimento e satisfação total dos clientes. Mantemos os mais altos padrões 
                de qualidade e transparência em todos os nossos serviços.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-orange-200">
                  <div className="flex items-center mb-2">
                    <i className="ri-star-fill text-orange-500 mr-2"></i>
                    <span className="font-bold text-gray-900">Reputação ÓTIMA</span>
                  </div>
                  <p className="text-gray-600 text-sm">Classificação máxima no Reclame Aqui</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-orange-200">
                  <div className="flex items-center mb-2">
                    <i className="ri-time-line text-orange-500 mr-2"></i>
                    <span className="font-bold text-gray-900">Resposta Rápida</span>
                  </div>
                  <p className="text-gray-600 text-sm">Atendimento em até 2 horas</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-orange-200">
                  <div className="flex items-center mb-2">
                    <i className="ri-thumb-up-fill text-orange-500 mr-2"></i>
                    <span className="font-bold text-gray-900">98% Satisfação</span>
                  </div>
                  <p className="text-gray-600 text-sm">Clientes recomendam nossos serviços</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-orange-200">
                  <div className="flex items-center mb-2">
                    <i className="ri-shield-check-fill text-orange-500 mr-2"></i>
                    <span className="font-bold text-gray-900">Transparência Total</span>
                  </div>
                  <p className="text-gray-600 text-sm">Processos claros e honestos</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 border-2 border-orange-200 shadow-lg">
                <img 
                  src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/16368f96e2e152e01840ff7fcd06910a.png"
                  alt="Reputação ÓTIMA no Reclame Aqui"
                  className="w-full max-w-sm mx-auto rounded-xl mb-6"
                />
                <div className="text-center">
                  <h4 className="text-2xl font-bold text-orange-600 mb-2">REPUTAÇÃO ÓTIMA</h4>
                  <p className="text-gray-700 font-semibold mb-4">Classificação máxima no Reclame Aqui</p>
                  <div className="flex justify-center space-x-1 mb-4">
                    {[1,2,3,4,5].map((star) => (
                      <i key={star} className="ri-star-fill text-orange-500 text-xl"></i>
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm">
                    Mais de <strong>10.000 avaliações positivas</strong> de clientes satisfeitos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resultados Excepcionais */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-trophy-line text-2xl text-yellow-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Resultados <span className="text-yellow-600">Excepcionais</span>
            </h3>
            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Mais de 10 milhões de seguidores entregues, 98% de satisfação dos clientes e reconhecimento 
              como empresa líder no segmento de crescimento digital.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center border border-yellow-200">
              <i className="ri-medal-line text-3xl text-yellow-600 mb-3"></i>
              <h4 className="font-bold text-gray-900 mb-2">Top 3 do Brasil no setor</h4>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-yellow-200">
              <i className="ri-star-fill text-3xl text-yellow-600 mb-3"></i>
              <h4 className="font-bold text-gray-900 mb-2">+10.000 avaliações 5 estrelas</h4>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-yellow-200">
              <i className="ri-award-fill text-3xl text-yellow-600 mb-3"></i>
              <h4 className="font-bold text-gray-900 mb-2">Premiada em 2023 e 2024</h4>
            </div>
          </div>
        </div>

        {/* Suporte 24/7 */}
        <div className="bg-gradient-to-r from-blue-600 to-sky-600 rounded-2xl p-8 md:p-12 mb-16 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">
                Suporte 24 Horas por Dia, 7 Dias por Semana
              </h3>
              <p className="text-blue-100 leading-relaxed mb-6 text-lg">
                Nossa equipe de especialistas está sempre disponível para atender você. Tire suas dúvidas, 
                acompanhe seus pedidos e receba suporte técnico profissional a qualquer hora do dia ou da noite. 
                <strong> Experiência de 8 anos a seu serviço</strong>.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <i className="ri-time-line text-blue-200 mr-3 text-xl"></i>
                  <div>
                    <h4 className="font-bold">Disponível 24/7</h4>
                    <p className="text-blue-200 text-sm">Atendimento ininterrupto</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <i className="ri-user-star-line text-blue-200 mr-3 text-xl"></i>
                  <div>
                    <h4 className="font-bold">Suporte Especializado</h4>
                    <p className="text-blue-200 text-sm">Equipe treinada e certificada</p>
                  </div>
                </div>
                <div className="flex items-center md:col-span-2">
                  <i className="ri-shield-check-line text-blue-200 mr-3 text-xl"></i>
                  <div>
                    <h4 className="font-bold">100% Garantido</h4>
                    <p className="text-blue-200 text-sm">Satisfação ou dinheiro de volta</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20customer%20support%20team%20working%2024%2F7%20in%20modern%20call%20center%2C%20diverse%20specialists%20with%20headsets%20helping%20customers%2C%20multiple%20monitors%20showing%20social%20media%20analytics%2C%20blue%20lighting%2C%20night%20and%20day%20shift%20workers%2C%20excellent%20customer%20service%20environment%2C%20professional%20business%20atmosphere&width=500&height=400&seq=support-24-7&orientation=landscape"
                alt="Suporte 24/7 SuperDigitalGram"
                className="rounded-xl shadow-lg w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Missão, Visão e <span className="text-blue-600">Valores</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center bg-white border-2 border-blue-100 rounded-2xl p-8 hover:border-blue-300 transition-colors">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className={`${value.icon} text-2xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-blue-600 mb-4">Nossa {value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Company Description */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Equipe de Especialistas, Segurança e Resultados Garantidos
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Nossa equipe é formada por profissionais altamente qualificados em marketing digital, 
                growth hacking e análise de dados. Utilizamos as mais avançadas tecnologias e estratégias 
                para garantir que seus resultados sejam não apenas rápidos, mas também duradouros e seguros.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Trabalhamos com métodos 100% seguros que respeitam os termos de uso de todas as plataformas, 
                garantindo que sua conta permaneça protegida enquanto cresce de forma orgânica e sustentável.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20digital%20marketing%20team%20working%20together%20in%20modern%20office%2C%20diverse%20group%20of%20specialists%20analyzing%20social%20media%20growth%20charts%20on%20multiple%20monitors%2C%20clean%20modern%20workspace%20with%20laptops%20tablets%20smartphones%2C%20blue%20and%20white%20color%20scheme%2C%20professional%20business%20environment%2C%20teamwork%20collaboration%2C%20digital%20analytics%20dashboard%20visible%20on%20screens&width=600&height=400&seq=team-work&orientation=landscape"
                alt="Equipe SuperDigitalGram"
                className="rounded-xl shadow-lg w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Certificações e <span className="text-blue-600">Compliance</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center border border-blue-200">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-award-line text-xl text-blue-600"></i>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{cert.name}</h4>
                <p className="text-gray-600 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-700">
              <i className="ri-shield-check-line text-blue-600 mr-2"></i>
              Empresa totalmente regularizada e comprometida com a segurança e privacidade dos dados dos clientes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
