import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Cpu, Zap, Wifi, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Home = () => {
    const [showVideoModal, setShowVideoModal] = useState(false);
    const { scrollYProgress } = useScroll();

    // Parallax effects
    const heroY = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

    const handleWatchDemo = () => {
        setShowVideoModal(true);
    };

    return (
        <div className="relative pt-20 overflow-hidden">
            {/* Futuristic Grid Background */}
            <div className="absolute inset-0 -z-10 opacity-20">
                <div className="absolute inset-0" style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(0,240,255,0.1) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(0,240,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px'
                }} />
            </div>

            {/* Animated Scan Lines */}
            <motion.div
                className="absolute inset-0 -z-10 pointer-events-none"
                style={{
                    background: 'linear-gradient(0deg, transparent 0%, rgba(0,240,255,0.05) 50%, transparent 100%)',
                    backgroundSize: '100% 200px'
                }}
                animate={{
                    backgroundPosition: ['0% 0%', '0% 100%']
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear'
                }}
            />

            {/* Animated Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-screen overflow-hidden -z-10">
                <motion.div
                    className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-aether-purple/20 rounded-full blur-[120px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                        x: [0, 50, 0],
                        y: [0, 30, 0]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-aether-cyan/20 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                        x: [0, -30, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                />

                {/* Floating Particles */}
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-aether-cyan/30 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -50, 0],
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0]
                        }}
                        transition={{
                            duration: 3 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 3,
                        }}
                    />
                ))}

                {/* Glowing Orbs */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={`orb-${i}`}
                        className="absolute w-2 h-2 bg-aether-cyan rounded-full"
                        style={{
                            left: `${20 + i * 15}%`,
                            top: `${30 + i * 10}%`,
                            boxShadow: '0 0 20px rgba(0,240,255,0.8)'
                        }}
                        animate={{
                            y: [0, -100, 0],
                            x: [0, Math.random() * 100 - 50, 0],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                    />
                ))}
            </div>

            {/* Hero Section with Parallax */}
            <motion.section
                style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
                className="container mx-auto px-6 min-h-[90vh] flex flex-col md:flex-row items-center justify-between relative"
            >
                {/* Holographic Frame Effect */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-aether-cyan/30" />
                    <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-aether-cyan/30" />
                    <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-aether-cyan/30" />
                    <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-aether-cyan/30" />
                </div>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 z-10"
                >
                    <motion.div
                        className="flex items-center gap-2 mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <motion.span
                            className="px-3 py-1 text-xs font-bold tracking-widest text-aether-black bg-aether-cyan rounded-sm"
                            animate={{
                                boxShadow: [
                                    '0 0 10px rgba(0,240,255,0.5)',
                                    '0 0 20px rgba(0,240,255,0.8)',
                                    '0 0 10px rgba(0,240,255,0.5)'
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            NEW ARRIVAL
                        </motion.span>
                        <span className="text-aether-cyan/80 text-xs tracking-widest font-mono">VISION SERIES X1</span>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl font-orbitron font-black leading-tight mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        BEYOND <br />
                        <motion.span
                            className="text-transparent bg-clip-text bg-gradient-to-r from-aether-cyan to-aether-purple text-glow"
                            animate={{
                                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                            }}
                            transition={{ duration: 5, repeat: Infinity }}
                            style={{ backgroundSize: '200% 200%' }}
                        >
                            REALITY
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        className="text-gray-400 text-lg mb-8 max-w-md border-l-2 border-aether-purple/50 pl-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        Experience the next evolution of interface technology. Neural-link compatible devices available now.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <Link to="/shop" className="group relative px-8 py-3 bg-aether-cyan/10 border border-aether-cyan/50 text-aether-cyan font-bold tracking-wider hover:bg-aether-cyan hover:text-black transition-all duration-300 inline-flex items-center overflow-hidden">
                            <motion.div
                                className="absolute inset-0 bg-aether-cyan"
                                initial={{ x: '-100%' }}
                                whileHover={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                                style={{ zIndex: -1 }}
                            />
                            EXPLORE PRODUCTS
                            <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button
                            onClick={handleWatchDemo}
                            className="group px-8 py-3 bg-transparent border border-white/10 text-white font-medium hover:border-white/30 transition-all inline-flex items-center gap-2 relative overflow-hidden"
                        >
                            <motion.div
                                className="absolute inset-0 bg-white/5"
                                initial={{ scale: 0 }}
                                whileHover={{ scale: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                            <Play className="w-4 h-4 group-hover:scale-110 transition-transform relative z-10" />
                            <span className="relative z-10">WATCH DEMO</span>
                        </button>
                    </motion.div>

                    <motion.div
                        className="mt-12 flex items-center gap-8 text-sm text-gray-500 font-mono flex-wrap"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        {[
                            { icon: Cpu, text: 'QUANTUM CORE', color: 'text-aether-purple' },
                            { icon: Wifi, text: '500TB/s NETWORK', color: 'text-aether-cyan' },
                            { icon: Zap, text: 'INFINITE BATTERY', color: 'text-yellow-500' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                className="flex items-center gap-2"
                                whileHover={{ scale: 1.1, color: '#00f0ff' }}
                            >
                                <item.icon className={`w-4 h-4 ${item.color}`} />
                                <span>{item.text}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Hero Image / 3D Element with Enhanced Animation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="md:w-1/2 relative h-[500px] md:h-[700px] flex items-center justify-center"
                >
                    {/* Rotating Ring */}
                    <motion.div
                        className="absolute inset-0 border-2 border-aether-cyan/20 rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    />

                    <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-aether-cyan/5 to-transparent rounded-full blur-3xl"
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    <motion.img
                        src="/assets/hero.png"
                        alt="Futuristic Phone"
                        className="relative z-10 w-full max-w-[500px] object-contain drop-shadow-[0_0_50px_rgba(0,240,255,0.3)]"
                        animate={{
                            y: [-20, 20, -20],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                            rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                        }}
                        whileHover={{ scale: 1.05 }}
                    />

                    {/* Enhanced Floating Cards */}
                    <motion.div
                        animate={{
                            y: [0, -15, 0],
                            x: [0, 5, 0]
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                        whileHover={{ scale: 1.1 }}
                        className="absolute top-1/4 right-0 glass-panel p-4 rounded-xl flex items-center gap-3 w-48 backdrop-blur-md border border-aether-cyan/30"
                    >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-aether-cyan to-blue-500 flex items-center justify-center">
                            <Cpu className="text-white w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Processor</p>
                            <p className="font-orbitron text-sm">NEURA-LINK V2</p>
                        </div>
                    </motion.div>

                    {/* Additional Floating Element */}
                    <motion.div
                        animate={{
                            y: [0, 15, 0],
                            x: [0, -5, 0]
                        }}
                        transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                        whileHover={{ scale: 1.1 }}
                        className="absolute bottom-1/4 left-0 glass-panel p-3 rounded-lg backdrop-blur-md border border-green-400/30"
                    >
                        <div className="flex items-center gap-2">
                            <motion.div
                                className="w-2 h-2 bg-green-400 rounded-full"
                                animate={{ opacity: [1, 0.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <p className="text-xs font-mono text-gray-300">ONLINE</p>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.section>

            {/* Featured Section with Scroll Animations */}
            <section className="container mx-auto px-6 py-20 relative z-10">
                <motion.div
                    className="flex items-end justify-between mb-12"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div>
                        <h2 className="text-3xl md:text-4xl font-orbitron font-bold">TRENDING <span className="text-aether-cyan">GEAR</span></h2>
                        <p className="text-gray-400 mt-2">Top rated tech from the future.</p>
                    </div>
                    <Link to="/shop" className="text-aether-cyan hover:text-white transition-colors text-sm font-bold tracking-widest">VIEW ALL</Link>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { id: 1, name: 'NEON DRONE X1', category: 'SURVEILLANCE / FLIGHT', price: 899, badge: 'HOT', badgeColor: 'bg-aether-cyan', img: '/assets/prod_drone.png' },
                        { id: 2, name: 'QUANTUM PHONE', category: 'COMMUNICATION / HOLO', price: 1299, img: '/assets/prod_phone.png' },
                        { id: 3, name: 'CHRONO LINK', category: 'WEARABLE / HEALTH', price: 499, img: '/assets/prod_watch.png' },
                        { id: 4, name: 'SONIC VISOR', category: 'AUDIO / IMMERSION', price: 349, badge: 'NEW', badgeColor: 'bg-aether-purple', img: '/assets/prod_audio.png' }
                    ].map((item, index) => (
                        <Link
                            key={index}
                            to={`/shop/${item.id}`}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.02,
                                    boxShadow: '0 20px 60px rgba(0,240,255,0.3)'
                                }}
                                className="group relative bg-aether-glass border border-aether-glassBorder p-6 rounded-2xl hover:border-aether-cyan/50 transition-all duration-300 cursor-pointer overflow-hidden"
                            >
                                {/* Hover Glow Effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-br from-aether-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                                    initial={{ scale: 0 }}
                                    whileHover={{ scale: 1 }}
                                />

                                {item.badge && (
                                    <motion.div
                                        className={`absolute top-4 right-4 ${item.badgeColor} ${item.badgeColor === 'bg-aether-cyan' ? 'text-black' : 'text-white'} text-xs font-bold px-2 py-1 rounded z-10`}
                                        animate={{
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        {item.badge}
                                    </motion.div>
                                )}
                                <motion.div
                                    className="h-40 flex items-center justify-center mb-4 relative z-10"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img src={item.img} alt={item.name} className="h-full object-contain drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]" />
                                </motion.div>
                                <h3 className="font-orbitron font-bold text-lg relative z-10">{item.name}</h3>
                                <p className="text-xs text-gray-500 mb-4 relative z-10">{item.category}</p>
                                <div className="flex items-center justify-between relative z-10">
                                    <span className="text-aether-cyan font-bold">${item.price}</span>
                                    <motion.button
                                        className="text-sm bg-white/10 hover:bg-aether-cyan hover:text-black px-4 py-2 rounded transition-colors"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            // Add to cart functionality can be added here
                                        }}
                                    >
                                        ADD
                                    </motion.button>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Customer Reviews Section */}
            <section className="container mx-auto px-6 py-20 relative z-10">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">
                        WHAT OUR <span className="text-aether-cyan">CUSTOMERS SAY</span>
                    </h2>
                    <p className="text-gray-400">Trusted by thousands of future-forward individuals</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            name: 'Sarah Martinez',
                            role: 'Neural Engineer',
                            rating: 5,
                            review: 'The Quantum Phone Prime has completely transformed how I interact with technology. The neural interface is incredibly responsive and intuitive.',
                            verified: true
                        },
                        {
                            name: 'Jordan Kim',
                            role: 'Tech Enthusiast',
                            rating: 5,
                            review: 'Best purchase I\'ve made this year! The build quality is exceptional and the holographic display is mind-blowing. Highly recommend!',
                            verified: true
                        },
                        {
                            name: 'Alex Chen',
                            role: 'Software Developer',
                            rating: 5,
                            review: 'Aether Technologies is pushing the boundaries of what\'s possible. Their customer support is also top-notch. Will definitely buy again!',
                            verified: true
                        }
                    ].map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -5, boxShadow: '0 10px 40px rgba(0,240,255,0.2)' }}
                            className="bg-aether-glass border border-aether-glassBorder p-6 rounded-2xl hover:border-aether-cyan/50 transition-all duration-300 relative overflow-hidden"
                        >
                            {/* Hover Shine Effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                                initial={{ x: '-100%' }}
                                whileHover={{ x: '100%' }}
                                transition={{ duration: 0.6 }}
                            />

                            {/* Stars */}
                            <div className="flex gap-1 mb-4 relative z-10">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <motion.svg
                                        key={i}
                                        className="w-5 h-5 text-aether-cyan fill-current"
                                        viewBox="0 0 24 24"
                                        initial={{ scale: 0, rotate: -180 }}
                                        whileInView={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: index * 0.2 + i * 0.1 }}
                                    >
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </motion.svg>
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-300 mb-6 leading-relaxed relative z-10">"{testimonial.review}"</p>

                            {/* User Info */}
                            <div className="flex items-center gap-3 relative z-10">
                                <div className="w-12 h-12 bg-aether-cyan/20 rounded-full flex items-center justify-center font-bold text-aether-cyan">
                                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="font-bold text-sm">{testimonial.name}</p>
                                        {testimonial.verified && (
                                            <span className="text-xs bg-aether-cyan/20 text-aether-cyan px-2 py-0.5 rounded">
                                                ✓ Verified
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Reviews Link - FIXED */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <Link
                        to="/reviews"
                        className="inline-flex items-center gap-2 text-aether-cyan hover:text-white transition-colors text-sm font-bold tracking-widest group"
                    >
                        VIEW ALL REVIEWS
                        <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <ArrowRight className="w-4 h-4" />
                        </motion.div>
                    </Link>
                </motion.div>
            </section>

            {/* Video Modal */}
            {showVideoModal && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
                    onClick={() => setShowVideoModal(false)}
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="relative w-full max-w-4xl aspect-video bg-aether-black border border-white/20 rounded-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowVideoModal(false)}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Video Player Placeholder */}
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-aether-purple/20 to-aether-cyan/20">
                            <div className="text-center">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-20 h-20 bg-aether-cyan/20 rounded-full flex items-center justify-center mx-auto mb-4"
                                >
                                    <Play className="w-10 h-10 text-aether-cyan" />
                                </motion.div>
                                <h3 className="text-2xl font-orbitron font-bold mb-2">PRODUCT DEMO</h3>
                                <p className="text-gray-400">Experience the future of technology</p>
                                <p className="text-sm text-gray-500 mt-4">Demo video coming soon...</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

export default Home;
