import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Building2, ArrowLeftRight, Send, LogOut, User } from 'lucide-react'
import { useAuth } from './context/AuthContext'

const links = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/my-banks', icon: Building2, label: 'My Banks' },
  { to: '/transaction-history', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/payment-transfer', icon: Send, label: 'Transfer Funds' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/sign-in')
  }

  return (
    <aside className="sidebar hidden lg:flex">
      <div>
        <div className="flex items-center gap-2 mb-10 px-1">
          <div className="w-9 h-9 rounded-xl bg-bank-gradient flex items-center justify-center shadow-dark-glow">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Horizon</span>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-dark-card border border-dark-border">
          <div className="w-9 h-9 rounded-full bg-bank-gradient flex items-center justify-center flex-shrink-0">
            <User size={16} className="text-white" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}