'use client'

import { motion } from 'framer-motion'
import { FiShoppingCart, FiChef, FiTruck, FiEye, FiCheckCircle } from 'react-icons/fi'

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: 'Order',
      description: 'Place your order on our app or website',
      icon: FiShoppingCart,
    },
    {
      number: 2,
      title: 'Prepare',
      description: 'Our chefs prepare your dosa with fresh ingredients',
      icon: FiChef,
    },
    {
      number: 3,
      title: 'Drone Pickup',
      description: 'Autonomous drone picks up your order',
      icon: FiTruck,
    },
    {
      number: 4,
      title: 'Track',
      description: 'Watch your delivery in real-time on the app',
      icon: FiEye,
    },
    {
      number: 5,
      title: 'Deliver',
      description: 'Receive your hot and fresh dosa at your door',
      icon: FiCheckCircle,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">How It Works</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Five simple steps to get your delicious dosa
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon
            const isLast = idx === steps.length - 1

            return (
              <motion.div key={idx} variants={itemVariants}>
                <div className="flex items-start space-x-6">
                  {/* Left Side - Step Number and Icon */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-400 to-orange-500 flex items-center justify-center mb-4 flex-shrink-0 shadow-lg shadow-orange-500/50"
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    {!isLast && (
                      <div className="w-1 h-12 bg-gradient-to-b from-orange-400 to-transparent"></div>
                    )}
                  </div>

                  {/* Right Side - Content */}
                  <div className="flex-1 pt-2">
                    <div className="glass p-6 rounded-2xl">
                      <h3 className="text-2xl font-bold mb-2">Step {step.number}: {step.title}</h3>
                      <p className="text-white/60 text-lg">{step.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
