import Sidebar from './Sidebar'
import MobileNav from './MobileNav'

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-dark-bg">
      <Sidebar />
      <MobileNav />
      <main className="main-content flex-1 pb-20 lg:pb-0">
        {children}
      </main>
    </div>
  )
}