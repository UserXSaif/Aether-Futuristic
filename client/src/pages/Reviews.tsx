import { motion } from 'framer-motion';
import { Star, ThumbsUp, Shield } from 'lucide-react';

const Reviews = () => {
    const allReviews = [
        {
            name: 'Sarah Martinez',
            role: 'Neural Engineer',
            rating: 5,
            review: 'The Quantum Phone Prime has completely transformed how I interact with technology. The neural interface is incredibly responsive and intuitive.',
            verified: true,
            helpful: 234,
            date: 'Dec 1, 2025'
        },
        {
            name: 'Jordan Kim',
            role: 'Tech Enthusiast',
            rating: 5,
            review: 'Best purchase I\'ve made this year! The build quality is exceptional and the holographic display is mind-blowing. Highly recommend!',
            verified: true,
            helpful: 189,
            date: 'Nov 28, 2025'
        },
        {
            name: 'Alex Chen',
            role: 'Software Developer',
            rating: 5,
            review: 'Aether Technologies is pushing the boundaries of what\'s possible. Their customer support is also top-notch. Will definitely buy again!',
            verified: true,
            helpful: 156,
            date: 'Nov 25, 2025'
        },
        {
            name: 'Maya Patel',
            role: 'Designer',
            rating: 5,
            review: 'The aesthetic design is stunning! Every detail feels premium and futuristic. The holographic interface is a game-changer for my creative work.',
            verified: true,
            helpful: 142,
            date: 'Nov 20, 2025'
        },
        {
            name: 'Marcus Johnson',
            role: 'Entrepreneur',
            rating: 4,
            review: 'Excellent product overall. The neural link takes some getting used to, but once you master it, productivity skyrockets. Worth every penny.',
            verified: true,
            helpful: 98,
            date: 'Nov 15, 2025'
        },
        {
            name: 'Elena Rodriguez',
            role: 'Medical Professional',
            rating: 5,
            review: 'The health monitoring features are incredibly accurate. As a doctor, I appreciate the precision and real-time biometric data.',
            verified: true,
            helpful: 87,
            date: 'Nov 10, 2025'
        }
    ];

    return (
        <div className="pt-32 pb-20 min-h-screen relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                <motion.div
                    className="absolute top-20 left-10 w-96 h-96 bg-aether-purple/10 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                    }}
                />
                <motion.div
                    className="absolute bottom-20 right-10 w-96 h-96 bg-aether-cyan/10 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        delay: 1
                    }}
                />
            </div>

            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-orbitron font-bold mb-6">
                        CUSTOMER <span className="text-aether-cyan">REVIEWS</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Hear from our community of future-forward individuals who are already living in tomorrow.
                    </p>

                    {/* Rating Summary */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-8 py-4"
                    >
                        <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-6 h-6 text-aether-cyan fill-current" />
                            ))}
                        </div>
                        <div className="text-left">
                            <p className="text-2xl font-bold text-aether-cyan">4.9</p>
                            <p className="text-xs text-gray-500">Based on 1,247 reviews</p>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Reviews Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {allReviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, boxShadow: '0 20px 60px rgba(0,240,255,0.3)' }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-aether-cyan/50 transition-all duration-300"
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: index * 0.1 + i * 0.05 }}
                                    >
                                        <Star className="w-4 h-4 text-aether-cyan fill-current" />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-300 mb-6 leading-relaxed">"{review.review}"</p>

                            {/* User Info */}
                            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                                <div className="w-12 h-12 bg-aether-cyan/20 rounded-full flex items-center justify-center font-bold text-aether-cyan">
                                    {review.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <p className="font-bold text-sm">{review.name}</p>
                                        {review.verified && (
                                            <Shield className="w-4 h-4 text-green-400" />
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500">{review.role}</p>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between text-xs text-gray-500">
                                <span>{review.date}</span>
                                <button className="flex items-center gap-1 hover:text-aether-cyan transition-colors">
                                    <ThumbsUp className="w-3 h-3" />
                                    <span>{review.helpful}</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <p className="text-gray-400 mb-6">Want to share your experience?</p>
                    <button className="px-8 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors">
                        WRITE A REVIEW
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Reviews;
