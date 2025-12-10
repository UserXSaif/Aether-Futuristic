import { motion } from 'framer-motion';
import { Briefcase, Users, Rocket, Heart } from 'lucide-react';

const Careers = () => {
    const positions = [
        {
            title: 'Senior Quantum Engineer',
            department: 'Engineering',
            location: 'Neo Silicon Valley',
            type: 'Full-time'
        },
        {
            title: 'Neural Interface Designer',
            department: 'Design',
            location: 'Remote',
            type: 'Full-time'
        },
        {
            title: 'Holographic Systems Specialist',
            department: 'R&D',
            location: 'Neo Silicon Valley',
            type: 'Full-time'
        },
        {
            title: 'Customer Experience Lead',
            department: 'Support',
            location: 'Hybrid',
            type: 'Full-time'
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
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-20 h-20 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <Briefcase className="w-10 h-10 text-aether-cyan" />
                    </motion.div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mb-4">
                        JOIN THE <span className="text-aether-cyan">FUTURE</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Help us build the next generation of interface technology. We're looking for brilliant minds to shape tomorrow.
                    </p>
                </div>

                {/* Why Join Us */}
                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {[
                        { icon: Rocket, title: 'Innovation First', desc: 'Work on cutting-edge technology that shapes the future' },
                        { icon: Users, title: 'Amazing Team', desc: 'Collaborate with the best minds in the industry' },
                        { icon: Heart, title: 'Great Benefits', desc: 'Competitive salary, equity, and comprehensive benefits' }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
                        >
                            <div className="w-16 h-16 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <item.icon className="w-8 h-8 text-aether-cyan" />
                            </div>
                            <h3 className="font-orbitron font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-gray-400 text-sm">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Open Positions */}
                <div>
                    <h2 className="text-3xl font-orbitron font-bold mb-8">
                        Open <span className="text-aether-cyan">Positions</span>
                    </h2>
                    <div className="space-y-4">
                        {positions.map((position, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-aether-cyan/50 transition-all"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <h3 className="font-bold text-xl mb-2">{position.title}</h3>
                                        <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                                            <span className="flex items-center gap-1">
                                                <span className="w-2 h-2 bg-aether-cyan rounded-full"></span>
                                                {position.department}
                                            </span>
                                            <span>•</span>
                                            <span>{position.location}</span>
                                            <span>•</span>
                                            <span>{position.type}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => window.location.href = `mailto:careers@aether.tech?subject=Application for ${position.title}`}
                                        className="px-6 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors whitespace-nowrap"
                                    >
                                        APPLY NOW
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 text-center bg-gradient-to-r from-aether-purple/20 to-aether-cyan/20 border border-aether-cyan/30 rounded-2xl p-8">
                    <h3 className="text-2xl font-orbitron font-bold mb-4">Don't See a Perfect Fit?</h3>
                    <p className="text-gray-400 mb-6">We're always looking for talented individuals. Send us your resume!</p>
                    <a href="mailto:careers@aether.tech" className="inline-block px-6 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors">
                        EMAIL US
                    </a>
                </div>
            </motion.div>
        </div>
    );
};

export default Careers;
