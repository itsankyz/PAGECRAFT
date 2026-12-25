import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  onScrollToDesk: () => void;
  onScrollToDonation: () => void;
  onScrollToFeatures: () => void;
}

export default function Header({ onScrollToDesk, onScrollToDonation, onScrollToFeatures }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (action: () => void) => {
    action();
    setMenuOpen(false);
  };

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 bg-[#fbf9f4]/90 backdrop-blur-sm border-b border-[#00000b]/10 h-[72px] px-4 md:px-10"
      id="pagecraft-navbar"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center h-full">
        <button
          type="button"
          className="flex items-center gap-3 text-left"
          onClick={() => handleNavigation(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}
          aria-label="PageCraft home"
        >
          <span className="w-10 h-10 rounded-lg overflow-hidden border border-[#00000b]/20 bg-white shadow-sm">
            <img src="/logo.jpeg" alt="" className="w-full h-full object-cover" />
          </span>
          <span className="font-display text-xl font-bold text-[#00000b]">PageCraft</span>
        </button>

        <div className="hidden md:flex items-center gap-7">
          <button 
            onClick={() => handleNavigation(onScrollToFeatures)}
            className="font-body text-sm text-[#47464c] hover:text-[#FF6B35] transition-colors font-medium"
          >
            Features
          </button>
          <button 
            onClick={() => handleNavigation(onScrollToDesk)}
            className="font-body text-sm text-[#47464c] hover:text-[#FF6B35] transition-colors font-medium"
          >
            Artisan Desk
          </button>
          <button
            onClick={() => handleNavigation(onScrollToDonation)}
            className="font-body text-sm text-[#47464c] hover:text-[#FF6B35] transition-colors font-medium"
          >
            Support
          </button>
          <Link to="/donate" className="inline-flex items-center gap-2 font-body text-sm font-semibold text-[#FF6B35] hover:text-[#00000b]">
            <Heart className="w-4 h-4" /> Donate
          </Link>
          <button 
            onClick={() => handleNavigation(onScrollToDesk)}
            className="bg-[#00000b] text-[#fbf9f4] px-5 py-2.5 rounded-lg font-body text-sm font-semibold hover:bg-[#FF6B35] shadow-sm"
          >
            Start Crafting
          </button>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#00000b]/15 bg-white text-[#00000b]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="pagecraft-mobile-menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div id="pagecraft-mobile-menu" className="md:hidden absolute left-0 right-0 top-full border-b border-[#00000b]/10 bg-[#fbf9f4] px-5 py-4 shadow-lg">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            <button onClick={() => handleNavigation(onScrollToFeatures)} className="rounded-lg px-3 py-3 text-left font-body text-sm text-[#00000b] hover:bg-[#f0eee9]">Features</button>
            <button onClick={() => handleNavigation(onScrollToDesk)} className="rounded-lg px-3 py-3 text-left font-body text-sm text-[#00000b] hover:bg-[#f0eee9]">Artisan Desk</button>
            <button onClick={() => handleNavigation(onScrollToDonation)} className="rounded-lg px-3 py-3 text-left font-body text-sm text-[#00000b] hover:bg-[#f0eee9]">Support</button>
            <Link to="/donate" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 font-body text-sm font-semibold text-[#FF6B35] hover:bg-[#f0eee9]">Donate</Link>
          </div>
        </div>
      )}
    </motion.nav>
  );
}
