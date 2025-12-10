import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Holograms = () => {
    return (
        <div className="pt-24 pb-20 min-h-screen bg-aether-black relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-aether-purple/20 to-black" />
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-aether-cyan/10 via-transparent to-transparent opacity-50" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-orbitron font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-aether-cyan to-aether-purple"
                >
                    HOLOGRAPHIC FUTURE
                </motion.h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-12">
                    Experience the next generation of visual interface technology. Our holographic displays bring your digital world into physical reality.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-aether-glass border border-aether-glassBorder p-8 rounded-xl hover:border-aether-cyan/50 transition-all duration-300"
                        >
                            <div className="h-48 bg-black/50 rounded-lg mb-6 flex items-center justify-center border border-white/10">
                                <span className="text-aether-cyan font-orbitron">HOLO-VIEW {i}000</span>
                            </div>
                            <h3 className="text-xl font-bold font-orbitron mb-2">PROJECTOR MODEL X{i}</h3>
                            <p className="text-gray-400 text-sm mb-4">Ultra-high density photon field generator.</p>
                            <Link
                                to="/shop"
                                className="text-aether-cyan hover:text-white font-bold text-sm tracking-widest inline-block"
                            >
                                VIEW SPECS
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Holograms;
