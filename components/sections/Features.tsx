'use client'

import { motion } from 'framer-motion'
import { FiZap, FiMapPin, FiLeaf, FiThermometer } from 'react-icons/fi'

const Features = () => {
  const features = [
    {
      icon: FiZap,
      title: 'Lightning Fast',
      description: 'Get your dosa in 15 minutes or less. No traffic jams, no delays.',
      color: 'from-yellow-400 to-orange-400',
    },
    {
      icon: FiMapPin,
      title: 'Live Tracking',
      description: 'Watch your drone deliver your order in real-time with our GPS tracking.',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: FiLeaf,
      title: 'Eco-Friendly',
      description: 'Zero emissions, sustainable delivery. Care for the planet with every order.',
      color: 'from-green-400 to-emerald-400',
    },
    {
      icon: FiThermometer,
      title: 'Fresh & Hot',
      description: 'Specially designed thermal containers keep your dosa hot and delicious.',
      color: 'from-pink-400 to-red-400',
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
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Why Choose Air Dosa?</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Experience the perfect blend of speed, quality, and innovation
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="glass p-8 rounded-2xl h-full flex flex-col hover:bg-white/15 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-full h-full text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-white/60 flex-grow">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
