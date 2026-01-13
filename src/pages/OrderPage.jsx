import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import CartFloatingButton from '../components/Cart/CartFloatingButton';
import CheckoutModal from '../components/Cart/CheckoutModal';
import { Search, ArrowLeft, Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

const OrderPage = () => {
    const { clientId } = useParams();
    const navigate = useNavigate();
    // Categories context
    const { clients, products, categories, addToCart, cart, clearCart } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Quantity Modal State
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    // Cart Modal State
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    const client = clients.find(c => c.id === parseInt(clientId));

    // Reset Cart on Unmount or Back
    // We want to clear when we LEAVE this entire flow, usually 'back' to clients.
    // Using useEffect cleanup might clear it if we just go to a sub-route (unlikely here) or modal (modals stay on page).
    // Safe to clear on mount to ensure fresh start, AND explicitly on back.
    useEffect(() => {
        // Clear on entry to ensure no stale data from previous client
        clearCart();
        return () => {
            // Optional: Clear on exit? 
            // If we want to persist while in checkout modal (which is child), this is fine.
            // But if we navigate back to /clients, we want it gone.
            clearCart();
        };
    }, [clientId]);
    // Dependency on clientId means if we switch client, it clears.

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [products, searchTerm, selectedCategory]);

    const cartTotal = useMemo(() => {
        return cart.reduce((acc, item) => acc + ((item.price || 0) * item.quantity), 0);
    }, [cart]);

    if (!client) return <div>Client not found</div>;

    const handleProductClick = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
    };

    const confirmAddToCart = (e) => {
        e.preventDefault();
        if (selectedProduct) {
            addToCart(selectedProduct, Number(quantity));
            setSelectedProduct(null);
        }
    };

    const incrementQty = () => setQuantity(prev => Number(prev) + 1);
    const decrementQty = () => setQuantity(prev => Math.max(1, Number(prev) - 1));

    return (
        <div className="pb-32">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate('/clients')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">New Order</h1>
                    <p className="text-emerald-600 font-medium">{client.businessName}</p>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="mb-8 space-y-4">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    />
                </div>

                <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
                    {["All", ...categories].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={clsx(
                                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                                selectedCategory === cat
                                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAdd={() => { setSelectedProduct(product); setQuantity(1); }}
                    />
                ))}
            </div>

            {/* Floating Cart Button */}
            {cart.length > 0 && (
                <CartFloatingButton
                    cartCount={cart.length}
                    totalPrice={cartTotal}
                    onClick={() => setIsCheckoutOpen(true)}
                />
            )}

            {/* Add To Cart Step Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
                        <h2 className="text-xl font-bold mb-1 truncate">{selectedProduct.name}</h2>
                        <p className="text-gray-500 mb-6">${selectedProduct.price.toFixed(2)} / {selectedProduct.unit}</p>

                        <form onSubmit={(e) => { e.preventDefault(); addToCart(selectedProduct, Number(quantity)); setSelectedProduct(null); }}>
                            <div className="mb-6 flex flex-col items-center">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                                <div className="flex items-center gap-4 w-full justify-between">
                                    <button
                                        type="button"
                                        onClick={() => setQuantity(prev => Math.max(1, Number(prev) - 1))}
                                        className="w-16 h-16 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors flex-shrink-0"
                                    >
                                        <Minus size={28} />
                                    </button>
                                    <input
                                        type="number"
                                        min="1"
                                        value={quantity}
                                        onChange={(e) => setQuantity(e.target.value)}
                                        className="flex-1 h-16 rounded-2xl border border-gray-200 text-3xl font-bold text-center mx-2 outline-none focus:border-emerald-500 w-full min-w-[3rem]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setQuantity(prev => Number(prev) + 1)}
                                        className="w-16 h-16 rounded-2xl bg-emerald-50 hover:bg-emerald-100 flex items-center justify-center text-emerald-600 transition-colors flex-shrink-0"
                                    >
                                        <Plus size={28} />
                                    </button>
                                </div>
                            </div>

                            <div className="text-center mb-6 p-4 bg-emerald-50 rounded-2xl">
                                <span className="text-sm text-gray-500 font-medium">Total Price</span>
                                <div className="text-3xl font-bold text-emerald-600 mt-1">
                                    ${(selectedProduct.price * Math.max(0, quantity)).toFixed(2)}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setSelectedProduct(null)}
                                    className="flex-1 py-4 rounded-xl border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 text-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-4 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 active:scale-95 transition-transform text-lg"
                                >
                                    Add Order
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Checkout Modal */}
            {isCheckoutOpen && (
                <CheckoutModal
                    onClose={() => setIsCheckoutOpen(false)}
                    client={client}
                />
            )}
        </div>
    );
};

export default OrderPage;
