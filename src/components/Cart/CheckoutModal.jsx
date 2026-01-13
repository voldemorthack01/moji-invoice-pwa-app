import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { generateInvoice } from '../../utils/InvoiceGenerator';
import { X, FileText, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import ProductImage from '../ProductImage';

const CheckoutModal = ({ onClose, client }) => {
    const { cart, removeFromCart, settings } = useApp(); // Access settings
    const [isGenerating, setIsGenerating] = useState(false);

    const { subtotal, gst, total } = useMemo(() => {
        if (!cart) return { subtotal: 0, gst: 0, total: 0 };

        const sub = cart.reduce((acc, item) => {
            // Safety check
            const price = item.price || 0;
            const qty = item.quantity || 0;
            return acc + (price * qty);
        }, 0);

        const gstRateVal = settings?.gstRate ? (settings.gstRate / 100) : 0.10;
        const tax = sub * gstRateVal;
        return { subtotal: sub, gst: tax, total: sub + tax };
    }, [cart, settings]);

    const handleGenerateInvoice = () => {
        setIsGenerating(true);
        setTimeout(() => {
            try {
                // Pass settings to generator
                generateInvoice(client, cart, settings);
            } catch (error) {
                console.error("Failed to generate invoice:", error);
                alert("Error generating invoice. Please check console for details.");
            } finally {
                setIsGenerating(false);
            }
        }, 500);
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in slide-in-from-bottom-10 fade-in duration-300">

                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                        <p className="text-gray-500 text-sm">Review order for {client?.businessName}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                        <X size={24} />
                    </button>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-6">
                    {!cart || cart.length === 0 ? (
                        <div className="text-center py-10 text-gray-400">Cart is empty</div>
                    ) : (
                        <div className="space-y-4">
                            {cart.map(item => {
                                // Defensive check: ensure item exists
                                if (!item) return null;
                                const safePrice = item.price || 0;
                                const safeQty = item.quantity || 0;
                                const itemTotal = safePrice * safeQty;

                                return (
                                    <div key={item.id} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                        <div className="flex items-center">
                                            <ProductImage src={item.image} alt={item.name} className="w-12 h-12 rounded-full mr-4 bg-gray-100" />
                                            <div>
                                                <h4 className="font-bold text-gray-900">{item.name || 'Unknown Item'}</h4>
                                                <p className="text-sm text-gray-500">${safePrice.toFixed(2)} / {item.unit}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <p className="font-bold text-gray-900">{safeQty} {item.unit}s</p>
                                                <p className="text-sm text-gray-500 font-medium">${itemTotal.toFixed(2)}</p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer / Totals */}
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                    <div className="space-y-2 mb-6 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${subtotal?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>GST ({settings?.gstRate}%)</span>
                            <span>${gst?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                            <span>Total</span>
                            <span>${total?.toFixed(2)}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleGenerateInvoice}
                        disabled={cart.length === 0 || isGenerating}
                        className={clsx(
                            "w-full py-4 rounded-xl flex items-center justify-center font-bold text-lg transition-all shadow-lg",
                            cart.length === 0
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200 active:scale-98"
                        )}
                    >
                        {isGenerating ? (
                            <span>Generating PDF...</span>
                        ) : (
                            <>
                                <FileText className="mr-2" />
                                Generate PDF Invoice
                            </>
                        )}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default CheckoutModal;
