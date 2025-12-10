import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Send, Inbox, MessageCircle, Clock, CheckCheck, Mic, MicOff, Phone, Video, Play, Pause } from 'lucide-react';

interface Message {
    id: number;
    from: string;
    subject: string;
    preview: string;
    content: string;
    timestamp: string;
    read: boolean;
    type: 'support' | 'order' | 'promo';
    conversation: ConversationMessage[];
}

interface ConversationMessage {
    id: number;
    sender: 'customer' | 'support';
    message: string;
    timestamp: string;
    type: 'text' | 'voice';
    voiceDuration?: number;
}

const Messages = () => {
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [replyText, setReplyText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [isVoiceCall, setIsVoiceCall] = useState(false);
    const [isVideoCall, setIsVideoCall] = useState(false);
    const [playingVoiceId, setPlayingVoiceId] = useState<number | null>(null);
    const [voicePlaybackTime, setVoicePlaybackTime] = useState(0);
    const conversationEndRef = useRef<HTMLDivElement>(null);
    const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const playbackIntervalRef = useRef<NodeJS.Timeout | null>(null);

    // Mock messages data with conversation history
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            from: 'Aether Support Team',
            subject: 'Welcome to Aether Technologies',
            preview: 'Thank you for joining our community...',
            content: 'Welcome to Aether Technologies! We\'re excited to have you as part of our futuristic community.',
            timestamp: '2 hours ago',
            read: false,
            type: 'support',
            conversation: [
                {
                    id: 1,
                    sender: 'support',
                    message: 'Welcome to Aether Technologies! We\'re excited to have you as part of our futuristic community. If you have any questions about our products or services, feel free to reach out to us anytime.',
                    timestamp: '2 hours ago',
                    type: 'text'
                }
            ]
        },
        {
            id: 2,
            from: 'Order Confirmation',
            subject: 'Your Order #AE-2024-001 has been confirmed',
            preview: 'Your order has been successfully placed...',
            content: 'Your order #AE-2024-001 has been confirmed and is being processed.',
            timestamp: '1 day ago',
            read: true,
            type: 'order',
            conversation: [
                {
                    id: 1,
                    sender: 'support',
                    message: 'Your order #AE-2024-001 has been confirmed and is being processed. You will receive a shipping notification once your items are on their way.',
                    timestamp: '1 day ago',
                    type: 'text'
                },
                {
                    id: 2,
                    sender: 'customer',
                    message: 'When will it be shipped?',
                    timestamp: '1 day ago',
                    type: 'text'
                },
                {
                    id: 3,
                    sender: 'support',
                    message: 'Your order will be shipped within 24-48 hours. You\'ll receive a tracking number via email.',
                    timestamp: '23 hours ago',
                    type: 'text'
                }
            ]
        },
        {
            id: 3,
            from: 'Promotions',
            subject: '🎉 Exclusive 20% OFF - Limited Time!',
            preview: 'Use code AETHER20 for 20% discount...',
            content: 'Special offer just for you! Get 20% OFF on all products using promo code AETHER20.',
            timestamp: '2 days ago',
            read: true,
            type: 'promo',
            conversation: [
                {
                    id: 1,
                    sender: 'support',
                    message: 'Special offer just for you! Get 20% OFF on all products using promo code AETHER20. This offer is valid for the next 48 hours. Don\'t miss out!',
                    timestamp: '2 days ago',
                    type: 'text'
                }
            ]
        },
        {
            id: 4,
            from: 'Customer Support',
            subject: 'Re: Product Inquiry - Quantum Phone',
            preview: 'Thank you for your inquiry about...',
            content: 'Thank you for your inquiry about the Quantum Phone Prime.',
            timestamp: '3 days ago',
            read: true,
            type: 'support',
            conversation: [
                {
                    id: 1,
                    sender: 'customer',
                    message: 'Can you tell me more about the Quantum Phone Prime?',
                    timestamp: '3 days ago',
                    type: 'text'
                },
                {
                    id: 2,
                    sender: 'support',
                    message: 'Thank you for your inquiry! The Quantum Phone Prime features neural-link capabilities, 8K holographic display, and infinite battery technology. Would you like to schedule a demo?',
                    timestamp: '3 days ago',
                    type: 'text'
                },
                {
                    id: 3,
                    sender: 'customer',
                    message: 'Voice message',
                    timestamp: '3 days ago',
                    type: 'voice',
                    voiceDuration: 15
                }
            ]
        }
    ]);

    // Scroll to bottom when conversation changes
    useEffect(() => {
        conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [selectedMessage?.conversation]);

    // Recording timer
    useEffect(() => {
        if (isRecording) {
            recordingIntervalRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);
        } else {
            if (recordingIntervalRef.current) {
                clearInterval(recordingIntervalRef.current);
            }
            setRecordingTime(0);
        }
        return () => {
            if (recordingIntervalRef.current) {
                clearInterval(recordingIntervalRef.current);
            }
        };
    }, [isRecording]);

    const handleSendReply = () => {
        if (replyText.trim() && selectedMessage) {
            const newMessage: ConversationMessage = {
                id: selectedMessage.conversation.length + 1,
                sender: 'customer',
                message: replyText,
                timestamp: 'Just now',
                type: 'text'
            };

            // Update the selected message's conversation
            const updatedMessages = messages.map(msg => {
                if (msg.id === selectedMessage.id) {
                    return {
                        ...msg,
                        conversation: [...msg.conversation, newMessage]
                    };
                }
                return msg;
            });

            setMessages(updatedMessages);

            // Update selected message to show new conversation
            const updatedSelectedMessage = updatedMessages.find(m => m.id === selectedMessage.id);
            if (updatedSelectedMessage) {
                setSelectedMessage(updatedSelectedMessage);
            }

            setReplyText('');

            // Simulate support response after 2 seconds
            setTimeout(() => {
                const supportReply: ConversationMessage = {
                    id: selectedMessage.conversation.length + 2,
                    sender: 'support',
                    message: 'Thank you for your message! Our team will get back to you shortly with more information.',
                    timestamp: 'Just now',
                    type: 'text'
                };

                const messagesWithReply = messages.map(msg => {
                    if (msg.id === selectedMessage.id) {
                        return {
                            ...msg,
                            conversation: [...msg.conversation, newMessage, supportReply]
                        };
                    }
                    return msg;
                });

                setMessages(messagesWithReply);
                const updated = messagesWithReply.find(m => m.id === selectedMessage.id);
                if (updated) {
                    setSelectedMessage(updated);
                }
            }, 2000);
        }
    };

    const handleStartRecording = () => {
        setIsRecording(true);
    };

    const handleStopRecording = () => {
        setIsRecording(false);

        if (selectedMessage && recordingTime > 0) {
            const voiceMessage: ConversationMessage = {
                id: selectedMessage.conversation.length + 1,
                sender: 'customer',
                message: 'Voice message',
                timestamp: 'Just now',
                type: 'voice',
                voiceDuration: recordingTime
            };

            const updatedMessages = messages.map(msg => {
                if (msg.id === selectedMessage.id) {
                    return {
                        ...msg,
                        conversation: [...msg.conversation, voiceMessage]
                    };
                }
                return msg;
            });

            setMessages(updatedMessages);
            const updated = updatedMessages.find(m => m.id === selectedMessage.id);
            if (updated) {
                setSelectedMessage(updated);
            }
        }
    };

    const handleVoiceCall = () => {
        setIsVoiceCall(true);
        setTimeout(() => setIsVoiceCall(false), 5000); // Auto end after 5 seconds for demo
    };

    const handleVideoCall = () => {
        setIsVideoCall(true);
        setTimeout(() => setIsVideoCall(false), 5000); // Auto end after 5 seconds for demo
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handlePlayVoice = (voiceId: number, duration: number) => {
        if (playingVoiceId === voiceId) {
            // Pause
            setPlayingVoiceId(null);
            if (playbackIntervalRef.current) {
                clearInterval(playbackIntervalRef.current);
            }
        } else {
            // Play
            setPlayingVoiceId(voiceId);
            setVoicePlaybackTime(0);

            playbackIntervalRef.current = setInterval(() => {
                setVoicePlaybackTime(prev => {
                    if (prev >= duration) {
                        setPlayingVoiceId(null);
                        if (playbackIntervalRef.current) {
                            clearInterval(playbackIntervalRef.current);
                        }
                        return 0;
                    }
                    return prev + 1;
                });
            }, 1000);
        }
    };

    // Cleanup playback interval
    useEffect(() => {
        return () => {
            if (playbackIntervalRef.current) {
                clearInterval(playbackIntervalRef.current);
            }
        };
    }, []);

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'support': return 'text-aether-cyan';
            case 'order': return 'text-green-400';
            case 'promo': return 'text-aether-purple';
            default: return 'text-gray-400';
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'support': return MessageCircle;
            case 'order': return CheckCheck;
            case 'promo': return Inbox;
            default: return MessageCircle;
        }
    };

    return (
        <div className="pt-24 pb-20 min-h-screen container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-2">
                    MESSAGE <span className="text-aether-cyan">INBOX</span>
                </h1>
                <p className="text-gray-400">Stay connected with Aether Technologies</p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Messages List */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-1 bg-aether-glass border border-aether-glassBorder rounded-2xl p-6 max-h-[600px] overflow-y-auto"
                >
                    <h2 className="text-xl font-orbitron font-bold mb-4 flex items-center gap-2">
                        <Inbox className="w-5 h-5 text-aether-cyan" />
                        All Messages ({messages.length})
                    </h2>

                    <div className="space-y-3">
                        {messages.map((message) => {
                            const Icon = getTypeIcon(message.type);
                            return (
                                <motion.div
                                    key={message.id}
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    onClick={() => setSelectedMessage(message)}
                                    className={`p-4 rounded-lg cursor-pointer transition-all border ${selectedMessage?.id === message.id
                                        ? 'bg-aether-cyan/10 border-aether-cyan'
                                        : 'bg-white/5 border-white/10 hover:border-aether-cyan/50'
                                        } ${!message.read ? 'border-l-4 border-l-aether-cyan' : ''}`}
                                >
                                    <div className="flex items-start gap-3">
                                        <Icon className={`w-5 h-5 mt-1 ${getTypeColor(message.type)}`} />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h3 className={`font-bold text-sm truncate ${!message.read ? 'text-white' : 'text-gray-300'}`}>
                                                    {message.from}
                                                </h3>
                                                {!message.read && (
                                                    <span className="w-2 h-2 bg-aether-cyan rounded-full" />
                                                )}
                                            </div>
                                            <p className={`text-xs mb-1 truncate ${!message.read ? 'text-white' : 'text-gray-400'}`}>
                                                {message.subject}
                                            </p>
                                            <p className="text-xs text-gray-500 truncate">{message.preview}</p>
                                            <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                                                <Clock className="w-3 h-3" />
                                                {message.timestamp}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Message Detail */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 bg-aether-glass border border-aether-glassBorder rounded-2xl p-6 flex flex-col"
                >
                    {selectedMessage ? (
                        <div className="flex flex-col h-[600px]">
                            {/* Message Header */}
                            <div className="border-b border-white/10 pb-4 mb-4">
                                <div className="flex items-start justify-between mb-2">
                                    <h2 className="text-2xl font-orbitron font-bold">{selectedMessage.subject}</h2>
                                    <div className="flex gap-2">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={handleVoiceCall}
                                            className="p-2 bg-green-500/20 text-green-400 rounded-full hover:bg-green-500/30 transition-colors"
                                            title="Voice Call"
                                        >
                                            <Phone className="w-5 h-5" />
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={handleVideoCall}
                                            className="p-2 bg-blue-500/20 text-blue-400 rounded-full hover:bg-blue-500/30 transition-colors"
                                            title="Video Call"
                                        >
                                            <Video className="w-5 h-5" />
                                        </motion.button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-400">
                                    <span className="font-medium text-white">From: {selectedMessage.from}</span>
                                    <span className={`text-xs px-3 py-1 rounded-full ${getTypeColor(selectedMessage.type)} bg-white/5 border border-current`}>
                                        {selectedMessage.type.toUpperCase()}
                                    </span>
                                </div>
                            </div>

                            {/* Conversation Messages */}
                            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                                <AnimatePresence>
                                    {selectedMessage.conversation.map((msg, index) => (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`max-w-[70%] ${msg.sender === 'customer' ? 'bg-aether-cyan/20 border-aether-cyan' : 'bg-white/5 border-white/10'} border rounded-2xl p-4`}>
                                                {msg.type === 'voice' ? (
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-aether-cyan/20 rounded-full flex items-center justify-center">
                                                            <Mic className="w-5 h-5 text-aether-cyan" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                                                                    <motion.div
                                                                        className="h-full bg-aether-cyan"
                                                                        initial={{ width: 0 }}
                                                                        animate={{ width: '100%' }}
                                                                        transition={{ duration: 2, repeat: Infinity }}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <p className="text-xs text-gray-400">{formatTime(msg.voiceDuration || 0)}</p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <p className="text-gray-300 leading-relaxed">{msg.message}</p>
                                                )}
                                                <p className="text-xs text-gray-500 mt-2">{msg.timestamp}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                <div ref={conversationEndRef} />
                            </div>

                            {/* Reply Section */}
                            <div className="border-t border-white/10 pt-4">
                                <div className="flex gap-2">
                                    {!isRecording ? (
                                        <>
                                            <textarea
                                                value={replyText}
                                                onChange={(e) => setReplyText(e.target.value)}
                                                onKeyPress={(e) => {
                                                    if (e.key === 'Enter' && !e.shiftKey) {
                                                        e.preventDefault();
                                                        handleSendReply();
                                                    }
                                                }}
                                                placeholder="Type your message... (Press Enter to send)"
                                                className="flex-1 h-20 bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan transition-colors resize-none"
                                            />
                                            <div className="flex flex-col gap-2">
                                                <motion.button
                                                    onClick={handleStartRecording}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="p-3 bg-aether-purple/20 text-aether-purple rounded-lg hover:bg-aether-purple/30 transition-colors"
                                                    title="Record Voice Message"
                                                >
                                                    <Mic className="w-5 h-5" />
                                                </motion.button>
                                                <motion.button
                                                    onClick={handleSendReply}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    disabled={!replyText.trim()}
                                                    className="p-3 bg-aether-cyan text-black rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    <Send className="w-5 h-5" />
                                                </motion.button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex-1 flex items-center justify-between bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                                            <div className="flex items-center gap-3">
                                                <motion.div
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ duration: 1, repeat: Infinity }}
                                                    className="w-3 h-3 bg-red-500 rounded-full"
                                                />
                                                <span className="text-red-400 font-bold">Recording...</span>
                                                <span className="text-white font-mono">{formatTime(recordingTime)}</span>
                                            </div>
                                            <motion.button
                                                onClick={handleStopRecording}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                                            >
                                                <MicOff className="w-4 h-4" />
                                                STOP
                                            </motion.button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center py-20">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Inbox className="w-20 h-20 text-aether-cyan/30 mb-4" />
                            </motion.div>
                            <h3 className="text-xl font-orbitron font-bold text-gray-400 mb-2">No Message Selected</h3>
                            <p className="text-gray-500">Select a message from the inbox to view its content</p>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Voice Call Modal */}
            <AnimatePresence>
                {isVoiceCall && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
                        onClick={() => setIsVoiceCall(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="bg-gradient-to-br from-green-500/20 to-aether-cyan/20 border border-green-500/30 rounded-3xl p-12 text-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-32 h-32 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Phone className="w-16 h-16 text-green-400" />
                            </div>
                            <h3 className="text-3xl font-orbitron font-bold mb-2">Voice Call</h3>
                            <p className="text-gray-400 mb-6">Calling {selectedMessage?.from}...</p>
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="text-green-400 font-mono text-xl mb-6"
                            >
                                00:00
                            </motion.div>
                            <button
                                onClick={() => setIsVoiceCall(false)}
                                className="px-8 py-3 bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-colors"
                            >
                                END CALL
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Video Call Modal */}
            <AnimatePresence>
                {isVideoCall && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
                        onClick={() => setIsVideoCall(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="bg-gradient-to-br from-blue-500/20 to-aether-purple/20 border border-blue-500/30 rounded-3xl p-12 text-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-32 h-32 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Video className="w-16 h-16 text-blue-400" />
                            </div>
                            <h3 className="text-3xl font-orbitron font-bold mb-2">Video Call</h3>
                            <p className="text-gray-400 mb-6">Calling {selectedMessage?.from}...</p>
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="text-blue-400 font-mono text-xl mb-6"
                            >
                                00:00
                            </motion.div>
                            <button
                                onClick={() => setIsVideoCall(false)}
                                className="px-8 py-3 bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-colors"
                            >
                                END CALL
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Messages;
