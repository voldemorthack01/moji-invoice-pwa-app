import React, { useState } from 'react';
import { Package } from 'lucide-react';
import clsx from 'clsx';

const ProductImage = ({ src, alt, className }) => {
    const [error, setError] = useState(false);

    if (error || !src) {
        return (
            <div className={clsx("flex items-center justify-center bg-gray-100 text-gray-400", className)}>
                <Package size={24} />
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setError(true)}
            className={clsx("object-cover", className)}
        />
    );
};

export default ProductImage;
