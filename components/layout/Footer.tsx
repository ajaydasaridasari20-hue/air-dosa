'use client'

import { motion } from 'framer-motion'
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: 'About', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Careers', href: '#' },
  ]

  const socialLinks = [
    { icon: FiFacebook, href: '#' },
    { icon: FiTwitter, href: '#' },
    { icon: FiInstagram, href: '#' },
    { icon: FiLinkedin, href: '#' },
  ]

  return (
    <footer className="bg-dark border-t border-white/10 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-3xl">🚁</div>
              <span className="text-xl font-bold gradient-text">Air Dosa</span>
            </div>
            <p className="text-white/60 text-sm">The future of food delivery is here.</p>
          </motion.div>

          {/* Links */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            {footerLinks.map((link, idx) => (
              <motion.a
                key={idx}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-white/60 hover:text-orange-400 transition-colors text-sm"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex space-x-4"
          >
            {socialLinks.map((social, idx) => {
              const Icon = social.icon
              return (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-lg glass hover:bg-orange-400/20 text-white/60 hover:text-orange-400 transition-all"
                >
                  <Icon size={20} />
                </a>
              )
            })}
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-8 text-center">
          <p className="text-white/40 text-sm">
            © {currentYear} Air Dosa. All rights reserved. | Delivering the future, one dosa at a time.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
