import React from 'react'
import { motion } from 'framer-motion'
import { Check, Star, Crown, Zap } from 'lucide-react'

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Starter",
      price: "₹4,000",
      period: "/month",
      description: "Perfect for small businesses getting started with digital marketing",
      icon: <Zap className="w-6 h-6" />,
      features: [
        "Facebook & Instagram Ads Setup",
        "5 Custom Creative Designs",
        "Basic Audience Targeting",
        "Weekly Performance Reports",
        "WhatsApp Support"
      ],
      popular: false,
      color: "from-purple-600 to-purple-700"
    },
    {
      name: "Growth",
      price: "₹10,000",
      period: "/month",
      description: "Most popular choice for businesses ready to scale",
      icon: <Star className="w-6 h-6" />,
      features: [
        "Everything in Starter",
        "Instagram Premium Branding",
        "Google My Business Setup",
        "10 Custom Creative Designs",
        "Advanced Audience Targeting",
        "Bi-weekly Strategy Calls",
        "24/7 Priority Support"
      ],
      popular: true,
      color: "from-pink-600 to-purple-600"
    },
    {
      name: "Business Booster",
      price: "₹15,000",
      period: "/month",
      description: "Complete digital transformation for ambitious businesses",
      icon: <Crown className="w-6 h-6" />,
      features: [
        "Everything in Growth",
        "Custom Landing Page",
        "WordPress Website",
        "SEO Optimization",
        "Unlimited Creative Designs",
        "Weekly Strategy Calls",
        "Dedicated Account Manager",
        "Custom Integrations"
      ],
      popular: false,
      color: "from-purple-700 to-pink-700"
    }
  ]

  return (
    <section id="pricing" className="py-24 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Choose Your <span className="text-gradient">Growth Plan</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Transparent pricing with no hidden fees. Choose the perfect plan for your business 
            and start growing your digital presence today.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`relative glass-card rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 ${
                plan.popular ? 'ring-2 ring-pink-500 shadow-2xl shadow-pink-500/20' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg"
                >
                  ⭐ Most Popular
                </motion.div>
              )}

              {/* Plan Icon */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center text-white mb-6`}
              >
                {plan.icon}
              </motion.div>

              {/* Plan Name & Price */}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline mb-4">
                <span className="text-4xl font-bold text-gradient">{plan.price}</span>
                <span className="text-white/60 ml-2">{plan.period}</span>
              </div>
              <p className="text-white/70 mb-8 leading-relaxed">{plan.description}</p>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + featureIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-5 h-5 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="text-white" />
                    </div>
                    <span className="text-white/80">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-primary text-white shadow-lg hover:shadow-xl'
                    : 'glass-card text-white hover:bg-white/10'
                }`}
              >
                Get Started
              </motion.button>

              {/* Background Decoration */}
              <div className="absolute -z-10 inset-0 rounded-3xl">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-r ${plan.color} rounded-full opacity-10 blur-3xl`} />
                <div className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-r ${plan.color} rounded-full opacity-5 blur-2xl`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/80 mb-6">
            Need a custom solution? We create tailored packages for enterprise clients.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
          >
            Contact for Custom Quote
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing