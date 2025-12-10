import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-24 pb-20 min-h-screen bg-aether-black relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full -z-10 bg-gradient-to-l from-aether-cyan/10 to-transparent" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl font-orbitron font-bold mb-12 text-center">INITIATE <span className="text-aether-cyan">CONTACT</span></h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Info */}
                        <div className="space-y-8">
                            <div className="bg-aether-glass border border-aether-glassBorder p-6 rounded-xl flex items-center gap-4">
                                <div className="p-3 bg-aether-cyan/20 rounded-full text-aether-cyan"><MapPin className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold font-orbitron">HQ COORDINATES</h3>
                                    <p className="text-gray-400 text-sm">Neo-Tokyo, Sector 7, Block 42</p>
                                </div>
                            </div>

                            <div className="bg-aether-glass border border-aether-glassBorder p-6 rounded-xl flex items-center gap-4">
                                <div className="p-3 bg-aether-cyan/20 rounded-full text-aether-cyan"><Mail className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold font-orbitron">NEURAL MAIL</h3>
                                    <p className="text-gray-400 text-sm">contact@aether.tech</p>
                                </div>
                            </div>

                            <div className="bg-aether-glass border border-aether-glassBorder p-6 rounded-xl flex items-center gap-4">
                                <div className="p-3 bg-aether-cyan/20 rounded-full text-aether-cyan"><Phone className="w-6 h-6" /></div>
                                <div>
                                    <h3 className="font-bold font-orbitron">VOICE LINK</h3>
                                    <p className="text-gray-400 text-sm">1-800-NEURAL-NET</p>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <form className="bg-aether-glass border border-aether-glassBorder p-8 rounded-2xl space-y-6">
                            <div>
                                <label className="block text-xs font-bold tracking-widest mb-2 text-gray-400">IDENTITY</label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-aether-cyan focus:outline-none transition-colors" placeholder="Name" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold tracking-widest mb-2 text-gray-400">FREQUENCY</label>
                                <input type="email" className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-aether-cyan focus:outline-none transition-colors" placeholder="Email" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold tracking-widest mb-2 text-gray-400">TRANSMISSION</label>
                                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded p-3 text-white focus:border-aether-cyan focus:outline-none transition-colors" placeholder="Message..."></textarea>
                            </div>
                            <button className="w-full py-3 bg-aether-cyan text-black font-bold tracking-widest hover:bg-white transition-colors">
                                SEND TRANSMISSION
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
