import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/Layout';
import { DataTable, EmptyState, PageHeader, StatCard, StatusBadge } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';

export function CustomerDashboard() {
  const { user } = useAuth();
  const { orders, appointments, wishlist } = useShop();
  const myOrders = orders.filter((o) => o.customerId === user.id);
  const myAppointments = appointments.filter((a) => a.customerId === user.id);
  const spend = myOrders.filter((o) => o.paymentStatus === 'paid').reduce((sum, o) => sum + Number(o.total), 0);
  return (
    <DashboardLayout role="customer">
      <PageHeader eyebrow="Customer" title={`Welcome, ${user.name}`} text="Your jewellery shopping dashboard: orders, payment, appointments, wishlist and profile." />
      <div className="stats-grid">
        <StatCard label="Orders" value={myOrders.length} />
        <StatCard label="Appointments" value={myAppointments.length} tone="emerald" />
        <StatCard label="Wishlist" value={wishlist.filter((w) => w.userId === user.id).length} tone="rose" />
        <StatCard label="Paid Spend" value={`₹${spend.toLocaleString('en-IN')}`} tone="navy" />
      </div>
      <section className="panel-card">
        <h2>Next recommended actions</h2>
        <div className="quick-grid"><Link to="/products">Continue shopping</Link><Link to="/cart">Checkout cart</Link><Link to="/services">Book service</Link><Link to="/orders">Track orders</Link></div>
      </section>
      <section className="panel-card"><h2>Recent orders</h2><DataTable columns={[{ key: 'orderNo', label: 'Order' }, { key: 'total', label: 'Total', render: (o) => `₹${o.total.toLocaleString('en-IN')}` }, { key: 'status', label: 'Status', render: (o) => <StatusBadge value={o.status} /> }]} rows={myOrders.slice(0, 5)} /></section>
    </DashboardLayout>
  );
}

export function CartPage() {
  const { cartProducts, cartTotal, updateCart, removeFromCart, finalPrice } = useShop();
  const navigate = useNavigate();
  const tax = Math.round(cartTotal * 0.03);
  const shipping = cartTotal > 50000 || cartTotal === 0 ? 0 : 250;
  const total = cartTotal + tax + shipping;
  return (
    <main className="page-container narrow">
      <PageHeader eyebrow="Cart" title="Review cart before checkout" text="Cart uses login-first customer flow and clears after successful order." />
      {!cartProducts.length ? <EmptyState title="Cart is empty" text="Add jewellery from the collection to start checkout." action={<Link className="gold-btn" to="/products">Shop now</Link>} /> : (
        <div className="checkout-grid">
          <section className="cart-list">
            {cartProducts.map((item) => <article className="cart-item" key={item.id}><div className="mini-art image-mini"><img src={item.product.image} alt={item.product.name} /></div><div><h3>{item.product.name}</h3><p>₹{finalPrice(item.product).toLocaleString('en-IN')} × {item.quantity}</p><button className="text-btn" onClick={() => removeFromCart(item.id)}>Remove</button></div><div className="qty"><button onClick={() => updateCart(item.id, item.quantity - 1)}>-</button><b>{item.quantity}</b><button onClick={() => updateCart(item.id, item.quantity + 1)}>+</button></div></article>)}
          </section>
          <aside className="summary-card"><h2>Price details</h2><p><span>Subtotal</span><b>₹{cartTotal.toLocaleString('en-IN')}</b></p><p><span>GST 3%</span><b>₹{tax.toLocaleString('en-IN')}</b></p><p><span>Shipping</span><b>{shipping ? `₹${shipping}` : 'Free'}</b></p><hr /><p className="total"><span>Total</span><b>₹{total.toLocaleString('en-IN')}</b></p><button className="gold-btn wide" onClick={() => navigate('/checkout')}>Proceed to Checkout</button></aside>
        </div>
      )}
    </main>
  );
}

export function CheckoutPage() {
  const { cartProducts, cartTotal, placeOrder, finalPrice } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [fulfillmentType, setFulfillmentType] = useState('delivery');
  const [address, setAddress] = useState({ line1: 'Plot 18, Silk Road Colony', city: 'Aurangabad', state: 'Maharashtra', pincode: '431001' });
  const tax = Math.round(cartTotal * 0.03);
  const shipping = fulfillmentType === 'delivery' && cartTotal < 50000 ? 250 : 0;
  const total = cartTotal + tax + shipping;

  const submit = (e) => {
    e.preventDefault();
    const order = placeOrder({ address, paymentMethod, fulfillmentType });
    navigate('/orders', { state: { placed: order.orderNo } });
  };

  if (!cartProducts.length) return <main className="page-container"><EmptyState title="Nothing to checkout" text="Your cart is empty." action={<Link className="gold-btn" to="/products">Shop products</Link>} /></main>;

  return (
    <main className="page-container narrow">
      <PageHeader eyebrow="Checkout" title="Delivery, pickup and payment" text="Mock payment is included for safe development. Backend has replaceable payment controller." />
      <form className="checkout-grid" onSubmit={submit}>
        <section className="panel-card form-grid">
          <h2>Customer details</h2>
          <label>Name<input value={user.name} disabled /></label>
          <label>Email<input value={user.email} disabled /></label>
          <label>Fulfillment<select value={fulfillmentType} onChange={(e) => setFulfillmentType(e.target.value)}><option value="delivery">Home delivery</option><option value="pickup">Store pickup</option></select></label>
          {fulfillmentType === 'delivery' && <><label>Address Line<input value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} /></label><label>City<input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} /></label><label>State<input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} /></label><label>Pincode<input value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} /></label></>}
          <label>Payment Method<select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}><option value="upi">UPI mock payment</option><option value="card">Card mock payment</option><option value="netbanking">Netbanking mock payment</option><option value="cod">Cash on delivery</option></select></label>
          <div className="payment-box"><b>{paymentMethod === 'cod' ? 'COD selected' : 'Mock payment gateway'}</b><span>{paymentMethod === 'cod' ? 'Payment stays pending until staff collection.' : 'Order is marked paid instantly in demo. Use Razorpay/Cashfree webhook in production.'}</span></div>
        </section>
        <aside className="summary-card"><h2>Order summary</h2>{cartProducts.map((i) => <p key={i.id}><span>{i.product.name} × {i.quantity}</span><b>₹{(finalPrice(i.product) * i.quantity).toLocaleString('en-IN')}</b></p>)}<hr /><p><span>GST</span><b>₹{tax.toLocaleString('en-IN')}</b></p><p><span>Shipping</span><b>{shipping ? `₹${shipping}` : 'Free'}</b></p><p className="total"><span>Payable</span><b>₹{total.toLocaleString('en-IN')}</b></p><button className="gold-btn wide">Place Order</button></aside>
      </form>
    </main>
  );
}

export function OrdersPage() {
  const { user } = useAuth();
  const { orders, updateOrderStatus } = useShop();
  const myOrders = orders.filter((o) => o.customerId === user.id);
  return (
    <DashboardLayout role="customer">
      <PageHeader eyebrow="Orders" title="Track your jewellery orders" text="Status changes by admin/staff are visible here." />
      <DataTable rows={myOrders} columns={[{ key: 'orderNo', label: 'Order' }, { key: 'createdAt', label: 'Date' }, { key: 'total', label: 'Total', render: (o) => `₹${o.total.toLocaleString('en-IN')}` }, { key: 'paymentStatus', label: 'Payment', render: (o) => <StatusBadge value={o.paymentStatus} /> }, { key: 'status', label: 'Order Status', render: (o) => <StatusBadge value={o.status} /> }]} renderActions={(o) => ['pending', 'confirmed'].includes(o.status) ? <button className="text-btn" onClick={() => updateOrderStatus(o.id, 'cancelled')}>Cancel</button> : null} />
    </DashboardLayout>
  );
}

export function WishlistPage() {
  const { user } = useAuth();
  const { wishlist, products, toggleWishlist, addToCart } = useShop();
  const items = wishlist.filter((w) => w.userId === user.id).map((w) => products.find((p) => p.id === w.productId)).filter(Boolean);
  return (
    <DashboardLayout role="customer">
      <PageHeader eyebrow="Wishlist" title="Saved jewellery" text="Move favourites to cart when ready." />
      <div className="product-grid">{items.map((product) => <article className="product-card" key={product.id}><Link className="product-image-wrap" to={`/products/${product.id}`}><img src={product.image} alt={product.name} /></Link><div className="product-body"><h3>{product.name}</h3><p>{product.description}</p><button className="gold-btn wide" onClick={() => addToCart(product.id)}>Add to Cart</button><button className="text-btn" onClick={() => toggleWishlist(product.id)}>Remove</button></div></article>)}</div>
      {!items.length && <EmptyState title="No wishlist items" text="Save jewellery from product details." action={<Link className="gold-btn" to="/products">Browse products</Link>} />}
    </DashboardLayout>
  );
}

export function AppointmentsPage() {
  const { user } = useAuth();
  const { appointments, services } = useShop();
  const rows = appointments.filter((a) => a.customerId === user.id).map((a) => ({ ...a, serviceName: services.find((s) => s.id === a.serviceId)?.name || 'Service' }));
  return (
    <DashboardLayout role="customer">
      <PageHeader eyebrow="Appointments" title="Service bookings" text="Custom design, repair, cleaning and exchange appointments." actions={<Link className="gold-btn" to="/services">Book New</Link>} />
      <DataTable rows={rows} columns={[{ key: 'serviceName', label: 'Service' }, { key: 'date', label: 'Date' }, { key: 'time', label: 'Time' }, { key: 'status', label: 'Status', render: (a) => <StatusBadge value={a.status} /> }, { key: 'notes', label: 'Notes' }]} />
    </DashboardLayout>
  );
}

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '' });
  const [saved, setSaved] = useState(false);
  const submit = (e) => { e.preventDefault(); updateProfile(form); setSaved(true); };
  return (
    <DashboardLayout role="customer">
      <PageHeader eyebrow="Profile" title="Customer profile" text="Keep contact details updated for delivery and service calls." />
      <form className="panel-card form-grid compact" onSubmit={submit}>
        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Email<input value={user.email} disabled /></label>
        <label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        <button className="gold-btn">Save Profile</button>
        {saved && <div className="alert success">Profile updated locally.</div>}
      </form>
    </DashboardLayout>
  );
}
