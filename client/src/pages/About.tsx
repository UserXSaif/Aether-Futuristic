import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="pt-24 pb-20 min-h-screen bg-aether-black relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-aether-purple/10 to-black" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
                            ARCHITECTS OF <br /> <span className="text-aether-purple">TOMORROW</span>
                        </h1>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Founded in 2077, AETHER has been at the forefront of the technological singularity. We believe in a future where humanity and technology coexist in perfect harmony.
                        </p>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            From quantum computing interfaces to neural-linked wearables, our mission is to expand human potential through innovation.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-aether-glass border border-aether-glassBorder p-8 rounded-2xl"
                    >
                        <div className="grid grid-cols-2 gap-8 text-center">
                            <div>
                                <h3 className="text-4xl font-bold text-aether-cyan font-orbitron">50+</h3>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Neural Patents</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-aether-cyan font-orbitron">10M</h3>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Active Users</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-aether-cyan font-orbitron">24/7</h3>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Global Support</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-aether-cyan font-orbitron">∞</h3>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Possibilities</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
