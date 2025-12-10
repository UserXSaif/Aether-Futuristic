import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Package, Heart, Settings, LogOut, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Profile = () => {
    const navigate = useNavigate();
    const [showEditModal, setShowEditModal] = useState(false);

    // Mock user data
    const user = {
        name: 'Alex Chen',
        email: 'alex.chen@example.com',
        phone: '+1 (555) 123-4567',
        address: 'Neo Silicon Valley, Sector 7, Floor 88, CA 94088',
        memberSince: 'January 2025'
    };

    const recentOrders = [
        { id: 'AE-2025-12345', date: 'Dec 8, 2025', total: 2041, status: 'In Transit' },
        { id: 'AE-2025-12344', date: 'Nov 15, 2025', total: 899, status: 'Delivered' },
        { id: 'AE-2025-12343', date: 'Oct 22, 2025', total: 1299, status: 'Delivered' }
    ];

    const handleEditProfile = () => {
        setShowEditModal(true);
    };

    const handleTrackOrders = () => {
        navigate('/order-status');
    };

    const handleMessages = () => {
        navigate('/messages');
    };

    const handleWishlist = () => {
        alert('Wishlist feature coming soon! You can browse products in the Shop section.');
        navigate('/shop');
    };

    const handleSettings = () => {
        alert('Settings: Here you can update your preferences, notifications, and account settings.');
    };

    const handleSignOut = () => {
        if (window.confirm('Are you sure you want to sign out?')) {
            alert('You have been signed out successfully!');
            navigate('/');
        }
    };

    const handleTrackOrder = (orderId: string) => {
        navigate(`/order-status?id=${orderId}`);
    };

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-4 md:px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto"
            >
                {/* Header */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 bg-aether-cyan/20 rounded-full flex items-center justify-center">
                            <User className="w-12 h-12 text-aether-cyan" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-orbitron font-bold mb-2">{user.name}</h1>
                            <p className="text-gray-400">Member since {user.memberSince}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleEditProfile}
                        className="px-6 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-colors flex items-center gap-2"
                    >
                        <Settings className="w-4 h-4" />
                        EDIT PROFILE
                    </button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Profile Info */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Contact Information */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h2 className="text-xl font-orbitron font-bold mb-6">Contact Info</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Mail className="w-5 h-5 text-aether-cyan mt-0.5" />
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase mb-1">Email</p>
                                        <p className="text-sm">{user.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Phone className="w-5 h-5 text-aether-cyan mt-0.5" />
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase mb-1">Phone</p>
                                        <p className="text-sm">{user.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-aether-cyan mt-0.5" />
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase mb-1">Address</p>
                                        <p className="text-sm">{user.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h2 className="text-xl font-orbitron font-bold mb-6">Quick Actions</h2>
                            <div className="space-y-3">
                                <button
                                    onClick={handleMessages}
                                    className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left"
                                >
                                    <MessageCircle className="w-5 h-5 text-aether-cyan" />
                                    <span>Messages</span>
                                    <span className="ml-auto bg-aether-cyan text-black text-xs font-bold px-2 py-0.5 rounded-full">3</span>
                                </button>
                                <button
                                    onClick={handleTrackOrders}
                                    className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left"
                                >
                                    <Package className="w-5 h-5 text-aether-cyan" />
                                    <span>Track Orders</span>
                                </button>
                                <button
                                    onClick={handleWishlist}
                                    className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left"
                                >
                                    <Heart className="w-5 h-5 text-aether-cyan" />
                                    <span>Wishlist</span>
                                </button>
                                <button
                                    onClick={handleSettings}
                                    className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-left"
                                >
                                    <Settings className="w-5 h-5 text-aether-cyan" />
                                    <span>Settings</span>
                                </button>
                                <button
                                    onClick={handleSignOut}
                                    className="w-full flex items-center gap-3 p-3 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition-colors text-left text-red-400"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Sign Out</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Orders & Activity */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Recent Orders */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-orbitron font-bold">Recent Orders</h2>
                                <button
                                    onClick={handleTrackOrders}
                                    className="text-aether-cyan text-sm font-bold hover:text-white transition-colors"
                                >
                                    VIEW ALL
                                </button>
                            </div>
                            <div className="space-y-4">
                                {recentOrders.map((order, index) => (
                                    <motion.div
                                        key={order.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white/5 rounded-lg border border-white/5 hover:border-aether-cyan/30 transition-all"
                                    >
                                        <div>
                                            <p className="font-bold mb-1">Order #{order.id}</p>
                                            <p className="text-sm text-gray-400">{order.date}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <p className="font-bold text-aether-cyan">${order.total}</p>
                                                <p className={`text-xs ${order.status === 'Delivered' ? 'text-green-400' : 'text-yellow-400'
                                                    }`}>
                                                    {order.status}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => handleTrackOrder(order.id)}
                                                className="px-4 py-2 bg-white/10 text-white text-sm font-bold rounded hover:bg-white/20 transition-colors whitespace-nowrap"
                                            >
                                                TRACK
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Account Stats */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                                <Package className="w-8 h-8 text-aether-cyan mx-auto mb-3" />
                                <p className="text-3xl font-bold font-orbitron mb-1">12</p>
                                <p className="text-sm text-gray-400">Total Orders</p>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                                <Heart className="w-8 h-8 text-aether-cyan mx-auto mb-3" />
                                <p className="text-3xl font-bold font-orbitron mb-1">8</p>
                                <p className="text-sm text-gray-400">Wishlist Items</p>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                                <div className="w-8 h-8 bg-aether-cyan/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <span className="text-aether-cyan font-bold">★</span>
                                </div>
                                <p className="text-3xl font-bold font-orbitron mb-1">5</p>
                                <p className="text-sm text-gray-400">Reviews Written</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Profile Modal */}
                {showEditModal && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-aether-black border border-white/20 rounded-2xl p-8 max-w-md w-full"
                        >
                            <h3 className="text-2xl font-orbitron font-bold mb-6">Edit Profile</h3>
                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Name</label>
                                    <input
                                        type="text"
                                        defaultValue={user.name}
                                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-aether-cyan"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Email</label>
                                    <input
                                        type="email"
                                        defaultValue={user.email}
                                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-aether-cyan"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        defaultValue={user.phone}
                                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-aether-cyan"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => {
                                        alert('Profile updated successfully!');
                                        setShowEditModal(false);
                                    }}
                                    className="flex-1 px-6 py-3 bg-aether-cyan text-black font-bold rounded-lg hover:bg-white transition-colors"
                                >
                                    SAVE CHANGES
                                </button>
                                <button
                                    onClick={() => setShowEditModal(false)}
                                    className="flex-1 px-6 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-colors"
                                >
                                    CANCEL
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default Profile;
