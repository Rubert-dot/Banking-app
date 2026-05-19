import { useEffect, useState } from 'react'
import { getUserAccounts, transferFunds } from './service/api'
import { Send, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const formatAmount = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0)

export default function PaymentTransfer() {
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({ senderBankAccountId: '', receiverAccountNumber: '', amount: '', description: '' })

  useEffect(() => {
    getUserAccounts()
      .then(res => {
        const data = res.data.data || []
        setAccounts(data)
        if (data.length > 0) setForm(p => ({ ...p, senderBankAccountId: data[0].id }))
      })
      .finally(() => setLoading(false))
  }, [])

  const selectedAccount = accounts.find(a => String(a.id) === String(form.senderBankAccountId))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.receiverAccountNumber || !form.amount) return toast.error('Fill all fields')
    if (selectedAccount && Number(form.amount) > selectedAccount.currentBalance)
      return toast.error('Insufficient balance')
    setSubmitting(true)
    try {
      await transferFunds({
        senderBankAccountId: Number(form.senderBankAccountId),
        receiverAccountNumber: form.receiverAccountNumber,
        amount: Number(form.amount),
        description: form.description,
      })
      toast.success('Transfer successful!')
      setForm(p => ({ ...p, receiverAccountNumber: '', amount: '', description: '' }))
    } catch (err) {
      toast.error(err.response?.data?.message || 'Transfer failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="p-8 text-gray-400">Loading...</div>

  return (
    <div className="p-6 xl:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Transfer Funds</h1>
        <p className="text-gray-400 text-sm mt-1">Send money instantly</p>
      </div>
      <div className="max-w-lg">
        <div className="dark-card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="form-label">From Account</label>
              <select value={form.senderBankAccountId}
                onChange={e => setForm(p => ({ ...p, senderBankAccountId: e.target.value }))}
                className="form-input">
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>
                    {acc.bankName} — ••••{acc.accountMask} ({formatAmount(acc.currentBalance)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">To Account Number</label>
              <input type="text" placeholder="16-digit account number"
                value={form.receiverAccountNumber}
                onChange={e => setForm(p => ({ ...p, receiverAccountNumber: e.target.value }))}
                className="form-input font-mono" maxLength={16} />
            </div>
            <div>
              <label className="form-label">Amount (INR)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">₹</span>
                <input type="number" placeholder="0.00" min="1"
                  value={form.amount}
                  onChange={e => setForm(p => ({ ...p, amount: e.target.value }))}
                  className="form-input pl-8" />
              </div>
              {selectedAccount && (
                <p className="text-xs text-gray-500 mt-1">
                  Available: <span className="text-white">{formatAmount(selectedAccount.currentBalance)}</span>
                </p>
              )}
            </div>
            <div>
              <label className="form-label">Description <span className="text-gray-500">(optional)</span></label>
              <input type="text" placeholder="e.g. Rent payment"
                value={form.description}
                onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                className="form-input" />
            </div>
            <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <AlertCircle size={15} className="text-amber-400 mt-0.5 flex-shrink-0" />
              <p className="text-amber-400 text-xs">Double-check account number. Transfers cannot be reversed.</p>
            </div>
            <button type="submit" disabled={submitting || accounts.length === 0} className="btn-primary">
              {submitting ? 'Processing...' : <><Send size={16} /> Transfer Now</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}