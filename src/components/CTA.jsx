import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Calendar, Gift } from 'lucide-react'

const CTA = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative glass-card rounded-3xl p-8 md:p-16 overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-3xl"></div>
          </div>

          {/* Floating Elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-8 right-8 w-16 h-16 bg-gradient-primary rounded-full opacity-30 blur-xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-8 left-8 w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-20 blur-xl"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="relative z-10 text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="inline-flex items-center space-x-2 bg-gradient-primary px-6 py-3 rounded-full mb-8"
              >
                <Gift className="w-5 h-5 text-white" />
                <span className="text-white font-semibold">🎉 Diwali Special Offer!</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
              >
                Ready to Boost Your{' '}
                <span className="text-gradient">Sales This Diwali?</span>
              </motion.h2>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Don't let this festive season pass without maximizing your business potential. 
                Get a FREE consultation and discover how we can 3x your sales in 30 days!
              </motion.p>

              {/* Benefits List */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
              >
                {[
                  {
                    icon: <MessageCircle className="w-6 h-6" />,
                    title: "Free Consultation",
                    description: "30-minute strategy call worth ₹2,000"
                  },
                  {
                    icon: <Calendar className="w-6 h-6" />,
                    title: "Quick Setup",
                    description: "Get started within 24 hours"
                  },
                  {
                    icon: <Gift className="w-6 h-6" />,
                    title: "Festive Discount",
                    description: "25% OFF on all packages this month"
                  }
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center sm:items-start text-center sm:text-left"
                  >
                    <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white mb-4">
                      {benefit.icon}
                    </div>
                    <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-white/70 text-sm">{benefit.description}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8"
              >
                <motion.button
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: '0 20px 40px rgba(168, 85, 247, 0.4)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-primary text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center space-x-2 hover:shadow-xl transition-all duration-300"
                >
                  <MessageCircle size={20} />
                  <span>Book Free Consultation</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-card text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300"
                >
                  Call +91 98765 43210
                </motion.button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                viewport={{ once: true }}
                className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-white/60"
              >
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span className="text-sm">200+ Happy Clients</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span className="text-sm">24/7 Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span className="text-sm">Money Back Guarantee</span>
                </div>
              </motion.div>
            </div>

            {/* Right Side - 3D Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative flex justify-center lg:justify-end"
            >
              {/* 3D Illustration Container */}
              <div className="relative">
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 3, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative z-10 glass-card rounded-3xl p-8 backdrop-blur-xl border border-white/20 max-w-sm"
                >
                  <img
                    src="/illustrations/cta-diwali.png"
                    alt="Diwali Sales Growth 3D Illustration"
                    className="w-full h-auto"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  {/* Fallback placeholder */}
                  <div className="w-full h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center text-white/60 text-center p-8" style={{display: 'none'}}>
                    <div>
                      <div className="text-6xl mb-4">🎆</div>
                      <div className="text-lg font-semibold mb-2">Diwali 3D Illustration</div>
                      <div className="text-sm opacity-70">Drop your CTA illustration here:<br/>/public/illustrations/cta-diwali.png</div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating decorative elements */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full opacity-60 blur-sm"
                />
                <motion.div
                  animate={{
                    y: [0, 12, 0],
                    rotate: [0, -6, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-6 -left-6 w-8 h-8 bg-gradient-primary rounded-full opacity-50 blur-sm"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA