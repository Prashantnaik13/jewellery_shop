import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: 'customer@jewel.com', password: 'password123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form);
      const target = location.state?.from || (user.role === 'admin' ? '/admin' : user.role === 'staff' ? '/staff' : '/customer');
      navigate(target);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page premium-auth">
      <section className="auth-card">
        <span className="eyebrow">Secure sign in</span>
        <h1>Login to your jewellery account</h1>
        <p>Access cart, checkout, payment, order tracking, appointments and role-wise dashboards.</p>
        <div className="demo-logins">
          {[
            ['Customer', 'customer@jewel.com'],
            ['Staff', 'staff@jewel.com'],
            ['Admin', 'admin@jewel.com']
          ].map(([label, email]) => <button key={email} type="button" onClick={() => setForm({ email, password: 'password123' })}>{label}</button>)}
        </div>
        <form onSubmit={submit} className="form-grid">
          <label>Email<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          <div className="form-row"><label><input type="checkbox" /> Remember me</label><Link to="/contact">Need help?</Link></div>
          {error && <div className="alert error">{error}</div>}
          <button className="gold-btn wide" disabled={loading}>{loading ? 'Signing in...' : 'Login Securely'}</button>
        </form>
        <p className="small-text">New customer? <Link to="/register">Create an account</Link></p>
      </section>
      <aside className="auth-art image-auth">
        <img src="/images/hero-bridal-jewellery.jpg" alt="Premium jewellery" />
        <div className="auth-overlay"><span className="eyebrow light">Aurum Palace</span><h2>Premium shopping flows with customer, staff and admin roles.</h2></div>
      </aside>
    </main>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/customer');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth-page premium-auth">
      <section className="auth-card">
        <span className="eyebrow">Create customer account</span>
        <h1>Register for faster checkout and service bookings</h1>
        <p>Save wishlist, checkout faster, track orders and book jewellery services.</p>
        <form onSubmit={submit} className="form-grid">
          <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Password<input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          {error && <div className="alert error">{error}</div>}
          <button className="gold-btn wide">Create Account</button>
        </form>
        <p className="small-text">Already registered? <Link to="/login">Login</Link></p>
      </section>
      <aside className="auth-art image-auth">
        <img src="/images/store-interior.jpg" alt="Jewellery showroom" />
        <div className="auth-overlay"><span className="eyebrow light">Members</span><h2>Enjoy saved orders, appointments and personalised shopping support.</h2></div>
      </aside>
    </main>
  );
}
