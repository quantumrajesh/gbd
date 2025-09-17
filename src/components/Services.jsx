import React from 'react'
import { motion } from 'framer-motion'
import { 
  Facebook, 
  Search, 
  Globe, 
  Palette, 
  Instagram, 
  TrendingUp 
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: <Facebook className="w-8 h-8" />,
      title: "Facebook & Instagram Ads",
      description: "Targeted ad campaigns that convert browsers into buyers with compelling creatives and precise audience targeting.",
      illustration: "/illustrations/services-ads.png",
      fallback: "📱"
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Google Ads & GMB Setup",
      description: "Dominate local search results with optimized Google My Business and high-converting Google Ads campaigns.",
      illustration: "/illustrations/services-google.png",
      fallback: "🔍"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "WordPress Websites & Landing Pages",
      description: "Fast, mobile-optimized websites that rank well on Google and convert visitors into customers.",
      illustration: "/illustrations/services-websites.png",
      fallback: "🌐"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "AI-Powered Creative Design",
      description: "Eye-catching graphics, logos, and marketing materials designed to make your brand stand out.",
      illustration: "/illustrations/services-design.png",
      fallback: "🎨"
    },
    {
      icon: <Instagram className="w-8 h-8" />,
      title: "Instagram Branding & Premium Setup",
      description: "Transform your Instagram into a professional business profile that attracts and engages your ideal customers.",
      illustration: "/illustrations/services-branding.png",
      fallback: "📸"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "SEO & Local Marketing",
      description: "Get found online with our proven SEO strategies and local marketing techniques that drive foot traffic.",
      illustration: "/illustrations/services-seo.png",
      fallback: "📈"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="services" className="py-24 px-4">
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
            Our Digital <span className="text-gradient">Growth Services</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            We offer comprehensive digital marketing solutions designed to accelerate your business growth 
            and establish a premium online presence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: '0 25px 50px rgba(168, 85, 247, 0.2)'
              }}
              className="glass-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer group relative overflow-hidden"
            >
              {/* Floating 3D Illustration */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 3, 0],
                }}
                transition={{
                  duration: 4 + index * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-6 -right-6 w-16 h-16 opacity-60 group-hover:opacity-80 transition-opacity duration-300"
              >
                <img
                  src={service.illustration}
                  alt={`${service.title} illustration`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center text-2xl" style={{display: 'none'}}>
                  {service.fallback}
                </div>
              </motion.div>

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300"
              >
                {service.icon}
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-gradient transition-all duration-300">
                {service.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {service.description}
              </p>

              {/* Hover Arrow */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="mt-4 flex items-center text-pink-400 font-semibold"
              >
                <span className="mr-2">Learn More</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services