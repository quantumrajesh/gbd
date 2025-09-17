import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ArrowUpRight } from 'lucide-react'

const Portfolio = () => {
  const projects = [
    {
      title: "E-commerce Fashion Store",
      category: "Website + Ads",
      description: "Increased online sales by 400% with a modern website and targeted ad campaigns.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      results: "+400% Sales",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Local Restaurant Chain",
      category: "GMB + Instagram",
      description: "Transformed local presence with premium GMB setup and engaging Instagram content.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      results: "+250% Footfall",
      color: "from-pink-600 to-purple-600"
    },
    {
      title: "Tech Startup Landing",
      category: "Landing Page + SEO",
      description: "Built a high-converting landing page that ranks #1 for competitive keywords.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80",
      results: "#1 Google Ranking",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Beauty Salon Transformation",
      category: "Full Digital Makeover",
      description: "Complete brand transformation with website, social media, and ad campaigns.",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      results: "+300% Bookings",
      color: "from-pink-500 to-purple-500"
    }
  ]

  return (
    <section id="portfolio" className="py-24 px-4">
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
            See How We <span className="text-gradient">Transformed Businesses</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Real results from real businesses. Discover how our digital marketing strategies 
            have helped companies achieve remarkable growth.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="glass-card rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  {/* Results Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                    className={`absolute top-4 right-4 bg-gradient-to-r ${project.color} px-4 py-2 rounded-full text-white font-semibold text-sm shadow-lg`}
                  >
                    {project.results}
                  </motion.div>

                  {/* Category */}
                  <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full text-white/90 text-sm">
                    {project.category}
                  </div>

                  {/* Hover Icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="absolute bottom-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white"
                  >
                    <ArrowUpRight size={20} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  {/* View Project Link */}
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-pink-400 font-semibold"
                  >
                    <span className="mr-2">View Case Study</span>
                    <ExternalLink size={16} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio