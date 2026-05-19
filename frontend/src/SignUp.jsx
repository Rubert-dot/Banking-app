import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

export default function SignUp() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '',
    phone: '', dateOfBirth: '', address: '', city: '', state: '', postalCode: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await register(form)
    if (result.success) navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-bank-gradient flex items-center justify-center">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <span className="text-2xl font-bold text-white">Horizon</span>
        </div>
        <div className="dark-card">
          <h1 className="text-2xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-gray-400 mb-8 text-sm">Join Horizon Banking</p>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'firstName', label: 'First Name', placeholder: 'John' },
              { name: 'lastName', label: 'Last Name', placeholder: 'Doe' },
              { name: 'email', label: 'Email', placeholder: 'john@example.com', full: true },
              { name: 'password', label: 'Password', placeholder: '••••••••', type: 'password', full: true },
              { name: 'phone', label: 'Phone', placeholder: '+91 9999999999' },
              { name: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
              { name: 'address', label: 'Address', placeholder: '123 Main Street', full: true },
              { name: 'city', label: 'City', placeholder: 'Mumbai' },
              { name: 'state', label: 'State', placeholder: 'MH' },
              { name: 'postalCode', label: 'Postal Code', placeholder: '400001' },
            ].map(f => (
              <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                <label className="form-label">{f.label}</label>
                <input
                  type={f.type || 'text'}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
                  className="form-input"
                />
              </div>
            ))}
            <div className="sm:col-span-2">
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Creating...' : 'Create Account'}
              </button>
            </div>
          </form>
          <p className="text-center text-gray-400 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/sign-in" className="text-accent-blue font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}