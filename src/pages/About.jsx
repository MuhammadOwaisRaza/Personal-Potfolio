import { motion } from 'framer-motion'
import { workData } from '../data'

function About() {
  const experiences = workData.filter(w => w.type === 'experience')
  const internships = workData.filter(w => w.type === 'internship')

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

  const Section = ({ title, items }) => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="mb-16"
    >
      <motion.p variants={itemVariants} className="bracket-label mb-8">
        {title}
      </motion.p>
      
      <div className="space-y-8">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            className={idx < items.length - 1 ? 'pb-8 border-b border-gray-800' : ''}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2">
                <h3 className="text-lg font-display font-bold mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-gray">
                  {item.company}
                </p>
              </div>
              <div className="text-sm text-muted-gray text-right md:text-left">
                {item.dates}
              </div>
            </div>
            
            <ul className="space-y-2 ml-4">
              {item.description.map((desc, i) => (
                <li key={i} className="text-sm text-muted-gray flex items-start">
                  <span className="mr-3 text-off-white">•</span>
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="py-24 px-8 max-w-4xl mx-auto w-full"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-display font-black mb-16 leading-tight"
      >
        EXPERIENCE & GROWTH
      </motion.h1>

      <Section title="WORK EXPERIENCE" items={experiences} />
      
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.6 }}
        className="divider my-12 origin-left"
      ></motion.div>

      <Section title="INTERNSHIPS" items={internships} />
    </motion.section>
  )
}

export default About
