
import { useState, useEffect } from 'react';

interface Notification {
  id: number;
  name: string;
  action: string;
  platform: string;
  time: string;
  type: 'purchase' | 'bonus' | 'urgency';
  bonus?: string;
  logo?: string;
  icon?: string;
  service?: string;
  location?: string;
}

export default function PurchaseNotification() {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const notifications = [
    {
      name: 'Carlos Silva',
      location: 'São Paulo, SP',
      service: '1.000 Seguidores Instagram',
      platform: 'Instagram',
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      type: 'instagram'
    },
    {
      name: 'Maria Santos',
      location: 'Rio de Janeiro, RJ',
      service: '500 Curtidas TikTok',
      platform: 'TikTok',
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      type: 'tiktok'
    },
    {
      name: 'João Oliveira',
      location: 'Belo Horizonte, MG',
      service: '2.000 Visualizações YouTube',
      platform: 'YouTube',
      icon: 'ri-youtube-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      type: 'youtube'
    },
    {
      name: 'Ana Costa',
      location: 'Brasília, DF',
      service: '750 Curtidas Facebook',
      platform: 'Facebook',
      icon: 'ri-facebook-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      type: 'facebook'
    },
    {
      name: 'Pedro Lima',
      location: 'Salvador, BA',
      service: '1.500 Seguidores Instagram',
      platform: 'Instagram',
      icon: 'ri-instagram-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      type: 'instagram'
    },
    {
      name: 'Lucia Ferreira',
      location: 'Fortaleza, CE',
      service: '300 Compartilhamentos TikTok',
      platform: 'TikTok',
      icon: 'ri-tiktok-fill',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      type: 'tiktok'
    }
  ];

  const platformIcons: { [key: string]: string } = {
    "Instagram": "https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png",
    "TikTok": "ri-tiktok-fill", 
    "YouTube": "ri-youtube-fill",
    "Facebook": "https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png"
  };

  const getIcon = (platform: string) => {
    switch (platform) {
      case 'Instagram':
        return (
          <img 
            src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png"
            alt="Instagram Logo"
            className="w-8 h-8 object-contain"
          />
        );
      case 'Facebook':
        return (
          <img 
            src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png"
            alt="Facebook Logo"
            className="w-8 h-8 object-contain"
          />
        );
    }
  };

  const platformColors: { [key: string]: string } = {
    "Instagram": "from-purple-500 to-pink-500",
    "TikTok": "from-black to-red-500",
    "YouTube": "from-red-500 to-red-600", 
    "Facebook": "from-blue-600 to-blue-700"
  };

  const getNotificationStyle = (type: string) => {
    switch (type) {
      case 'bonus':
        return {
          bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
          border: 'border-green-200',
          icon: 'ri-gift-line',
          pulse: 'animate-pulse'
        };
      case 'urgency':
        return {
          bg: 'bg-gradient-to-r from-red-500 to-orange-500',
          border: 'border-red-200',
          icon: 'ri-time-line',
          pulse: 'animate-bounce'
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-blue-500 to-sky-500',
          border: 'border-blue-200',
          icon: 'ri-shopping-cart-line',
          pulse: 'animate-pulse'
        };
    }
  };

  useEffect(() => {
    const showNotification = () => {
      const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
      setCurrentNotification(randomNotification);
      setIsVisible(true);

      // Hide after 5 seconds for bonus/urgency, 4 seconds for purchase
      const hideTime = randomNotification.type !== 'purchase' ? 6000 : 4000;
      setTimeout(() => {
        setIsVisible(false);
      }, hideTime);
    };

    // Show first notification after 3 seconds
    const initialTimer = setTimeout(showNotification, 3000);

    // Then show notifications every 8-15 seconds
    const interval = setInterval(() => {
      showNotification();
    }, Math.random() * 7000 + 8000); // Random between 8-15 seconds

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!currentNotification || !isVisible) return null;

  const notificationStyle = getNotificationStyle(currentNotification.type);

  return (
    <div className={`fixed bottom-6 left-6 z-50 transform transition-all duration-500 ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
    }`}>
      <div className={`bg-white rounded-2xl shadow-2xl border-2 ${notificationStyle.border} p-4 max-w-sm backdrop-blur-sm`}>
        <div className="flex items-center space-x-3">
          {/* Icon */}
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100">
            {currentNotification.logo ? (
              <img 
                src={currentNotification.logo} 
                alt={`${currentNotification.platform} Logo`} 
                className="w-5 h-5 object-contain"
              />
            ) : (
              <i className={`${currentNotification.icon} text-red-500 text-sm`}></i>
            )}
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {currentNotification.type === 'purchase' ? (
              <>
                <div className="flex items-center space-x-2 mb-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-green-600 uppercase tracking-wide">Compra Realizada</span>
                </div>
                
                <p className="text-sm text-gray-900 font-medium leading-tight">
                  <span className="font-semibold text-blue-600">{currentNotification.name}</span> {currentNotification.action} no {currentNotification.platform}
                </p>
                
                <p className="text-xs text-gray-500 mt-1">{currentNotification.time}</p>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2 mb-1">
                  <div className={`w-2 h-2 ${currentNotification.type === 'bonus' ? 'bg-green-400' : 'bg-red-400'} rounded-full animate-pulse`}></div>
                  <span className={`text-xs font-bold ${currentNotification.type === 'bonus' ? 'text-green-600' : 'text-red-600'} uppercase tracking-wide`}>
                    {currentNotification.bonus}
                  </span>
                </div>
                
                <p className="text-sm text-gray-900 font-semibold leading-tight">
                  {currentNotification.action}
                </p>
                
                {currentNotification.type === 'bonus' && (
                  <button 
                    onClick={() => document.getElementById('pacotes')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-xs text-blue-600 font-medium mt-1 hover:text-blue-800 transition-colors"
                  >
                    Aproveitar agora →
                  </button>
                )}
              </>
            )}
          </div>
          
          {/* Close Button */}
          <button 
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <i className="ri-close-line text-sm"></i>
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-3 w-full bg-gray-100 rounded-full h-1">
          <div 
            className={`${notificationStyle.bg} h-1 rounded-full ${notificationStyle.pulse}`}
            style={{ width: currentNotification.type === 'purchase' ? '70%' : '85%' }}
          ></div>
        </div>
      </div>
    </div>
  );
}
