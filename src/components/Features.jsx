'use client'
import { motion } from 'framer-motion'
import { Shield, Eye, Leaf, Zap, Building, Lock } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: "Unmatched Stability",
      description: "Backed by real assets including 40% gold and diversified funds, ensuring price stability in volatile markets."
    },
    {
      icon: Eye,
      title: "Full Transparency",
      description: "Real-time asset tracking on blockchain with monthly audit reports and public disclosure of all holdings."
    },
    {
      icon: Leaf,
      title: "Sustainable Future",
      description: "Investments in health food and clean energy sectors promote long-term sustainability and social impact."
    },
    {
      icon: Zap,
      title: "Global Adaptability",
      description: "Diversified asset portfolio effectively responds to global economic changes and market fluctuations."
    },
    {
      icon: Building,
      title: "DAO Governance",
      description: "Decentralized governance model gives token holders voting rights on key decisions and policies."
    },
    {
      icon: Lock,
      title: "Bank-Grade Security",
      description: "Gold stored in LBMA-certified vaults with multi-layer security protocols and cold wallet storage."
    }
  ]

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose UTC Stablecoin?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the perfect balance of stability, transparency, and innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}