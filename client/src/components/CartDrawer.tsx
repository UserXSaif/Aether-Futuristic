import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const { isCartOpen, toggleCart, items, removeFromCart, total } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        toggleCart();
        navigate('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-aether-black border-l border-aether-glassBorder z-50 flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.5)]"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-aether-glass">
                            <h2 className="text-xl font-orbitron font-bold">NEURAL CART</h2>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                                        <ShoppingBag className="w-8 h-8 opacity-50" />
                                    </div>
                                    <p>Your inventory is empty.</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        className="flex gap-4 p-4 bg-white/5 rounded-lg border border-white/5"
                                    >
                                        <div className="w-20 h-20 bg-black rounded-md flex items-center justify-center border border-white/10">
                                            {/* Placeholder image */}
                                            <div className="w-10 h-10 bg-aether-cyan/20 rounded-full blur-md" />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="font-bold text-sm mb-1">{item.name}</h3>
                                            <p className="text-aether-cyan text-sm mb-2">${item.price}</p>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-2 bg-black px-2 py-1 rounded border border-white/10">
                                                    <button className="p-1 hover:text-aether-cyan"><Minus className="w-3 h-3" /></button>
                                                    <span className="text-xs">{item.quantity}</span>
                                                    <button className="p-1 hover:text-aether-cyan"><Plus className="w-3 h-3" /></button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="ml-auto text-gray-500 hover:text-red-500"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-aether-glass space-y-4">
                                <div className="flex justify-between items-center text-sm text-gray-400">
                                    <span>Subtotal</span>
                                    <span className="text-white">${total}</span>
                                </div>
                                <div className="flex justify-between items-center text-lg font-bold font-orbitron">
                                    <span>TOTAL</span>
                                    <span className="text-aether-cyan text-glow">${total}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-4 bg-aether-cyan text-black font-bold tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2"
                                >
                                    INITIATE CHECKOUT <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
export default CartDrawer;
