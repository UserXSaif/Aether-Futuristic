import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle, Book, Mail, Phone } from 'lucide-react';

const Support = () => {
    const helpTopics = [
        { icon: Book, title: 'Getting Started', desc: 'Learn the basics of your new device', link: '/support' },
        { icon: MessageCircle, title: 'Troubleshooting', desc: 'Fix common issues quickly', link: '/support' },
        { icon: HelpCircle, title: 'FAQs', desc: 'Answers to frequently asked questions', link: '/support' },
        { icon: Mail, title: 'Contact Support', desc: 'Get help from our team', link: '/contact' }
    ];

    const faqs = [
        {
            question: 'How do I activate my neural link?',
            answer: 'Simply power on your device and follow the on-screen calibration process. The neural link will automatically sync with your biometric signature.'
        },
        {
            question: 'What is the warranty coverage?',
            answer: 'All Aether products come with a standard 1-year warranty. Extended warranty options are available for purchase.'
        },
        {
            question: 'Can I upgrade my device firmware?',
            answer: 'Yes! Firmware updates are automatically pushed to your device. You can also manually check for updates in Settings > System > Updates.'
        },
        {
            question: 'How do I reset my device?',
            answer: 'Go to Settings > System > Reset. You can choose between a soft reset (keeps your data) or a factory reset (erases everything).'
        }
    ];

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-4 md:px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto"
            >
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mb-4">
                        HELP <span className="text-aether-cyan">CENTER</span>
                    </h1>
                    <p className="text-gray-400 text-lg">How can we assist you today?</p>
                </div>

                {/* Search */}
                <div className="mb-16">
                    <div className="max-w-2xl mx-auto relative">
                        <input
                            type="text"
                            placeholder="Search for help..."
                            className="w-full bg-white/5 border border-white/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan"
                        />
                        <HelpCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                </div>

                {/* Help Topics */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {helpTopics.map((topic, index) => (
                        <motion.a
                            key={index}
                            href={topic.link}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-aether-cyan/50 transition-all text-center"
                        >
                            <div className="w-16 h-16 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <topic.icon className="w-8 h-8 text-aether-cyan" />
                            </div>
                            <h3 className="font-bold mb-2">{topic.title}</h3>
                            <p className="text-sm text-gray-400">{topic.desc}</p>
                        </motion.a>
                    ))}
                </div>

                {/* FAQs */}
                <div>
                    <h2 className="text-3xl font-orbitron font-bold mb-8 text-center">
                        Frequently Asked <span className="text-aether-cyan">Questions</span>
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white/5 border border-white/10 rounded-lg p-6"
                            >
                                <h3 className="font-bold text-lg mb-3 flex items-start gap-3">
                                    <HelpCircle className="w-5 h-5 text-aether-cyan flex-shrink-0 mt-1" />
                                    {faq.question}
                                </h3>
                                <p className="text-gray-400 pl-8">{faq.answer}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="mt-16 text-center bg-gradient-to-r from-aether-purple/20 to-aether-cyan/20 border border-aether-cyan/30 rounded-2xl p-8">
                    <h3 className="text-2xl font-orbitron font-bold mb-4">Still Need Help?</h3>
                    <p className="text-gray-400 mb-6">Our support team is available 24/7</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="tel:+1-800-AETHER" className="px-6 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            CALL US
                        </a>
                        <a href="mailto:support@aether.tech" className="px-6 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-colors flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            EMAIL US
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Support;
