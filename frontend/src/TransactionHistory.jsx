import { useEffect, useState } from 'react'
import { getAllTransactions } from './service/api'

const formatAmount = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0)
const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [page, setPage] = useState(1)
  const PER_PAGE = 10

  useEffect(() => {
    getAllTransactions()
      .then(res => { setTransactions(res.data.data || []); setFiltered(res.data.data || []) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = [...transactions]
    if (search) result = result.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    if (typeFilter !== 'ALL') result = result.filter(t => t.type === typeFilter)
    setFiltered(result)
    setPage(1)
  }, [search, typeFilter, transactions])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  if (loading) return <div className="p-8 text-gray-400">Loading...</div>

  return (
    <div className="p-6 xl:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Transaction History</h1>
        <p className="text-gray-400 text-sm mt-1">All your transactions</p>
      </div>

      <div className="dark-card mb-4 flex flex-col sm:flex-row gap-3">
        <input type="text" placeholder="Search..." value={search}
          onChange={e => setSearch(e.target.value)} className="form-input flex-1" />
        <div className="flex gap-2">
          {['ALL', 'CREDIT', 'DEBIT'].map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all
                ${typeFilter === t ? 'bg-accent-blue text-white border-accent-blue' : 'border-dark-border text-gray-400 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="dark-card">
        {paginated.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No transactions found</p>
        ) : (
          <div className="flex flex-col gap-1">
            {paginated.map(tx => (
              <div key={tx.id} className="transaction-row">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold
                    ${tx.type === 'CREDIT' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    {tx.type === 'CREDIT' ? '↓' : '↑'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{tx.name}</p>
                    <p className="text-xs text-gray-400">{tx.category} • {formatDate(tx.createdAt)}</p>
                  </div>
                </div>
                <span className={`text-sm font-bold ${tx.type === 'CREDIT' ? 'text-green-400' : 'text-red-400'}`}>
                  {tx.type === 'CREDIT' ? '+' : '-'}{formatAmount(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-dark-border">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="pagination-btn">← Prev</button>
            <span className="text-xs text-gray-400">Page {page} of {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="pagination-btn">Next →</button>
          </div>
        )}
      </div>
    </div>
  )
}