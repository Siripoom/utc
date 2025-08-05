'use client'
import { motion } from 'framer-motion'

export default function AssetAllocation() {
  const allocations = [
    {
      percentage: "40%",
      title: "Gold Reserves",
      description: "Stored in accredited LBMA vaults for maximum security and global recognition",
      color: "from-yellow-400 to-orange-500"
    },
    {
      percentage: "20%",
      title: "Stability Fund",
      description: "Low-risk government bonds and value-preserving assets for market stabilization",
      color: "from-blue-500 to-indigo-600"
    },
    {
      percentage: "20%",
      title: "Health Food Fund",
      description: "Investments in sustainable health food industry and chronic disease management",
      color: "from-green-500 to-emerald-600"
    },
    {
      percentage: "20%",
      title: "Global Energy Fund",
      description: "Clean energy investments in wind, solar, and renewable energy infrastructure",
      color: "from-purple-500 to-pink-600"
    }
  ]

  return (
    <section id="allocation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Asset Allocation Strategy
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Diversified portfolio designed for maximum stability and growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {allocations.map((allocation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 md:p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className={`text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r ${allocation.color} bg-clip-text text-transparent mb-3 md:mb-4`}>
                {allocation.percentage}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">
                {allocation.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {allocation.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}