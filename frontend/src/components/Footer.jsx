import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        {/* Column 1: Brand */}
        <div className="footer-brand">
          <h3>✦ Aura</h3>
          <p>Elevating your everyday with premium, curated products. Experience seamless shopping with our modern platform.</p>
        </div>

        {/* Column 2: Shop */}
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><Link href="/products">All Products</Link></li>
<li><Link href="/about">About Us</Link></li>
<li><Link href="/contact">Contact Us</Link></li>


          </ul>
        </div>

        {/* Column 3: Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Order Tracking</a></li>
          </ul>
        </div>

        {/* Column 4: Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/about">Our Story</Link></li>
<li><Link href="/contact">Contact</Link></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Aura. All rights reserved.</p>
        <div className="social-links">
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">Facebook</a>
        </div>
      </div>
    </footer>
  );
}