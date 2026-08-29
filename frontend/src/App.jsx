import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider } from './context/ShopContext';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { AdminAppointments, AdminDashboard, AdminMessages, AdminOrders, AdminPayments, AdminProducts, AdminReports, AdminServices, AdminUsers } from './pages/AdminPages';
import { AppointmentsPage, CartPage, CheckoutPage, CustomerDashboard, OrdersPage, ProfilePage, WishlistPage } from './pages/CustomerPages';
import { ContactPage, HomePage, NotFoundPage, ProductDetailPage, ProductsPage, ServicesPage, UnauthorizedPage } from './pages/PublicPages';
import { StaffAppointments, StaffCustomers, StaffDashboard, StaffOrders, StaffTasks } from './pages/StaffPages';

function Providers({ children }) {
  return <AuthProvider><ShopProvider>{children}</ShopProvider></AuthProvider>;
}

export default function App() {
  return (
    <Providers>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/:id" element={<ProductDetailPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="unauthorized" element={<UnauthorizedPage />} />

            <Route path="customer" element={<ProtectedRoute roles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
            <Route path="cart" element={<ProtectedRoute roles={['customer']}><CartPage /></ProtectedRoute>} />
            <Route path="checkout" element={<ProtectedRoute roles={['customer']}><CheckoutPage /></ProtectedRoute>} />
            <Route path="orders" element={<ProtectedRoute roles={['customer']}><OrdersPage /></ProtectedRoute>} />
            <Route path="wishlist" element={<ProtectedRoute roles={['customer']}><WishlistPage /></ProtectedRoute>} />
            <Route path="appointments" element={<ProtectedRoute roles={['customer']}><AppointmentsPage /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute roles={['customer']}><ProfilePage /></ProtectedRoute>} />

            <Route path="admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="admin/products" element={<ProtectedRoute roles={['admin']}><AdminProducts /></ProtectedRoute>} />
            <Route path="admin/orders" element={<ProtectedRoute roles={['admin']}><AdminOrders /></ProtectedRoute>} />
            <Route path="admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
            <Route path="admin/services" element={<ProtectedRoute roles={['admin']}><AdminServices /></ProtectedRoute>} />
            <Route path="admin/appointments" element={<ProtectedRoute roles={['admin']}><AdminAppointments /></ProtectedRoute>} />
            <Route path="admin/payments" element={<ProtectedRoute roles={['admin']}><AdminPayments /></ProtectedRoute>} />
            <Route path="admin/messages" element={<ProtectedRoute roles={['admin']}><AdminMessages /></ProtectedRoute>} />
            <Route path="admin/reports" element={<ProtectedRoute roles={['admin']}><AdminReports /></ProtectedRoute>} />

            <Route path="staff" element={<ProtectedRoute roles={['staff']}><StaffDashboard /></ProtectedRoute>} />
            <Route path="staff/orders" element={<ProtectedRoute roles={['staff']}><StaffOrders /></ProtectedRoute>} />
            <Route path="staff/appointments" element={<ProtectedRoute roles={['staff']}><StaffAppointments /></ProtectedRoute>} />
            <Route path="staff/tasks" element={<ProtectedRoute roles={['staff']}><StaffTasks /></ProtectedRoute>} />
            <Route path="staff/customers" element={<ProtectedRoute roles={['staff']}><StaffCustomers /></ProtectedRoute>} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Providers>
  );
}
