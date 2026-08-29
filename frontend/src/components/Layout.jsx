import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import Icon from './Icons';

function roleHome(role) {
  if (role === 'admin') return '/admin';
  if (role === 'staff') return '/staff';
  return '/customer';
}

const dashboardIcon = {
  Dashboard: 'dashboard',
  Products: 'products',
  Orders: 'orders',
  Users: 'users',
  Services: 'services',
  Appointments: 'calendar',
  Payments: 'payments',
  Messages: 'messages',
  Reports: 'reports',
  Wishlist: 'heart',
  Cart: 'cart',
  Profile: 'profile',
  Tasks: 'tasks',
  Customers: 'customers'
};

export default function Layout() {
  const { user, logout } = useAuth();
  const { cartProducts, wishlist, categories, products, finalPrice } = useShop();
  const navigate = useNavigate();
  const location = useLocation();
  const activeCategory = new URLSearchParams(location.search).get('category');
  const isProductsPage = location.pathname === '/products';
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const searchRef = useRef(null);
  const accountRef = useRef(null);

  const searchSuggestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return products.slice(0, 4);
    return products
      .filter((product) => `${product.name} ${product.metalType} ${product.purity} ${product.collection} ${product.gemstone}`.toLowerCase().includes(term))
      .slice(0, 6);
  }, [products, search]);

  useEffect(() => {
    const closeMenus = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) setSearchOpen(false);
      if (accountRef.current && !accountRef.current.contains(event.target)) setAccountOpen(false);
    };
    document.addEventListener('mousedown', closeMenus);
    return () => document.removeEventListener('mousedown', closeMenus);
  }, []);

  useEffect(() => {
    if (location.pathname === '/products') {
      setSearch(new URLSearchParams(location.search).get('q') || '');
    }
  }, [location.pathname, location.search]);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    const q = value.trim();

    setSearch(value);
    setSearchOpen(Boolean(q));

    // Live search: update jewellery listing while user types, no submit button needed.
    // replace:true keeps browser history clean while typing multiple characters.
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products', { replace: true });
  };

  const clearSearch = () => {
    setSearch('');
    setSearchOpen(false);
    navigate('/products', { replace: location.pathname === '/products' });
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const q = search.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    setSearchOpen(false);
  };

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <header className="site-header refined-header">
        <div className="header-main tanishq-header-main">
          <Link to="/" className="brand premium-brand" aria-label="Aurum Palace home">
            <span className="brand-mark">AP</span>
            <span><b>Aurum Palace</b><small>Fine Jewellery</small></span>
          </Link>

          <form className="header-search functional-search" onSubmit={submitSearch} ref={searchRef}>
            <Icon name="search" size={19} />
            <input
              value={search}
              onChange={handleSearchChange}
              onFocus={() => setSearchOpen(Boolean(search.trim()))}
              placeholder="Search for gold necklace, diamond ring, bangles..."
            />
            {search && <button className="search-clear" type="button" onClick={clearSearch} aria-label="Clear search">×</button>}
            {/* <button className="camera-search" type="button" title="Search with image">
              <Icon name="camera" size={18} />
            </button> */}
            <button className="search-submit" type="submit">Search</button>

            {searchOpen && (
              <div className="search-dropdown">
                <div className="search-dropdown-head">
                  <b>{search.trim() ? 'Search Results' : 'Popular Searches'}</b>
                  <span>{searchSuggestions.length} items</span>
                </div>
                {searchSuggestions.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    className="search-suggestion"
                    onClick={() => { navigate(`/products/${product.id}`); setSearchOpen(false); setSearch(product.name); }}
                  >
                    <img src={product.image} alt={product.name} />
                    <span><b>{product.name}</b><small>{product.collection} • {product.purity} {product.metalType}</small></span>
                    <strong>₹{finalPrice(product).toLocaleString('en-IN')}</strong>
                  </button>
                ))}
                <button className="view-all-search" type="submit">View all matching jewellery</button>
              </div>
            )}
          </form>

          <div className="top-actions tanishq-actions">
            <NavLink className="header-icon-link" to="/contact"><Icon name="store" /><span>Stores</span></NavLink>
            {user?.role === 'customer' && <NavLink className="header-icon-link" to="/wishlist"><Icon name="heart" /><span>Wishlist</span><small>{wishlist.filter((w) => w.userId === user.id).length}</small></NavLink>}
            {user?.role === 'customer' && <NavLink className="header-icon-link" to="/cart"><Icon name="bag" /><span>Bag</span><small>{cartProducts.length}</small></NavLink>}

            <div className="account-menu-wrap" ref={accountRef}>
              <button className="account-menu-button" type="button" onClick={() => setAccountOpen((open) => !open)}>
                <Icon name="user" />
                <span>{user ? user.name.split(' ')[0] : 'Account'}</span>
                {/* <Icon name="chevronDown" size={16} /> */}
              </button>

              {accountOpen && (
                <div className="account-dropdown">
                  {user ? (
                    <>
                      <div className="account-dropdown-head">
                        <span>{user.name?.slice(0, 1)}</span>
                        <div><b>{user.name}</b><small>{user.email}</small></div>
                      </div>
                      <Link onClick={() => setAccountOpen(false)} to={roleHome(user.role)}><Icon name="dashboard" /> Dashboard</Link>
                      {user.role === 'customer' && <Link onClick={() => setAccountOpen(false)} to="/orders"><Icon name="orders" /> My Orders</Link>}
                      {user.role === 'customer' && <Link onClick={() => setAccountOpen(false)} to="/appointments"><Icon name="calendar" /> Appointments</Link>}
                      {user.role === 'customer' && <Link onClick={() => setAccountOpen(false)} to="/profile"><Icon name="profile" /> Profile</Link>}
                      <button onClick={handleLogout}><Icon name="logout" /> Logout</button>
                    </>
                  ) : (
                    <>
                      <div className="account-dropdown-copy">
                        <b>Your Account</b>
                        <small>Login to access wishlist, orders, appointments and secure checkout.</small>
                      </div>
                      <Link className="account-primary" onClick={() => setAccountOpen(false)} to="/login">Login</Link>
                      <Link className="account-secondary" onClick={() => setAccountOpen(false)} to="/register">Create Account</Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <nav className="category-nav tanishq-category-nav">
          <NavLink to="/" end>Home</NavLink>
          <Link className={isProductsPage && !activeCategory ? 'active' : ''} to="/products">All Jewellery</Link>
          {categories.slice(0, 5).map((cat) => (
            <Link
              key={cat.id}
              className={isProductsPage && activeCategory === cat.id ? 'active' : ''}
              to={`/products?category=${cat.id}`}
            >
              {cat.name}
            </Link>
          ))}
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Store Locator</NavLink>
        </nav>
      </header>

      <Outlet />

      <footer className="footer professional-footer">
        <div>
          <Link to="/" className="brand footer-brand"><span className="brand-mark">AP</span><span><b>Aurum Palace</b><small>Fine Jewellery</small></span></Link>
          <p>Premium jewellery shopping experience with real-world login, cart, payment, appointment, admin and staff flows.</p>
        </div>
        <div><b>Customer Facilities</b><span>Secure checkout</span><span>Order tracking</span><span>Custom design</span><span>Repair and polishing</span></div>
        <div><b>Business Panels</b><span>Admin dashboard</span><span>Staff workflow</span><span>Inventory and reports</span><span>Payments and messages</span></div>
        <div><b>Visit Store</b><span>Prozone Road, Cidco</span><span>Aurangabad, Maharashtra</span><span>+91 98765 43210</span></div>
      </footer>
    </div>
  );
}

export function DashboardLayout({ role, children }) {
  const { user } = useAuth();

  if (role === 'customer') {
    return <main className="customer-dashboard-page">{children}</main>;
  }

  const links = {
    admin: [
      ['Dashboard', '/admin'], ['Products', '/admin/products'], ['Orders', '/admin/orders'], ['Users', '/admin/users'], ['Services', '/admin/services'], ['Appointments', '/admin/appointments'], ['Payments', '/admin/payments'], ['Messages', '/admin/messages'], ['Reports', '/admin/reports']
    ],
    staff: [
      ['Dashboard', '/staff'], ['Orders', '/staff/orders'], ['Appointments', '/staff/appointments'], ['Tasks', '/staff/tasks'], ['Customers', '/staff/customers']
    ]
  };

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <div className="profile-chip">
          <span>{user?.name?.slice(0, 1)}</span>
          <div><b>{user?.name}</b><small>{role} panel</small></div>
        </div>
        {links[role].map(([label, path]) => <NavLink key={path} to={path} end><Icon name={dashboardIcon[label] || 'dashboard'} />{label}</NavLink>)}
      </aside>
      <section className="dashboard-content">{children}</section>
    </main>
  );
}
