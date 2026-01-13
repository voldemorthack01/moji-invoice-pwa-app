import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts, clients as initialClients } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Helper to load from local storage or fallback
    const loadFromStorage = (key, fallback) => {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : fallback;
        } catch (e) {
            console.error(`Error loading ${key}`, e);
            return fallback;
        }
    };

    const [user, setUser] = useState({ isLoggedIn: false, name: '' });

    // Initialize with Persisted Data
    const [products, setProducts] = useState(() => loadFromStorage('moji_products', initialProducts));
    const [clients, setClients] = useState(() => loadFromStorage('moji_clients', initialClients));
    const [categories, setCategories] = useState(() => loadFromStorage('moji_categories', ["Rice & Grains", "Spices", "Tea", "Canned Goods", "Dairy", "Sweets", "Nuts"]));

    const [cart, setCart] = useState([]);
    const [isOffline, setIsOffline] = useState(false);

    // Persistence Effects
    useEffect(() => {
        localStorage.setItem('moji_products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('moji_clients', JSON.stringify(clients));
    }, [clients]);

    useEffect(() => {
        localStorage.setItem('moji_categories', JSON.stringify(categories));
    }, [categories]);

    // Load user from session storage effectively
    useEffect(() => {
        const storedUser = sessionStorage.getItem('moji_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const [settings, setSettings] = useState({
        businessName: "Moji's Supermarket",
        address: "Sydney, NSW",
        email: "moji@example.com",
        phone: "0400 000 000",
        abn: "12 345 678 999",
        gstRate: 10,
        paymentTerms: "30 Days",
        paymentType: "Bank Transfer",
        currency: "AUD",
        bankName: "Commonwealth Bank",
        bsb: "062-000",
        accountNumber: "1234 5678",
        accountName: "Moji Trading Pty Ltd"
    });

    // Load settings from session storage
    useEffect(() => {
        const storedSettings = sessionStorage.getItem('moji_settings');
        if (storedSettings) {
            setSettings(JSON.parse(storedSettings));
        }
    }, []);

    const updateSettings = (newSettings) => {
        setSettings(newSettings);
        sessionStorage.setItem('moji_settings', JSON.stringify(newSettings));
    };

    const login = (username) => {
        const userData = { isLoggedIn: true, name: username };
        setUser(userData);
        sessionStorage.setItem('moji_user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser({ isLoggedIn: false, name: '' });
        sessionStorage.removeItem('moji_user');
    };

    const addProduct = (product) => {
        setProducts(prev => [...prev, { ...product, id: Date.now() }]);
    };

    const updateProduct = (id, updatedData) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
    };

    const deleteProduct = (id) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const addClient = (client) => {
        setClients(prev => [...prev, { ...client, id: Date.now() }]);
    };

    const updateClient = (id, updatedData) => {
        setClients(prev => prev.map(c => c.id === id ? { ...c, ...updatedData } : c));
    };

    const removeClient = (id) => {
        setClients(prev => prev.filter(c => c.id !== id));
    };

    const addToCart = (product, quantity) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
            }
            return [...prev, { ...product, quantity }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const addCategory = (category) => {
        if (!categories.includes(category)) {
            setCategories(prev => [...prev, category]);
        }
    };

    const updateCategory = (oldName, newName) => {
        setCategories(prev => prev.map(c => c === oldName ? newName : c));
        // Also update products with this category
        setProducts(prev => prev.map(p => p.category === oldName ? { ...p, category: newName } : p));
    };

    const removeCategory = (category) => {
        setCategories(prev => prev.filter(c => c !== category));
        // Update products to "Unknown" or standard default
        setProducts(prev => prev.map(p => p.category === category ? { ...p, category: "Uncategorized" } : p));
    };

    const toggleOffline = () => {
        setIsOffline(prev => !prev);
    }

    return (
        <AppContext.Provider value={{
            user, login, logout,
            products, addProduct, updateProduct, deleteProduct,
            categories, addCategory, updateCategory, removeCategory,
            clients, addClient, updateClient, removeClient,
            cart, addToCart, removeFromCart, clearCart,
            isOffline, toggleOffline,
            settings, updateSettings
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
