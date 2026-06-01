import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  Send,
  CheckCircle
} from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    shop: [
      { label: 'All Products', path: '/products' },
      { label: 'New Arrivals', path: '/products?filter=new' },
      { label: 'Best Sellers', path: '/products?filter=bestseller' },
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Our Mission', path: '/about' },
      { label: 'Sustainability', path: '/about' },
    ],
    support: [
      { label: 'Contact Us', path: '/contact-us' },
      { label: 'Wholesale Inquiry', path: '/contact-us' },
      { label: 'Shipping Policy', path: '/shipping' },
      { label: 'Returns & Warranty', path: '/returns' }
    ]
  };

  const socialLinks = [
    { icon: <Instagram className="w-5 h-5" />, url: 'https://instagram.com', label: 'Instagram' },
    { icon: <Facebook className="w-5 h-5" />, url: 'https://facebook.com', label: 'Facebook' },
    { icon: <Twitter className="w-5 h-5" />, url: 'https://twitter.com', label: 'Twitter' }
  ];

  return (
    <footer className="bg-black text-white border-t border-zinc-900">

      {/* Main Footer Content */}
      <div className="min-w-7xl mx-auto px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Company Info - Takes 2 columns */}
          <div className="lg:col-span-2">
             <h1 
                className="text-4xl font-black tracking-tight text-slate-300 lg:mb-10"
                style={{ fontFamily: 'Chamberi Headline', fontWeight: 'bold' }}
              >
                WOODEN<span style={{ color: "#C5A059", fontFamily: 'Chamberi Headline', fontWeight: 'bold' }}>JUG</span>
              </h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Manufacturing professional-grade cleaning and utility equipment for healthcare, 
              hospitality, and commercial environments since 2010.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-amber-300" 
                style={{ color: "#C5A059" }}/>
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-amber-300" style={{ color: "#C5A059" }} />
                <a href="mailto:contact@woodenjug.com">info@woodenjug.com</a>
              </div>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-amber-300 mt-1 flex-shrink-0" 
                style={{ color: "#C5A059" }}/>
                <span>123 Industrial Blvd<br />San Francisco, CA 94103</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-gray-400 hover:bg-amber-300 hover:text-black hover:border-amber-300 transition-all duration-300"
                  style={{ color: "#C5A059" }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-amber-300"
            style={{ color: "#C5A059" }}>
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 text-sm hover:text-white transition-colors inline-block hover:translate-x-1 duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-amber-300"
            style={{ color: "#C5A059" }}>
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 text-sm hover:text-white transition-colors inline-block hover:translate-x-1 duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest"
            style={{ color: "#C5A059" }}>
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 text-sm hover:text-white transition-colors inline-block hover:translate-x-1 duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p className="uppercase tracking-widest"
          style={{ color: "#C5A059" }}>
            © {new Date().getFullYear()} WOODEN JUG. ALL RIGHTS RESERVED.
          </p>
          <div className="flex flex-wrap gap-6 uppercase tracking-widest">
            <Link to="/terms" className="hover:text-amber-300 transition-colors"
            style={{ color: "#C5A059" }}>
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-amber-300 transition-colors"
            style={{ color: "#C5A059" }}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      {/* CSS for gold gradient */}
      <style jsx>{`
        .gold-gradient-text {
          background: linear-gradient(135deg, #d4af37 0%, #f4e5b8 50%, #d4af37 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </footer>
  );
};

export default Footer;