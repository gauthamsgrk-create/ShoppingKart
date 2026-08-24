import { Link } from "react-router-dom";
import "./Home.css";


function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-image-placeholder">
            <div className="hero-overlay"></div>
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-ornament">✦</div>
          <h1 className="hero-title">
            <span className="hero-line">Timeless</span>
            <span className="hero-line hero-accent">Elegance</span>
            <span className="hero-line">Redefined</span>
          </h1>
          <p className="hero-subtitle">
            Discover the art of refined fashion. Curated collections from the world's most prestigious designers, crafted for those who appreciate true sophistication.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              Explore Collection
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Join Private Club
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="intro-section">
        <div className="intro-ornament">❧</div>
        <div className="intro-content">
          <h2 className="intro-title">The Art of Refined Living</h2>
          <p className="intro-text">
            At ShopKart, we believe that true luxury lies in the details. Each piece in our collection 
            represents the pinnacle of craftsmanship, selected for its exceptional quality, 
            timeless design, and ability to elevate your personal style.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="section-header">
          <span className="section-ornament">☙</span>
          <h2 className="section-title">Our Collections</h2>
          <p className="section-subtitle">Curated with passion and precision</p>
        </div>
        
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-visual">
              <div className="category-image-placeholder"></div>
              <div className="category-gradient"></div>
              <div className="category-info">
                <h3 className="category-name">Women</h3>
                <p className="category-desc">Grace & Sophistication</p>
                <span className="category-link">Explore →</span>
              </div>
            </div>
          </div>
          
          <div className="category-card">
            <div className="category-visual">
              <div className="category-image-placeholder"></div>
              <div className="category-gradient"></div>
              <div className="category-info">
                <h3 className="category-name">Men</h3>
                <p className="category-desc">Refined Masculinity</p>
                <span className="category-link">Explore →</span>
              </div>
            </div>
          </div>
          
          <div className="category-card">
            <div className="category-visual">
              <div className="category-image-placeholder"></div>
              <div className="category-gradient"></div>
              <div className="category-info">
                <h3 className="category-name">Accessories</h3>
                <p className="category-desc">Finishing Touches</p>
                <span className="category-link">Explore →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="featured-section">
        <div className="featured-container">
          <div className="featured-visual">
            <div className="featured-image-placeholder"></div>
            <div className="featured-overlay"></div>
          </div>
          <div className="featured-content">
            <div className="featured-badge">Exclusive</div>
            <h2 className="featured-title">Autumn/Winter Collection</h2>
            <p className="featured-text">
              Introducing our latest collection, where timeless design meets contemporary elegance. 
              Rich textures, sophisticated colors, and impeccable craftsmanship define this season's offerings.
            </p>
            <div className="featured-highlights">
              <div className="highlight">
                <span className="highlight-mark">✦</span>
                <span>Cashmere Coats</span>
              </div>
              <div className="highlight">
                <span className="highlight-mark">✦</span>
                <span>Silk Evening Wear</span>
              </div>
              <div className="highlight">
                <span className="highlight-mark">✦</span>
                <span>Leather Accessories</span>
              </div>
            </div>
            <Link to="/products" className="btn btn-featured">
              Discover Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-ornament">☙</span>
          <h2 className="section-title">The ShopKart Experience</h2>
          <p className="section-subtitle">Where excellence meets exceptional service</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3 className="feature-title">Curated Excellence</h3>
            <p className="feature-text">
              Each piece is carefully selected from renowned designers and emerging talents worldwide.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3 className="feature-title">Personal Styling</h3>
            <p className="feature-text">
              Complimentary consultations with our expert fashion consultants for personalized recommendations.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3 className="feature-title">White Glove Service</h3>
            <p className="feature-text">
              Premium packaging, express delivery, and hassle-free returns for a seamless experience.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3 className="feature-title">Sustainable Luxury</h3>
            <p className="feature-text">
              Committed to ethical sourcing and environmentally conscious practices.
            </p>
          </div>
        </div>
      </section>

      

      {/* Footer */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-left">
            <div className="footer-brand-large">
              <h3 className="footer-logo">ShopKart</h3>
              <p className="footer-tagline">Timeless Elegance</p>
            </div>
            
            <div className="footer-newsletter">
              <h4 className="newsletter-title">Join Our Community</h4>
              <p className="newsletter-text">Get exclusive access to new collections, private sales, and style inspiration.</p>
              <div className="newsletter-form-footer">
                <input type="email" placeholder="Your email" className="footer-input" />
                <button className="footer-btn">Subscribe</button>
              </div>
            </div>
            
            <div className="footer-social-large">
              <h4 className="social-title">Follow Us</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">Instagram</a>
                <a href="#" className="social-icon">Pinterest</a>
                <a href="#" className="social-icon">Facebook</a>
                
              </div>
            </div>
          </div>
          
          <div className="footer-right">
            <div className="footer-links-section">
              <div className="footer-links-column">
                <h4>Shop</h4>
                <Link to="/products">New Arrivals</Link>
                <Link to="/products">Women</Link>
                <Link to="/products">Men</Link>
                <Link to="/products">Accessories</Link>
              </div>
              
              <div className="footer-links-column">
                <h4>Help</h4>
                <Link to="/shipping">Shipping</Link>
                <Link to="/returns">Returns</Link>
                <Link to="/faq">FAQ</Link>
                <Link to="/contact">Contact</Link>
              </div>
              
              <div className="footer-links-column">
                <h4>Company</h4>
                <Link to="/about">About</Link>
                <Link to="/sustainability">Sustainability</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/press">Press</Link>
              </div>
            </div>
            
            <div className="footer-contact-small">
              <p>✉ hello@shopkart.com</p>
              <p>✆ +1 (888) 555-0123</p>
              <p>✦ New York, NY</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2026 ShopKart. All rights reserved.</p>
            <div className="footer-legal">
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;