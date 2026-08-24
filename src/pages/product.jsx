import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useOutletContext } from "react-router-dom";
import './product.css';


function Product(){

    const [product,setProducts]=useState([]);
    const [loading,setLoading]=useState(true);

    const {addToCart}=useOutletContext();
    
        useEffect(() =>{
    
            fetch("https://fakestoreapi.com/products")
            .then(response=>response.json())
            .then(data=>{
                setProducts(data);
                setLoading(false);
            });
        },[]);

    return(

    <div className="products-page">
        <div className="products-header">
            <div className="header-content">
                <div className="header-ornament">◆</div>
                <h1 className="products-title">Our Collection</h1>
                <p className="products-subtitle">Curated pieces from the world's finest designers</p>
                <div className="header-decoration"></div>
            </div>
        </div>

        <div className="products-container">
            
            {loading ? (
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p className="loading-text">Discovering exquisite pieces...</p>
                </div>
            ) : (
                <div className="products-grid">

                    {
                        product.map((p) =>(


                            <ProductCard key={p.id}
                                        product={p} onAddToCart={addToCart}

                            />
                        )
                    )
                    }
                </div>
            )}
        </div>
    </div>
    
    );
}
export default Product;