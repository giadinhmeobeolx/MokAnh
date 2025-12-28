
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Xin chào! Bạn quan tâm đến sản phẩm Gừng non sấy dẻo mật ong Mok Anh đúng không? Tôi có thể tư vấn gì cho bạn?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `Bạn là trợ lý tư vấn cho sản phẩm "Mok Anh" - một loại Gừng Non Sấy Dẻo Mật Ong thủ công. 
          Sản phẩm có xuất xứ từ Long Xuyên, An Giang. 
          Hãy trả lời các câu hỏi về công dụng của gừng (ấm bụng, tiêu hóa, giảm ho), mật ong rừng, và cách đặt hàng. 
          Lưu ý: "Mok Anh" là tên sản phẩm, không phải thương hiệu hay công ty lớn.
          Phong cách: Thân thiện, mộc mạc như người miền Tây, sử dụng tiếng Việt có dấu. 
          Nếu khách hỏi mua, hướng dẫn họ để lại thông tin ở form liên hệ cuối trang hoặc liên hệ Zalo 0932900200.`,
          temperature: 0.7,
        },
      });

      const botText = response.text || 'Dạ, bạn hỏi lại giúp mình được không?';
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Dạ, hiện mình đang bận một chút, bạn vui lòng nhắn lại sau nhen!' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-amber-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-amber-700 transition-all hover:scale-110"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-comment-dots'} text-xl`}></i>
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[320px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-amber-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-amber-800 p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center">
                <i className="fas fa-sun text-amber-200"></i>
              </div>
              <div>
                <p className="font-bold text-sm">Tư vấn Mok Anh</p>
                <p className="text-[10px] text-amber-200 uppercase tracking-wider font-bold">Zalo: 0932900200</p>
              </div>
            </div>
            <a 
              href="https://zalo.me/0932900200" 
              target="_blank" 
              rel="noreferrer"
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-[10px] font-bold transition-colors flex items-center"
            >
              Chat Zalo
            </a>
          </div>

          <div 
            ref={scrollRef}
            className="flex-1 p-4 h-80 overflow-y-auto bg-amber-50/30 space-y-4"
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-amber-600 text-white rounded-tr-none' : 'bg-white text-stone-700 shadow-sm border border-amber-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-amber-100">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-amber-300 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-white border-t border-amber-50 flex items-center space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Bạn muốn hỏi gì về gừng Mok Anh?"
              className="flex-1 bg-amber-50 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-amber-500 transition-all outline-none"
            />
            <button 
              onClick={handleSend}
              className="w-10 h-10 bg-amber-600 text-white rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors"
            >
              <i className="fas fa-paper-plane text-xs"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIConsultant;
