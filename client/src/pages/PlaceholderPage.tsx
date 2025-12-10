import { motion } from 'framer-motion';
import { Lock, Construction } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const PlaceholderPage = () => {
    const location = useLocation();
    const pageName = location.pathname.substring(1).replace('-', ' ').toUpperCase();

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-aether-purple/20 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-aether-cyan/10 rounded-full blur-[128px]" />

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-aether-glass border border-aether-glassBorder p-12 rounded-2xl max-w-md relative z-10 backdrop-blur-md"
            >
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                    <Lock className="w-10 h-10 text-aether-cyan" />
                </div>

                <h1 className="text-3xl font-orbitron font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                    {pageName || 'SECTION'} LOCKED
                </h1>

                <p className="text-gray-400 mb-8">
                    This neural sector is currently under development. Access will be granted in the next system update.
                </p>

                <Link to="/" className="inline-flex items-center gap-2 px-8 py-3 bg-aether-cyan text-black font-bold tracking-widest hover:bg-white transition-colors">
                    RETURN HOME
                </Link>
            </motion.div>
        </div>
    );
};

export default PlaceholderPage;
