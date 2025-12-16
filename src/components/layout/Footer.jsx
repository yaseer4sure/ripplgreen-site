import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-green-900 text-white py-12">
      <div className="container mx-auto px-4 md:px-6 font-sans">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Ripple Green</h3>
            <p className="text-green-100 mb-4">
              Driving innovation across Tech, Real Estate, Transportation, and Agriculture in Nigeria and beyond.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/19EHUH25qp/" target="_blank"
                rel="noopener noreferrer" className="text-green-100 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://x.com/ripplegreen025?t=f-VnrRjKX-ktprMrC9b5rA&s=09" target="_blank"
                rel="noopener noreferrer" className="text-green-100 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/ripplegreenintegrated?igsh=Y3BmaWd4eDZnbGhm" target="_blank"
                 rel="noopener noreferrer" className="text-green-100 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/in/ripple-green-integrated-limited-078baa380?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"
                rel="noopener noreferrer"className="text-green-100 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <nav aria-label="Quick links">
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul role="list" className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-green-100 hover:text-white transition-colors"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <div className="flex items-start space-x-2 mb-2">
              <MapPin size={20} className="text-green-100 mt-1 flex-shrink-0" />
              <p className="text-green-100">No.43 Ruwan Godiya Street, Ungawan Sarki, Kaduna, Nigeria</p>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <Phone size={20} className="text-green-100" />
              <p className="text-green-100">07064652185</p>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={20} className="text-green-100" />
              <p className="text-green-100">ripplegreenintegrated@gmail.com</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-200">
          <p>&copy; {new Date().getFullYear()} Ripple Green Integrated Limited. All rights reserved. RC Number: 8250645</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;