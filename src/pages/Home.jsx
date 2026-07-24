import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
      className="py-24 px-8 max-w-7xl mx-auto w-full"
    >
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-20">
        {/* Left: Main Headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="md:col-span-2"
        >
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-none mb-6"
          >
            <span className="block">A SALES GUY</span>
            <span className="block">WHO CAN</span>
            <span className="block">CODE</span>
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-gray leading-relaxed mb-8 max-w-lg"
          >
            Bridging business development and technical expertise. Turning complex pipelines into scalable digital solutions.
          </motion.p>
        </motion.div>

        {/* Right: Secondary Tagline */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight">
            <span className="block mb-2">TURNING</span>
            <span className="block mb-2">PIPELINES</span>
            <span className="block">INTO</span>
            <span className="block">PRODUCTS</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Section */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="marquee-container mb-20 overflow-hidden"
      >
        <div className="marquee-content">
          <div className="marquee-item">SALES • STRATEGY • TECH</div>
          <div className="marquee-item">SALES • STRATEGY • TECH</div>
          <div className="marquee-item">SALES • STRATEGY • TECH</div>
        </div>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col sm:flex-row gap-6"
      >
        <motion.div variants={itemVariants}>
          <Link
            to="/work"
            className="inline-block px-8 py-4 border border-off-white text-off-white font-display font-bold uppercase-label hover:bg-off-white hover:text-dark-bg transition-colors"
          >
            [ VIEW WORK ]
          </Link>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Link
            to="/about"
            className="inline-block px-8 py-4 bg-off-white text-dark-bg font-display font-bold uppercase-label hover:opacity-80 transition-opacity"
          >
            [ ABOUT ME ]
          </Link>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default Home
