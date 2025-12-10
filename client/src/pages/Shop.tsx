import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Phones', 'Wearables', 'Audio', 'Home', 'Drones'];

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

    return (
        <div className="pt-24 pb-20 container mx-auto px-6 min-h-screen relative overflow-hidden">
            {/* Animated Background VFX */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                {/* Floating Hexagons */}
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={`hex-${i}`}
                        className="absolute"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -100, 0],
                            rotate: [0, 360],
                            opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                            duration: 15 + i * 2,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                    >
                        <svg width="80" height="80" viewBox="0 0 100 100">
                            <polygon
                                points="50 1 95 25 95 75 50 99 5 75 5 25"
                                fill="none"
                                stroke="rgba(0,240,255,0.3)"
                                strokeWidth="2"
                            />
                        </svg>
                    </motion.div>
                ))}

                {/* Circuit Board Pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="circuit" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                            {/* Horizontal lines */}
                            <motion.line
                                x1="0" y1="50" x2="200" y2="50"
                                stroke="rgba(0,240,255,0.5)"
                                strokeWidth="1"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                            <line x1="0" y1="150" x2="200" y2="150" stroke="rgba(138,43,226,0.3)" strokeWidth="1" />

                            {/* Vertical lines */}
                            <line x1="50" y1="0" x2="50" y2="200" stroke="rgba(0,240,255,0.3)" strokeWidth="1" />
                            <line x1="150" y1="0" x2="150" y2="200" stroke="rgba(138,43,226,0.3)" strokeWidth="1" />

                            {/* Connection nodes */}
                            <circle cx="50" cy="50" r="3" fill="rgba(0,240,255,0.8)">
                                <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
                            </circle>
                            <circle cx="150" cy="50" r="3" fill="rgba(138,43,226,0.6)" />
                            <circle cx="50" cy="150" r="3" fill="rgba(138,43,226,0.6)" />
                            <circle cx="150" cy="150" r="3" fill="rgba(0,240,255,0.8)">
                                <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin="1s" />
                            </circle>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#circuit)" />
                </svg>

                {/* Glowing Orbs */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={`orb-${i}`}
                        className="absolute w-32 h-32 rounded-full"
                        style={{
                            left: `${10 + i * 15}%`,
                            top: `${20 + (i % 3) * 30}%`,
                            background: i % 2 === 0
                                ? 'radial-gradient(circle, rgba(0,240,255,0.15) 0%, transparent 70%)'
                                : 'radial-gradient(circle, rgba(138,43,226,0.15) 0%, transparent 70%)',
                            filter: 'blur(40px)',
                        }}
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.3, 0.6, 0.3],
                            x: [0, 30, 0],
                            y: [0, -30, 0],
                        }}
                        transition={{
                            duration: 8 + i,
                            repeat: Infinity,
                            delay: i * 0.7,
                        }}
                    />
                ))}

                {/* Floating Geometric Shapes */}
                {[...Array(10)].map((_, i) => {
                    const shapes = ['triangle', 'square', 'circle'];
                    const shape = shapes[i % 3];

                    return (
                        <motion.div
                            key={`shape-${i}`}
                            className="absolute"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [0, -150, 0],
                                rotate: [0, 360],
                                opacity: [0, 0.4, 0],
                            }}
                            transition={{
                                duration: 10 + i * 1.5,
                                repeat: Infinity,
                                delay: i * 0.8,
                            }}
                        >
                            {shape === 'triangle' && (
                                <svg width="40" height="40" viewBox="0 0 100 100">
                                    <polygon
                                        points="50 10, 90 90, 10 90"
                                        fill="none"
                                        stroke="rgba(0,240,255,0.4)"
                                        strokeWidth="2"
                                    />
                                </svg>
                            )}
                            {shape === 'square' && (
                                <div className="w-8 h-8 border-2 border-aether-purple/40" />
                            )}
                            {shape === 'circle' && (
                                <div className="w-6 h-6 border-2 border-aether-cyan/40 rounded-full" />
                            )}
                        </motion.div>
                    );
                })}

                {/* Data Stream Lines */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={`stream-${i}`}
                        className="absolute h-px bg-gradient-to-r from-transparent via-aether-cyan to-transparent"
                        style={{
                            width: '200px',
                            left: '-200px',
                            top: `${20 + i * 15}%`,
                        }}
                        animate={{
                            x: ['0vw', '100vw'],
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            delay: i * 1.5,
                            ease: 'linear',
                        }}
                    />
                ))}

                {/* Particle Field */}
                {[...Array(25)].map((_, i) => (
                    <motion.div
                        key={`particle-${i}`}
                        className="absolute w-1 h-1 bg-aether-cyan/50 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -80, 0],
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 3,
                        }}
                    />
                ))}

                {/* Glowing Connection Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <motion.path
                        d="M 100 100 Q 300 200 500 100 T 900 100"
                        fill="none"
                        stroke="rgba(0,240,255,0.6)"
                        strokeWidth="2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 }}
                        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                    />
                    <motion.path
                        d="M 200 300 Q 400 400 600 300 T 1000 300"
                        fill="none"
                        stroke="rgba(138,43,226,0.6)"
                        strokeWidth="2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 }}
                        transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse', delay: 1 }}
                    />
                </svg>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-2">HOLODECK <span className="text-aether-cyan">STORE</span></h1>
                    <p className="text-gray-400">Upgrade your existence with next-gen hardware.</p>
                </motion.div>

                {/* Filters */}
                <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {categories.map((cat, index) => (
                        <motion.button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${selectedCategory === cat
                                ? 'bg-aether-cyan text-black border-aether-cyan shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                                : 'bg-transparent text-gray-400 border-white/10 hover:border-aether-cyan/50 hover:text-white'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </motion.div>
            </div>

            {/* Grid with Stagger Animation */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10"
                initial="hidden"
                animate="visible"
                variants={{
                    visible: {
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
            >
                {filteredProducts.map((product, index) => (
                    <motion.div
                        key={product.id}
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.5 }}
                    >
                        <ProductCard product={product} />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Shop;
