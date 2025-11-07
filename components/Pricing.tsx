'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Check, Star } from 'lucide-react'
import { useState } from 'react'

const Pricing = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedPlan, setSelectedPlan] = useState('basic')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Detail',
      description: 'Essential refresh for daily drivers who need both interior and exterior cleaned.',
      price: {
        cars: '$60',
        suvTruck: '$80'
      },
      sections: [
        {
          title: 'Interior',
          items: ['Vacuum', 'Dusting', 'Surface cleaning']
        },
        {
          title: 'Exterior',
          items: ['Hand wash', 'Hand dry', 'Tire & wheel cleaning', 'Tire shine']
        }
      ],
      popular: false,
      icon: '🚗'
    },
    {
      id: 'premier',
      name: 'Premier Detail',
      description: 'Our most comprehensive package with deep cleaning and premium finishing touches.',
      price: {
        cars: '$150',
        suvTruck: '$195'
      },
      sections: [
        {
          title: 'Interior',
          items: [
            'Dusting and surface cleaning',
            'Shampoo carpets & upholstery',
            'Leather treatment',
            'Glass cleaning'
          ]
        },
        {
          title: 'Exterior',
          items: ['Hand wash', 'Hand dry', 'Tire cleaning', 'Tire dressing', 'Doorjambs cleaned']
        }
      ],
      popular: true,
      icon: '👑'
    }
  ]

  const addOns = [
    { name: 'Pet hair removal', price: '$35' },
    { name: 'Steam cleaning', price: '$35' },
    { name: 'Engine bay cleaning', price: '$50' },
    { name: 'Clay bar decontamination & paint sealant (3-6 months)', price: '$50' }
  ]

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId)
    // Scroll to contact section
    setTimeout(() => {
      const element = document.querySelector('#contact')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 300)
  }

  return (
    <section id="pricing" className="section-padding bg-gradient-to-b from-premium-gray to-premium-dark">
      <div className="w-full px-4 md:px-0 max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">PRICING</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-4">
            Transparent pricing for cars, SUVs, and trucks. Every visit includes door-to-door mobile service in Virginia Beach.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative bg-premium-gray/50 backdrop-blur-sm rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                plan.popular 
                  ? 'border-premium-gold shadow-xl shadow-premium-gold/20 scale-105 mt-4' 
                  : 'border-premium-gold/20 hover:border-premium-gold/50'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.2 }}
                  className="absolute -top-0 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="bg-premium-gold text-black px-5 py-2 rounded-full font-semibold text-xs md:text-sm flex items-center space-x-1 md:space-x-2 shadow-xl shadow-premium-gold/30">
                    <Star className="w-3 h-3 md:w-4 md:h-4" />
                    <span>MOST POPULAR</span>
                  </div>
                </motion.div>
              )}

              <div className={`${plan.popular ? 'pt-16' : 'pt-8'} p-4 md:p-8 pb-8`}>
                {/* Plan Icon & Name */}
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{plan.icon}</div>
                  <h3 className="text-2xl font-bold gradient-text mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-premium-gold/10 p-4 border border-premium-gold/30">
                      <div className="text-xs uppercase tracking-widest text-premium-gold/80">Cars</div>
                      <div className="text-3xl font-bold text-premium-gold">{plan.price.cars}</div>
                    </div>
                    <div className="rounded-xl bg-premium-gray/40 p-4 border border-premium-gold/20">
                      <div className="text-xs uppercase tracking-widest text-gray-300/80">SUV & Truck</div>
                      <div className="text-3xl font-bold text-white">{plan.price.suvTruck}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-400 text-center">Final pricing confirmed after on-site inspection.</p>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.sections.map((section, sectionIndex) => (
                    <div key={section.title}>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-premium-gold mb-2">{section.title}</h4>
                      <ul className="space-y-2">
                        {section.items.map((item, itemIndex) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.4, delay: (index * 0.2) + (sectionIndex * 0.15) + (itemIndex * 0.08) }}
                            className="flex items-center text-sm"
                          >
                            <Check className="w-4 h-4 text-premium-gold mr-3 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePlanSelect(plan.id)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-premium-gold text-black hover:shadow-lg hover:shadow-premium-gold/50'
                      : 'border-2 border-premium-gold text-premium-gold hover:bg-premium-gold hover:text-black'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected ✓' : 'Schedule This Package'}
                </motion.button>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-gold/5 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-premium-gray/30 backdrop-blur-sm rounded-2xl p-6 md:p-10 border border-premium-gold/20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
              <div>
                <h3 className="text-2xl font-semibold gradient-text mb-2">Add-On Upgrades</h3>
                <p className="text-gray-300 text-sm md:text-base max-w-2xl">
                  Customize your service with targeted treatments. Add-ons can be paired with any package and are priced per visit.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addOns.map((addOn, index) => (
                <motion.div
                  key={addOn.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex items-center justify-between rounded-xl border border-premium-gold/20 bg-premium-dark/60 px-5 py-4"
                >
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-premium-gold" />
                    <span className="text-gray-200 text-sm md:text-base">{addOn.name}</span>
                  </div>
                  <span className="text-premium-gold font-semibold text-base md:text-lg">{addOn.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing
