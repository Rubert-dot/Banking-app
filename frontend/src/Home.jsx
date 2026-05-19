import { useEffect, useState } from 'react'
import { getAccountsSummary, getAllTransactions } from './service/api'
import { useAuth } from './context/AuthContext'
import CountUp from 'react-countup'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { TrendingUp, TrendingDown, CreditCard, ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import API from './service/api';
ChartJS.register(ArcElement, Tooltip, Legend)

const formatAmount = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0)
const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

export default function Home() {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [summaryRes, txRes] = await Promise.all([
          getAccountsSummary(),
          getAllTransactions(),
        ])
        setSummary(summaryRes.data.data)
        setTransactions(txRes.data.data?.slice(0, 8) || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const chartData = {
    labels: summary?.accounts?.map(a => a.bankName) || [],
    datasets: [{
      data: summary?.accounts?.map(a => a.currentBalance) || [],
      backgroundColor: ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'],
      borderColor: '#1A2236',
      borderWidth: 3,
      hoverOffset: 8,
    }],
  }

  const chartOptions = {
    cutout: '75%',
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${formatAmount(c.raw)}` } } },
  }

  if (loading) return (
    <div className="p-8 flex flex-col gap-6 animate-pulse">
      {[...Array(4)].map((_, i) => <div key={i} className="h-32 rounded-2xl bg-dark-card border border-dark-border" />)}
    </div>
  )

  return (
    <div className="flex">
      <div className="flex-1 p-6 xl:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">
            Good morning, <span className="text-accent-blue-light">{user?.firstName}</span> 👋
          </h1>
          <p className="text-gray-400 text-sm mt-1">Here's what's happening with your finances today.</p>
        </div>

        {/* Total Balance Card */}
        <div className="dark-card mb-6 bg-gradient-to-br from-dark-card to-dark-hover">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gray-400 text-sm mb-1">Total Portfolio Balance</p>
              <h2 className="text-4xl font-bold text-white">
                ₹<CountUp end={summary?.totalCurrentBalance || 0} duration={1.5} separator="," decimals={2} />
              </h2>
              <p className="text-gray-400 text-sm mt-2">
                Across <span className="text-white font-semibold">{summary?.totalBanks || 0}</span> bank account{summary?.totalBanks !== 1 ? 's' : ''}
              </p>
            </div>
            {summary?.accounts?.length > 0 && (
              <div className="relative w-36 h-36">
                <Doughnut data={chartData} options={chartOptions} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <CreditCard size={20} className="text-accent-blue" />
                </div>
              </div>
            )}
          </div>

          {/* Account Pills */}
          <div className="flex flex-wrap gap-3">
            {summary?.accounts?.map((acc, i) => {
              const colors = ['bg-accent-blue/20 border-accent-blue/40 text-accent-blue-light',
                              'bg-accent-green/20 border-accent-green/40 text-accent-green-light',
                              'bg-accent-purple/20 border-accent-purple/40 text-purple-300']
              return (
                <div key={acc.id} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${colors[i % 3]}`}>
                  <div className="w-2 h-2 rounded-full bg-current" />
                  <span>{acc.bankName}</span>
                  <span className="opacity-70">••{acc.accountMask}</span>
                </div>
              )
            })}
            {(!summary?.accounts || summary.accounts.length === 0) && (
              <Link to="/my-banks" className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-dark-border text-xs text-gray-400 hover:border-accent-blue hover:text-accent-blue transition-all">
                <Plus size={12} /> Add Bank Account
              </Link>
            )}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Income', value: transactions.filter(t => t.type === 'CREDIT').reduce((s, t) => s + t.amount, 0), icon: TrendingUp, color: 'text-accent-green', bg: 'bg-accent-green/10' },
            { label: 'Total Expenses', value: transactions.filter(t => t.type === 'DEBIT').reduce((s, t) => s + t.amount, 0), icon: TrendingDown, color: 'text-red-400', bg: 'bg-red-500/10' },
            { label: 'Accounts', value: summary?.totalBanks || 0, icon: CreditCard, color: 'text-accent-blue', bg: 'bg-accent-blue/10', isCurrency: false },
            { label: 'Transactions', value: transactions.length, icon: ArrowRight, color: 'text-accent-purple', bg: 'bg-accent-purple/10', isCurrency: false },
          ].map(({ label, value, icon: Icon, color, bg, isCurrency = true }) => (
            <div key={label} className="stat-card">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                <Icon size={18} className={color} />
              </div>
              <p className="text-gray-400 text-xs mb-1">{label}</p>
              <p className={`text-lg font-bold ${color}`}>
                {isCurrency ? formatAmount(value) : value}
              </p>
            </div>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="dark-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
            <Link to="/transaction-history" className="text-sm text-accent-blue hover:text-accent-blue-light flex items-center gap-1 transition-colors">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <ArrowRight size={40} className="text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No transactions yet</p>
              <p className="text-gray-500 text-sm">Add a bank account to get started</p>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {transactions.map(tx => (
                <div key={tx.id} className="transaction-row">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold
                      ${tx.type === 'CREDIT' ? 'bg-accent-green/10 text-accent-green' : 'bg-red-500/10 text-red-400'}`}>
                      {tx.type === 'CREDIT' ? '↓' : '↑'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{tx.name}</p>
                      <p className="text-xs text-gray-400">{tx.category} • {formatDate(tx.createdAt)}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-semibold ${tx.type === 'CREDIT' ? 'text-accent-green' : 'text-red-400'}`}>
                    {tx.type === 'CREDIT' ? '+' : '-'}{formatAmount(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="right-sidebar">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">My Accounts</h3>
          <div className="flex flex-col gap-3">
            {summary?.accounts?.length === 0 && (
              <Link to="/my-banks" className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-dark-border text-gray-400 hover:border-accent-blue hover:text-accent-blue transition-all text-sm">
                <Plus size={16} /> Add Account
              </Link>
            )}
            {summary?.accounts?.map((acc, i) => {
              const gradients = ['bg-bank-gradient', 'bg-green-gradient', 'bg-purple-gradient']
              return (
                <div key={acc.id} className={`${gradients[i % 3]} rounded-2xl p-4 shadow-dark-card`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-white/70 text-xs">{acc.bankName}</p>
                      <p className="text-white text-sm font-semibold">••••{acc.accountMask}</p>
                    </div>
                    <span className="text-white/70 text-xs px-2 py-1 rounded-full bg-white/10">
                      {acc.accountType}
                    </span>
                  </div>
                  <p className="text-white font-bold text-xl">{formatAmount(acc.currentBalance)}</p>
                  <p className="text-white/60 text-xs mt-1">{acc.accountName}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Quick Actions</h3>
          <div className="flex flex-col gap-2">
            <Link to="/payment-transfer" className="btn-primary text-sm py-2.5">
              <ArrowRight size={16} /> Transfer Funds
            </Link>
            <Link to="/my-banks" className="btn-secondary text-sm py-2.5">
              <Plus size={16} /> Add Bank Account
            </Link>
          </div>
        </div>
      </aside>
    </div>
  )
}