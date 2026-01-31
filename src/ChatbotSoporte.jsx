import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Wifi, Phone } from 'lucide-react';

const ChatbotSoporte = () => {
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState('inicio');
  const [userInput, setUserInput] = useState('');
  const [showButtons, setShowButtons] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Mensaje de bienvenida
    addBotMessage("¡Hola! Soy tu asistente de soporte técnico. ¿En qué puedo ayudarte hoy?");
    setShowButtons(true);
  }, []);

  const addBotMessage = (text, delay = 500) => {
    setTimeout(() => {
      setMessages(prev => [...prev, {
        type: 'bot',
        text: text,
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      }]);
    }, delay);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, {
      type: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  const handleProblemSelection = (problem) => {
    addUserMessage(problem);
    setShowButtons(false);

    switch(problem) {
      case 'Internet lento':
        setCurrentStep('internet-lento');
        addBotMessage("Entiendo, vamos a solucionar tu problema de internet lento. Primero, vamos a verificar algunas cosas.", 800);
        addBotMessage("🔌 Paso 1: Por favor, desconecta el router de la corriente durante 30 segundos y vuelve a conectarlo.", 1500);
        addBotMessage("¿Ya reiniciaste el router?", 2200);
        break;
      
      case 'No hay conexión':
        setCurrentStep('sin-conexion');
        addBotMessage("Veo que no tienes conexión. Vamos a revisar esto paso a paso.", 800);
        addBotMessage("🔍 Paso 1: Verifica que el router esté encendido y que las luces indicadoras estén parpadeando.", 1500);
        addBotMessage("¿Las luces del router están encendidas?", 2200);
        break;
      
      case 'Otro problema':
        setCurrentStep('otro-problema');
        addBotMessage("Entiendo. Para ayudarte mejor, necesito que me cuentes más detalles.", 800);
        addBotMessage("Por favor, escribe tu problema y un agente de soporte humano te contactará pronto. 👨‍💻", 1500);
        setTimeout(() => setShowButtons(false), 2000);
        break;
    }
  };

  const handleResponse = (response) => {
    addUserMessage(response);
    setShowButtons(false);

    if (currentStep === 'internet-lento') {
      if (response === 'Sí') {
        addBotMessage("Perfecto. Ahora espera 2-3 minutos para que el router se reinicie completamente.", 800);
        addBotMessage("💻 Paso 2: Abre tu navegador y visita www.google.com para verificar la velocidad.", 1800);
        addBotMessage("¿Mejoró la velocidad de tu internet?", 2600);
        setCurrentStep('verificacion-internet');
      } else {
        addBotMessage("No hay problema. Por favor, reinicia el router ahora siguiendo estos pasos:", 800);
        addBotMessage("1. Desconecta el cable de corriente\n2. Espera 30 segundos\n3. Vuelve a conectar", 1500);
        addBotMessage("Avísame cuando lo hayas hecho. ¿Listo?", 2200);
      }
    } else if (currentStep === 'verificacion-internet') {
      if (response === 'Sí') {
        addBotMessage("¡Excelente! Me alegra que tu internet esté funcionando mejor ahora. 🎉", 800);
        addBotMessage("Si tienes algún otro problema, no dudes en contactarnos nuevamente.", 1500);
        setTimeout(() => {
          setCurrentStep('finalizado');
          setShowButtons(true);
        }, 2000);
      } else {
        addBotMessage("Entiendo. Parece que necesitamos una revisión más profunda.", 800);
        addBotMessage("📞 Voy a conectarte con un agente de soporte humano que podrá ayudarte mejor.", 1500);
        addBotMessage("Un técnico se pondrá en contacto contigo en las próximas 24 horas. ¿Puedes confirmar tu número de teléfono?", 2200);
        setCurrentStep('escalar-humano');
        setTimeout(() => setShowButtons(false), 2500);
      }
    } else if (currentStep === 'sin-conexion') {
      if (response === 'Sí') {
        addBotMessage("Bien, las luces están encendidas. Sigamos verificando.", 800);
        addBotMessage("📱 Paso 2: Intenta conectarte con otro dispositivo (celular, tablet, otra computadora).", 1500);
        addBotMessage("¿Puedes conectarte con otro dispositivo?", 2200);
        setCurrentStep('verificacion-dispositivo');
      } else {
        addBotMessage("Si las luces no están encendidas, puede ser un problema de energía.", 800);
        addBotMessage("🔌 Verifica que el cable de corriente esté bien conectado y que el enchufe funcione.", 1500);
        addBotMessage("📞 Si el router sigue sin encender, voy a conectarte con soporte técnico especializado.", 2200);
        setCurrentStep('escalar-humano');
        setTimeout(() => {
          addBotMessage("Un técnico se comunicará contigo pronto. ¿Necesitas algo más?", 3000);
          setShowButtons(true);
        }, 2500);
      }
    } else if (currentStep === 'verificacion-dispositivo') {
      if (response === 'Sí') {
        addBotMessage("Interesante. Si otros dispositivos se conectan, el problema está en tu dispositivo original.", 800);
        addBotMessage("💡 Solución: Elimina la red WiFi de tu dispositivo y vuelve a conectarte ingresando la contraseña nuevamente.", 1500);
        addBotMessage("¿Esto resolvió el problema?", 2200);
        setCurrentStep('solucion-final');
      } else {
        addBotMessage("Si ningún dispositivo puede conectarse, hay un problema con tu servicio de internet.", 800);
        addBotMessage("📞 Voy a escalar esto a soporte técnico para que revisen tu línea.", 1500);
        setCurrentStep('escalar-humano');
        setTimeout(() => {
          addBotMessage("Un técnico se pondrá en contacto contigo en las próximas horas. Gracias por tu paciencia.", 2200);
          setShowButtons(true);
        }, 2000);
      }
    } else if (currentStep === 'solucion-final') {
      if (response === 'Sí') {
        addBotMessage("¡Perfecto! Me alegra mucho haber podido ayudarte. 🎉", 800);
        addBotMessage("Si tienes algún otro problema en el futuro, estaré aquí para ayudarte.", 1500);
        setTimeout(() => {
          setCurrentStep('finalizado');
          setShowButtons(true);
        }, 2000);
      } else {
        addBotMessage("Entiendo que el problema persiste.", 800);
        addBotMessage("📞 Voy a conectarte con un técnico especializado que pueda revisar tu caso en detalle.", 1500);
        setCurrentStep('escalar-humano');
        setTimeout(() => {
          addBotMessage("Recibirás una llamada de nuestro equipo técnico pronto. ¿Hay algo más en lo que pueda ayudarte?", 2200);
          setShowButtons(true);
        }, 2000);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userInput.trim()) {
      addUserMessage(userInput);
      
      if (currentStep === 'escalar-humano' && userInput.match(/\d{9,}/)) {
        addBotMessage("Gracias. Hemos registrado tu número. Un agente se comunicará contigo pronto.", 1000);
        setCurrentStep('finalizado');
        setTimeout(() => setShowButtons(true), 1500);
      } else if (currentStep === 'otro-problema') {
        addBotMessage(`He registrado tu problema: "${userInput}". Un agente revisará esto y te contactará pronto.`, 1000);
        setCurrentStep('finalizado');
        setTimeout(() => setShowButtons(true), 1500);
      } else {
        addBotMessage("Gracias por tu mensaje. ¿Hay algo específico en lo que pueda ayudarte?", 1000);
        setTimeout(() => setShowButtons(true), 1500);
      }
      
      setUserInput('');
    }
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep('inicio');
    setShowButtons(false);
    setTimeout(() => {
      addBotMessage("¡Hola de nuevo! ¿En qué puedo ayudarte?", 300);
      setShowButtons(true);
    }, 500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-full">
              <Bot size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Soporte Técnico</h1>
              <p className="text-blue-100 text-sm">Estamos aquí para ayudarte 24/7</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 bg-gray-50 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                message.type === 'bot' ? 'bg-blue-600' : 'bg-gray-600'
              }`}>
                {message.type === 'bot' ? <Bot size={20} className="text-white" /> : <User size={20} className="text-white" />}
              </div>
              <div className={`flex flex-col ${message.type === 'user' ? 'items-end' : 'items-start'} max-w-xs`}>
                <div className={`px-4 py-3 rounded-2xl ${
                  message.type === 'bot' 
                    ? 'bg-white shadow-md text-gray-800' 
                    : 'bg-blue-600 text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
                <span className="text-xs text-gray-400 mt-1 px-2">{message.timestamp}</span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Action Buttons */}
        {showButtons && currentStep === 'inicio' && (
          <div className="p-6 bg-white border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-4 font-medium">Selecciona tu problema:</p>
            <div className="grid gap-3">
              <button
                onClick={() => handleProblemSelection('Internet lento')}
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-orange-50 to-orange-100 border-2 border-orange-200 rounded-xl hover:from-orange-100 hover:to-orange-200 transition-all duration-200 group"
              >
                <Wifi className="text-orange-600 group-hover:scale-110 transition-transform" size={24} />
                <span className="font-medium text-gray-800">Internet lento</span>
              </button>
              <button
                onClick={() => handleProblemSelection('No hay conexión')}
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200 rounded-xl hover:from-red-100 hover:to-red-200 transition-all duration-200 group"
              >
                <Wifi className="text-red-600 group-hover:scale-110 transition-transform" size={24} />
                <span className="font-medium text-gray-800">No hay conexión</span>
              </button>
              <button
                onClick={() => handleProblemSelection('Otro problema')}
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-200 group"
              >
                <Phone className="text-blue-600 group-hover:scale-110 transition-transform" size={24} />
                <span className="font-medium text-gray-800">Otro problema</span>
              </button>
            </div>
          </div>
        )}

        {/* Yes/No Buttons */}
        {showButtons && (currentStep === 'internet-lento' || currentStep === 'verificacion-internet' || 
          currentStep === 'sin-conexion' || currentStep === 'verificacion-dispositivo' || 
          currentStep === 'solucion-final') && (
          <div className="p-6 bg-white border-t border-gray-200">
            <div className="flex gap-3">
              <button
                onClick={() => handleResponse('Sí')}
                className="flex-1 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
              >
                ✓ Sí
              </button>
              <button
                onClick={() => handleResponse('No')}
                className="flex-1 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
              >
                ✗ No
              </button>
            </div>
          </div>
        )}

        {/* Reset Button */}
        {showButtons && currentStep === 'finalizado' && (
          <div className="p-6 bg-white border-t border-gray-200">
            <button
              onClick={resetChat}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
            >
              Iniciar nueva consulta
            </button>
          </div>
        )}

        {/* Text Input */}
        {!showButtons && currentStep !== 'inicio' && (
          <div className="p-6 bg-white border-t border-gray-200">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Escribe tu respuesta..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 flex items-center gap-2 font-medium shadow-lg hover:shadow-xl"
              >
                <Send size={18} />
                Enviar
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatbotSoporte;