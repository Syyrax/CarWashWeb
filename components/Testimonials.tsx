'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'
import { useState, useEffect } from 'react'

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: 'Jordan Miller',
      car: 'Tesla Model 3',
      rating: 5,
      comment: 'Incredible experience from start to finish. They restored the shine on my Model 3 and handled the interior like it was straight from the factory.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      date: '2 days ago'
    },
    {
      name: 'Avery Thompson',
      car: 'BMW X5',
      rating: 5,
      comment: 'They come to your driveway and deliver a premium detail without cutting corners. I grabbed the premium package and it is worth every dollar.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      date: '1 week ago'
    },
    {
      name: 'Marcus Reed',
      car: 'Audi A7',
      rating: 5,
      comment: 'The team is punctual, polite, and meticulous. My daily driver looks showroom-ready. Highly recommend their ceramic upgrade.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      date: '3 days ago'
    },
    {
      name: 'Samantha Lee',
      car: 'Volkswagen Atlas',
      rating: 5,
      comment: 'Mom-approved! They removed snack crumbs, pet hair, and beach sand in one visit. The interior smells brand new.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      date: '5 days ago'
    },
    {
      name: 'Chris McDaniel',
      car: 'Ford F-150',
      rating: 5,
      comment: 'Showed up on time, handled my truck with care, and left the paint glowing. Great value and even better service.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      date: '1 week ago'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [testimonials.length])

  const stats = [
    { number: '500+', label: 'Happy Customers', icon: '👥' },
    { number: '4.9/5', label: 'Average Rating', icon: '⭐' },
    { number: '98%', label: 'Repeat Clients', icon: '😊' },
    { number: '24/7', label: 'Support Line', icon: '📞' }
  ]

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-premium-dark to-premium-gray">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">CUSTOMER REVIEWS</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real stories from Virginia Beach drivers who trust us with their vehicles every week.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-premium-gray/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-premium-gold/20 relative overflow-hidden">
            {/* Quote Icon */}
            <Quote className="absolute top-6 left-6 w-8 h-8 text-premium-gold/30" />
            
            {/* Testimonial Content */}
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <Star className="w-6 h-6 text-premium-gold fill-current" />
                  </motion.div>
                ))}
              </div>

              {/* Comment */}
              <motion.p
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-lg md:text-xl text-gray-300 text-center leading-relaxed mb-8 italic"
              >
                "{testimonials[currentTestimonial].comment}"
              </motion.p>

              {/* Customer Info */}
              <motion.div
                key={`customer-${currentTestimonial}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center justify-center space-x-4"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-premium-gold/50">
                  <img 
                    src={testimonials[currentTestimonial].avatar} 
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg text-white">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-premium-gold text-sm">
                    {testimonials[currentTestimonial].car} Owner
                  </p>
                  <p className="text-gray-400 text-xs">
                    {testimonials[currentTestimonial].date}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-gold/5 to-transparent -translate-x-full animate-shimmer" />
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-premium-gold' 
                    : 'bg-premium-gold/30 hover:bg-premium-gold/60'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center bg-premium-gray/30 backdrop-blur-sm rounded-xl p-6 border border-premium-gold/20"
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
