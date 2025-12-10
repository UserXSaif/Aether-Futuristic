import { motion } from 'framer-motion';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<typeof products>([]);
    const { toggleCart, items } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Search functionality
    useEffect(() => {
        if (searchQuery.trim()) {
            const filtered = products.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setSearchResults(filtered);
        } else {
            setSearchResults([]);
        }
    }, [searchQuery]);

    const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            // Navigate to shop page - the shop page will need to handle search
            navigate('/shop');
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const handleSearchResultClick = (productId: number) => {
        navigate(`/shop/${productId}`);
        setIsSearchOpen(false);
        setSearchQuery('');
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-aether-black/80 backdrop-blur-lg border-b border-aether-glassBorder' : 'bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <img src="/assets/logo.png" alt="Aether Logo" className="h-10 w-10 object-contain drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                        <span className="text-2xl font-orbitron font-bold tracking-widest text-white group-hover:text-aether-cyan transition-colors duration-300">
                            AETHER
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {['Shop', 'Holograms', 'Wearables', 'About', 'Contact'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item.toLowerCase()}`}
                                className="text-sm font-medium tracking-wide text-gray-300 hover:text-aether-cyan relative group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-aether-cyan group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className={`text-gray-300 hover:text-aether-cyan transition-colors ${isSearchOpen ? 'text-aether-cyan' : ''}`}
                        >
                            <Search className="w-5 h-5" />
                        </button>

                        <button
                            onClick={toggleCart}
                            className="text-gray-300 hover:text-aether-cyan transition-colors relative"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {items.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aether-purple opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-aether-purple"></span>
                                </span>
                            )}
                        </button>

                        <Link to="/profile" className="text-gray-300 hover:text-aether-cyan transition-colors">
                            <User className="w-5 h-5" />
                        </Link>

                        <button
                            className="md:hidden text-gray-300 hover:text-white"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Search Bar Overlay */}
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: isSearchOpen ? 'auto' : 0, opacity: isSearchOpen ? 1 : 0 }}
                    className="overflow-hidden bg-aether-black border-b border-aether-glassBorder"
                >
                    <div className="container mx-auto px-6 py-4">
                        <input
                            type="text"
                            placeholder="Search quantum assets..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleSearchSubmit}
                            className="w-full bg-transparent border-none text-xl font-orbitron text-white focus:outline-none placeholder-gray-600"
                            autoFocus={isSearchOpen}
                        />

                        {/* Search Results Dropdown */}
                        {searchQuery && searchResults.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 max-h-96 overflow-y-auto"
                            >
                                <p className="text-xs text-gray-500 mb-3">
                                    Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                                </p>
                                <div className="grid gap-3">
                                    {searchResults.slice(0, 5).map((product) => (
                                        <motion.div
                                            key={product.id}
                                            whileHover={{ x: 5 }}
                                            onClick={() => handleSearchResultClick(product.id)}
                                            className="flex items-center gap-4 p-3 bg-aether-glass border border-aether-glassBorder rounded-lg hover:border-aether-cyan/50 cursor-pointer transition-all"
                                        >
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-12 h-12 object-contain"
                                            />
                                            <div className="flex-1">
                                                <h4 className="text-sm font-bold text-white">{product.name}</h4>
                                                <p className="text-xs text-gray-400">{product.category}</p>
                                            </div>
                                            <span className="text-aether-cyan font-bold">${product.price}</span>
                                        </motion.div>
                                    ))}
                                </div>
                                {searchResults.length > 5 && (
                                    <button
                                        onClick={() => {
                                            navigate('/shop');
                                            setIsSearchOpen(false);
                                            setSearchQuery('');
                                        }}
                                        className="mt-3 w-full py-2 text-sm text-aether-cyan hover:text-white transition-colors"
                                    >
                                        View all {searchResults.length} results →
                                    </button>
                                )}
                            </motion.div>
                        )}

                        {/* No Results */}
                        {searchQuery && searchResults.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-4 text-center py-8"
                            >
                                <p className="text-gray-500">No products found for "{searchQuery}"</p>
                                <button
                                    onClick={() => {
                                        navigate('/shop');
                                        setIsSearchOpen(false);
                                        setSearchQuery('');
                                    }}
                                    className="mt-3 text-sm text-aether-cyan hover:text-white transition-colors"
                                >
                                    Browse all products →
                                </button>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed inset-0 top-[72px] z-40 bg-black/95 backdrop-blur-xl md:hidden"
                >
                    <div className="p-6 flex flex-col gap-6 text-center">
                        {['Shop', 'Holograms', 'Wearables', 'About', 'Contact'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item.toLowerCase()}`}
                                className="text-2xl font-orbitron font-bold text-gray-300 hover:text-aether-cyan transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.toUpperCase()}
                            </Link>
                        ))}
                        <Link
                            to="/profile"
                            className="text-xl font-orbitron font-bold text-gray-300 hover:text-aether-cyan transition-colors mt-8"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            ACCOUNT
                        </Link>
                    </div>
                </motion.div>
            )}
        </>
    );
};

export default Navbar;

