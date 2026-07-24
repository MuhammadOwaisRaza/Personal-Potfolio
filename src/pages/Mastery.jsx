import { motion } from 'framer-motion'
import { masteryTools } from '../data'

function Mastery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="py-24 px-8 max-w-6xl mx-auto w-full"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-display font-black mb-4 leading-tight"
      >
        MASTERY
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bracket-label mb-16"
      >
        APPLICATIONS & EXPERTISE
      </motion.p>

      {/* Categories Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
      >
        {masteryTools.map((category, categoryIdx) => (
          <motion.div
            key={categoryIdx}
            variants={itemVariants}
          >
            <p className="bracket-label mb-8">
              {category.category}
            </p>

            <div className="space-y-6">
              {category.tools.map((tool, toolIdx) => (
                <motion.div
                  key={toolIdx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + toolIdx * 0.1 }}
                  className="pb-6 border-b border-gray-800 last:border-b-0 last:pb-0"
                >
                  <p className="text-xl font-display font-bold text-off-white">
                    {tool}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Statement */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-24 pt-12 border-t border-gray-800"
      >
        <p className="text-lg text-muted-gray leading-relaxed max-w-2xl">
          These tools and applications represent a decade of continuous learning and practical application. From enterprise software to advanced analytics, I've mastered systems that drive business intelligence and operational excellence.
        </p>
      </motion.div>
    </motion.section>
  )
}

export default Mastery
