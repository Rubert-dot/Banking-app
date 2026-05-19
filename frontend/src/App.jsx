import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import SignIn from './Signin'
import SignUp from './SignUp'
import Home from './Home'
import MyBanks from './MyBank'
import TransactionHistory from './TransactionHistory'
import PaymentTransfer from './PaymentTransfer'
import Layout from './Layout'
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/sign-in" replace />
}

function PublicRoute({ children }) {
  const { user } = useAuth()
  return !user ? children : <Navigate to="/" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/sign-in" element={<PublicRoute><SignIn /></PublicRoute>} />
      <Route path="/sign-up" element={<PublicRoute><SignUp /></PublicRoute>} />
      <Route path="/" element={<ProtectedRoute><Layout><Home /></Layout></ProtectedRoute>} />
      <Route path="/my-banks" element={<ProtectedRoute><Layout><MyBanks /></Layout></ProtectedRoute>} />
      <Route path="/transaction-history" element={<ProtectedRoute><Layout><TransactionHistory /></Layout></ProtectedRoute>} />
      <Route path="/payment-transfer" element={<ProtectedRoute><Layout><PaymentTransfer /></Layout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}