'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Phone, Mail, MapPin, Clock, Send, Instagram } from 'lucide-react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '(948) 888-3394',
      href: 'tel:+19488883394',
      description: 'Call or text to schedule'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'asautovb@gmail.com',
      href: 'mailto:asautovb@gmail.com',
      description: 'Replies within 12 hours'
    },
    {
      icon: MapPin,
      title: 'Service Area',
      value: 'Virginia Beach, VA',
      href: '#',
      description: 'Free Door-to-Door Service'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: '8:00 AM - 8:00 PM',
      href: '#',
      description: 'Monday - Sunday'
    }
  ]

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/as.autovb?igsh=bWpvNWtoMnBlbWd0', label: 'Instagram', color: 'hover:text-pink-500' }
  ]

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-premium-dark to-black">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">CONTACT</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Reach out and lock in your mobile detailing visit. We respond quickly by phone, text, or email.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-premium-gray/30 backdrop-blur-sm rounded-2xl p-8 border border-premium-gold/20">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.title}
                    href={info.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-premium-gold/10 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-premium-gold/20 rounded-full flex items-center justify-center group-hover:bg-premium-gold/30 transition-colors duration-300">
                      <info.icon className="w-6 h-6 text-premium-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white group-hover:text-premium-gold transition-colors duration-300">
                        {info.title}
                      </h4>
                      <p className="text-premium-gold font-medium">{info.value}</p>
                      <p className="text-gray-400 text-sm">{info.description}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-premium-gray/30 backdrop-blur-sm rounded-2xl p-8 border border-premium-gold/20"
            >
              <h3 className="text-xl font-bold mb-6 gradient-text">
                Social Media
              </h3>
              
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 bg-premium-gold/20 rounded-full flex items-center justify-center text-premium-gold ${social.color} transition-all duration-300 hover:bg-premium-gold hover:text-black`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Booking Instructions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-premium-gray/30 backdrop-blur-sm rounded-2xl p-8 border border-premium-gold/20"
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              Schedule Your Detail
            </h3>

            <div className="space-y-6">
              <div className="bg-premium-dark/60 border border-premium-gold/20 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-premium-gold mb-3">How to Book</h4>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-premium-gold mt-0.5" />
                    <span>Call or text <strong className="text-premium-gold">(948) 888-3394</strong> with your preferred date, time, and location.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-premium-gold mt-0.5" />
                    <span>Email <strong className="text-premium-gold">asautovb@gmail.com</strong> with vehicle type, selected package, and any add-ons.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Send className="w-5 h-5 text-premium-gold mt-0.5" />
                    <span>We confirm availability within a few hours and send a calendar reminder.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-premium-dark/60 border border-premium-gold/20 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-premium-gold mb-3">What to Expect</h4>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li>Mobile service throughout Virginia Beach and nearby areas.</li>
                  <li>We bring power, water, and premium detailing supplies.</li>
                  <li>Payment accepted via cash, card, or digital invoice after inspection.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
