import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ShoppingBag, Minus, Plus, RotateCw, Hand, Tag, Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === Number(id));
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [is360Active, setIs360Active] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [promoCode, setPromoCode] = useState('');
    const [appliedPromo, setAppliedPromo] = useState<{ code: string, discount: number } | null>(null);
    const [promoError, setPromoError] = useState('');

    // For manual rotation
    const x = useMotionValue(0);
    const rotateY = useTransform(x, [-200, 200], [-180, 180]);

    // Valid promo codes
    const validPromoCodes: { [key: string]: number } = {
        'AETHER20': 20,
        'CYBER15': 15,
        'FUTURE10': 10,
        'WELCOME25': 25
    };

    const increaseQuantity = () => setQuantity(prev => prev + 1);
    const decreaseQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

    const toggle360View = () => {
        setIs360Active(!is360Active);
        if (!is360Active) {
            x.set(0); // Reset rotation when activating
        }
    };

    const applyPromoCode = () => {
        const code = promoCode.toUpperCase().trim();
        if (validPromoCodes[code]) {
            setAppliedPromo({ code, discount: validPromoCodes[code] });
            setPromoError('');
        } else {
            setPromoError('Invalid promo code');
            setAppliedPromo(null);
        }
    };

    const removePromoCode = () => {
        setAppliedPromo(null);
        setPromoCode('');
        setPromoError('');
    };

    const calculatePrice = () => {
        if (!product) return 0;
        const basePrice = product.price * quantity;
        if (appliedPromo) {
            return basePrice - (basePrice * appliedPromo.discount / 100);
        }
        return basePrice;
    };

    if (!product) {
        return (
            <div className="pt-32 pb-20 min-h-screen container mx-auto px-6 flex flex-col items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <div className="w-32 h-32 bg-aether-cyan/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-16 h-16 text-aether-cyan" />
                    </div>
                    <h1 className="text-4xl font-orbitron font-bold mb-4">
                        COMING <span className="text-aether-cyan">SOON</span>
                    </h1>
                    <p className="text-gray-400 mb-8">This product will be available in the near future.</p>
                    <a href="/shop" className="px-8 py-3 bg-aether-cyan text-black font-bold tracking-wider hover:bg-white transition-colors inline-block">
                        BROWSE OTHER PRODUCTS
                    </a>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 min-h-screen container mx-auto px-4 md:px-6 overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
                {/* Product Image / Visual */}
                <div className="lg:w-1/2 w-full relative h-[300px] md:h-[400px] lg:h-[500px] flex items-center justify-center">
                    {/* Background Elements */}
                    <motion.div
                        className="absolute inset-0 bg-aether-purple/10 blur-[100px] rounded-full"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />

                    {/* Rotating Ring */}
                    <motion.div
                        className="absolute inset-0 border-2 border-aether-cyan/20 rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    />

                    <motion.div
                        className={`relative z-10 w-full max-w-md h-full bg-gradient-to-tr from-gray-900 to-black border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden ${is360Active ? 'cursor-grab active:cursor-grabbing' : ''}`}
                        initial={{ rotateY: 90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        {/* Background Category Letter */}
                        <div className="text-6xl md:text-8xl font-orbitron text-white/5 absolute top-10 left-10">
                            {product.category.toUpperCase().slice(0, 1)}
                        </div>

                        {/* Grid Pattern Overlay */}
                        <div className="absolute inset-0 opacity-10" style={{
                            backgroundImage: `
                                linear-gradient(to right, rgba(0,240,255,0.1) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(0,240,255,0.1) 1px, transparent 1px)
                            `,
                            backgroundSize: '30px 30px'
                        }} />

                        {/* Product Image with 3D Effect */}
                        <motion.div
                            className="relative z-20"
                            animate={is360Active ? {} : {
                                y: [-10, 10, -10],
                                rotateY: [0, 5, -5, 0]
                            }}
                            transition={is360Active ? {} : {
                                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                                rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                            }}
                            drag={is360Active ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.2}
                            dragMomentum={false}
                            onDragStart={() => setIsDragging(true)}
                            onDragEnd={() => setIsDragging(false)}
                            onDrag={(_, info) => {
                                if (is360Active) {
                                    x.set(info.offset.x);
                                }
                            }}
                            style={is360Active ? { rotateY } : {}}
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_0_50px_rgba(0,240,255,0.4)] select-none pointer-events-none"
                                style={{ filter: 'drop-shadow(0 0 30px rgba(0,240,255,0.3))' }}
                                draggable={false}
                            />
                        </motion.div>

                        {/* Floating Particles */}
                        {!is360Active && [...Array(8)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1 h-1 bg-aether-cyan/50 rounded-full"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                }}
                                animate={{
                                    y: [0, -50, 0],
                                    opacity: [0, 1, 0],
                                }}
                                transition={{
                                    duration: 3 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2,
                                }}
                            />
                        ))}

                        {/* 360 View Controls */}
                        <motion.button
                            onClick={toggle360View}
                            className={`absolute bottom-4 right-4 px-3 py-1 border rounded-full backdrop-blur-sm transition-all flex items-center gap-2 ${is360Active
                                ? 'bg-aether-cyan/20 border-aether-cyan text-aether-cyan'
                                : 'bg-aether-cyan/10 border-aether-cyan/30 text-aether-cyan hover:bg-aether-cyan/20'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {is360Active ? (
                                <>
                                    <Hand className="w-3 h-3" />
                                    <span className="text-xs font-bold tracking-wider">DRAG TO ROTATE</span>
                                </>
                            ) : (
                                <>
                                    <RotateCw className="w-3 h-3" />
                                    <span className="text-xs font-bold tracking-wider">360° VIEW</span>
                                </>
                            )}
                        </motion.button>

                        {/* Instruction Overlay when 360 is active */}
                        {is360Active && !isDragging && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/80 border border-aether-cyan/50 rounded-full backdrop-blur-sm"
                            >
                                <p className="text-xs text-aether-cyan font-medium flex items-center gap-2">
                                    <Hand className="w-3 h-3" />
                                    Drag left or right to rotate
                                </p>
                            </motion.div>
                        )}
                    </motion.div>
                </div>



                {/* Details */}
                <div className="lg:w-1/2 w-full space-y-8">
                    <div>
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-4xl md:text-5xl font-orbitron font-bold mb-4"
                        >
                            {product.name}
                        </motion.h1>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="px-3 py-1 border border-aether-cyan/30 rounded text-aether-cyan">{product.category.toUpperCase()}</span>
                            <span>Rating: {product.rating}/5.0</span>
                        </div>
                    </div>

                    <p className="text-lg text-gray-300 leading-relaxed max-w-lg border-l-4 border-aether-purple pl-6">
                        {product.description} Engineered for the future generation of users.
                    </p>

                    <div className="grid grid-cols-3 gap-4">
                        {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="p-4 bg-white/5 rounded border border-white/5 text-center">
                                <p className="text-xs text-gray-500 uppercase mb-1">{key}</p>
                                <p className="font-bold text-sm truncate">{value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4 pt-6 border-t border-white/10">
                        {/* Quantity Selector */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                            <span className="text-gray-400 text-sm uppercase tracking-wider">Quantity:</span>
                            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-2 py-2 w-fit">
                                <button
                                    onClick={decreaseQuantity}
                                    className="p-2 hover:bg-white/10 rounded transition-colors"
                                    aria-label="Decrease quantity"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-12 text-center font-bold font-orbitron">{quantity}</span>
                                <button
                                    onClick={increaseQuantity}
                                    className="p-2 hover:bg-white/10 rounded transition-colors"
                                    aria-label="Increase quantity"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Promo Code Section */}
                        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <Tag className="w-4 h-4 text-aether-cyan" />
                                <span className="text-sm font-bold">Have a Promo Code?</span>
                            </div>
                            {!appliedPromo ? (
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        placeholder="Enter code"
                                        className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-aether-cyan"
                                    />
                                    <button
                                        onClick={applyPromoCode}
                                        className="px-4 py-2 bg-aether-cyan text-black font-bold text-sm rounded hover:bg-white transition-colors"
                                    >
                                        APPLY
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded px-3 py-2">
                                    <div className="flex items-center gap-2">
                                        <Check className="w-4 h-4 text-green-400" />
                                        <span className="text-sm text-green-400 font-bold">{appliedPromo.code}</span>
                                        <span className="text-xs text-green-400">(-{appliedPromo.discount}%)</span>
                                    </div>
                                    <button
                                        onClick={removePromoCode}
                                        className="text-red-400 hover:text-red-300"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                            {promoError && (
                                <p className="text-red-400 text-xs mt-2">{promoError}</p>
                            )}
                            <div className="mt-2 text-xs text-gray-500">
                                Try: AETHER20, CYBER15, FUTURE10, WELCOME25
                            </div>
                        </div>

                        {/* Price and Add to Cart */}
                        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Subtotal:</span>
                                    <span>${(product.price * quantity).toFixed(2)}</span>
                                </div>
                                {appliedPromo && (
                                    <div className="flex justify-between text-sm text-green-400">
                                        <span>Discount ({appliedPromo.discount}%):</span>
                                        <span>-${((product.price * quantity * appliedPromo.discount) / 100).toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-2xl font-bold font-orbitron text-aether-cyan border-t border-white/10 pt-2">
                                    <span>Total:</span>
                                    <span>${calculatePrice().toFixed(2)}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => addToCart({ ...product, id: product.id.toString(), quantity, image: product.image })}
                                className="w-full py-4 bg-white text-black font-bold tracking-widest hover:bg-aether-cyan transition-colors flex items-center justify-center gap-2"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                ADD TO NEURAL CART
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reviews and Ratings Section */}
            <div className="mt-20 max-w-6xl mx-auto">
                <h2 className="text-3xl font-orbitron font-bold mb-8">
                    Customer <span className="text-aether-cyan">Reviews</span>
                </h2>

                {/* Rating Summary */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8 text-center">
                        <div className="text-5xl font-bold font-orbitron text-aether-cyan mb-2">
                            {product.rating}
                        </div>
                        <div className="flex justify-center gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <svg
                                    key={star}
                                    className={`w-6 h-6 ${star <= Math.floor(product.rating) ? 'text-aether-cyan fill-current' : 'text-gray-600'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            ))}
                        </div>
                        <p className="text-gray-400 text-sm">Based on 247 reviews</p>
                    </div>

                    <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                        <div className="space-y-3">
                            {[5, 4, 3, 2, 1].map((stars) => {
                                const percentage = stars === 5 ? 75 : stars === 4 ? 15 : stars === 3 ? 7 : stars === 2 ? 2 : 1;
                                return (
                                    <div key={stars} className="flex items-center gap-4">
                                        <span className="text-sm w-12">{stars} star</span>
                                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-aether-cyan rounded-full"
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                        <span className="text-sm text-gray-400 w-12 text-right">{percentage}%</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6 mb-12">
                    {[
                        {
                            name: 'Alex Chen',
                            rating: 5,
                            date: 'Dec 5, 2025',
                            verified: true,
                            title: 'Absolutely Revolutionary!',
                            review: 'This product exceeded all my expectations. The build quality is exceptional and the neural interface is incredibly responsive. Worth every credit!'
                        },
                        {
                            name: 'Sarah Martinez',
                            rating: 5,
                            date: 'Dec 3, 2025',
                            verified: true,
                            title: 'Best purchase this year',
                            review: 'The quantum processing is mind-blowing. Setup was seamless and the customer support team was incredibly helpful. Highly recommend!'
                        },
                        {
                            name: 'Jordan Kim',
                            rating: 4,
                            date: 'Nov 28, 2025',
                            verified: true,
                            title: 'Great product, minor issues',
                            review: 'Overall fantastic device. The only reason I\'m giving 4 stars instead of 5 is the battery life could be better. Everything else is perfect.'
                        }
                    ].map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6"
                        >
                            <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-aether-cyan/20 rounded-full flex items-center justify-center font-bold text-aether-cyan flex-shrink-0">
                                        {review.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <p className="font-bold">{review.name}</p>
                                            {review.verified && (
                                                <span className="text-xs bg-aether-cyan/20 text-aether-cyan px-2 py-0.5 rounded whitespace-nowrap">
                                                    Verified Purchase
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-400">{review.date}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            className={`w-4 h-4 ${star <= review.rating ? 'text-aether-cyan fill-current' : 'text-gray-600'}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <h3 className="font-bold text-base md:text-lg mb-2">{review.title}</h3>
                            <p className="text-gray-300 text-sm md:text-base">{review.review}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Write a Review */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-8">
                    <h3 className="text-2xl font-orbitron font-bold mb-6">
                        Write a <span className="text-aether-cyan">Review</span>
                    </h3>
                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Review submitted! Thank you for your feedback.'); }}>
                        <div>
                            <label className="block text-sm font-bold mb-2">Your Rating *</label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        className="text-gray-600 hover:text-aether-cyan transition-colors"
                                    >
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Review Title *</label>
                            <input
                                type="text"
                                placeholder="Sum up your experience"
                                required
                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Your Review *</label>
                            <textarea
                                rows={5}
                                placeholder="Share your thoughts about this product..."
                                required
                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-aether-cyan resize-none"
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold mb-2">Your Name *</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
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
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors"
                        >
                            SUBMIT REVIEW
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
