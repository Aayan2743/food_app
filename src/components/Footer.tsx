import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { nameKey: 'nav.menu', href: '#menu' },
      { nameKey: 'nav.aboutUs', href: '#about' },
      { nameKey: 'footer.catering', href: '#' },
      { nameKey: 'footer.events', href: '#' },
    ],
    support: [
      { nameKey: 'footer.faqs', href: '#' },
      { nameKey: 'footer.contactUs', href: '#' },
      { nameKey: 'footer.privacyPolicy', href: '#' },
      { nameKey: 'footer.termsOfService', href: '#' },
    ],
  };

  return (
    <footer className="bg-coffee text-cream">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-serif font-bold text-primary">
                Spice
              </span>
              <span className="text-2xl font-serif font-bold text-cream">
                Garden
              </span>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-4 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-cream">
              {t('footer.explore')}
            </h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.nameKey}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-primary transition-colors text-sm"
                  >
                    {t(link.nameKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-cream">
              {t('footer.support')}
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.nameKey}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-primary transition-colors text-sm"
                  >
                    {t(link.nameKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-cream">
              {t('footer.contactUs')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-cream/70 text-sm">
                  123 Spice Street, MG Road,<br />
                  Bangalore, Karnataka 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-cream/70 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-cream/70 text-sm">hello@spicegarden.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/50 text-sm">
              {t('footer.copyright', { year: currentYear })}
            </p>
            <p className="text-cream/50 text-sm">
              {t('footer.madeWith')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
