import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Wearables = () => {
    return (
        <div className="pt-24 pb-20 min-h-screen bg-aether-black relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full -z-10 bg-[url('/assets/wearable_hero.png')] bg-cover bg-center opacity-20" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-5xl md:text-7xl font-orbitron font-bold mb-8 text-white"
                    >
                        WEAR THE <span className="text-aether-cyan">REVOLUTION</span>
                    </motion.h1>
                    <p className="text-gray-300 text-xl mb-12 leading-relaxed">
                        Seamlessly integrate technology with your biology. Our wearables monitor, enhance, and connect you to the neural network.
                    </p>
                    <Link
                        to="/shop"
                        className="inline-block px-8 py-4 bg-aether-cyan text-black font-bold tracking-widest hover:bg-white transition-colors"
                    >
                        EXPLORE COLLECTION
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Wearables;
