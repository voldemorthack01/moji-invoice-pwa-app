import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Search, Wifi, WifiOff, Plus } from 'lucide-react';
import clsx from 'clsx';

const Home = () => {
    const { products, categories, updateProduct, deleteProduct, addProduct, isOffline, toggleOffline } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Edit/Add State
    const [editingProduct, setEditingProduct] = useState(null); // If null, modal closed. If {} empty, adding. If populated, editing.
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Filter Logic
    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [products, searchTerm, selectedCategory]);

    const handleEditClick = (product) => {
        setEditingProduct({ ...product });
        setIsModalOpen(true);
    };

    const handleAddClick = () => {
        setEditingProduct({ name: '', price: '', unit: 'item', category: 'Rice & Grains', image: 'https://source.unsplash.com/random?food' });
        setIsModalOpen(true);
    };

    const handleDeleteClick = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            deleteProduct(id);
        }
    }

    const handleSave = (e) => {
        e.preventDefault();
        if (!editingProduct) return;

        const price = parseFloat(editingProduct.price) || 0;

        if (editingProduct.id) {
            // Update
            updateProduct(editingProduct.id, {
                ...editingProduct,
                price
            });
        } else {
            // Create
            addProduct({
                ...editingProduct,
                image: `https://source.unsplash.com/random?${editingProduct.name.split(' ')[0] || 'food'}`, // Simple dynamic image
                price
            });
        }
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    return (
        <div>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
                    <p className="text-gray-500">Manage your products</p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleOffline}
                        className={clsx(
                            "flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors w-fit",
                            isOffline ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                        )}
                    >
                        {isOffline ? <WifiOff size={18} className="mr-2" /> : <Wifi size={18} className="mr-2" />}
                        {isOffline ? "Offline Mode" : "Online"}
                    </button>

                    {!isOffline && (
                        <button
                            onClick={handleAddClick}
                            className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-bold shadow-lg shadow-emerald-200 transition-all active:scale-95"
                        >
                            <Plus size={18} className="mr-2" />
                            Add Product
                        </button>
                    )}
                </div>
            </div>

            {isOffline && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl mb-6 flex items-center justify-center text-sm font-medium">
                    ⚠️ Offline Mode: Read Only. You cannot edit products.
                </div>
            )}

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

            {/* Grid - 3 cols on lg (iPad), 4 on xl */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={{ ...product, onDelete: !isOffline ? handleDeleteClick : undefined }}
                        onEdit={!isOffline ? handleEditClick : null}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-20 text-gray-400">
                    No products found.
                </div>
            )}

            {/* Edit/Add Modal */}
            {isModalOpen && editingProduct && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h2 className="text-xl font-bold mb-4">{editingProduct.id ? 'Edit Product' : 'Add New Product'}</h2>
                        <form onSubmit={handleSave}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={editingProduct.name}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            const file = e.target.files[0];
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setEditingProduct({ ...editingProduct, image: reader.result });
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 mb-4"
                                />
                                {editingProduct.image && (
                                    <img src={editingProduct.image} alt="Preview" className="w-20 h-20 rounded-xl object-cover mb-4 border border-gray-200" />
                                )}
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    value={editingProduct.category}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white"
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="flex gap-4 mb-6">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        value={editingProduct.price}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                                        className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="kg, box..."
                                        value={editingProduct.unit}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, unit: e.target.value })}
                                        className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-lg shadow-emerald-200"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div >
            )}
        </div >
    );
};

export default Home;
