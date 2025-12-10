import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Phone, Mail } from 'lucide-react';

const SupportChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hello! Welcome to Aether Technologies. How can we assist you today?",
            sender: 'support',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);

    const handleSendMessage = () => {
        if (!message.trim()) return;

        const newMessage = {
            id: messages.length + 1,
            text: message,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMessage]);
        setMessage('');

        // Simulate support response
        setTimeout(() => {
            const supportResponse = {
                id: messages.length + 2,
                text: "Thank you for your message. A support specialist will respond shortly.",
                sender: 'support',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, supportResponse]);
        }, 1000);
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 p-4 bg-aether-cyan text-black rounded-full shadow-lg hover:bg-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle support chat"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-4 left-4 md:left-auto md:right-6 z-50 md:w-96 h-[500px] max-h-[70vh] bg-aether-black border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-aether-purple to-aether-cyan p-4 text-black">
                            <h3 className="font-orbitron font-bold text-lg">Neural Support</h3>
                            <p className="text-sm opacity-80">We're here to help 24/7</p>
                        </div>

                        {/* Contact Info */}
                        <div className="bg-white/5 p-3 border-b border-white/10">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 text-xs text-gray-400">
                                <a href="tel:+1-800-AETHER" className="flex items-center gap-1 hover:text-aether-cyan transition-colors">
                                    <Phone className="w-3 h-3" />
                                    <span>+1-800-AETHER</span>
                                </a>
                                <a href="mailto:support@aether.tech" className="flex items-center gap-1 hover:text-aether-cyan transition-colors">
                                    <Mail className="w-3 h-3" />
                                    <span className="truncate">support@aether.tech</span>
                                </a>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-lg p-3 ${msg.sender === 'user'
                                            ? 'bg-aether-cyan text-black'
                                            : 'bg-white/10 text-white'
                                            }`}
                                    >
                                        <p className="text-sm">{msg.text}</p>
                                        <p className="text-xs opacity-60 mt-1">{msg.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-white/10 bg-white/5">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    className="p-2 bg-aether-cyan text-black rounded-lg hover:bg-white transition-colors"
                                    aria-label="Send message"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default SupportChat;
