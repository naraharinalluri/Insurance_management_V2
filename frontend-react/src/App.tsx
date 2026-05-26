import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ProtectedRoute, RoleRoute } from '@/components/ProtectedRoute';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';
import PolicyListPage from '@/pages/policies/PolicyListPage';
import PolicyDetailPage from '@/pages/policies/PolicyDetailPage';
import MyPoliciesPage from '@/pages/policies/MyPoliciesPage';
import ClaimListPage from '@/pages/claims/ClaimListPage';
import PaymentListPage from '@/pages/payments/PaymentListPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminClaimsPage from '@/pages/admin/AdminClaimsPage';
import AdminAgentsPage from '@/pages/admin/AdminAgentsPage';
import AdminAuditPage from '@/pages/admin/AdminAuditPage';
import AdminSummaryPage from '@/pages/admin/AdminSummaryPage';
import { InteropDemoPage } from '@/pages/showcase/InteropDemoPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/policies" element={<ProtectedRoute><PolicyListPage /></ProtectedRoute>} />
          <Route path="/policies/:id" element={<ProtectedRoute><PolicyDetailPage /></ProtectedRoute>} />
          <Route path="/user/policies" element={<ProtectedRoute><MyPoliciesPage /></ProtectedRoute>} />
          <Route path="/claims" element={<ProtectedRoute><ClaimListPage /></ProtectedRoute>} />
          <Route path="/payments" element={<ProtectedRoute><PaymentListPage /></ProtectedRoute>} />
          <Route path="/showcase/interop" element={<ProtectedRoute><InteropDemoPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><RoleRoute roles={['admin']}><AdminDashboardPage /></RoleRoute></ProtectedRoute>} />
          <Route path="/admin/claims" element={<ProtectedRoute><RoleRoute roles={['admin']}><AdminClaimsPage /></RoleRoute></ProtectedRoute>} />
          <Route path="/admin/agents" element={<ProtectedRoute><RoleRoute roles={['admin']}><AdminAgentsPage /></RoleRoute></ProtectedRoute>} />
          <Route path="/admin/audit" element={<ProtectedRoute><RoleRoute roles={['admin']}><AdminAuditPage /></RoleRoute></ProtectedRoute>} />
          <Route path="/admin/summary" element={<ProtectedRoute><RoleRoute roles={['admin']}><AdminSummaryPage /></RoleRoute></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
