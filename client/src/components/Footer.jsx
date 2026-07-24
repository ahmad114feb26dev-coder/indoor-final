import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const facilityConfig = {
  name: "The Crease Arena",
  tagline: "Lahore's Ultimate Indoor Sports Destination",
  address: "Plot 42, Block C2, Phase 5 DHA, Lahore, Punjab, Pakistan",
  phone: "+92 300 1234567",
  email: "info@thecreasearena.pk",
  hours: "08:00 AM - 12:00 AM Daily",
};

const Footer = () => {
  return (
    <footer className="bg-arenaBlack border-t border-arenaMediumGrey text-gray-400">
      {/* Seam Stitch Divider */}
      <div className="seam-divider mb-12"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-arenaDarkGrey border border-neonGreen flex items-center justify-center shadow-glow">
              <span className="font-display text-xl text-neonGreen">C</span>
            </div>
            <span className="font-display text-xl tracking-wider text-white">THE CREASE</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            {facilityConfig.tagline}. High-spec cricket nets, BWF synthetic badminton courts, fast-bowling lanes & practice match venues under LED floodlights.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <a href="#" className="w-8 h-8 rounded-full bg-arenaMediumGrey text-white hover:text-neonGreen hover:border hover:border-neonGreen flex items-center justify-center transition-all">
              FB
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-arenaMediumGrey text-white hover:text-neonGreen hover:border hover:border-neonGreen flex items-center justify-center transition-all">
              IG
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-arenaMediumGrey text-white hover:text-neonGreen hover:border hover:border-neonGreen flex items-center justify-center transition-all">
              WA
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h3 className="font-display text-lg tracking-wide text-white uppercase border-b border-neonGreen/30 pb-2 w-fit">
            Sports Modules
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/cricket" className="hover:text-neonGreen transition-colors">Cricket Nets</Link>
            </li>
            <li>
              <Link to="/badminton" className="hover:text-neonGreen transition-colors">Badminton Court</Link>
            </li>
            <li>
              <Link to="/bowling-net" className="hover:text-neonGreen transition-colors">Bowling Net</Link>
            </li>
            <li>
              <Link to="/practice-venue" className="hover:text-neonGreen transition-colors">Practice Match Venue</Link>
            </li>
            <li>
              <Link to="/booking" className="hover:text-neonGreen transition-colors">Book a Time Slot</Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Navigation */}
        <div className="space-y-3">
          <h3 className="font-display text-lg tracking-wide text-white uppercase border-b border-neonGreen/30 pb-2 w-fit">
            Company
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-neonGreen transition-colors">About Facility</Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-neonGreen transition-colors">Arena Gallery</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-neonGreen transition-colors">Blog & News</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-neonGreen transition-colors">Contact & Support</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-neonGreen transition-colors">Member Portal</Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Hours */}
        <div className="space-y-3">
          <h3 className="font-display text-lg tracking-wide text-white uppercase border-b border-neonGreen/30 pb-2 w-fit">
            Arena Info
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={18} className="text-neonGreen shrink-0 mt-0.5" />
              <span>{facilityConfig.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-neonGreen shrink-0" />
              <span>{facilityConfig.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-neonGreen shrink-0" />
              <span>{facilityConfig.email}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={16} className="text-neonGreen shrink-0" />
              <span>{facilityConfig.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-arenaDarkGrey py-4 border-t border-arenaMediumGrey">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} {facilityConfig.name}. All rights reserved. Lahore, Pakistan.</span>
          <span className="text-neonGreen/80 font-mono">Asia/Karachi Timezone Format (PKR Rs.)</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
