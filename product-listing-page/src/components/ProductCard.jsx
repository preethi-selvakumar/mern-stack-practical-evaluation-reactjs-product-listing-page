import React from 'react';

const ProductCard = ({ product, onAdd }) => {
    return (
        <div className="card">
            <img src={product.image} alt={product.title} />
            <h4>{product.title}</h4>
            <p className="price">₹{product.price}</p>
            <button className="add-btn" onClick={() => onAdd(product.title)}>
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;