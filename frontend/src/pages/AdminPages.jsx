import { useMemo, useState } from 'react';
import { DashboardLayout } from '../components/Layout';
import { DataTable, PageHeader, StatCard, StatusBadge } from '../components/UI';
import { demoUsers } from '../data/demoData';
import { useShop } from '../context/ShopContext';

export function AdminDashboard() {
  const { products, orders, appointments, messages } = useShop();
  const revenue = orders.filter((o) => o.paymentStatus === 'paid').reduce((sum, o) => sum + Number(o.total), 0);
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Admin" title="Business control dashboard" text="Manage catalogue, orders, payments, users, services, staff and messages." />
      <div className="stats-grid">
        <StatCard label="Products" value={products.length} />
        <StatCard label="Orders" value={orders.length} tone="emerald" />
        <StatCard label="Appointments" value={appointments.length} tone="rose" />
        <StatCard label="Paid Revenue" value={`₹${revenue.toLocaleString('en-IN')}`} tone="navy" />
      </div>
      <section className="panel-card"><h2>Recent orders</h2><DataTable rows={orders.slice(0, 6)} columns={[{ key: 'orderNo', label: 'Order' }, { key: 'customerName', label: 'Customer' }, { key: 'total', label: 'Total', render: (o) => `₹${o.total.toLocaleString('en-IN')}` }, { key: 'status', label: 'Status', render: (o) => <StatusBadge value={o.status} /> }]} /></section>
      <section className="quick-grid"><span>Inventory alerts</span><span>GST invoice ready</span><span>{messages.filter((m) => m.status === 'new').length} new enquiries</span><span>Mock payment mode</span></section>
    </DashboardLayout>
  );
}

export function AdminProducts() {
  const { products, categories, saveProduct, finalPrice } = useShop();
  const empty = { name: '', categoryId: categories[0]?.id, sku: '', metalType: 'Gold', purity: '22K', gemstone: 'None', weight: 0, price: 0, makingCharges: 0, discountPercent: 0, stock: 0, description: '', collection: 'Aurum Edit', image: '/images/product-diamond-ring.jpg', featured: false };
  const [form, setForm] = useState(empty);
  const edit = (p) => setForm(p);
  const submit = (e) => { e.preventDefault(); saveProduct(form); setForm(empty); };
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Catalogue" title="Product management" text="Create and edit jewellery products with stock, price, discount and category." />
      <section className="management-grid">
        <form className="panel-card form-grid compact" onSubmit={submit}>
          <h2>{form.id ? 'Edit product' : 'Add product'}</h2>
          <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>SKU<input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} /></label>
          <label>Category<select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label>Metal<input value={form.metalType} onChange={(e) => setForm({ ...form, metalType: e.target.value })} /></label>
          <label>Purity<input value={form.purity} onChange={(e) => setForm({ ...form, purity: e.target.value })} /></label>
          <label>Collection<input value={form.collection || ''} onChange={(e) => setForm({ ...form, collection: e.target.value })} /></label>
          <label>Image URL<input value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} /></label>
          <label>Price<input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
          <label>Making Charges<input type="number" value={form.makingCharges} onChange={(e) => setForm({ ...form, makingCharges: e.target.value })} /></label>
          <label>Discount %<input type="number" value={form.discountPercent} onChange={(e) => setForm({ ...form, discountPercent: e.target.value })} /></label>
          <label>Stock<input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
          <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label className="check-row"><input type="checkbox" checked={Boolean(form.featured)} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
          <button className="gold-btn wide">Save Product</button>
        </form>
        <DataTable rows={products} columns={[{ key: 'name', label: 'Product' }, { key: 'sku', label: 'SKU' }, { key: 'price', label: 'Final Price', render: (p) => `₹${finalPrice(p).toLocaleString('en-IN')}` }, { key: 'stock', label: 'Stock' }, { key: 'featured', label: 'Featured', render: (p) => p.featured ? 'Yes' : 'No' }]} renderActions={(p) => <button className="text-btn" onClick={() => edit(p)}>Edit</button>} />
      </section>
    </DashboardLayout>
  );
}

export function AdminOrders() {
  const { orders, updateOrderStatus } = useShop();
  const statuses = ['pending', 'confirmed', 'processing', 'ready', 'shipped', 'delivered', 'cancelled'];
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Orders" title="Order management" text="Assign staff in backend, update order status and monitor payment." />
      <DataTable rows={orders} columns={[{ key: 'orderNo', label: 'Order' }, { key: 'customerName', label: 'Customer' }, { key: 'total', label: 'Total', render: (o) => `₹${o.total.toLocaleString('en-IN')}` }, { key: 'paymentStatus', label: 'Payment', render: (o) => <StatusBadge value={o.paymentStatus} /> }, { key: 'status', label: 'Status', render: (o) => <StatusBadge value={o.status} /> }]} renderActions={(o) => <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>} />
    </DashboardLayout>
  );
}

export function AdminUsers() {
  const users = useMemo(() => [...demoUsers, ...JSON.parse(localStorage.getItem('aurum_demo_users') || '[]')], []);
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Users" title="Role based users" text="Admin, staff and customer roles. Backend route allows admin to create staff." />
      <div className="stats-grid"><StatCard label="Admins" value={users.filter((u) => u.role === 'admin').length} /><StatCard label="Staff" value={users.filter((u) => u.role === 'staff').length} tone="emerald" /><StatCard label="Customers" value={users.filter((u) => u.role === 'customer').length} tone="rose" /></div>
      <DataTable rows={users} columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' }, { key: 'role', label: 'Role', render: (u) => <StatusBadge value={u.role} /> }, { key: 'status', label: 'Status', render: (u) => <StatusBadge value={u.status || 'active'} /> }]} />
    </DashboardLayout>
  );
}

export function AdminServices() {
  const { services, saveService } = useShop();
  const empty = { name: '', type: 'custom_design', priceFrom: 0, duration: 30, description: '', image: '/images/service-custom-design.jpg' };
  const [form, setForm] = useState(empty);
  const submit = (e) => { e.preventDefault(); saveService(form); setForm(empty); };
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Services" title="Service management" text="Add repair, cleaning, exchange, appraisal and custom design facilities." />
      <section className="management-grid">
        <form className="panel-card form-grid compact" onSubmit={submit}>
          <h2>{form.id ? 'Edit service' : 'Add service'}</h2>
          <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Type<input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} /></label>
          <label>Price From<input type="number" value={form.priceFrom} onChange={(e) => setForm({ ...form, priceFrom: e.target.value })} /></label>
          <label>Duration<input type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></label>
          <label>Image URL<input value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} /></label>
          <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <button className="gold-btn wide">Save Service</button>
        </form>
        <DataTable rows={services} columns={[{ key: 'name', label: 'Service' }, { key: 'type', label: 'Type' }, { key: 'priceFrom', label: 'From', render: (s) => `₹${s.priceFrom.toLocaleString('en-IN')}` }, { key: 'duration', label: 'Mins' }]} renderActions={(s) => <button className="text-btn" onClick={() => setForm(s)}>Edit</button>} />
      </section>
    </DashboardLayout>
  );
}

export function AdminAppointments() {
  const { appointments, services, updateAppointmentStatus } = useShop();
  const rows = appointments.map((a) => ({ ...a, serviceName: services.find((s) => s.id === a.serviceId)?.name || 'Service' }));
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Appointments" title="Service appointment manager" text="Confirm, complete or cancel customer bookings." />
      <DataTable rows={rows} columns={[{ key: 'serviceName', label: 'Service' }, { key: 'customerName', label: 'Customer' }, { key: 'phone', label: 'Phone' }, { key: 'date', label: 'Date' }, { key: 'time', label: 'Time' }, { key: 'status', label: 'Status', render: (a) => <StatusBadge value={a.status} /> }]} renderActions={(a) => <select value={a.status} onChange={(e) => updateAppointmentStatus(a.id, e.target.value)}><option>pending</option><option>confirmed</option><option>completed</option><option>cancelled</option></select>} />
    </DashboardLayout>
  );
}

export function AdminPayments() {
  const { orders } = useShop();
  const payments = orders.map((o) => ({ id: `pay-${o.id}`, orderNo: o.orderNo, customerName: o.customerName, amount: o.total, method: o.paymentMethod || 'upi', status: o.paymentStatus }));
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Payments" title="Payment monitoring" text="Mock payment mode now. Replace backend controller with real gateway webhooks." />
      <DataTable rows={payments} columns={[{ key: 'orderNo', label: 'Order' }, { key: 'customerName', label: 'Customer' }, { key: 'method', label: 'Method' }, { key: 'amount', label: 'Amount', render: (p) => `₹${p.amount.toLocaleString('en-IN')}` }, { key: 'status', label: 'Status', render: (p) => <StatusBadge value={p.status} /> }]} />
    </DashboardLayout>
  );
}

export function AdminMessages() {
  const { messages, updateMessageStatus } = useShop();
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Messages" title="Customer enquiries" text="Map/contact page enquiries come here for follow-up." />
      <DataTable rows={messages} columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' }, { key: 'subject', label: 'Subject' }, { key: 'status', label: 'Status', render: (m) => <StatusBadge value={m.status} /> }]} renderActions={(m) => <select value={m.status} onChange={(e) => updateMessageStatus(m.id, e.target.value)}><option>new</option><option>read</option><option>replied</option><option>closed</option></select>} />
    </DashboardLayout>
  );
}

export function AdminReports() {
  const { products, orders, appointments } = useShop();
  const revenue = orders.filter((o) => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.total, 0);
  const lowStock = products.filter((p) => p.stock <= 5);
  return (
    <DashboardLayout role="admin">
      <PageHeader eyebrow="Reports" title="Business reports" text="Starter reports for revenue, orders, inventory and service load." />
      <div className="stats-grid"><StatCard label="Revenue" value={`₹${revenue.toLocaleString('en-IN')}`} /><StatCard label="Low Stock" value={lowStock.length} tone="rose" /><StatCard label="Bookings" value={appointments.length} tone="emerald" /><StatCard label="Avg Order" value={`₹${Math.round(revenue / Math.max(1, orders.length)).toLocaleString('en-IN')}`} tone="navy" /></div>
      <section className="panel-card"><h2>Low stock jewellery</h2><DataTable rows={lowStock} columns={[{ key: 'name', label: 'Product' }, { key: 'sku', label: 'SKU' }, { key: 'stock', label: 'Stock' }]} /></section>
    </DashboardLayout>
  );
}
