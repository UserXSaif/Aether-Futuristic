import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, CreditCard, ShoppingBag, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// Types
type CheckoutStep = 'address' | 'payment' | 'confirmation';

const Checkout = () => {
    const { items, total } = useCart();
    const [step, setStep] = useState<CheckoutStep>('address');

    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '',
        address: '', city: '', zip: '', country: '',
        paymentMethod: 'card' // card, online, cod
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAddressSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
    };

    const handlePaymentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('confirmation');
    };

    if (items.length === 0 && step !== 'confirmation') {
        return (
            <div className="pt-32 min-h-screen container mx-auto px-6 text-center">
                <h1 className="text-3xl font-orbitron mb-4">YOUR CART IS EMPTY</h1>
                <Link to="/shop" className="text-aether-cyan hover:underline">Return to Shop</Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 min-h-screen bg-aether-black relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">

                <h1 className="text-4xl font-orbitron font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    SECURE CHECKOUT
                </h1>

                {/* Steps Indicator */}
                <div className="flex justify-center mb-12">
                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 ${step === 'address' ? 'text-aether-cyan' : 'text-gray-500'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${step === 'address' || step === 'payment' || step === 'confirmation' ? 'border-aether-cyan bg-aether-cyan/10' : 'border-gray-700'}`}>1</div>
                            <span className="text-sm font-bold uppercase">Shipping</span>
                        </div>
                        <div className="w-12 h-[1px] bg-gray-700" />
                        <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-aether-cyan' : 'text-gray-500'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${step === 'payment' || step === 'confirmation' ? 'border-aether-cyan bg-aether-cyan/10' : 'border-gray-700'}`}>2</div>
                            <span className="text-sm font-bold uppercase">Payment</span>
                        </div>
                        <div className="w-12 h-[1px] bg-gray-700" />
                        <div className={`flex items-center gap-2 ${step === 'confirmation' ? 'text-aether-cyan' : 'text-gray-500'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${step === 'confirmation' ? 'border-aether-cyan bg-aether-cyan/10' : 'border-gray-700'}`}>3</div>
                            <span className="text-sm font-bold uppercase">Confirm</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Main Form Area */}
                    <div className="lg:w-2/3">
                        {step === 'address' && (
                            <motion.form
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onSubmit={handleAddressSubmit}
                                className="space-y-6 bg-white/5 p-8 rounded-xl border border-white/10"
                            >
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs text-gray-400 uppercase tracking-widest">First Name</label>
                                        <input name="firstName" required onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded p-3 focus:outline-none focus:border-aether-cyan transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs text-gray-400 uppercase tracking-widest">Last Name</label>
                                        <input name="lastName" required onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded p-3 focus:outline-none focus:border-aether-cyan transition-colors" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400 uppercase tracking-widest">Email Address</label>
                                    <input name="email" type="email" required onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded p-3 focus:outline-none focus:border-aether-cyan transition-colors" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400 uppercase tracking-widest">Street Address</label>
                                    <input name="address" required onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded p-3 focus:outline-none focus:border-aether-cyan transition-colors" />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs text-gray-400 uppercase tracking-widest">City</label>
                                        <input name="city" required onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded p-3 focus:outline-none focus:border-aether-cyan transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs text-gray-400 uppercase tracking-widest">Postal Code</label>
                                        <input name="zip" required onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded p-3 focus:outline-none focus:border-aether-cyan transition-colors" />
                                    </div>
                                </div>

                                <button type="submit" className="w-full py-4 bg-aether-cyan text-black font-bold tracking-widest hover:bg-white transition-colors mt-8">
                                    PROCEED TO PAYMENT
                                </button>
                            </motion.form>
                        )}

                        {step === 'payment' && (
                            <motion.form
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onSubmit={handlePaymentSubmit}
                                className="space-y-8 bg-white/5 p-8 rounded-xl border border-white/10"
                            >
                                <h3 className="font-orbitron font-bold text-xl mb-6">SELECT PAYMENT METHOD</h3>

                                <div className="space-y-4">
                                    <label className={`flex items-center gap-4 p-4 border rounded cursor-pointer transition-all ${formData.paymentMethod === 'card' ? 'border-aether-cyan bg-aether-cyan/5' : 'border-white/10 hover:border-white/30'}`}>
                                        <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleInputChange} className="accent-aether-cyan" />
                                        <CreditCard className="w-6 h-6 text-gray-300" />
                                        <div>
                                            <span className="font-bold block">Credit / Debit Card</span>
                                            <span className="text-xs text-gray-400">Secure encrypted transaction</span>
                                        </div>
                                    </label>

                                    <label className={`flex items-center gap-4 p-4 border rounded cursor-pointer transition-all ${formData.paymentMethod === 'online' ? 'border-aether-cyan bg-aether-cyan/5' : 'border-white/10 hover:border-white/30'}`}>
                                        <input type="radio" name="paymentMethod" value="online" checked={formData.paymentMethod === 'online'} onChange={handleInputChange} className="accent-aether-cyan" />
                                        <ShoppingBag className="w-6 h-6 text-gray-300" />
                                        <div>
                                            <span className="font-bold block">Apple Pay / GPay</span>
                                            <span className="text-xs text-gray-400">Fast checkout</span>
                                        </div>
                                    </label>

                                    <label className={`flex items-center gap-4 p-4 border rounded cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-aether-cyan bg-aether-cyan/5' : 'border-white/10 hover:border-white/30'}`}>
                                        <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleInputChange} className="accent-aether-cyan" />
                                        <Truck className="w-6 h-6 text-gray-300" />
                                        <div>
                                            <span className="font-bold block">Cash on Delivery</span>
                                            <span className="text-xs text-gray-400">Pay when you receive</span>
                                        </div>
                                    </label>
                                </div>

                                <div className="flex gap-4 mt-8">
                                    <button type="button" onClick={() => setStep('address')} className="px-8 py-4 border border-white/10 text-white font-bold tracking-widest hover:bg-white/5 transition-colors">
                                        BACK
                                    </button>
                                    <button type="submit" className="flex-1 py-4 bg-aether-cyan text-black font-bold tracking-widest hover:bg-white transition-colors">
                                        CONFIRM ORDER
                                    </button>
                                </div>
                            </motion.form>
                        )}

                        {step === 'confirmation' && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white/5 p-12 rounded-xl border border-aether-cyan/30 text-center flex flex-col items-center"
                            >
                                <div className="w-24 h-24 bg-aether-cyan/20 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle className="w-12 h-12 text-aether-cyan" />
                                </div>
                                <h2 className="text-3xl font-orbitron font-bold mb-4">ORDER CONFIRMED</h2>
                                <p className="text-gray-400 mb-8 max-w-md">
                                    Thank you for shopping with AETHER. Your order ID is #HYPER-{Math.floor(Math.random() * 99999)}.
                                    A digital receipt has been sent to your neural inbox (${formData.email}).
                                </p>
                                <Link to="/" className="px-8 py-3 bg-white text-black font-bold hover:bg-aether-cyan transition-colors">
                                    RETURN TO HOME
                                </Link>
                            </motion.div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    {step !== 'confirmation' && (
                        <div className="lg:w-1/3">
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10 sticky top-24">
                                <h3 className="font-orbitron font-bold text-lg mb-6 pb-4 border-b border-white/10">ORDER SUMMARY</h3>

                                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="w-16 h-16 bg-black rounded border border-white/10 flex items-center justify-center overflow-hidden">
                                                <img src={item.image || '/assets/logo.png'} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm line-clamp-1">{item.name}</p>
                                                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                <p className="text-aether-cyan text-sm">${item.price * item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-2 pt-4 border-t border-white/10 text-sm">
                                    <div className="flex justify-between text-gray-400">
                                        <span>Subtotal</span>
                                        <span>${total}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Shipping</span>
                                        <span>Free</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-bold font-orbitron pt-4 text-white">
                                        <span>TOTAL</span>
                                        <span className="text-aether-cyan">${total}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Checkout;
