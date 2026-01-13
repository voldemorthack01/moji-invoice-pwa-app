import React from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import clsx from 'clsx';
import ProductImage from './ProductImage';

const ProductCard = ({ product, onEdit, onAdd }) => {
    const { isOffline } = useApp();
    const { name, price, unit, image, category } = product;

    return (
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-all">
            <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-gray-50 shadow-inner">
                <ProductImage src={image} alt={name} className="w-full h-full" />
            </div>

            <div className="flex-1 w-full">
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full mb-2">
                    {category}
                </span>
                <h3 className="font-bold text-gray-900 line-clamp-2 min-h-[3rem] mb-1">{name}</h3>
                <p className="text-emerald-600 font-bold text-lg">
                    ${price.toFixed(2)} <span className="text-gray-400 text-sm font-normal">/ {unit}</span>
                </p>
            </div>

            <div className="mt-4 w-full">
                {onEdit && (
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(product)}
                            disabled={isOffline}
                            className={clsx(
                                "flex-1 py-2 rounded-xl flex items-center justify-center font-medium transition-all",
                                isOffline
                                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            )}
                        >
                            <Pencil size={16} className="mr-2" />
                            Edit
                        </button>
                        {/* Delete Button */}
                        {product.onDelete && (
                            <button
                                onClick={() => product.onDelete(product.id)}
                                disabled={isOffline}
                                className={clsx(
                                    "px-3 py-2 rounded-xl flex items-center justify-center font-medium transition-all",
                                    isOffline
                                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                        : "bg-red-50 text-red-500 hover:bg-red-100"
                                )}
                            >
                                <Trash2 size={16} />
                            </button>
                        )}
                    </div>
                )}

                {onAdd && (
                    <button
                        onClick={() => onAdd(product)}
                        className="w-full py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-medium flex items-center justify-center transition-opacity active:scale-95"
                    >
                        <Plus size={18} className="mr-2" />
                        Add to Cart
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
