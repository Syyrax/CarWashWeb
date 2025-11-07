'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Droplet, Car, Sparkles, Shield, Clock, Star } from 'lucide-react'

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const services = [
    {
      icon: Droplet,
      title: 'Basic Exterior Care',
      description: 'Included in the Basic Detail package. Designed for daily drivers who need a quick exterior refresh.',
      pricing: { cars: '$60', suvTruck: '$80' },
      features: ['Hand wash', 'Hand dry', 'Tire & wheel cleaning', 'Tire shine'],
      image: '/images/dis-yikama/mazda_dis.jpg'
    },
    {
      icon: Car,
      title: 'Basic Interior Refresh',
      description: 'Paired with the Basic Detail. Restores a clean cabin environment in under one hour.',
      pricing: { cars: '$60', suvTruck: '$80' },
      features: ['Vacuum', 'Dusting', 'Surface cleaning'],
      image: '/images/ic-yikama/mazda_ic.jpg'
    },
    {
      icon: Sparkles,
      title: 'Premier Detail Upgrade',
      description: 'Our most comprehensive package for vehicles that need deep cleaning inside and out.',
      pricing: { cars: '$150', suvTruck: '$195' },
      features: [
        'Shampoo carpets & upholstery',
        'Leather treatment',
        'Glass cleaning',
        'Hand wash & dry',
        'Tire cleaning & dressing',
        'Doorjambs cleaned'
      ],
      image: '/images/before-after/jaguar_dis.jpg'
    }
  ]

  const benefits = [
    { icon: Shield, title: 'Safe Materials', description: 'Premium products that won\'t damage your vehicle' },
    { icon: Clock, title: 'Fast Service', description: 'Service completed in 45-60 minutes on average' },
    { icon: Star, title: 'Quality Guarantee', description: '100% customer satisfaction guarantee' }
  ]

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-premium-dark to-premium-gray">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">OUR SERVICES</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the level of detail that fits your vehicle. Every package includes mobile service anywhere in Virginia Beach.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-premium-gray/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-premium-gold/20 card-hover"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              
              {/* Content */}
              <div className="relative z-10 p-8">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-premium-gold/20 rounded-full flex items-center justify-center mb-6 mx-auto"
                >
                  <service.icon className="w-8 h-8 text-premium-gold" />
                </motion.div>

                <h3 className="text-2xl font-bold text-center mb-4 gradient-text">
                  {service.title}
                </h3>

                <p className="text-gray-300 text-center mb-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="bg-premium-dark/50 border border-premium-gold/20 rounded-xl px-4 py-3 text-sm text-center text-gray-300 mb-6">
                  <div className="flex items-center justify-center space-x-6">
                    <span>Cars: <span className="text-premium-gold font-semibold">{service.pricing.cars}</span></span>
                    <span>SUV & Truck: <span className="text-premium-gold font-semibold">{service.pricing.suvTruck}</span></span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: (index * 0.2) + (featureIndex * 0.1) }}
                      className="flex items-center text-sm text-gray-400"
                    >
                      <div className="w-2 h-2 bg-premium-gold rounded-full mr-3" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-gold/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-premium-gray/30 backdrop-blur-sm rounded-2xl p-8 border border-premium-gold/20"
        >
          <h3 className="text-2xl font-bold text-center mb-8 gradient-text">
            Why Choose Premium Car Wash?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-premium-gold/20 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <benefit.icon className="w-6 h-6 text-premium-gold" />
                </motion.div>
                <h4 className="font-semibold text-lg mb-2">{benefit.title}</h4>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
