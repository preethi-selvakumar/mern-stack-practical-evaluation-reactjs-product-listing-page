import React, { useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

import img1 from '../assets/images/buds.jpg';
import img2 from '../assets/images/shoes.jpg';
import img3 from '../assets/images/powerbank.jpg';
import img4 from '../assets/images/jeans.jpg';
import img5 from '../assets/images/bottle.jpg';
import img6 from '../assets/images/watch.jpg';
import img7 from '../assets/images/laptop.jpg';
import img8 from '../assets/images/backpack.jpg';

const ProductPage = () => {
    const productsData = [
        { id: 1, title: "Wireless Buds", price: 1999, category: "Electronics", image: img1 },
        { id: 2, title: "Running Shoes", price: 2499, category: "Fashion", image: img2 },
        { id: 3, title: "Power Bank", price: 999, category: "Electronics", image: img3 },
        { id: 4, title: "Slim Fit Jeans", price: 1299, category: "Fashion", image: img4 },
        { id: 5, title: "Water Bottle", price: 450, category: "Home", image: img5 },
        { id: 6, title: "Smart Watch", price: 3999, category: "Electronics", image: img6 },
        { id: 7, title: "Gaming Laptop", price: 75000, category: "Electronics", image: img7 },
        { id: 8, title: "Travel Backpack", price: 1599, category: "Fashion", image: img8 }
    ];

    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');
    const [cartCount, setCartCount] = useState(0);

    const handleAddToCart = (productName) => {
        alert(`${productName} added to cart!`);
        setCartCount(prevCount => prevCount + 1);
    };

    const filteredProducts = productsData.filter(p => {
        const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchCat = category === 'All' || p.category === category;
        return matchSearch && matchCat;
    });

    return (
        <div className="container">
            <header className="page-header">
                <h2>Product Catalog</h2>
                <div className="cart-icon-container">
                    <FaShoppingCart className="cart-icon" />
                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </div>
            </header>

            <SearchBar onSearch={setSearchTerm} onFilter={setCategory} />

            <div className="product-grid">
                {filteredProducts.map(item => (
                    <ProductCard
                        key={item.id}
                        product={item}
                        onAdd={handleAddToCart}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <p className="no-results">No Products Found!</p>
            )}
        </div>
    );
};

export default ProductPage;