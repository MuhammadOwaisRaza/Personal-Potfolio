import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Footer() {
  return (
    <footer className="border-t border-gray-800 py-16 px-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-4xl md:text-5xl font-display font-bold leading-tight mb-4">
            LET'S CREATE SOMETHING MEANINGFUL
          </p>
        </motion.div>

        <div className="divider mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Navigation Column */}
          <div>
            <p className="bracket-label mb-4">NAVIGATION</p>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'HOME' },
                { to: '/about', label: 'ABOUT' },
                { to: '/work', label: 'WORK' },
                { to: '/mastery', label: 'MASTERY' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-muted-gray hover:text-off-white transition-colors uppercase-label"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <p className="bracket-label mb-4">CONTACT</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:muhammad.owaisrazaa@gmail.com"
                  className="text-sm text-muted-gray hover:text-off-white transition-colors break-all"
                >
                  muhammad.owaisrazaa<br />@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923364807568"
                  className="text-sm text-muted-gray hover:text-off-white transition-colors"
                >
                  +92 336 480 7568
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <p className="bracket-label mb-4">SOCIAL</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-gray hover:text-off-white transition-colors uppercase-label"
                >
                  LINKEDIN
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column 2 (for spacing) */}
          <div>
          </div>
        </div>

        <div className="divider mb-8"></div>

        <div className="text-center">
          <p className="text-xs text-muted-gray">
            © 2026 OWAIS RAZA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
