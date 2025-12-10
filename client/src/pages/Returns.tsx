import { motion } from 'framer-motion';
import { RotateCcw, CheckCircle, XCircle, Package, Truck, DollarSign, Clock } from 'lucide-react';
import { useState } from 'react';

const Returns = () => {
    const [orderId, setOrderId] = useState('');
    const [reason, setReason] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Return request submitted! You will receive a confirmation email shortly.');
    };

    const returnReasons = [
        'Changed my mind',
        'Ordered wrong item',
        'Product defective',
        'Not as described',
        'Better price elsewhere',
        'Other'
    ];

    const returnProcess = [
        {
            icon: Package,
            title: 'Request Return',
            description: 'Fill out the return form with your order details'
        },
        {
            icon: CheckCircle,
            title: 'Get Approval',
            description: 'Receive return authorization within 24 hours'
        },
        {
            icon: Truck,
            title: 'Ship Back',
            description: 'Use our prepaid shipping label to send the item'
        },
        {
            icon: DollarSign,
            title: 'Get Refund',
            description: 'Receive full refund within 5-7 business days'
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
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1 }}
                        className="w-20 h-20 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <RotateCcw className="w-10 h-10 text-aether-cyan" />
                    </motion.div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mb-4">
                        RETURNS & <span className="text-aether-cyan">REFUNDS</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Hassle-free returns within 30 days. Your satisfaction is our priority.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 mb-20">
                    {/* Return Form */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                        <h2 className="text-2xl font-orbitron font-bold mb-6">
                            Request a <span className="text-aether-cyan">Return</span>
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Order ID *</label>
                                <input
                                    type="text"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    placeholder="AE-2025-12345"
                                    required
                                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Email Address *</label>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    required
                                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Reason for Return *</label>
                                <select
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    required
                                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-aether-cyan"
                                >
                                    <option value="">Select a reason...</option>
                                    {returnReasons.map((r, i) => (
                                        <option key={i} value={r} className="bg-aether-black">{r}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold mb-2">Additional Details</label>
                                <textarea
                                    rows={4}
                                    placeholder="Please provide any additional information..."
                                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors"
                            >
                                SUBMIT RETURN REQUEST
                            </button>
                        </form>
                    </div>

                    {/* Return Policy */}
                    <div className="space-y-8">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                            <h2 className="text-2xl font-orbitron font-bold mb-6">
                                Return <span className="text-aether-cyan">Policy</span>
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-aether-cyan flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-bold mb-1">30-Day Return Window</p>
                                        <p className="text-sm text-gray-400">Returns accepted within 30 days of delivery</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-aether-cyan flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-bold mb-1">Free Return Shipping</p>
                                        <p className="text-sm text-gray-400">We provide prepaid return labels</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-aether-cyan flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-bold mb-1">Full Refund Guarantee</p>
                                        <p className="text-sm text-gray-400">100% refund to original payment method</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-aether-cyan flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-bold mb-1">No Restocking Fees</p>
                                        <p className="text-sm text-gray-400">We never charge restocking fees</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                            <h3 className="text-xl font-orbitron font-bold mb-4">
                                <span className="text-aether-cyan">Important</span> Notes
                            </h3>
                            <div className="space-y-3 text-sm text-gray-400">
                                <div className="flex items-start gap-3">
                                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                                    <p>Items must be in original condition with all packaging</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                                    <p>Opened software or digital products cannot be returned</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Clock className="w-4 h-4 text-aether-cyan flex-shrink-0 mt-0.5" />
                                    <p>Refunds typically process within 5-7 business days</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Return Process */}
                <div className="mb-20">
                    <h2 className="text-3xl font-orbitron font-bold mb-12 text-center">
                        How the <span className="text-aether-cyan">Return Process</span> Works
                    </h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {returnProcess.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="relative mb-6">
                                    <div className="w-20 h-20 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto">
                                        <step.icon className="w-10 h-10 text-aether-cyan" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-aether-cyan text-black rounded-full flex items-center justify-center font-bold">
                                        {index + 1}
                                    </div>
                                </div>
                                <h3 className="font-orbitron font-bold mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-400">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Contact Support */}
                <div className="text-center bg-gradient-to-r from-aether-purple/20 to-aether-cyan/20 border border-aether-cyan/30 rounded-2xl p-4 md:p-8">
                    <h3 className="text-2xl font-orbitron font-bold mb-4">Need Help with Your Return?</h3>
                    <p className="text-gray-400 mb-6">Our customer service team is ready to assist you</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="tel:+1-800-AETHER" className="px-6 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors">
                            CALL +1-800-AETHER
                        </a>
                        <a href="mailto:returns@aether.tech" className="px-6 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-colors">
                            EMAIL RETURNS TEAM
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Returns;
