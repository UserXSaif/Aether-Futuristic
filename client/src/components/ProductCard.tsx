import { motion } from 'framer-motion';
import { Plus, Star } from 'lucide-react';
import { Product } from '../data/products';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <Link to={`/shop/${product.id}`} className="block h-full cursor-pointer">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative h-full bg-aether-glass backdrop-blur-sm border border-aether-glassBorder rounded-xl overflow-hidden hover:border-aether-cyan/50 transition-all duration-300 flex flex-col"
            >
                {/* Image Placeholder - Dynamic Gradient for now */}
                <div className="h-48 w-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-aether-cyan/5 group-hover:bg-aether-cyan/10 transition-colors" />
                    <motion.div
                        className="w-24 h-24 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-xs text-gray-500 z-10"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                    >
                        {/* In a real app, this would be the product image. Using a placeholder icon/text */}
                        <span className="font-orbitron">{product.category.toUpperCase()}</span>
                    </motion.div>

                    {/* Grid effect overlay */}
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                        <div className="overflow-hidden">
                            <h3 className="font-orbitron font-bold text-white tracking-wide truncate w-full">{product.name}</h3>
                            <p className="text-xs text-gray-400 uppercase tracking-widest">{product.category}</p>
                        </div>
                        <div className="flex items-center gap-1 text-yellow-500 shrink-0 ml-2">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-xs">{product.rating}</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-bold text-aether-cyan">${product.price}</span>
                        <div className="p-2 rounded-full bg-white/5 group-hover:bg-aether-cyan group-hover:text-black transition-colors border border-white/10">
                            <Plus className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-transparent group-hover:ring-aether-cyan/30 pointer-events-none transition-all duration-500" />
                <div className="absolute -inset-[1px] bg-gradient-to-r from-aether-cyan to-aether-purple opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-500 -z-10" />
            </motion.div>
        </Link>
    );
};

export default ProductCard;
