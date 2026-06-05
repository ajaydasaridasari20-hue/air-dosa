'use client'

import { motion } from 'framer-motion'

const DroneShowcase = () => {
  const drones = [
    {
      name: 'AeroDeliver X1',
      specs: {
        speed: '60 km/h',
        range: '25 km',
        capacity: '2 kg',
        battery: '45 mins',
      },
      image: '🚁',
    },
    {
      name: 'SkyWing Pro',
      specs: {
        speed: '80 km/h',
        range: '35 km',
        capacity: '3 kg',
        battery: '60 mins',
      },
      image: '🛸',
    },
    {
      name: 'CloudRunner Elite',
      specs: {
        speed: '100 km/h',
        range: '50 km',
        capacity: '5 kg',
        battery: '90 mins',
      },
      image: '🚀',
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Our Fleet</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            State-of-the-art drones designed for speed and reliability
          </p>
        </motion.div>

        {/* Drone Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {drones.map((drone, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -20 }}
              className="group"
            >
              <div className="glass p-8 rounded-2xl h-full flex flex-col hover:bg-white/15 transition-all duration-300">
                {/* Drone Image */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-9xl text-center mb-6 group-hover:scale-110 transition-transform"
                >
                  {drone.image}
                </motion.div>

                {/* Drone Name */}
                <h3 className="text-2xl font-bold mb-6 text-center gradient-text">{drone.name}</h3>

                {/* Specs */}
                <div className="space-y-4 flex-grow">
                  {Object.entries(drone.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center pb-3 border-b border-white/10">
                      <span className="text-white/60 capitalize">{key}</span>
                      <span className="font-bold text-orange-400">{value}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold hover:shadow-lg hover:shadow-orange-500/50 transition-all"
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default DroneShowcase
