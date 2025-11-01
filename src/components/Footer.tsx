import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Discord', icon: '??', href: '#' },
    { name: 'Twitter', icon: '??', href: '#' },
    { name: 'Twitch', icon: '??', href: '#' },
    { name: 'YouTube', icon: '??', href: '#' },
  ];

  const footerLinks = [
    {
      title: 'Plateforme',
      links: ['Matchs en Direct', 'Paris Actifs', 'Classement', 'R?gles'],
    },
    {
      title: 'Support',
      links: ['Centre d\'aide', 'FAQ', 'Contact', 'Signaler un Bug'],
    },
    {
      title: 'L?gal',
      links: ['Conditions d\'utilisation', 'Politique de confidentialit?', 'Mentions l?gales', 'CGU'],
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-indigo-950 via-purple-950 to-black text-white py-16 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920')] opacity-5 bg-cover bg-center" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center space-x-3 mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-2xl font-black text-white" style={{ fontFamily: 'Orbitron' }}>W</span>
              </div>
              <span className="text-2xl font-black text-white" style={{ fontFamily: 'Orbitron' }}>
                WINALIA
              </span>
            </motion.div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              La plateforme de paris esports nouvelle g?n?ration. Pariez sur vos jeux pr?f?r?s en toute s?curit? et remportez des gains exceptionnels.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 bg-gradient-to-br from-indigo-800 to-purple-800 rounded-lg flex items-center justify-center text-xl hover:from-cyan-500 hover:to-pink-500 transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-bold mb-4 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron' }}>
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <button className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm text-left w-full">
                      {link}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          className="border-t border-gray-800 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm text-center md:text-left">
              ? 2025 Winalia. Tous droits r?serv?s. Jouez responsablement. +18 ans.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>?? Paiements s?curis?s</span>
              <span>?</span>
              <span>? Certifi?</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
    </footer>
  );
};

export default Footer;
