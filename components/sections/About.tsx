'use client'

import { motion } from 'framer-motion'

const About = () => {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">About Air Dosa</span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Revolutionizing food delivery with autonomous drone technology
            </p>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold">What is Air Dosa?</h3>
              <p className="text-white/70 leading-relaxed">
                Air Dosa is a cutting-edge drone delivery service that brings your favorite dosas to your doorstep faster than ever before. We combine traditional culinary excellence with futuristic drone technology.
              </p>
              
              <div className="space-y-4">
                {[
                  "Advanced autonomous drones with AI navigation",
                  "Real-time tracking and live updates",
                  "Environmental sustainability at core",
                  "Premium quality dosas, always fresh and hot",
                ].map((point, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-start space-x-3 p-3 glass rounded-lg"
                  >
                    <span className="text-orange-400 text-xl mt-1">✓</span>
                    <span className="text-white/80">{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - Visual */}
            <motion.div
              variants={itemVariants}
              className="relative h-96 bg-gradient-to-br from-blue-500/10 to-orange-500/10 rounded-2xl glass overflow-hidden flex items-center justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-orange-400 border-r-blue-400"
                ></motion.div>
                <div className="text-9xl flex items-center justify-center relative z-10">🚁</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
