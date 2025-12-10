import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, CheckCircle, Truck, MapPin, Clock } from 'lucide-react';

const OrderStatus = () => {
    const [orderId, setOrderId] = useState('');
    const [orderData, setOrderData] = useState<any>(null);

    const handleSearch = () => {
        // Simulate order lookup
        if (orderId.trim()) {
            setOrderData({
                id: orderId,
                status: 'In Transit',
                estimatedDelivery: 'Dec 12, 2025',
                items: [
                    { name: 'Quantum Phone Prime', quantity: 1, price: 2041 },
                ],
                total: 2041,
                timeline: [
                    { status: 'Order Placed', date: 'Dec 8, 2025', completed: true },
                    { status: 'Processing', date: 'Dec 8, 2025', completed: true },
                    { status: 'Shipped', date: 'Dec 9, 2025', completed: true },
                    { status: 'In Transit', date: 'Dec 9, 2025', completed: true },
                    { status: 'Out for Delivery', date: 'Dec 12, 2025', completed: false },
                    { status: 'Delivered', date: 'Dec 12, 2025', completed: false },
                ]
            });
        }
    };

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-4 md:px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-orbitron font-bold mb-4">
                        ORDER <span className="text-aether-cyan">STATUS</span>
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base">Track your neural shipment in real-time</p>
                </div>

                {/* Search Box */}
                <div className="mb-12">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <input
                            type="text"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Enter your order ID (e.g., AE-2025-12345)"
                            className="flex-1 bg-white/5 border border-white/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan"
                        />
                        <button
                            onClick={handleSearch}
                            className="px-6 sm:px-8 py-4 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            <Search className="w-5 h-5" />
                            <span className="hidden sm:inline">TRACK</span>
                            <span className="sm:hidden">TRACK</span>
                        </button>
                    </div>
                </div>

                {/* Order Details */}
                {orderData && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        {/* Status Card */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                                <div>
                                    <h2 className="text-2xl font-orbitron font-bold mb-2">Order #{orderData.id}</h2>
                                    <p className="text-gray-400">Status: <span className="text-aether-cyan font-bold">{orderData.status}</span></p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-400 mb-1">Estimated Delivery</p>
                                    <p className="text-xl font-bold text-aether-cyan">{orderData.estimatedDelivery}</p>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="space-y-4">
                                {orderData.timeline.map((step: any, index: number) => (
                                    <div key={index} className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.completed ? 'bg-aether-cyan text-black' : 'bg-white/10 text-gray-500'
                                            }`}>
                                            {step.completed ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                        </div>
                                        <div className="flex-1">
                                            <p className={`font-bold ${step.completed ? 'text-white' : 'text-gray-500'}`}>
                                                {step.status}
                                            </p>
                                            <p className="text-sm text-gray-500">{step.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Items */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                            <h3 className="text-xl font-orbitron font-bold mb-6 flex items-center gap-2">
                                <Package className="w-5 h-5 text-aether-cyan" />
                                Order Items
                            </h3>
                            <div className="space-y-4">
                                {orderData.items.map((item: any, index: number) => (
                                    <div key={index} className="flex justify-between items-center py-4 border-b border-white/10 last:border-0">
                                        <div>
                                            <p className="font-bold">{item.name}</p>
                                            <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                                        </div>
                                        <p className="font-bold text-aether-cyan">${item.price}</p>
                                    </div>
                                ))}
                                <div className="flex justify-between items-center pt-4 text-xl font-bold">
                                    <span>Total</span>
                                    <span className="text-aether-cyan">${orderData.total}</span>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                            <h3 className="text-xl font-orbitron font-bold mb-6 flex items-center gap-2">
                                <Truck className="w-5 h-5 text-aether-cyan" />
                                Shipping Information
                            </h3>
                            <div className="space-y-4 text-gray-400">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-aether-cyan mt-1" />
                                    <div>
                                        <p className="font-bold text-white mb-1">Delivery Address</p>
                                        <p>Neo Silicon Valley</p>
                                        <p>Sector 7, Floor 88</p>
                                        <p>CA 94088, USA</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Demo Info */}
                {!orderData && (
                    <div className="text-center text-gray-500 mt-12">
                        <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />
                        <p>Enter any order ID to see a demo tracking result</p>
                        <p className="text-sm mt-2">Try: AE-2025-12345</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default OrderStatus;
