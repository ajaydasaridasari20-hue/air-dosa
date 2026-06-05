'use client'

import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Food Enthusiast',
      content: 'Air Dosa changed my life! Fresh, hot dosas delivered to my door in minutes. The experience is absolutely incredible.',
      rating: 5,
      avatar: '👨‍💼',
    },
    {
      name: 'Priya Sharma',
      role: 'Office Manager',
      content: 'We order for our office team every week. The efficiency and quality are unmatched. Highly recommended!',
      rating: 5,
      avatar: '👩‍💼',
    },
    {
      name: 'Amit Patel',
      role: 'Tech Enthusiast',
      content: 'The technology behind Air Dosa is mind-blowing. Eco-friendly, fast, and delicious. Perfect combination!',
      rating: 5,
      avatar: '👨‍💻',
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
            <span className="gradient-text">What Our Customers Say</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Join thousands of satisfied customers enjoying Air Dosa
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass p-8 rounded-2xl h-full flex flex-col hover:bg-white/15 transition-all duration-300">
                {/* Stars */}
                <div className="flex space-x-1 mb-4">
                  {Array(testimonial.rating)
                    .fill(0)
                    .map((_, i) => (
                      <FiStar
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                </div>

                {/* Content */}
                <p className="text-white/70 mb-6 flex-grow italic">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center space-x-4 pt-6 border-t border-white/10">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-white/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
