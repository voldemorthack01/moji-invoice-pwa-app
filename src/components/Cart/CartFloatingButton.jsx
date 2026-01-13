import React from 'react';
import { ShoppingCart } from 'lucide-react';

const CartFloatingButton = ({ cartCount, totalPrice, onClick }) => {
    return (
        <div className="fixed bottom-6 left-0 right-0 flex justify-center z-40 pointer-events-none">
            <button
                onClick={onClick}
                className="pointer-events-auto bg-emerald-600 hover:bg-emerald-700 text-white pl-6 pr-8 py-4 rounded-full shadow-2xl shadow-emerald-900/40 flex items-center transition-all transform hover:scale-105 active:scale-95 group"
            >
                <div className="relative mr-4 bg-emerald-800/30 p-2 rounded-full">
                    <ShoppingCart size={24} />
                    <span className="absolute -top-1 -right-1 bg-white text-emerald-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-emerald-600">
                        {cartCount}
                    </span>
                </div>
                <div className="flex flex-col items-start leading-tight">
                    <span className="text-xs uppercase tracking-wider opacity-80 font-bold">Checkout Now</span>
                    <span className="text-lg font-bold">${totalPrice.toFixed(2)}</span>
                </div>
            </button>
        </div>
    );
};

export default CartFloatingButton;
