'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Stats() {
  const stats = [
    { number: 99.8, label: "% Price Stability", suffix: "" },
    { number: 24, label: "Hour Audit Updates", suffix: "" },
    { number: 4, label: "Asset Categories", suffix: "" },
    { number: 100, label: "% Collateralized", suffix: "" }
  ]

  return (
    <section id="stats" className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Market Position
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Leading the industry with unprecedented transparency and stability
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <CountUpNumber
                end={stat.number}
                duration={2000}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-400 mb-2"
                suffix={stat.suffix}
              />
              <p className="text-sm md:text-base lg:text-lg text-gray-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CountUpNumber({ end, duration, className, suffix = "" }) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (!hasStarted) return

    let startTime
    const startCount = 0

    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = timestamp - startTime
      const percentage = Math.min(progress / duration, 1)
      const currentCount = startCount + (end - startCount) * percentage

      setCount(currentCount)

      if (percentage < 1) {
        requestAnimationFrame(updateCount)
      }
    }

    requestAnimationFrame(updateCount)
  }, [hasStarted, end, duration])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      onViewportEnter={() => setHasStarted(true)}
      viewport={{ once: true }}
      className={className}
    >
      {Math.floor(count)}{suffix}
    </motion.div>
  )
}