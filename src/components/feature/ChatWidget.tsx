
import { useState } from 'react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Olá! 👋 Sou especialista em crescimento digital. Como posso ajudar você hoje?",
      sender: "bot",
      time: "agora"
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickReplies = [
    "Quero mais seguidores no Instagram",
    "Preciso de curtidas para meus posts",
    "Como funciona a entrega?",
    "Quais são os preços?",
    "É seguro e confiável?"
  ];

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: message,
      sender: "user" as const,
      time: "agora"
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "";
      
      if (message.toLowerCase().includes("seguidores")) {
        botResponse = "Perfeito! Temos pacotes de seguidores reais para Instagram, TikTok e outras redes. Nossos seguidores são 100% brasileiros e engajados. Quer ver nossos pacotes? 📈";
      } else if (message.toLowerCase().includes("curtidas")) {
        botResponse = "Ótima escolha! Curtidas aumentam o alcance dos seus posts. Temos pacotes a partir de R$ 12,90 com entrega em até 24h. Posso mostrar as opções? ❤️";
      } else if (message.toLowerCase().includes("entrega")) {
        botResponse = "Nossa entrega é super rápida! ⚡ Seguidores: até 24h | Curtidas: até 6h | Visualizações: até 2h. Tudo com garantia total!";
      } else if (message.toLowerCase().includes("preços") || message.toLowerCase().includes("preço")) {
        botResponse = "Temos preços incríveis! 💰 Teste: R$ 12,90 | 1k seguidores: R$ 78,90 | 5k: R$ 234,90. Todos com desconto especial hoje!";
      } else if (message.toLowerCase().includes("seguro") || message.toLowerCase().includes("confiável")) {
        botResponse = "Totalmente seguro! 🛡️ +50.000 clientes satisfeitos, 5 anos no mercado, métodos 100% seguros que não violam termos das redes sociais.";
      } else {
        botResponse = "Entendi! Nossa equipe especializada pode criar uma solução personalizada para você. Que tal conversarmos pelo WhatsApp para um atendimento mais detalhado? 🚀";
      }

      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: "bot" as const,
        time: "agora"
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputMessage('');
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-blue-500 to-sky-500 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen ? 'rotate-45' : 'hover:shadow-blue-500/25'
        }`}
      >
        <i className={`${isOpen ? 'ri-close-line' : 'ri-message-3-line'} text-white text-2xl`}></i>
        
        {/* Notification dot */}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">1</span>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-sky-500 p-4 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-customer-service-2-line text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold">Especialista Digital</h3>
                <p className="text-xs opacity-90">Online agora • Resposta imediata</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${
                    message.sender === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-500 text-center">Escolha uma opção:</p>
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="w-full text-left p-2 text-xs bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors border border-gray-200 hover:border-blue-300"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => handleSendMessage(inputMessage)}
                className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <i className="ri-send-plane-line text-sm"></i>
              </button>
            </div>
            
            <div className="flex justify-center mt-2">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:text-blue-800 flex items-center space-x-1"
              >
                <i className="ri-whatsapp-line"></i>
                <span>Continuar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
