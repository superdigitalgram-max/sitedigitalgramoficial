
import { useState } from 'react';
import Button from '../../../components/base/Button';

const networks = [
  {
    id: 'instagram',
    name: 'Instagram',
    logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
    gradient: 'from-pink-500 to-purple-600'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
    gradient: 'from-blue-600 to-blue-700'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
    gradient: 'from-black to-red-600'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
    gradient: 'from-red-600 to-red-700'
  },
  {
    id: 'x',
    name: 'X',
    icon: 'ri-twitter-x-fill',
    gradient: 'from-black to-gray-800'
  },
  {
    id: 'kwai',
    name: 'Kwai',
    logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/a48a96e0421bbbe593d799dd9e35c24c.png',
    gradient: 'from-orange-500 to-yellow-500'
  }
];

const serviceTypes = {
  instagram: [
    {
      id: 'seguidores',
      name: 'Seguidores',
      icon: 'ri-user-add-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      packages: [
        {
          amount: '500',
          price: 'R$ 19,90',
          originalPrice: 'R$ 29,90',
          popular: false,
          features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 34,90',
          originalPrice: 'R$ 49,90',
          popular: true,
          features: [
            'Entrega em 24h',
            'Seguidores reais',
            'Garantia 30 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '2.500',
          price: 'R$ 79,90',
          originalPrice: 'R$ 119,90',
          popular: false,
          features: [
            'Entrega em 48h',
            'Seguidores reais',
            'Garantia 60 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '5.000',
          price: 'R$ 149,90',
          originalPrice: 'R$ 229,90',
          popular: false,
          features: [
            'Entrega em 72h',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium',
            'Relatório detalhado'
          ]
        },
        {
          amount: '10.000',
          price: 'R$ 279,90',
          originalPrice: 'R$ 399,90',
          popular: false,
          features: [
            'Entrega em 5 dias',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium',
            'Relatório detalhado'
          ]
        },
        {
          amount: '25.000',
          price: 'R$ 649,90',
          originalPrice: 'R$ 899,90',
          popular: false,
          features: [
            'Entrega em 7 dias',
            'Seguidores reais',
            'Garantia 120 dias',
            'Suporte premium',
            'Relatório detalhado',
            'Consultoria gratuita'
          ]
        },
        {
          amount: '50.000',
          price: 'R$ 1.199,90',
          originalPrice: 'R$ 1.699,90',
          popular: false,
          features: [
            'Entrega em 10 dias',
            'Seguidores reais',
            'Garantia 120 dias',
            'Suporte premium',
            'Relatório detalhado',
            'Consultoria gratuita'
          ]
        }
      ]
    },
    {
      id: 'curtidas',
      name: 'Curtidas',
      icon: 'ri-heart-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 9,90',
          originalPrice: 'R$ 14,90',
          popular: false,
          features: ['Entrega em 1h', 'Curtidas reais', 'Garantia 15 dias']
        },
        {
          amount: '500',
          price: 'R$ 24,90',
          originalPrice: 'R$ 34,90',
          popular: true,
          features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 44,90',
          originalPrice: 'R$ 64,90',
          popular: false,
          features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 99,90',
          originalPrice: 'R$ 149,90',
          popular: false,
          features: ['Entrega em 8h', 'Curtidas reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'visualizacoes',
      name: 'Visualizações',
      icon: 'ri-eye-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      packages: [
        {
          amount: '1.000',
          price: 'R$ 12,90',
          originalPrice: 'R$ 19,90',
          popular: false,
          features: ['Entrega em 30min', 'Views reais', 'Garantia 15 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 39,90',
          originalPrice: 'R$ 59,90',
          popular: true,
          features: ['Entrega em 1h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '10.000',
          price: 'R$ 69,90',
          originalPrice: 'R$ 99,90',
          popular: false,
          features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '25.000',
          price: 'R$ 149,90',
          originalPrice: 'R$ 219,90',
          popular: false,
          features: ['Entrega em 4h', 'Views reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'comentarios',
      name: 'Comentários',
      icon: 'ri-chat-3-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      packages: [
        {
          amount: '25',
          price: 'R$ 19,90',
          originalPrice: 'R$ 29,90',
          popular: false,
          features: ['Entrega em 2h', 'Comentários reais', 'Garantia 15 dias']
        },
        {
          amount: '50',
          price: 'R$ 34,90',
          originalPrice: 'R$ 49,90',
          popular: true,
          features: ['Entrega em 4h', 'Comentários reais', 'Garantia 30 dias']
        },
        {
          amount: '100',
          price: 'R$ 64,90',
          originalPrice: 'R$ 94,90',
          popular: false,
          features: ['Entrega em 6h', 'Comentários reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 149,90',
          originalPrice: 'R$ 219,90',
          popular: false,
          features: ['Entrega em 12h', 'Comentários reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'stories',
      name: 'Stories',
      icon: 'ri-play-circle-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      packages: [
        {
          amount: '500',
          price: 'R$ 14,90',
          originalPrice: 'R$ 22,90',
          popular: false,
          features: ['Entrega em 1h', 'Views reais', 'Garantia 15 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 24,90',
          originalPrice: 'R$ 37,90',
          popular: true,
          features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 54,90',
          originalPrice: 'R$ 82,90',
          popular: false,
          features: ['Entrega em 4h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 99,90',
          originalPrice: 'R$ 149,90',
          popular: false,
          features: ['Entrega em 6h', 'Views reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'saves',
      name: 'Saves',
      icon: 'ri-bookmark-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 17,90',
          originalPrice: 'R$ 26,90',
          popular: false,
          features: ['Entrega em 2h', 'Saves reais', 'Garantia 15 dias']
        },
        {
          amount: '250',
          price: 'R$ 39,90',
          originalPrice: 'R$ 59,90',
          popular: true,
          features: ['Entrega em 4h', 'Saves reais', 'Garantia 30 dias']
        },
        {
          amount: '500',
          price: 'R$ 74,90',
          originalPrice: 'R$ 112,90',
          popular: false,
          features: ['Entrega em 6h', 'Saves reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 139,90',
          originalPrice: 'R$ 209,90',
          popular: false,
          features: ['Entrega em 12h', 'Saves reais', 'Garantia 45 dias']
        }
      ]
    }
  ],
  facebook: [
    {
      id: 'seguidores',
      name: 'Seguidores',
      icon: 'ri-user-add-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      packages: [
        {
          amount: '500',
          price: 'R$ 22,90',
          originalPrice: 'R$ 34,90',
          popular: false,
          features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 39,90',
          originalPrice: 'R$ 59,90',
          popular: true,
          features: [
            'Entrega em 24h',
            'Seguidores reais',
            'Garantia 30 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '2.500',
          price: 'R$ 89,90',
          originalPrice: 'R$ 134,90',
          popular: false,
          features: [
            'Entrega em 48h',
            'Seguidores reais',
            'Garantia 60 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '5.000',
          price: 'R$ 169,90',
          originalPrice: 'R$ 254,90',
          popular: false,
          features: [
            'Entrega em 72h',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium',
            'Relatório detalhado'
          ]
        },
        {
          amount: '10.000',
          price: 'R$ 319,90',
          originalPrice: 'R$ 479,90',
          popular: false,
          features: [
            'Entrega em 5 dias',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium',
            'Relatório detalhado'
          ]
        }
      ]
    },
    {
      id: 'curtidas',
      name: 'Curtidas',
      icon: 'ri-heart-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 12,90',
          originalPrice: 'R$ 19,90',
          popular: false,
          features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 15 dias']
        },
        {
          amount: '500',
          price: 'R$ 29,90',
          originalPrice: 'R$ 44,90',
          popular: true,
          features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 54,90',
          originalPrice: 'R$ 82,90',
          popular: false,
          features: ['Entrega em 6h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 124,90',
          originalPrice: 'R$ 187,90',
          popular: false,
          features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'visualizacoes',
      name: 'Visualizações',
      icon: 'ri-eye-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      packages: [
        {
          amount: '1.000',
          price: 'R$ 15,90',
          originalPrice: 'R$ 23,90',
          popular: false,
          features: ['Entrega em 1h', 'Views reais', 'Garantia 15 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 49,90',
          originalPrice: 'R$ 74,90',
          popular: true,
          features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '10.000',
          price: 'R$ 89,90',
          originalPrice: 'R$ 134,90',
          popular: false,
          features: ['Entrega em 4h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '25.000',
          price: 'R$ 199,90',
          originalPrice: 'R$ 299,90',
          popular: false,
          features: ['Entrega em 8h', 'Views reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'compartilhamentos',
      name: 'Compartilhamentos',
      icon: 'ri-share-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png',
      packages: [
        {
          amount: '50',
          price: 'R$ 24,90',
          originalPrice: 'R$ 37,90',
          popular: false,
          features: ['Entrega em 4h', 'Shares reais', 'Garantia 15 dias']
        },
        {
          amount: '100',
          price: 'R$ 44,90',
          originalPrice: 'R$ 67,90',
          popular: true,
          features: ['Entrega em 6h', 'Shares reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 99,90',
          originalPrice: 'R$ 149,90',
          popular: false,
          features: ['Entrega em 12h', 'Shares reais', 'Garantia 30 dias']
        },
        {
          amount: '500',
          price: 'R$ 189,90',
          originalPrice: 'R$ 284,90',
          popular: false,
          features: ['Entrega em 24h', 'Shares reais', 'Garantia 45 dias']
        }
      ]
    }
  ],
  tiktok: [
    {
      id: 'seguidores',
      name: 'Seguidores',
      icon: 'ri-user-add-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      packages: [
        {
          amount: '500',
          price: 'R$ 24,90',
          originalPrice: 'R$ 37,90',
          popular: false,
          features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 42,90',
          originalPrice: 'R$ 64,90',
          popular: true,
          features: [
            'Entrega em 24h',
            'Seguidores reais',
            'Garantia 30 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '2.500',
          price: 'R$ 94,90',
          originalPrice: 'R$ 142,90',
          popular: false,
          features: [
            'Entrega em 48h',
            'Seguidores reais',
            'Garantia 60 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '5.000',
          price: 'R$ 179,90',
          originalPrice: 'R$ 269,90',
          popular: false,
          features: [
            'Entrega em 72h',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '10.000',
          price: 'R$ 339,90',
          originalPrice: 'R$ 509,90',
          popular: false,
          features: [
            'Entrega em 5 dias',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium'
          ]
        }
      ]
    },
    {
      id: 'curtidas',
      name: 'Curtidas',
      icon: 'ri-heart-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 11,90',
          originalPrice: 'R$ 17,90',
          popular: false,
          features: ['Entrega em 1h', 'Curtidas reais', 'Garantia 15 dias']
        },
        {
          amount: '500',
          price: 'R$ 27,90',
          originalPrice: 'R$ 41,90',
          popular: true,
          features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 49,90',
          originalPrice: 'R$ 74,90',
          popular: false,
          features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 114,90',
          originalPrice: 'R$ 172,90',
          popular: false,
          features: ['Entrega em 8h', 'Curtidas reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'visualizacoes',
      name: 'Visualizações',
      icon: 'ri-eye-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      packages: [
        {
          amount: '1.000',
          price: 'R$ 14,90',
          originalPrice: 'R$ 22,90',
          popular: false,
          features: ['Entrega em 30min', 'Views reais', 'Garantia 15 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 44,90',
          originalPrice: 'R$ 67,90',
          popular: true,
          features: ['Entrega em 1h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '10.000',
          price: 'R$ 79,90',
          originalPrice: 'R$ 119,90',
          popular: false,
          features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '25.000',
          price: 'R$ 174,90',
          originalPrice: 'R$ 262,90',
          popular: false,
          features: ['Entrega em 4h', 'Views reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'comentarios',
      name: 'Comentários',
      icon: 'ri-chat-3-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      packages: [
        {
          amount: '25',
          price: 'R$ 22,90',
          originalPrice: 'R$ 34,90',
          popular: false,
          features: ['Entrega em 2h', 'Comentários reais', 'Garantia 15 dias']
        },
        {
          amount: '50',
          price: 'R$ 39,90',
          originalPrice: 'R$ 59,90',
          popular: true,
          features: ['Entrega em 4h', 'Comentários reais', 'Garantia 30 dias']
        },
        {
          amount: '100',
          price: 'R$ 74,90',
          originalPrice: 'R$ 112,90',
          popular: false,
          features: ['Entrega em 6h', 'Comentários reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 169,90',
          originalPrice: 'R$ 254,90',
          popular: false,
          features: ['Entrega em 12h', 'Comentários reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'compartilhamentos',
      name: 'Compartilhamentos',
      icon: 'ri-share-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png',
      packages: [
        {
          amount: '50',
          price: 'R$ 27,90',
          originalPrice: 'R$ 41,90',
          popular: false,
          features: ['Entrega em 4h', 'Shares reais', 'Garantia 15 dias']
        },
        {
          amount: '100',
          price: 'R$ 49,90',
          originalPrice: 'R$ 74,90',
          popular: true,
          features: ['Entrega em 6h', 'Shares reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 114,90',
          originalPrice: 'R$ 172,90',
          popular: false,
          features: ['Entrega em 12h', 'Shares reais', 'Garantia 30 dias']
        },
        {
          amount: '500',
          price: 'R$ 219,90',
          originalPrice: 'R$ 329,90',
          popular: false,
          features: ['Entrega em 24h', 'Shares reais', 'Garantia 45 dias']
        }
      ]
    }
  ],
  youtube: [
    {
      id: 'inscritos',
      name: 'Inscritos',
      icon: 'ri-user-add-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 29,90',
          originalPrice: 'R$ 44,90',
          popular: false,
          features: ['Entrega em 48h', 'Inscritos reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 64,90',
          originalPrice: 'R$ 97,90',
          popular: true,
          features: [
            'Entrega em 72h',
            'Inscritos reais',
            'Garantia 30 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '500',
          price: 'R$ 119,90',
          originalPrice: 'R$ 179,90',
          popular: false,
          features: [
            'Entrega em 5 dias',
            'Inscritos reais',
            'Garantia 60 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '1.000',
          price: 'R$ 219,90',
          originalPrice: 'R$ 329,90',
          popular: false,
          features: [
            'Entrega em 7 dias',
            'Inscritos reais',
            'Garantia 90 dias',
            'Suporte premium',
            'Relatório detalhado'
          ]
        },
        {
          amount: '2.500',
          price: 'R$ 499,90',
          originalPrice: 'R$ 749,90',
          popular: false,
          features: [
            'Entrega em 10 dias',
            'Inscritos reais',
            'Garantia 120 dias',
            'Suporte premium',
            'Relatório detalhado'
          ]
        }
      ]
    },
    {
      id: 'curtidas',
      name: 'Curtidas',
      icon: 'ri-heart-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 17,90',
          originalPrice: 'R$ 26,90',
          popular: false,
          features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 15 dias']
        },
        {
          amount: '500',
          price: 'R$ 49,90',
          originalPrice: 'R$ 74,90',
          popular: true,
          features: ['Entrega em 8h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 89,90',
          originalPrice: 'R$ 134,90',
          popular: false,
          features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 199,90',
          originalPrice: 'R$ 299,90',
          popular: false,
          features: ['Entrega em 24h', 'Curtidas reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'visualizacoes',
      name: 'Visualizações',
      icon: 'ri-eye-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      packages: [
        {
          amount: '1.000',
          price: 'R$ 19,90',
          originalPrice: 'R$ 29,90',
          popular: false,
          features: ['Entrega em 2h', 'Views reais', 'Garantia 15 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 69,90',
          originalPrice: 'R$ 104,90',
          popular: true,
          features: ['Entrega em 4h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '10.000',
          price: 'R$ 124,90',
          originalPrice: 'R$ 187,90',
          popular: false,
          features: ['Entrega em 8h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '25.000',
          price: 'R$ 279,90',
          originalPrice: 'R$ 419,90',
          popular: false,
          features: ['Entrega em 12h', 'Views reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'comentarios',
      name: 'Comentários',
      icon: 'ri-chat-3-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png',
      packages: [
        {
          amount: '25',
          price: 'R$ 34,90',
          originalPrice: 'R$ 52,90',
          popular: false,
          features: ['Entrega em 6h', 'Comentários reais', 'Garantia 15 dias']
        },
        {
          amount: '50',
          price: 'R$ 64,90',
          originalPrice: 'R$ 97,90',
          popular: true,
          features: ['Entrega em 12h', 'Comentários reais', 'Garantia 30 dias']
        },
        {
          amount: '100',
          price: 'R$ 119,90',
          originalPrice: 'R$ 179,90',
          popular: false,
          features: ['Entrega em 24h', 'Comentários reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 279,90',
          originalPrice: 'R$ 419,90',
          popular: false,
          features: ['Entrega em 48h', 'Comentários reais', 'Garantia 45 dias']
        }
      ]
    }
  ],
  x: [
    {
      id: 'seguidores',
      name: 'Seguidores',
      icon: 'ri-user-add-line',
      packages: [
        {
          amount: '500',
          price: 'R$ 27,90',
          originalPrice: 'R$ 41,90',
          popular: false,
          features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 49,90',
          originalPrice: 'R$ 74,90',
          popular: true,
          features: [
            'Entrega em 48h',
            'Seguidores reais',
            'Garantia 30 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '2.500',
          price: 'R$ 114,90',
          originalPrice: 'R$ 172,90',
          popular: false,
          features: [
            'Entrega em 72h',
            'Seguidores reais',
            'Garantia 60 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '5.000',
          price: 'R$ 219,90',
          originalPrice: 'R$ 329,90',
          popular: false,
          features: [
            'Entrega em 5 dias',
            'Seguidores reais',
            'Garantia 90 dias',
            'Suporte premium'
          ]
        },
        {
          amount: '10.000',
          price: 'R$ 419,90',
          originalPrice: 'R$ 629,90',
          popular: false,
          features: [
            'Entrega em 7 dias',
            'Seguidores reais',
            'Garantia 120 dias',
            'Suporte premium'
          ]
        }
      ]
    },
    {
      id: 'curtidas',
      name: 'Curtidas',
      icon: 'ri-heart-line',
      packages: [
        {
          amount: '100',
          price: 'R$ 14,90',
          originalPrice: 'R$ 22,90',
          popular: false,
          features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 15 dias']
        },
        {
          amount: '500',
          price: 'R$ 34,90',
          originalPrice: 'R$ 52,90',
          popular: true,
          features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 64,90',
          originalPrice: 'R$ 97,90',
          popular: false,
          features: ['Entrega em 6h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 149,90',
          originalPrice: 'R$ 224,90',
          popular: false,
          features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'retweets',
      name: 'Retweets',
      icon: 'ri-repeat-line',
      packages: [
        {
          amount: '50',
          price: 'R$ 29,90',
          originalPrice: 'R$ 44,90',
          popular: false,
          features: ['Entrega em 4h', 'Retweets reais', 'Garantia 15 dias']
        },
        {
          amount: '100',
          price: 'R$ 54,90',
          originalPrice: 'R$ 82,90',
          popular: true,
          features: ['Entrega em 6h', 'Retweets reais', 'Garantia 30 dias']
        },
        {
          amount: '250',
          price: 'R$ 124,90',
          originalPrice: 'R$ 187,90',
          popular: false,
          features: ['Entrega em 12h', 'Retweets reais', 'Garantia 30 dias']
        },
        {
          amount: '500',
          price: 'R$ 239,90',
          originalPrice: 'R$ 359,90',
          popular: false,
          features: ['Entrega em 24h', 'Retweets reais', 'Garantia 45 dias']
        }
      ]
    }
  ],
  kwai: [
    {
      id: 'seguidores',
      name: 'Seguidores',
      icon: 'ri-user-add-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/a48a96e0421bbbe593d799dd9e35c24c.png',
      packages: [
        {
          amount: '500',
          price: 'R$ 26,90',
          originalPrice: 'R$ 40,90',
          popular: false,
          features: ['Entrega em 24h', 'Seguidores reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 47,90',
          originalPrice: 'R$ 71,90',
          popular: true,
          features: ['Entrega em 48h', 'Seguidores reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 109,90',
          originalPrice: 'R$ 164,90',
          popular: false,
          features: ['Entrega em 72h', 'Seguidores reais', 'Garantia 60 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 199,90',
          originalPrice: 'R$ 299,90',
          popular: false,
          features: ['Entrega em 5 dias', 'Seguidores reais', 'Garantia 90 dias']
        },
        {
          amount: '10.000',
          price: 'R$ 369,90',
          originalPrice: 'R$ 554,90',
          popular: false,
          features: ['Entrega em 7 dias', 'Seguidores reais', 'Garantia 120 dias']
        }
      ]
    },
    {
      id: 'curtidas',
      name: 'Curtidas',
      icon: 'ri-heart-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/a48a96e0421bbbe593d799dd9e35c24c.png',
      packages: [
        {
          amount: '100',
          price: 'R$ 14,90',
          originalPrice: 'R$ 22,90',
          popular: false,
          features: ['Entrega em 2h', 'Curtidas reais', 'Garantia 15 dias']
        },
        {
          amount: '500',
          price: 'R$ 37,90',
          originalPrice: 'R$ 56,90',
          popular: true,
          features: ['Entrega em 4h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '1.000',
          price: 'R$ 67,90',
          originalPrice: 'R$ 101,90',
          popular: false,
          features: ['Entrega em 6h', 'Curtidas reais', 'Garantia 30 dias']
        },
        {
          amount: '2.500',
          price: 'R$ 149,90',
          originalPrice: 'R$ 224,90',
          popular: false,
          features: ['Entrega em 12h', 'Curtidas reais', 'Garantia 45 dias']
        }
      ]
    },
    {
      id: 'visualizacoes',
      name: 'Visualizações',
      icon: 'ri-eye-line',
      logo: 'https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/a48a96e0421bbbe593d799dd9e35c24c.png',
      packages: [
        {
          amount: '1.000',
          price: 'R$ 17,90',
          originalPrice: 'R$ 26,90',
          popular: false,
          features: ['Entrega em 1h', 'Views reais', 'Garantia 15 dias']
        },
        {
          amount: '5.000',
          price: 'R$ 54,90',
          originalPrice: 'R$ 82,90',
          popular: true,
          features: ['Entrega em 2h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '10.000',
          price: 'R$ 97,90',
          originalPrice: 'R$ 146,90',
          popular: false,
          features: ['Entrega em 4h', 'Views reais', 'Garantia 30 dias']
        },
        {
          amount: '25.000',
          price: 'R$ 209,90',
          originalPrice: 'R$ 314,90',
          popular: false,
          features: ['Entrega em 8h', 'Views reais', 'Garantia 45 dias']
        }
      ]
    }
  ]
};

export default function PackagesSection() {
  const [activeTab, setActiveTab] = useState('seguidores');
  const [activeMainTab, setActiveMainTab] = useState('instagram');
  const [activeFacebookTab, setActiveFacebookTab] = useState('seguidores');
  const [activeTikTokTab, setActiveTikTokTab] = useState('seguidores');
  const [activeYouTubeTab, setActiveYouTubeTab] = useState('inscritos');
  const [activeTwitterTab, setActiveTwitterTab] = useState('seguidores');
  const [activeKwaiTab, setActiveKwaiTab] = useState('seguidores');

  // Helper to get current service data
  const getCurrentService = () => {
    const platformMap = {
      instagram: 'instagram',
      facebook: 'facebook',
      tiktok: 'tiktok',
      youtube: 'youtube',
      x: 'x',
      kwai: 'kwai'
    };
    const platformKey = platformMap[activeMainTab];
    const services = serviceTypes[platformKey] || [];
    const service = services.find((s) => s.id === activeTab);
    return service || { packages: [] };
  };

  const currentService = getCurrentService();

  return (
    <section id="pacotes" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* ===== Instagram Section ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serviços Completos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
              Instagram
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Todos os serviços para impulsionar seu Instagram com qualidade e segurança
          </p>
          <p className="text-lg font-semibold text-purple-600">
            "Escolha entre seguidores, curtidas, visualizações, comentários, stories e saves!"
          </p>
        </div>

        {/* Instagram Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {['seguidores', 'curtidas', 'visualizacoes', 'comentarios', 'stories', 'saves'].map(
                (type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setActiveMainTab('instagram');
                      setActiveTab(type);
                    }}
                    className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap flex items-center ${
                      activeTab === type
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                        : 'text-gray-600 hover:text-purple-600'
                    }`}
                  >
                    <div className="w-12 h-12 flex items-center justify-center mr-2">
                      <img
                        src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png"
                        alt="Instagram Logo"
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <i
                      className={`ri-${
                        type === 'seguidores'
                          ? 'user-add-line'
                          : type === 'curtidas'
                          ? 'heart-line'
                          : type === 'visualizacoes'
                          ? 'eye-line'
                          : type === 'comentarios'
                          ? 'chat-3-line'
                          : type === 'stories'
                          ? 'play-circle-line'
                          : 'bookmark-line'
                      } mr-2`}
                    ></i>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Instagram Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {currentService.packages.map((pkg) => (
            <div
              key={pkg.amount}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                pkg.popular ? 'border-purple-400 transform scale-105' : 'border-gray-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-2 font-bold text-sm">
                  POPULAR
                </div>
              )}

              <div className={`p-6 ${pkg.popular ? 'pt-12' : ''}`}>
                {/* Header */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <img
                      src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1942e4928ca69d9b556ebf0c12a3e7b1.png"
                      alt="Instagram Logo"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{currentService.name}</h4>
                    <p className="text-gray-600">Pacotes disponíveis</p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-purple-600 mb-1">{pkg.amount}</div>
                  <div className="text-gray-600"> {currentService.name}</div>
                </div>

                {/* Price */}
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                  <div className="text-gray-500 line-through text-sm">{pkg.originalPrice}</div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <i className="ri-check-line text-green-500 mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                >
                  Comprar Agora
                </Button>

                {/* Security Badges */}
                <div className="flex justify-center space-x-4 mt-4 text-xs text-gray-500">
                  <div className="flex items-center">
                    <i className="ri-shield-check-line mr-1"></i>Seguro
                  </div>
                  <div className="flex items-center">
                    <i className="ri-time-line mr-1"></i>Rápido
                  </div>
                  <div className="flex items-center">
                    <i className="ri-customer-service-line mr-1"></i>Suporte
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== Facebook Section ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serviços Completos <span className="text-blue-600">Facebook</span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Todos os serviços para impulsionar seu Facebook com qualidade e segurança
          </p>
          <p className="text-lg font-semibold text-blue-600">
            "Seguidores, curtidas, visualizações e compartilhamentos reais!"
          </p>
        </div>

        {/* Facebook Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {['seguidores', 'curtidas', 'visualizacoes', 'compartilhamentos'].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveMainTab('facebook');
                    setActiveFacebookTab(type);
                  }}
                  className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap flex items-center ${
                    activeFacebookTab === type
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center mr-2">
                    <img
                      src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png"
                      alt="Facebook Logo"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <i
                    className={`ri-${
                      type === 'seguidores'
                        ? 'user-add-line'
                        : type === 'curtidas'
                        ? 'heart-line'
                        : type === 'visualizacoes'
                        ? 'eye-line'
                        : 'share-line'
                    } mr-2`}
                  ></i>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Facebook Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {(serviceTypes.facebook || [])
            .find((s) => s.id === activeFacebookTab)
            ?.packages.map((pkg) => (
              <div
                key={pkg.amount}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  pkg.popular ? 'border-blue-400 transform scale-105' : 'border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-2 font-bold text-sm">
                    POPULAR
                  </div>
                )}

                <div className={`p-6 ${pkg.popular ? 'pt-12' : ''}`}>
                  {/* Header */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                      <img
                        src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e9bd28f0f7138e1454935cbbe5760d18.png"
                        alt="Facebook Logo"
                        className="w-16 h-16 object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        {(serviceTypes.facebook || [])
                          .find((s) => s.id === activeFacebookTab)
                          ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'Facebook'}
                      </h4>
                      <p className="text-gray-600">Pacotes disponíveis</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{pkg.amount}</div>
                    <div className="text-gray-600 text-sm">
                      {(serviceTypes.facebook || [])
                        .find((s) => s.id === activeFacebookTab)
                        ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'Facebook'}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                    <div className="text-gray-500 line-through text-sm">{pkg.originalPrice}</div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <i className="ri-check-line text-green-500 mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                  >
                    Comprar Agora
                  </Button>

                  {/* Security Badges */}
                  <div className="flex justify-center space-x-4 mt-4 text-xs text-gray-500">
                    <div className="flex items-center">
                      <i className="ri-shield-check-line mr-1"></i>Seguro
                    </div>
                    <div className="flex items-center">
                      <i className="ri-time-line mr-1"></i>Rápido
                    </div>
                    <div className="flex items-center">
                      <i className="ri-customer-service-line mr-1"></i>Suporte
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* ===== TikTok Section ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serviços Completos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-red-600">
              TikTok
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Todos os serviços para viralizar no TikTok com qualidade e segurança
          </p>
          <p className="text-lg font-semibold text-red-600">
            "Seguidores, curtidas, visualizações, comentários e compartilhamentos!"
          </p>
        </div>

        {/* TikTok Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {['seguidores', 'curtidas', 'visualizacoes', 'comentarios', 'compartilhamentos'].map(
                (type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setActiveMainTab('tiktok');
                      setActiveTikTokTab(type);
                    }}
                    className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap flex items-center ${
                      activeTikTokTab === type
                        ? 'bg-gradient-to-r from-gray-900 to-red-600 text-white shadow-lg'
                        : 'text-gray-600 hover:text-red-600'
                    }`}
                  >
                    <div className="w-12 h-12 flex items-center justify-center mr-2">
                      <img
                        src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png"
                        alt="TikTok Logo"
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <i
                      className={`ri-${
                        type === 'seguidores'
                          ? 'user-add-line'
                          : type === 'curtidas'
                          ? 'heart-line'
                          : type === 'visualizacoes'
                          ? 'eye-line'
                          : type === 'comentarios'
                          ? 'chat-3-line'
                          : 'share-line'
                      } mr-2`}
                    ></i>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* TikTok Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {(serviceTypes.tiktok || [])
            .find((s) => s.id === activeTikTokTab)
            ?.packages.map((pkg) => (
              <div
                key={pkg.amount}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  pkg.popular ? 'border-red-400 transform scale-105' : 'border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gray-900 to-red-600 text-white text-center py-2 font-bold text-sm">
                    POPULAR
                  </div>
                )}

                <div className={`p-6 ${pkg.popular ? 'pt-12' : ''}`}>
                  {/* Header */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-gray-900 to-red-600 flex items-center justify-center">
                      <img
                        src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/423e7c2fd7d1d05359ab3661c74570ae.png"
                        alt="TikTok Logo"
                        className="w-16 h-16 object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        {(serviceTypes.tiktok || [])
                          .find((s) => s.id === activeTikTokTab)
                          ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'TikTok'}
                      </h4>
                      <p className="text-gray-600">Pacotes disponíveis</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-red-600 mb-1">{pkg.amount}</div>
                    <div className="text-gray-600 text-sm">
                      {(serviceTypes.tiktok || [])
                        .find((s) => s.id === activeTikTokTab)
                        ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'TikTok'}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                    <div className="text-gray-500 line-through text-sm">{pkg.originalPrice}</div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <i className="ri-check-line text-green-500 mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-gradient-to-r from-gray-900 to-red-600 hover:from-gray-800 hover:to-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                  >
                    Comprar Agora
                  </Button>

                  {/* Security Badges */}
                  <div className="flex justify-center space-x-4 mt-4 text-xs text-gray-500">
                    <div className="flex items-center">
                      <i className="ri-shield-check-line mr-1"></i>Seguro
                    </div>
                    <div className="flex items-center">
                      <i className="ri-time-line mr-1"></i>Rápido
                    </div>
                    <div className="flex items-center">
                      <i className="ri-customer-service-line mr-1"></i>Suporte
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* ===== YouTube Section ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serviços Completos <span className="text-red-600">YouTube</span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Todos os serviços para crescer no YouTube com qualidade e segurança
          </p>
          <p className="text-lg font-semibold text-red-600">
            "Inscritos, curtidas, visualizações e comentários reais!"
          </p>
        </div>

        {/* YouTube Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {['inscritos', 'curtidas', 'visualizacoes', 'comentarios'].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveMainTab('youtube');
                    setActiveYouTubeTab(type);
                  }}
                  className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap flex items-center ${
                    activeYouTubeTab === type
                      ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg'
                      : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center mr-2">
                    <img
                      src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png"
                      alt="YouTube Logo"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <i
                    className={`ri-${
                      type === 'inscritos'
                        ? 'user-add-line'
                        : type === 'curtidas'
                        ? 'heart-line'
                        : type === 'visualizacoes'
                        ? 'eye-line'
                        : 'chat-3-line'
                    } mr-2`}
                  ></i>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* YouTube Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {(serviceTypes.youtube || [])
            .find((s) => s.id === activeYouTubeTab)
            ?.packages.map((pkg) => (
              <div
                key={pkg.amount}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  pkg.popular ? 'border-red-400 transform scale-105' : 'border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-600 to-red-700 text-white text-center py-2 font-bold text-sm">
                    POPULAR
                  </div>
                )}

                <div className={`p-6 ${pkg.popular ? 'pt-12' : ''}`}>
                  {/* Header */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center">
                      <img
                        src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/d51361594437d76bf94703caa76581bc.png"
                        alt="YouTube Logo"
                        className="w-16 h-16 object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        {(serviceTypes.youtube || [])
                          .find((s) => s.id === activeYouTubeTab)
                          ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'YouTube'}
                      </h4>
                      <p className="text-gray-600">Pacotes disponíveis</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-red-600 mb-1">{pkg.amount}</div>
                    <div className="text-gray-600 text-sm">
                      {(serviceTypes.youtube || [])
                        .find((s) => s.id === activeYouTubeTab)
                        ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'YouTube'}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                    <div className="text-gray-500 line-through text-sm">{pkg.originalPrice}</div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <i className="ri-check-line text-green-500 mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                  >
                    Comprar Agora
                  </Button>

                  {/* Security Badges */}
                  <div className="flex justify-center space-x-4 mt-4 text-xs text-gray-500">
                    <div className="flex items-center">
                      <i className="ri-shield-check-line mr-1"></i>Seguro
                    </div>
                    <div className="flex items-center">
                      <i className="ri-time-line mr-1"></i>Rápido
                    </div>
                    <div className="flex items-center">
                      <i className="ri-customer-service-line mr-1"></i>Suporte
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* ===== X (Twitter) Section ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serviços Completos <span className="text-gray-900">X (Twitter)</span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Todos os serviços para crescer no X com qualidade e segurança
          </p>
          <p className="text-lg font-semibold text-gray-900">
            "Seguidores, curtidas e retweets estratégicos!"
          </p>
        </div>

        {/* X (Twitter) Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {['seguidores', 'curtidas', 'retweets'].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveMainTab('x');
                    setActiveTwitterTab(type);
                  }}
                  className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap flex items-center ${
                    activeTwitterTab === type
                      ? 'bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center mr-2">
                    <i className="ri-twitter-x-fill text-2xl"></i>
                  </div>
                  <i
                    className={`ri-${
                      type === 'seguidores'
                        ? 'user-add-line'
                        : type === 'curtidas'
                        ? 'heart-line'
                        : 'repeat-line'
                    } mr-2`}
                  ></i>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* X Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {(serviceTypes.x || [])
            .find((s) => s.id === activeTwitterTab)
            ?.packages.map((pkg) => (
              <div
                key={pkg.amount}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  pkg.popular ? 'border-gray-400 transform scale-105' : 'border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-gray-800 to-gray-900 text-white text-center py-2 font-bold text-sm">
                    POPULAR
                  </div>
                )}

                <div className={`p-6 ${pkg.popular ? 'pt-12' : ''}`}>
                  {/* Header */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-gray-800 to-gray-900 flex items-center justify-center">
                      <i className="ri-twitter-x-fill text-white text-3xl"></i>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        {(serviceTypes.x || [])
                          .find((s) => s.id === activeTwitterTab)
                          ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'X'}
                      </h4>
                      <p className="text-gray-600">Pacotes disponíveis</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-gray-900 mb-1">{pkg.amount}</div>
                    <div className="text-gray-600 text-sm">
                      {(serviceTypes.x || [])
                        .find((s) => s.id === activeTwitterTab)
                        ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'X'}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                    <div className="text-gray-500 line-through text-sm">{pkg.originalPrice}</div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <i className="ri-check-line text-green-500 mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                  >
                    Comprar Agora
                  </Button>

                  {/* Security Badges */}
                  <div className="flex justify-center space-x-4 mt-4 text-xs text-gray-500">
                    <div className="flex items-center">
                      <i className="ri-shield-check-line mr-1"></i>Seguro
                    </div>
                    <div className="flex items-center">
                      <i className="ri-time-line mr-1"></i>Rápido
                    </div>
                    <div className="flex items-center">
                      <i className="ri-customer-service-line mr-1"></i>Suporte
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* ===== Kwai Section ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Serviços Completos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
              Kwai
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Todos os serviços para crescer no Kwai com qualidade e segurança
          </p>
          <p className="text-lg font-semibold text-orange-600">
            "Seguidores, curtidas e visualizações para viralizar!"
          </p>
        </div>

        {/* Kwai Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {/* Kwai Tab */}
              <button
                onClick={() => setActiveTab('kwai')}
                className={`flex items-center justify-center w-64 h-64 rounded-2xl transition-all duration-300 ${
                  activeTab === 'kwai'
                    ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-2xl scale-105'
                    : 'bg-white text-gray-600 hover:bg-orange-50 border-2 border-gray-200 hover:border-orange-300'
                }`}
              >
                <img 
                  src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1e9aeecf69277baa46cceaab11d1aeb9.png"
                  alt="Kwai Logo"
                  className="w-56 h-56 object-contain"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Kwai Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {(serviceTypes.kwai || [])
            .find((s) => s.id === activeKwaiTab)
            ?.packages.map((pkg) => (
              <div
                key={pkg.amount}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  pkg.popular ? 'border-orange-400 transform scale-105' : 'border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-center py-2 font-bold text-sm">
                    POPULAR
                  </div>
                )}

                <div className={`p-6 ${pkg.popular ? 'pt-12' : ''}`}>
                  {/* Header */}
                  <div className="w-64 h-64 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6">
                    <img 
                      src="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/1e9aeecf69277baa46cceaab11d1aeb9.png"
                      alt="Kwai Logo"
                      className="w-56 h-56 object-contain"
                    />
                  </div>

                  {/* Quantity */}
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-orange-600 mb-1">{pkg.amount}</div>
                    <div className="text-gray-600 text-sm">
                      {(serviceTypes.kwai || [])
                        .find((s) => s.id === activeKwaiTab)
                        ?.name?.replace(/^\w/, (c) => c.toUpperCase()) || 'Kwai'}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                    <div className="text-gray-500 line-through text-sm">{pkg.originalPrice}</div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <i className="ri-check-line text-green-500 mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                  >
                    Comprar Agora
                  </Button>

                  {/* Security Badges */}
                  <div className="flex justify-center space-x-4 mt-4 text-xs text-gray-500">
                    <div className="flex items-center">
                      <i className="ri-shield-check-line mr-1"></i>Seguro
                    </div>
                    <div className="flex items-center">
                      <i className="ri-time-line mr-1"></i>Rápido
                    </div>
                    <div className="flex items-center">
                      <i className="ri-customer-service-line mr-1"></i>Suporte
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Final CTA Section */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Pronto para Dominar as Redes Sociais?
          </h3>
          <p className="text-xl text-gray-600 mb-6">
            Escolha qualquer rede social e comece a crescer hoje mesmo com nossos pacotes
            especiais
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md">
              <i className="ri-shield-check-line text-green-500 mr-2"></i>
              <span className="text-sm font-semibold text-gray-700">100% Seguro</span>
            </div>
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md">
              <i className="ri-time-line text-blue-500 mr-2"></i>
              <span className="text-sm font-semibold text-gray-700">Entrega Rápida</span>
            </div>
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-md">
              <i className="ri-customer-service-line text-purple-500 mr-2"></i>
              <span className="text-sm font-semibold text-gray-700">Suporte 24/7</span>
            </div>
          </div>
          <Button
            variant="primary"
            size="lg"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
          >
            <i className="ri-rocket-line mr-2"></i>Começar Agora
          </Button>
        </div>
      </div>
    </section>
  );
}
