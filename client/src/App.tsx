import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';

import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Footer from './components/Footer';

import Holograms from './pages/Holograms';
import Wearables from './pages/Wearables';
import About from './pages/About';
import PlaceholderPage from './pages/PlaceholderPage';
import Contact from './pages/Contact';
import SupportChat from './components/SupportChat';
import OrderStatus from './pages/OrderStatus';
import Warranty from './pages/Warranty';
import Returns from './pages/Returns';
import Careers from './pages/Careers';
import Support from './pages/Support';
import Profile from './pages/Profile';
import Reviews from './pages/Reviews';
import Messages from './pages/Messages';

const App = () => {
    return (
        <CartProvider>
            <Router>
                <div className="min-h-screen bg-aether-black text-white selection:bg-aether-cyan selection:text-black flex flex-col">
                    <Navbar />
                    <CartDrawer />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/shop" element={<Shop />} />
                            <Route path="/shop/:id" element={<ProductDetails />} />
                            <Route path="/checkout" element={<Checkout />} />

                            {/* Real Pages */}
                            <Route path="/holograms" element={<Holograms />} />
                            <Route path="/wearables" element={<Wearables />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/order-status" element={<OrderStatus />} />
                            <Route path="/warranty" element={<Warranty />} />
                            <Route path="/returns" element={<Returns />} />
                            <Route path="/reviews" element={<Reviews />} />
                            <Route path="/messages" element={<Messages />} />

                            {/* Placeholder Routes */}
                            <Route path="/careers" element={<Careers />} />
                            <Route path="/support" element={<Support />} />
                            <Route path="/privacy" element={<PlaceholderPage />} />
                            <Route path="/terms" element={<PlaceholderPage />} />
                            <Route path="/profile" element={<Profile />} />
                        </Routes>
                    </main>
                    <Footer />
                    <SupportChat />
                </div>
            </Router>
        </CartProvider>
    );
};

export default App;
