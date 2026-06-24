/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Linkedin, Instagram, MessageCircle, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/company/corporateindore/' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/corporateindore/' },
    { name: 'WhatsApp', icon: MessageCircle, href: 'https://wa.me/919522277703' }
  ];

  return (
    <footer id="footer" className="relative border-t border-white/5 bg-black px-6 pt-20 pb-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-xl font-bold tracking-tighter text-white">
                CORPORATE<span className="text-zinc-500">INDORE</span>
              </span>
            </div>
            
            <p className="mt-4 max-w-sm font-sans text-sm font-light leading-relaxed text-zinc-400">
              Connecting Ambition With Success. Careers That Move You Forward.
            </p>
 
            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/5 bg-zinc-950 text-neutral-400 hover:border-white/20 hover:text-white transition-all"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Nav Links Col 1 - Platform */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">Platform</h4>
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => onNavigate('hero')}
                className="text-left font-sans text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('features')}
                className="text-left font-sans text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Features
              </button>
            </div>
          </div>

          {/* Nav Links Col 2 - About Us */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">About Us</h4>
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => onNavigate('about')}
                className="text-left font-sans text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                About Us
              </button>
              <button
                onClick={() => onNavigate('why-choose-us')}
                className="text-left font-sans text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => onNavigate('locations')}
                className="text-left font-sans text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Featured Locations
              </button>
            </div>
          </div>

          {/* Nav Links Col 3 - Contact Us */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500">Contact Us</h4>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href="https://wa.me/919522277703"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.linkedin.com/company/corporateindore/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4 text-[#0077B5]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.instagram.com/corporateindore/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#E1306C]" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Top Button Col */}
          <div className="md:col-span-1 flex justify-end">
            <button
              onClick={scrollToTop}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/5 bg-neutral-950 text-neutral-400 hover:border-white/20 hover:text-white transition-all cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

        </div>

        {/* Divider and Copyright */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="font-sans text-xs text-neutral-500">
            &copy; 2025 CorporateIndore. All rights reserved.
          </p>
          <p className="font-sans text-xs text-neutral-500 flex items-center gap-1">
            <span>Built for Indore's next-gen tech hub</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
