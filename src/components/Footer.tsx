import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-brand-cream py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h3 className="font-serif text-2xl tracking-widest uppercase">Aesthetics by Ireland</h3>
          <p className="text-sage-300 text-sm leading-relaxed">
            Elevating your natural beauty through science-backed aesthetic treatments and personalized care.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-sage transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-brand-sage transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-lg uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-3 text-sm text-sage-300">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            <li><Link to="/book" className="hover:text-white transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-lg uppercase tracking-widest">Contact</h4>
          <ul className="space-y-4 text-sm text-sage-300">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="shrink-0 text-brand-sage" />
              <span>123 Aesthetic Way, Beauty City, BC 45678</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-brand-sage" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-brand-sage" />
              <span>hello@aestheticsbyireland.com</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-lg uppercase tracking-widest">Hours</h4>
          <ul className="space-y-2 text-sm text-sage-300">
            <li className="flex justify-between"><span>Mon - Fri</span> <span>9am - 7pm</span></li>
            <li className="flex justify-between"><span>Saturday</span> <span>10am - 4pm</span></li>
            <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-sage-800 text-center text-xs text-sage-500 uppercase tracking-widest">
        © {new Date().getFullYear()} Aesthetics by Ireland. All rights reserved.
      </div>
    </footer>
  );
}
