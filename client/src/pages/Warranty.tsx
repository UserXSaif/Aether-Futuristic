import { motion } from 'framer-motion';
import { Shield, CheckCircle, Clock, FileText, HelpCircle } from 'lucide-react';

const Warranty = () => {
    const warrantyPlans = [
        {
            name: 'Standard Warranty',
            duration: '1 Year',
            price: 'Included',
            features: [
                'Manufacturing defects coverage',
                'Hardware malfunction protection',
                'Free repairs or replacement',
                'Email support',
                '30-day return policy'
            ]
        },
        {
            name: 'Extended Warranty',
            duration: '3 Years',
            price: '$299',
            features: [
                'All Standard Warranty benefits',
                'Accidental damage protection',
                'Priority repair service',
                '24/7 phone support',
                'Free shipping both ways',
                'Loaner device during repairs'
            ],
            popular: true
        },
        {
            name: 'Lifetime Protection',
            duration: 'Lifetime',
            price: '$799',
            features: [
                'All Extended Warranty benefits',
                'Unlimited repairs',
                'Theft and loss protection',
                'Annual device upgrade option',
                'Dedicated support specialist',
                'Premium concierge service'
            ]
        }
    ];

    const faqs = [
        {
            question: 'What does the standard warranty cover?',
            answer: 'Our standard warranty covers all manufacturing defects and hardware malfunctions for one year from the date of purchase. This includes free repairs or replacement of defective parts.'
        },
        {
            question: 'How do I file a warranty claim?',
            answer: 'Contact our support team at support@aether.tech or call +1-800-AETHER. Provide your order number and describe the issue. Our team will guide you through the process.'
        },
        {
            question: 'Does the warranty cover accidental damage?',
            answer: 'Accidental damage is only covered under our Extended Warranty and Lifetime Protection plans. The standard warranty covers manufacturing defects only.'
        },
        {
            question: 'Can I purchase extended warranty after my purchase?',
            answer: 'Yes, you can upgrade to an extended warranty within 30 days of your original purchase date.'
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
                        <Shield className="w-10 h-10 text-aether-cyan" />
                    </motion.div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mb-4">
                        WARRANTY <span className="text-aether-cyan">PROTECTION</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Protect your investment with comprehensive coverage plans designed for the future
                    </p>
                </div>

                {/* Warranty Plans */}
                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {warrantyPlans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-white/5 border rounded-2xl p-4 md:p-8 ${plan.popular ? 'border-aether-cyan shadow-[0_0_30px_rgba(0,240,255,0.2)]' : 'border-white/10'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-aether-cyan text-black text-xs font-bold rounded-full">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-orbitron font-bold mb-2">{plan.name}</h3>
                                <div className="flex items-baseline justify-center gap-2 mb-4">
                                    <span className="text-4xl font-bold text-aether-cyan">{plan.price}</span>
                                    {plan.price !== 'Included' && <span className="text-gray-500">one-time</span>}
                                </div>
                                <p className="text-gray-400 flex items-center justify-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {plan.duration} Coverage
                                </p>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm">
                                        <CheckCircle className="w-5 h-5 text-aether-cyan flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-lg font-bold transition-colors ${plan.popular
                                ? 'bg-aether-cyan text-black hover:bg-white'
                                : 'bg-white/10 text-white hover:bg-white/20'
                                }`}>
                                SELECT PLAN
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* How It Works */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8 mb-20">
                    <h2 className="text-3xl font-orbitron font-bold mb-8 text-center">
                        How <span className="text-aether-cyan">Warranty Claims</span> Work
                    </h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { icon: FileText, title: 'Report Issue', desc: 'Contact support with your order number' },
                            { icon: HelpCircle, title: 'Assessment', desc: 'Our team evaluates your claim' },
                            { icon: Shield, title: 'Approval', desc: 'Claim approved within 24 hours' },
                            { icon: CheckCircle, title: 'Resolution', desc: 'Repair, replace, or refund' }
                        ].map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <step.icon className="w-8 h-8 text-aether-cyan" />
                                </div>
                                <h3 className="font-bold mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-400">{step.desc}</p>
                            </div>
                        ))}
                    </div>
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
                <div className="mt-16 text-center bg-gradient-to-r from-aether-purple/20 to-aether-cyan/20 border border-aether-cyan/30 rounded-2xl p-4 md:p-8">
                    <h3 className="text-2xl font-orbitron font-bold mb-4">Still Have Questions?</h3>
                    <p className="text-gray-400 mb-6">Our warranty specialists are here to help</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="tel:+1-800-AETHER" className="px-6 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors">
                            CALL +1-800-AETHER
                        </a>
                        <a href="mailto:support@aether.tech" className="px-6 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-colors">
                            EMAIL SUPPORT
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Warranty;
