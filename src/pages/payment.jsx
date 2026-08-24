import { useNavigate, useOutletContext } from "react-router-dom";
import "./payment.css";

function Payment() {

    const navigate = useNavigate();

    const { cartItems } = useOutletContext();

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

    function Orderproceed() {
        navigate('/order');
    }

    return (
        <div className="payment-page">
            <div className="payment-header">
                <div className="header-content">
                    <div className="header-ornament">◆</div>
                    <h1 className="payment-title">Secure Checkout</h1>
                    <p className="payment-subtitle">Complete your purchase with confidence</p>
                    <div className="header-decoration"></div>
                </div>
            </div>

            <div className="payment-layout">

                {/* Payment Details */}
                <div className="payment-card">

                    <h3 className="card-heading">
                        Payment Information
                    </h3>

                    <div className="payment-form">

                        <label>Card Number</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="1234 5678 0000 0000"
                            maxLength="19"
                        />

                        <div className="expiry-cvv">

                            <div>
                                <label>Expiry Date</label>
                                <input
                                    className="form-input"
                                    type="text"
                                    placeholder="MM / YY"
                                    maxLength="7"
                                />
                            </div>

                            <div>
                                <label>CVV</label>
                                <input
                                    className="form-input"
                                    type="password"
                                    placeholder="123"
                                    maxLength="3"
                                />
                            </div>

                        </div>

                        <label>Card Holder Name</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="Enter Card Holder Name"
                        />

                        <div className="accepted">
                            <span className="accepted-label">We Accept</span>

                            <div className="payment-methods">
                                <span className="visa">VISA</span>
                                <span className="master">MasterCard</span>
                                <span className="upi">UPI</span>
                            </div>
                        </div>

                        {/* Pay button with cart total */}
                        <button
                            className="pay-btn"
                            onClick={Orderproceed}
                        >
                            Pay ₹{total}
                        </button>

                        <p className="secure-text">
                            ◆ Your payment information is secure and encrypted
                        </p>

                    </div>

                </div>


                {/* Order Summary */}
                <div className="summary-card">

                    <h3 className="card-heading">Order Summary</h3>

                    <div className="summary-items">
                        {cartItems.map((product, index) => {
                            const itemPrice = getPriceInINR(product.price, product.category);
                            return (
                                <div className="summary-product" key={index}>
                                    <span className="product-name">
                                        {product.title}
                                    </span>
                                    <span className="product-price">
                                        ₹{itemPrice}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-row">
                        <span className="row-label">Subtotal</span>
                        <span className="row-value">₹{total}</span>
                    </div>

                    <div className="summary-row">
                        <span className="row-label">Delivery</span>
                        <span className="row-value free">FREE</span>
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">
                        <span className="total-label">Total</span>
                        <span className="total-value">₹{total}</span>
                    </div>

                    <button
                        className="back-btn"
                        onClick={() => navigate('/cart')}
                    >
                        ← Back to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Payment;