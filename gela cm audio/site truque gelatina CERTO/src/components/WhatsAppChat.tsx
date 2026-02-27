import { useState, useEffect, useRef } from "react";
import { Info, Send, ChevronDown } from "lucide-react";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import ReplyButton from "./ReplyButton";

import planDetails from "@/assets/plan-details.png";
import testimony1 from "@/assets/testimony-1.png";
import testimony2 from "@/assets/testimony-2.png";
import testimony3 from "@/assets/testimony-3.png";
import audio1 from "@/assets/cartesia_audio_2026-02-27T02_22_47-03_00_1772170951902.wav";
import audio2 from "@/assets/cartesia_audio_2026-02-27T02_41_03-03_00_1772170968786.wav";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  time: string;
  isCtaButton?: boolean;
  ctaLink?: string;
  isImage?: boolean;
  isAudio?: boolean;
}

interface ChatStep {
  contactMessages: { text: string; delay: number; isCtaButton?: boolean; ctaLink?: string; isImage?: boolean; isAudio?: boolean }[];
  replyOptions: string[];
  showCta?: boolean;
}

const chatFlow: ChatStep[] = [
  {
    contactMessages: [
      {
        text: `Olá, tudo bem?

Meu nome é Leia Carla, tenho 42 anos e, principalmente depois que tive meus dois filhos, passei mais de 16 anos presa em um ciclo que talvez você conheça muito bem…`,
        delay: 2000,
      },
      {
        text: `Eu começava uma dieta cheia de esperança, até emagrecia um pouco… Mas bastava passar um tempo e todo o peso voltava. Às vezes voltava até mais do que antes.`,
        delay: 1000,
      },
    ],
    replyOptions: ["Sim, Conheço bem isso 😔", "Já tentei de tudo e nada funciona"],
  },
  {
    contactMessages: [
      {
        text: `Já tentei de tudo: dieta da moda, cortar tudo o que eu gostava, passar fome, academia… E sempre chegava à mesma conclusão dolorosa: "O problema deve ser comigo."`,
        delay: 2000,
      },
      {
        text: `Descobri o truque da gelatina que está fazendo sucesso nos Estados Unidos e, sinceramente, não imaginei que algo tão simples pudesse fazer emagrecer tanto. Todo mundo está usando e tendo resultados rápidos, sem passar por dietas malucas ou sofrimento.`,
        delay: 2000,
      },
      {
        text: `Vou te fazer 5 perguntinhas para calcular e te enviar a quantidade ideal dos ingredientes, de acordo com você.`,
        delay: 2000,
      },
    ],
    replyOptions: ["Pode me enviar, por favor. Estou precisando muito."],
  },
  {
    contactMessages: [
      {
        text: `Qual sua idade?`,
        delay: 1000,
      },
    ],
    replyOptions: ["18 a 25 anos", "26 a 35 anos", "36 a 45 anos", "46 anos ou mais"],
  },
  {
    contactMessages: [
      {
        text: `Qual seu peso atual?`,
        delay: 1000,
      },
    ],
    replyOptions: ["50 a 65kg", "66 a 80kg", "81 a 95kg", "Acima de 96kg"],
  },
  {
    contactMessages: [
      {
        text: `Quantos kg você quer perder?`,
        delay: 1000,
      },
    ],
    replyOptions: ["5 a 10kg", "11 a 20kg", "21 a 30kg", "Mais de 30kg"],
  },
  {
    contactMessages: [
      {
        text: `Você já teve filhos?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Sim", "Não"],
  },
  {
    contactMessages: [
      {
        text: `Você está na menopausa ou pós-menopausa?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Sim", "Não", "Não Sei"],
  },
  {
    contactMessages: [
      {
        text: `Com que frequência você faz exercícios?`,
        delay: 1000,
      },
    ],
    replyOptions: [
      "Nunca ou raramente",
      "1 a 2 vezes por semana",
      "3 a 4 vezes por semana",
      "5 vezes ou mais por semana",
    ],
  },
  {
    contactMessages: [
      {
        text: `Como você descreveria seu metabolismo?`,
        delay: 1000,
      },
    ],
    replyOptions: [
      "Rápido - Perco peso facilmente",
      "Normal - Nem lento nem rápido",
      "Lento - Tenho dificuldade de perder peso",
      "Não sei",
    ],
  },
  {
    contactMessages: [
      {
        text: `Onde você acumula mais gordura?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Barriga", "Coxas e Quadril", "Braços", "Em todas as áreas"],
  },
  {
    contactMessages: [
      {
        text: `Você sente fome emocional ou compulsão alimentar?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Sim, Frequentemente", "Às vezes", "Raramente", "Nunca"],
  },
  {
    contactMessages: [
      {
        text: `Você tem problemas de saúde relacionados ao seu peso?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Diabetes ou Pré-Diabetes", "Pressão Alta", "Colesterol Alto", "Nenhum Problema"],
  },
  {
    contactMessages: [
      {
        text: `Você já tentou perder peso antes?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Nunca tentei", "Sim, 1 ou 2 vezes", "Sim, 3 ou 5 vezes", "Sim, muitas vezes"],
  },
  {
    contactMessages: [
      {
        text: `Qual seu principal objetivo?`,
        delay: 1000,
      },
    ],
    replyOptions: [
      "Melhorar minha saúde",
      "Melhorar minha aparência",
      "Aumentar minha autoestima",
      "Todos acima",
    ],
  },
  {
    contactMessages: [
      {
        text: `Qual seu maior desafio ao tentar emagrecer?`,
        delay: 1000,
      },
    ],
    replyOptions: ["Falta de tempo", "Falta de motivação", "Ansiedade e compulsão", "Não vejo resultados"],
  },
  {
    contactMessages: [],
    replyOptions: ["Quero ver meu Resultado"],
  },
  {
    contactMessages: [
      {
        text: `Antes de enviar seu Resultado.
Vou te mostrar relatos reais, porque sei como é frustrante tentar e não ver resultado.`,
        delay: 1000,
      },
      {
        text: `Veja os comentários de mulheres que resgataram o amor-próprio em pouquíssimo tempo, com esse Truque.`,
        delay: 1000,
      },
      {
        text: testimony1,
        delay: 1000,
        isImage: true,
      },
      {
        text: testimony2,
        delay: 1000,
        isImage: true,
      },
      {
        text: testimony3,
        delay: 1000,
        isImage: true,
      },
    ],
    replyOptions: ["Também quero mudar meu Corpo, AutoEstima e melhorar minha Saúde!"],
  },
  {
    contactMessages: [
      {
        text: audio1,
        delay: 2000,
        isAudio: true,
      },
      {
        text: planDetails,
        delay: 2000,
        isImage: true,
      },
      {
        text: audio2,
        delay: 2000,
        isAudio: true,
      },
    ],
    replyOptions: ["Sim, Quero mudar MEU CORPO!"],
  },
  {
    contactMessages: [
      {
        text: `GARANTIR MINHA RECEITA`,
        delay: 1000,
        isCtaButton: true,
        ctaLink: "https://www.ggcheckout.com/checkout/v5/3ezCK5kB35JIMNAz2xcQ",
      },
    ],
    replyOptions: [],
    showCta: false,
  },
];

const WhatsAppChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showReplyOptions, setShowReplyOptions] = useState(false);
  const [pendingMessages, setPendingMessages] = useState<{ text: string; delay: number; isCtaButton?: boolean; ctaLink?: string; isImage?: boolean; isAudio?: boolean }[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (currentStep === 0 && messages.length === 0) {
      const initialMessages = chatFlow[0].contactMessages;
      setPendingMessages(initialMessages);
    }
  }, []);

  useEffect(() => {
    if (pendingMessages.length > 0) {
      setIsTyping(true);
      setShowReplyOptions(false);

      const currentMessage = pendingMessages[0];
      const typingDuration = Math.min(currentMessage.delay, 2000);

      const timer = setTimeout(() => {
        setIsTyping(false);
        const [nextMessage, ...remainingMessages] = pendingMessages;

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            text: nextMessage.text,
            isUser: false,
            time: getCurrentTime(),
            isCtaButton: nextMessage.isCtaButton,
            ctaLink: nextMessage.ctaLink,
            isImage: nextMessage.isImage,
            isAudio: nextMessage.isAudio,
          },
        ]);

        if (remainingMessages.length > 0) {
          setTimeout(() => {
            setPendingMessages(remainingMessages);
          }, remainingMessages[0].delay - typingDuration);
        } else {
          setPendingMessages([]);
          setShowReplyOptions(true);
        }
      }, typingDuration);

      return () => clearTimeout(timer);
    }
  }, [pendingMessages]);

  const handleReply = (replyText: string) => {
    setIsMenuOpen(false);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: replyText,
        isUser: true,
        time: getCurrentTime(),
      },
    ]);

    setShowReplyOptions(false);

    const nextStep = currentStep + 1;
    if (nextStep < chatFlow.length) {
      setCurrentStep(nextStep);
      const nextMessages = chatFlow[nextStep].contactMessages;
      if (nextMessages.length > 0) {
        setTimeout(() => {
          setPendingMessages(nextMessages);
        }, 500);
      } else {
        setTimeout(() => {
          setShowReplyOptions(true);
        }, 500);
      }
    }
  };

  const currentOptions = chatFlow[currentStep]?.replyOptions || [];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-background overflow-hidden">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto chat-pattern">
        <div className="flex justify-center py-4">
          <span className="bg-[#e1f5fe] text-[#0288d1] px-4 py-2 rounded-xl text-xs shadow-sm flex items-center gap-2 max-w-[90%] text-center border border-[#b3e5fc]">
            <Info className="w-4 h-4 flex-shrink-0" />
            <span>Esta é uma conta comercial e não recebe ligações</span>
          </span>
        </div>

        <div className="flex justify-center pb-3">
          <span className="bg-card/90 text-muted-foreground text-xs px-3 py-1 rounded-lg shadow-sm">
            Hoje
          </span>
        </div>

        <div className="pb-4">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              time={message.time}
              isCtaButton={message.isCtaButton}
              ctaLink={message.ctaLink}
              isImage={message.isImage}
              isAudio={message.isAudio}
            />
          ))}
          {isTyping && <TypingIndicator />}
        </div>
        <div ref={messagesEndRef} />
      </div>

      <div className="relative bg-[#f0f2f5] p-3">
        {isMenuOpen && currentOptions.length > 1 && (
          <div className="absolute bottom-full left-0 w-full p-3 pb-0 animate-in slide-in-from-bottom-2 duration-200">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              {currentOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleReply(option)}
                  className="w-full text-left px-5 py-4 text-sm text-gray-700 hover:bg-gray-50 active:bg-gray-100 border-b border-gray-50 last:border-0 transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {showReplyOptions && currentStep < chatFlow.length && currentOptions.length > 0 && (
          <div className="flex items-end gap-2 max-w-full">
            <div className="flex-1 bg-white rounded-[24px] min-h-[48px] flex flex-col justify-center shadow-sm overflow-hidden border border-gray-100">
              {currentOptions.length > 1 ? (
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="w-full px-5 py-3 text-left flex items-center justify-between gap-2"
                >
                  <span className="text-gray-400 text-sm truncate flex-1">Escolha uma opção...</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <div className="px-5 py-3 text-sm text-gray-700 break-words max-h-32 overflow-y-auto">
                  {currentOptions[0]}
                </div>
              )}
            </div>
            <button 
              onClick={() => handleReply(currentOptions[0])}
              disabled={isTyping || (currentOptions.length > 1 && !isMenuOpen)}
              className="bg-[#00a884] p-3 rounded-full text-white shadow-md active:scale-90 transition-all flex-shrink-0 mb-0.5"
            >
              <Send className="w-6 h-6 ml-0.5" />
            </button>
          </div>
        )}
      </div>

      {currentStep >= chatFlow.length - 1 && !isTyping && !showReplyOptions && messages.length > 0 && chatFlow[chatFlow.length - 1].showCta && (
        <div className="bg-card border-t border-border p-4">
          <a
            href="https://www.ggcheckout.com/checkout/v5/3ezCK5kB35JIMNAz2xcQ"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-whatsapp-header hover:bg-whatsapp-header/90 text-white font-bold py-4 px-6 rounded-xl text-center shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            GARANTIR MINHA RECEITA
          </a>
        </div>
      )}
    </div>
  );
};

export default WhatsAppChat;
