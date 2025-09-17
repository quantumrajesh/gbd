import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Target, Users, Award } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results-Driven Ads",
      description: "Every campaign is optimized for maximum ROI with data-driven strategies that deliver measurable results."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Premium Branding",
      description: "Transform your Instagram and GMB profiles into professional, trust-building assets that attract quality customers."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Websites That Convert",
      description: "Beautiful, fast-loading websites designed to turn visitors into paying customers with proven conversion techniques."
    }
  ]

  const stats = [
    { number: "200+", label: "Happy Clients" },
    { number: "500%", label: "Average ROI" },
    { number: "50+", label: "Successful Campaigns" },
    { number: "24/7", label: "Support Available" }
  ]

  return (
    <section id="about" className="py-24 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose <span className="text-gradient">GrowBoost Digital?</span>
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              We're not just another digital marketing agency. We're your growth partners, 
              dedicated to transforming your business with cutting-edge strategies and 
              personalized attention.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-white/70">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Stats & Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Glass Card */}
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-2xl"></div>
              </div>

              {/* Stats Grid */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">
                  Our Track Record
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold text-gradient mb-2"
                      >
                        {stat.number}
                      </motion.div>
                      <div className="text-white/80 text-sm">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Additional Visual Elements */}
                <div className="mt-8 flex justify-center">
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="w-16 h-16 border-2 border-gradient-primary rounded-full flex items-center justify-center"
                  >
                    <span className="text-2xl">🦋</span>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-primary rounded-full opacity-80"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-60"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About