'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: FiMail,
      title: 'Email',
      value: 'hello@airdosa.com',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: FiPhone,
      title: 'Phone',
      value: '+91 1234 567 890',
      color: 'from-green-400 to-emerald-400',
    },
    {
      icon: FiMapPin,
      title: 'Address',
      value: 'Tech Park, Bangalore, India',
      color: 'from-orange-400 to-red-400',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <motion.div key={idx} variants={itemVariants}>
                  <div className="glass p-6 rounded-2xl hover:bg-white/15 transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${info.color} p-3 flex-shrink-0`}>
                        <Icon className="w-full h-full text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">{info.title}</h3>
                        <p className="text-white/60">{info.value}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 rounded-lg glass bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-colors"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 rounded-lg glass bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-colors"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-lg glass bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-colors"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-6 py-4 rounded-lg glass bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-colors resize-none"
              ></textarea>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 rounded-lg bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>{submitted ? 'Message Sent!' : 'Send Message'}</span>
                {submitted && <FiCheckCircle className="text-lg" />}
              </motion.button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
