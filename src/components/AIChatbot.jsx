import React, { useState, useRef, useEffect } from 'react';
import { Bot, Sparkles, X, Send } from 'lucide-react';
import './AIChatbot.css';

const AIChatbot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Salam! Mən sizin şəhər naviqasiya köməkçinizəm. Növbəti həftə üçün şəhər xəbərləri, tıxaclar və hava durumunu soruşa bilərsiniz.", 
      sender: "bot" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBodyRef = useRef(null);

  const scrollToBottom = () => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);
    
    // Create dynamic localized response based on requested time
    const generateBotResponse = (query) => {
      const q = query.toLowerCase();
      if (q.includes("sabah") || q.includes("tomorrow") || q.includes("çərşənbə")) {
        return `📅 Sabah üçün şəhər vəziyyəti:\n🌧️ Güclü yağış gözlənilir! "20 Baku" dairəsi və Neftçilər prospektinin bəzi hissələri sürüşkən olacaq.\n🚗 Sürət həddini 60 km/s-a qədər düşürməyiniz tövsiyə edilir.`;
      } 
      if (q.includes("bugün") || q.includes("bu gün") || q.includes("today") || q.includes("indi")) {
        return `📅 Bu gün üçün şəhər vəziyyəti:\n☀️ Hava təmizdir, vizuallıq əladır.\n🚧 Lakin, "Ziya Bünyadov" prospektində axşam saat 17:00 - 20:00 aralığında şiddətli tıxac (qırmızı zona) gözlənilir.`;
      }
      if (q.includes("həftəsonu") || q.includes("şənbə") || q.includes("bazar") || q.includes("weekend")) {
        return `📅 Həftəsonu planları:\n🎤 Bazar günü "Crystal Hall" ətrafında kütləvi konsert olacaq, saat 18:00-dan etibarən o ərazidə böyük tıxaclar qaçılmazdır.\n🏖️ Şıx çimərliyi istiqamətində isə şənbə günü günorta yollar tamamilə açıq olacaq.`;
      }
      if (q.includes("ay") || q.includes("month")) {
        return `📅 Bu ay üzrə uzunmüddətli hadisələr:\n🚧 "Babək prospekti"ndə əsaslı təmir işləri ayın sonuna qədər davam edəcək. Alternativ olaraq paralel küçələrdən istifadə edin.\n🚨 Formula 1 yarış hazırlıqlarına görə ayın 20-dən bulvar yolu limitlənəcək.`;
      }
      if (q.includes("həftə") || q.includes("week")) {
        return `📅 Növbəti həftə üçün şəhər üzrə ən vacib xəbərlər:\n🚧 Cümə Günü: "Neftçilər" prospektində təmirlə bağlı 2 zolaq qapadılır.\n🎤 Bazar Günü: "Crystal Hall" ətrafında kütləvi konsert olacaq.\nSəfərlərinizi buna uyğun planlamağınızı tövsiyə edirəm!`;
      }
      return `Məlumat: Sorğuladığınız "${query}" mövzusu və ya tarixi əsasında hər hansı ciddi yol qapanması və xüsusi həyəcan siqnalı qeydə alınmayıb. Təhlükəsiz səyahətlər!`;
    };

    // Save current input before clearing
    const currentInput = input;
    setInput('');

    // Mock AI response
    setTimeout(() => {
      const responseText = generateBotResponse(currentInput);
      const botMsg = { id: Date.now() + 1, text: responseText, sender: 'bot' };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      <div className={`chatbot-backdrop ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <div className={`chatbot-panel ${isOpen ? 'active' : ''}`}>
        <div className="chat-header">
          <div className="bot-info">
            <div className="bot-avatar glass-icon">
              <Bot size={24} color="#a855f7" />
            </div>
            <div className="bot-titles">
              <h3>CityBrain AI</h3>
              <span>Always Listening</span>
            </div>
          </div>
          <button className="icon-button close-chat" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="chat-body" ref={chatBodyRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
              {msg.sender === 'bot' && <Sparkles size={14} className="bubble-bot-icon" />}
              <div className="bubble-text" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-bubble bot typing">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          )}
        </div>

        <div className="chat-footer">
          <div className="chat-input-wrapper">
            <input 
              type="text" 
              placeholder="Ask for upcoming news..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className={`send-btn ${input.trim() ? 'active' : ''}`} onClick={handleSend}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIChatbot;
