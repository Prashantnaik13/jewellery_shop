import { DashboardLayout } from '../components/Layout';
import { DataTable, PageHeader, StatCard, StatusBadge } from '../components/UI';
import { demoUsers } from '../data/demoData';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';

export function StaffDashboard() {
  const { user } = useAuth();
  const { orders, appointments, tasks } = useShop();
  const myOrders = orders.filter((o) => !o.staffId || o.staffId === user.id);
  const myAppointments = appointments.filter((a) => !a.staffId || a.staffId === user.id);
  const myTasks = tasks.filter((t) => t.assignedTo === user.id);
  return (
    <DashboardLayout role="staff">
      <PageHeader eyebrow="Staff" title={`Today's work, ${user.name}`} text="Staff handles assigned orders, appointments, tasks and customer follow-up." />
      <div className="stats-grid"><StatCard label="Orders" value={myOrders.length} /><StatCard label="Appointments" value={myAppointments.length} tone="emerald" /><StatCard label="Open Tasks" value={myTasks.filter((t) => t.status !== 'done').length} tone="rose" /></div>
      <section className="panel-card"><h2>Task focus</h2><DataTable rows={myTasks} columns={[{ key: 'title', label: 'Task' }, { key: 'type', label: 'Type' }, { key: 'dueDate', label: 'Due' }, { key: 'status', label: 'Status', render: (t) => <StatusBadge value={t.status} /> }]} /></section>
    </DashboardLayout>
  );
}

export function StaffOrders() {
  const { user } = useAuth();
  const { orders, updateOrderStatus } = useShop();
  const rows = orders.filter((o) => !o.staffId || o.staffId === user.id);
  return (
    <DashboardLayout role="staff">
      <PageHeader eyebrow="Staff Orders" title="Assigned order workflow" text="Move orders from confirmed to processing, ready, shipped and delivered." />
      <DataTable rows={rows} columns={[{ key: 'orderNo', label: 'Order' }, { key: 'customerName', label: 'Customer' }, { key: 'total', label: 'Total', render: (o) => `₹${o.total.toLocaleString('en-IN')}` }, { key: 'paymentStatus', label: 'Payment', render: (o) => <StatusBadge value={o.paymentStatus} /> }, { key: 'status', label: 'Status', render: (o) => <StatusBadge value={o.status} /> }]} renderActions={(o) => <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}><option>confirmed</option><option>processing</option><option>ready</option><option>shipped</option><option>delivered</option><option>cancelled</option></select>} />
    </DashboardLayout>
  );
}

export function StaffAppointments() {
  const { user } = useAuth();
  const { appointments, services, updateAppointmentStatus } = useShop();
  const rows = appointments.filter((a) => !a.staffId || a.staffId === user.id).map((a) => ({ ...a, serviceName: services.find((s) => s.id === a.serviceId)?.name || 'Service' }));
  return (
    <DashboardLayout role="staff">
      <PageHeader eyebrow="Appointments" title="Service desk appointments" text="Confirm and complete service visits." />
      <DataTable rows={rows} columns={[{ key: 'serviceName', label: 'Service' }, { key: 'customerName', label: 'Customer' }, { key: 'phone', label: 'Phone' }, { key: 'date', label: 'Date' }, { key: 'time', label: 'Time' }, { key: 'status', label: 'Status', render: (a) => <StatusBadge value={a.status} /> }]} renderActions={(a) => <select value={a.status} onChange={(e) => updateAppointmentStatus(a.id, e.target.value)}><option>pending</option><option>confirmed</option><option>completed</option><option>cancelled</option></select>} />
    </DashboardLayout>
  );
}

export function StaffTasks() {
  const { user } = useAuth();
  const { tasks, updateTaskStatus } = useShop();
  const rows = tasks.filter((t) => t.assignedTo === user.id);
  return (
    <DashboardLayout role="staff">
      <PageHeader eyebrow="Tasks" title="Daily staff task board" text="Simple task status flow for stock, follow-up and support." />
      <DataTable rows={rows} columns={[{ key: 'title', label: 'Task' }, { key: 'description', label: 'Description' }, { key: 'type', label: 'Type' }, { key: 'dueDate', label: 'Due' }, { key: 'status', label: 'Status', render: (t) => <StatusBadge value={t.status} /> }]} renderActions={(t) => <select value={t.status} onChange={(e) => updateTaskStatus(t.id, e.target.value)}><option>todo</option><option>in_progress</option><option>done</option></select>} />
    </DashboardLayout>
  );
}

export function StaffCustomers() {
  const customers = demoUsers.filter((u) => u.role === 'customer');
  return (
    <DashboardLayout role="staff">
      <PageHeader eyebrow="Customers" title="Customer assistance" text="Staff can use this screen for customer calls, appointments and pickups." />
      <DataTable rows={customers} columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' }, { key: 'status', label: 'Status', render: (u) => <StatusBadge value={u.status} /> }]} />
    </DashboardLayout>
  );
}
