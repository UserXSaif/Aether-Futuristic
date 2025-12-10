import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-aether-black border-t border-aether-glassBorder relative overflow-hidden pt-20 pb-10">
            {/* Background Glow */}
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-aether-purple/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2 group">
                            <img src="/assets/logo.png" alt="Aether Logo" className="h-8 w-8 object-contain" />
                            <span className="text-2xl font-orbitron font-bold tracking-widest text-white">
                                AETHER
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Pioneering the future of interface technology.
                            We build the bridges between biological and digital existence.
                        </p>
                        <div className="flex items-center gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 rounded-full bg-white/5 hover:bg-aether-cyan hover:text-black transition-all duration-300">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-orbitron font-bold mb-6 text-lg">EXPLORE</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><Link to="/shop" className="hover:text-aether-cyan transition-colors">Neural Store</Link></li>
                            <li><Link to="/holograms" className="hover:text-aether-cyan transition-colors">Holograms</Link></li>
                            <li><Link to="/about" className="hover:text-aether-cyan transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-aether-cyan transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-orbitron font-bold mb-6 text-lg">SUPPORT</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><Link to="/support" className="hover:text-aether-cyan transition-colors">Help Center</Link></li>
                            <li><Link to="/order-status" className="hover:text-aether-cyan transition-colors">Order Status</Link></li>
                            <li><Link to="/warranty" className="hover:text-aether-cyan transition-colors">Warranty</Link></li>
                            <li><Link to="/returns" className="hover:text-aether-cyan transition-colors">Returns</Link></li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h4 className="font-orbitron font-bold mb-6 text-lg">CONTACT</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-aether-cyan" />
                                <a href="tel:+1-800-AETHER" className="hover:text-aether-cyan transition-colors">
                                    +1-800-AETHER (234-8437)
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-aether-cyan" />
                                <a href="mailto:support@aether.tech" className="hover:text-aether-cyan transition-colors">
                                    support@aether.tech
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-aether-cyan mt-1" />
                                <span>
                                    Neo Silicon Valley<br />
                                    Sector 7, Floor 88<br />
                                    CA 94088, USA
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© 2088 AETHER TECHNOLOGIES. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="hover:text-white">PRIVACY POLICY</Link>
                        <Link to="/terms" className="hover:text-white">TERMS OF SERVICE</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
