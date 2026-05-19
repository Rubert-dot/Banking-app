import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/sign-in'
    }
    return Promise.reject(err)
  }
)

// ===================== AUTH =====================
export const signUp = (data) => api.post('/auth/signup', data)
export const signIn = (data) => api.post('/auth/signin', data)

// ===================== BANKS =====================
export const getAccountsSummary = () => api.get('/banks/summary')
export const getUserAccounts = () => api.get('/banks')
export const addBankAccount = (data) => api.post('/banks', data)
export const getAccountTransactions = (accountId) => api.get(`/banks/${accountId}/transactions`)
export const getAllTransactions = () => api.get('/banks/transactions')
export const transferFunds = (data) => api.post('/banks/transfer', data)

// ===================== RAZORPAY =====================
export const createRazorpayOrder = (data) => api.post('/razorpay/create-order', data)
export const verifyRazorpayPayment = (data) => api.post('/razorpay/verify', data)

export default api