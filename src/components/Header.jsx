import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

function Header() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <header className="border-b border-gray-800 py-6 px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter hover:opacity-70 transition-opacity">
            MUHAMMAD OWAIS RAZA
          </Link>
        </motion.div>
        
        <nav className="flex gap-8">
          {[
            { path: '/', label: 'HOME' },
            { path: '/about', label: 'ABOUT' },
            { path: '/work', label: 'WORK' },
            { path: '/mastery', label: 'MASTERY' },
            { path: '#contact', label: 'CONTACT' },
          ].map(({ path, label }) => (
            <motion.div
              key={path}
              whileHover={{ opacity: 0.5 }}
              transition={{ duration: 0.2 }}
            >
              {path.startsWith('#') ? (
                <a
                  href={path}
                  className={`uppercase-label transition-opacity ${
                    isActive(path) ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  [ {label} ]
                </a>
              ) : (
                <Link
                  to={path}
                  className={`uppercase-label transition-opacity ${
                    isActive(path) ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  [ {label} ]
                </Link>
              )}
            </motion.div>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
