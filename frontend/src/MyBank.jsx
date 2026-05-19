import { useEffect, useState } from 'react'
import { getUserAccounts, addBankAccount, createRazorpayOrder, verifyRazorpayPayment } from './service/api'
import { Plus, Building2, X, CreditCard, IndianRupee } from 'lucide-react'
import toast from 'react-hot-toast'
import API from './service/api';
const formatAmount = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0)

const ACCOUNT_TYPES = ['SAVINGS', 'CURRENT', 'SALARY', 'FIXED_DEPOSIT']

export default function MyBanks() {
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showDepositModal, setShowDepositModal] = useState(null)
  const [form, setForm] = useState({ accountName: '', bankName: '', accountType: 'SAVINGS', ifscCode: '', branchName: '' })
  const [depositAmount, setDepositAmount] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchAccounts = async () => {
    try {
      const res = await getUserAccounts()
      setAccounts(res.data.data || [])
    } catch (err) {
      toast.error('Failed to load accounts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAccounts() }, [])

  const handleAddAccount = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await addBankAccount(form)
      toast.success('Bank account added!')
      setShowAddModal(false)
      setForm({ accountName: '', bankName: '', accountType: 'SAVINGS', ifscCode: '', branchName: '' })
      fetchAccounts()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add account')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeposit = async (e) => {
    e.preventDefault()
    if (!depositAmount || isNaN(depositAmount) || Number(depositAmount) <= 0) {
      toast.error('Enter a valid amount')
      return
    }
    setSubmitting(true)
    try {
      // Create Razorpay order
      const orderRes = await createRazorpayOrder({ amount: Number(depositAmount), currency: 'INR', bankAccountId: showDepositModal.id })
      const { orderId, keyId, amount, userName, userEmail } = orderRes.data.data

      const options = {
        key: keyId,
        amount,
        currency: 'INR',
        name: 'Horizon Banking',
        description: 'Account Deposit',
        order_id: orderId,
        handler: async (response) => {
          try {
            await verifyRazorpayPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              bankAccountId: showDepositModal.id,
              amount: Number(depositAmount),
            })
            toast.success('Deposit successful!')
            setShowDepositModal(null)
            setDepositAmount('')
            fetchAccounts()
          } catch {
            toast.error('Payment verification failed')
          }
        },
        prefill: { name: userName, email: userEmail },
        theme: { color: '#3B82F6' },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (err) {
      toast.error('Failed to initiate payment')
    } finally {
      setSubmitting(false)
    }
  }

  const gradients = ['bg-bank-gradient', 'bg-green-gradient', 'bg-purple-gradient']
  const gradientsSoft = ['from-blue-900/30 to-blue-800/20', 'from-emerald-900/30 to-emerald-800/20', 'from-purple-900/30 to-purple-800/20']

  if (loading) return (
    <div className="p-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
      {[...Array(3)].map((_, i) => <div key={i} className="h-52 rounded-2xl bg-dark-card border border-dark-border" />)}
    </div>
  )

  return (
    <div className="p-6 xl:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">My Banks</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your linked bank accounts</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary">
          <Plus size={16} /> Add Bank Account
        </button>
      </div>

      {accounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Building2 size={56} className="text-gray-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No bank accounts yet</h3>
          <p className="text-gray-500 mb-6">Add your first bank account to get started</p>
          <button onClick={() => setShowAddModal(true)} className="btn-primary">
            <Plus size={16} /> Add Bank Account
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {accounts.map((acc, i) => (
            <div key={acc.id} className={`relative overflow-hidden rounded-2xl border border-dark-border bg-gradient-to-br ${gradientsSoft[i % 3]} p-6 shadow-dark-card`}>
              {/* Card Top */}
              <div className="flex items-center justify-between mb-6">
                <div className={`w-10 h-10 rounded-xl ${gradients[i % 3]} flex items-center justify-center shadow-dark-glow`}>
                  <CreditCard size={18} className="text-white" />
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                  {acc.accountType}
                </span>
              </div>

              {/* Bank Info */}
              <p className="text-gray-400 text-xs mb-1">{acc.bankName}</p>
              <p className="text-white font-semibold mb-4">{acc.accountName}</p>

              {/* Account Number */}
              <div className="flex items-center gap-2 mb-5">
                <span className="font-mono text-sm text-gray-400">•••• •••• •••• {acc.accountMask}</span>
              </div>

              {/* Balance */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Current Balance</p>
                  <p className="text-xl font-bold text-white">{formatAmount(acc.currentBalance)}</p>
                </div>
                <button
                  onClick={() => setShowDepositModal(acc)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:text-white transition-all"
                >
                  <IndianRupee size={12} /> Deposit
                </button>
              </div>

              {/* IFSC */}
              {acc.ifscCode && (
                <p className="text-xs text-gray-500 mt-3">IFSC: {acc.ifscCode}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Bank Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="dark-card w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Add Bank Account</h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddAccount} className="flex flex-col gap-4">
              {[
                { name: 'accountName', label: 'Account Holder Name', placeholder: 'John Doe' },
                { name: 'bankName', label: 'Bank Name', placeholder: 'State Bank of India' },
                { name: 'ifscCode', label: 'IFSC Code', placeholder: 'SBIN0001234' },
                { name: 'branchName', label: 'Branch Name (optional)', placeholder: 'Mumbai Main Branch' },
              ].map(f => (
                <div key={f.name}>
                  <label className="form-label">{f.label}</label>
                  <input type="text" placeholder={f.placeholder} required={!f.name.includes('Branch')}
                    value={form[f.name]} onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
                    className="form-input" />
                </div>
              ))}
              <div>
                <label className="form-label">Account Type</label>
                <select value={form.accountType} onChange={e => setForm(p => ({ ...p, accountType: e.target.value }))}
                  className="form-input">
                  {ACCOUNT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={submitting} className="btn-primary flex-1">
                  {submitting ? 'Adding...' : 'Add Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="dark-card w-full max-w-sm animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Deposit Funds</h2>
              <button onClick={() => setShowDepositModal(null)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <p className="text-gray-400 text-sm mb-5">
              Deposit to <span className="text-white font-semibold">{showDepositModal.bankName}</span> ••••{showDepositModal.accountMask}
            </p>
            <form onSubmit={handleDeposit} className="flex flex-col gap-4">
              <div>
                <label className="form-label">Amount (INR)</label>
                <div className="relative">
                  <IndianRupee size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input type="number" placeholder="0.00" min="1" step="0.01"
                    value={depositAmount} onChange={e => setDepositAmount(e.target.value)}
                    className="form-input pl-10" />
                </div>
              </div>
              <p className="text-xs text-gray-500">Secure payment via Razorpay</p>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowDepositModal(null)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={submitting} className="btn-primary flex-1">
                  {submitting ? 'Processing...' : 'Proceed to Pay'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Load Razorpay Script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js" />
    </div>
  )
}