import './ProductCard.css';
import React from 'react';

function ProductCard({product,onAddToCart}){
    // Set reasonable medium-low pricing for Indian market
    // Based on product category to set appropriate price ranges
    const getPriceInINR = (price, category) => {
        const basePrice = price * 20; // Much lower conversion for affordable pricing
        
        // Adjust based on category for more realistic pricing
        if (category === 'jewelery') {
            return Math.round(basePrice * 1.5); // Jewelry slightly higher
        } else if (category === "men's clothing" || category === "women's clothing") {
            return Math.round(basePrice * 0.8); // Clothing more affordable
        } else if (category === 'electronics') {
            return Math.round(basePrice * 2); // Electronics higher but still reasonable
        }
        
        return Math.round(basePrice);
    };
    
    const priceInINR = getPriceInINR(product.price, product.category);
    
    return(
        
            <div className="product-card-container">
                <div className="card">
                    <div className="card-img-wrapper">
                        <img src={product.image} className="card-img-top" alt={product.title}/>
                        <span className="category-badge">{product.category}</span>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">{product.title}</h5>
                        <h4 className="price">₹{priceInINR}</h4>
                        <button className="btn btn-primary"
                         onClick={() => onAddToCart(product)}
                        >Add to Cart</button>
                    </div>
                </div>
            </div>
        
    );
}

export default ProductCard;
