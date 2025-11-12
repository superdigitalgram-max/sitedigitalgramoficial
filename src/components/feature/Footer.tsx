
export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Sobre Nós', id: 'sobre' },
    { name: 'Serviços', id: 'servicos' },
    { name: 'Pacotes', id: 'pacotes' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contato', id: 'contato' }
  ];

  const socialLinks = [
    { 
      name: 'Instagram', 
      icon: 'ri-instagram-fill', 
      url: 'https://instagram.com/superdigitalgram',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png'
    },
    { 
      name: 'TikTok', 
      icon: 'ri-tiktok-fill', 
      url: 'https://tiktok.com/@superdigitalgram',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png'
    },
    { 
      name: 'YouTube', 
      icon: 'ri-youtube-fill', 
      url: 'https://youtube.com/@superdigitalgram',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png'
    },
    { 
      name: 'WhatsApp', 
      icon: 'ri-whatsapp-fill', 
      url: 'https://wa.me/5511999999999' 
    },
    { 
      name: 'Facebook', 
      icon: 'ri-facebook-fill', 
      url: 'https://facebook.com/superdigitalgram',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png'
    }
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/71dc86a0dda0286c1e86b7f598d86d65.png"
                alt="SuperDigitalGram Logo"
                className="w-10 h-10"
              />
              <h3 className="text-2xl font-bold text-sky-500" style={{ fontFamily: '"Pacifico", serif' }}>
                SuperDigitalGram
              </h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Especialistas em crescimento de redes sociais há 8 anos. Transformamos perfis digitais 
              em verdadeiras máquinas de engajamento com segurança, qualidade e resultados garantidos.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center hoverbg-sky-200 transition-colors"
                  title={social.name}
                >
                  {(social.name === 'Instagram' || social.name === 'Facebook' || social.name === 'TikTok' || social.name === 'YouTube') && social.logo ? (
                    <img 
                      src={social.logo} 
                      alt={`${social.name} Logo`} 
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <i className={`${social.icon} text-sky-600`}></i>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sky-600 hover:text-sky-700 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center text-gray-600">
                <i className="ri-whatsapp-line text-green-500 mr-2"></i>
                <span>WhatsApp 24h</span>
              </div>
              <div className="flex items-center text-gray-600">
                <i className="ri-time-line text-sky-600 mr-2"></i>
                <span>Suporte: 07h às 22h</span>
              </div>
              <div className="flex items-center text-gray-600">
                <i className="ri-mail-line text-sky-600 mr-2"></i>
                <span>Resposta em 2h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 mt-8 pt-8">
          {/* Imagem de Segurança */}
          <div className="flex justify-center mb-8">
            <img 
              src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/2ff4d423c853c86c1a27f755df89727e.png"
              alt="Segurança e Confiabilidade SuperDigitalGram"
              className="w-64 h-auto rounded-lg shadow-lg"
            />
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm mb-4 md:mb-0">
              © 2025 SuperDigitalGram. Todos os direitos reservados. 8 anos de excelência em crescimento digital.
            </p>
            <a 
              href="https://readdy.ai/?origin=logo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sky-600 hover:text-sky-700 text-sm transition-colors"
            >
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
