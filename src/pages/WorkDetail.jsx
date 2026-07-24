import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { workData } from '../data'

function WorkDetail() {
  const { id } = useParams()
  const item = workData.find(w => w.id === parseInt(id))

  if (!item) {
    return (
      <section className="py-24 px-8 max-w-4xl mx-auto w-full">
        <p className="text-muted-gray">Work entry not found.</p>
        <Link to="/work" className="text-off-white hover:text-muted-gray mt-4 inline-block">
          [ BACK TO WORK ]
        </Link>
      </section>
    )
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="py-24 px-8 max-w-4xl mx-auto w-full"
    >
      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <Link
          to="/work"
          className="uppercase-label hover:opacity-70 transition-opacity"
        >
          ← [ BACK TO WORK ]
        </Link>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-display font-black mb-2 leading-tight"
      >
        {item.title}
      </motion.h1>

      {/* Meta Information */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-col md:flex-row gap-8 mb-12 text-sm"
      >
        <div>
          <p className="bracket-label mb-2">COMPANY</p>
          <p className="text-lg text-off-white">{item.company}</p>
        </div>
        <div>
          <p className="bracket-label mb-2">TIMELINE</p>
          <p className="text-lg text-off-white">{item.dates}</p>
        </div>
        <div>
          <p className="bracket-label mb-2">TYPE</p>
          <p className="text-lg text-off-white capitalize">{item.type}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6 }}
        className="divider mb-12 origin-left"
      ></motion.div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <p className="bracket-label mb-6">RESPONSIBILITIES & ACHIEVEMENTS</p>
        
        <ul className="space-y-4 mb-12">
          {item.description.map((point, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
              className="flex items-start gap-4"
            >
              <span className="text-off-white font-bold flex-shrink-0 mt-1">→</span>
              <span className="text-base leading-relaxed text-muted-gray">
                {point}
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="pt-8 border-t border-gray-800"
      >
        <Link
          to="/work"
          className="inline-block px-8 py-4 border border-off-white text-off-white font-display font-bold uppercase-label hover:bg-off-white hover:text-dark-bg transition-colors"
        >
          [ BACK TO WORK ]
        </Link>
      </motion.div>
    </motion.section>
  )
}

export default WorkDetail
