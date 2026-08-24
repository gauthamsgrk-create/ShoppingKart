import { useNavigate, useOutletContext, Link } from "react-router-dom";
import './cart.css';

function Cart() {
  const { cartItems, removeFromcart } = useOutletContext();
  const navigate = useNavigate();

  function Pay() {
    navigate("/payment");
  }

  // Price calculation function matching ProductCard logic
  const getPriceInINR = (price, category) => {
    const basePrice = price * 20;
    
    if (category === 'jewelery') {
      return Math.round(basePrice * 1.5);
    } else if (category === "men's clothing" || category === "women's clothing") {
      return Math.round(basePrice * 0.8);
    } else if (category === 'electronics') {
      return Math.round(basePrice * 2);
    }
    
    return Math.round(basePrice);
  };

  // Calculate total using the same pricing logic
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) {
    total = total + getPriceInINR(cartItems[i].price, cartItems[i].category);
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div className="header-content">
          <div className="header-ornament">◆</div>
          <h1 className="cart-title">Shopping Cart</h1>
          <p className="cart-subtitle">Review your selected pieces</p>
          <div className="header-decoration"></div>
        </div>
      </div>

      <div className="cart-container">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">◇</div>
            <h2 className="empty-cart-title">Your Cart is Empty</h2>
            <p className="empty-cart-text">Discover our exquisite collection and find your perfect pieces</p>
            <Link to="/products" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((product, index) => {
                const itemPrice = getPriceInINR(product.price, product.category);
                return (
                  <div className="cart-item" key={index}>
                    <img
                      src={product.image}
                      className="cart-item-image"
                      alt={product.title}
                    />
                    <div className="cart-item-details">
                      <h3 className="cart-item-title">{product.title}</h3>
                      <p className="cart-item-category">{product.category}</p>
                    </div>
                    <div className="cart-item-price">
                      ₹{itemPrice}
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromcart(index)}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span className="summary-label">Subtotal ({cartItems.length} items)</span>
                <span className="summary-total">₹{total}</span>
              </div>
              <button className="checkout-btn" onClick={Pay}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;