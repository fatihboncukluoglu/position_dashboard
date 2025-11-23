import React from 'react';

const ProductSelector = ({ selectedProduct, onSelect }) => {
    const products = ['Spot', 'Swap', 'Forward'];

    return (
        <div className="product-selector glass-panel">
            {products.map((product) => (
                <button
                    key={product}
                    className={`product-tab ${selectedProduct === product ? 'active' : ''}`}
                    onClick={() => onSelect(product)}
                >
                    {product}
                </button>
            ))}
        </div>
    );
};

export default ProductSelector;
