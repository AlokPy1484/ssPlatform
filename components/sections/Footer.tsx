import { footerLinks } from '@/lib/data';
import { FaInstagram, FaPinterestP, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import Link from 'next/link';

export function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">Sole <span>Sisters</span></div>
          <p>
            Premium footwear under ₹3,000.<br />
            Because a woman's ambition should never be limited by her shoes.
          </p>
          <div className="footer-socials">
            <Link href="#"><FaInstagram /></Link>
            <Link href="#"><FaPinterestP /></Link>
            <Link href="#"><FaWhatsapp /></Link>
            <Link href="#"><FaYoutube /></Link>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            {footerLinks.shop.map(link => (
              <li key={link}><Link href="/products" style={{ color: 'inherit', textDecoration: 'none' }}>{link}</Link></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>About</h4>
          <ul>
            {footerLinks.about.map(link => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            {footerLinks.help.map(link => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2025 Sole <span>Sisters</span> Footwear Pvt Ltd. All rights reserved.</p>
        <p>Proudly designed in Pune, India.</p>
      </div>
    </footer>
  );
}
