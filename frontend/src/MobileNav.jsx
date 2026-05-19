import { NavLink } from 'react-router-dom'
import { Home, Building2, ArrowLeftRight, Send } from 'lucide-react'

const links = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/my-banks', icon: Building2, label: 'Banks' },
  { to: '/transaction-history', icon: ArrowLeftRight, label: 'History' },
  { to: '/payment-transfer', icon: Send, label: 'Transfer' },
]

export default function MobileNav() {
  return (
    <nav className="mobile-nav lg:hidden">
      {links.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all
             ${isActive ? 'text-accent-blue' : 'text-gray-500 hover:text-gray-300'}`
          }
        >
          <Icon size={20} />
          <span className="text-xs font-medium">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}