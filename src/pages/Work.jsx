import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { workData } from '../data'

function Work() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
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
        SELECTED WORK
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bracket-label mb-12"
      >
        CAREER JOURNEY
      </motion.p>

      {/* Work Table */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="overflow-x-auto"
      >
        <div className="work-grid hidden md:grid">
          {/* Header */}
          <div className="work-row border-none pb-3 mb-0">
            <div className="work-col uppercase-label">TITLE</div>
            <div className="work-col uppercase-label">COMPANY</div>
            <div className="work-col uppercase-label">YEAR</div>
          </div>
        </div>

        {/* Rows */}
        <div>
          {workData.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
            >
              <Link to={`/work/${item.id}`}>
                <div className="work-row group hidden md:grid">
                  <div className="work-col">
                    <span className="text-off-white group-hover:text-muted-gray transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <div className="work-col">
                    <span className="text-off-white group-hover:text-muted-gray transition-colors">
                      {item.company}
                    </span>
                  </div>
                  <div className="work-col-meta">
                    {item.dates.split('–')[1]?.trim() || item.dates}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Mobile Card View */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="md:hidden space-y-4"
      >
        {workData.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
          >
            <Link to={`/work/${item.id}`}>
              <div className="p-4 border border-gray-800 hover:bg-gray-800/30 transition-colors">
                <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-muted-gray mb-2">{item.company}</p>
                <p className="text-xs text-muted-gray">{item.dates}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Work
