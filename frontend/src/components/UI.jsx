import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Icon from './Icons';

const statIcon = (label = '') => {
  const key = label.toLowerCase();
  if (key.includes('order')) return 'orders';
  if (key.includes('appointment') || key.includes('booking')) return 'calendar';
  if (key.includes('wishlist')) return 'heart';
  if (key.includes('spend') || key.includes('revenue') || key.includes('payment')) return 'payments';
  if (key.includes('product') || key.includes('stock')) return 'products';
  if (key.includes('staff') || key.includes('customer') || key.includes('admin')) return 'users';
  if (key.includes('task')) return 'tasks';
  return 'dashboard';
};

export function PageHeader({ eyebrow, title, text, actions }) {
  return (
    <section className="page-header">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      {actions && <div className="header-actions">{actions}</div>}
    </section>
  );
}

export function StatCard({ label, value, tone = 'gold' }) {
  return <div className={`stat-card ${tone}`}><span className="stat-kicker"><Icon name={statIcon(label)} /></span><div><b>{value}</b><small>{label}</small></div></div>;
}

export function StatusBadge({ value }) {
  return <span className={`status ${String(value).toLowerCase().replaceAll('_', '-')}`}>{String(value).replaceAll('_', ' ')}</span>;
}

export function EmptyState({ title, text, action }) {
  return <div className="empty-state"><div className="empty-state-mark"><Icon name="search" size={28} /></div><h3>{title}</h3><p>{text}</p>{action}</div>;
}

export function ProductCard({ product, onWishlist, wished }) {
  const { finalPrice } = useShop();
  const oldPrice = Number(product.price) + Number(product.makingCharges || 0);
  return (
    <article className="product-card premium-product">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        {product.bestseller && <span className="product-ribbon">Bestseller</span>}
        {product.discountPercent > 0 && <span className="discount-chip">{product.discountPercent}% Off</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-body">
        <div className="product-meta"><span>{product.collection}</span><span>Rating {product.rating}</span></div>
        <Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link>
        <p>{product.purity} {product.metalType} • {product.weight}g • {product.gemstone}</p>
        <div className="price-row">
          <b>₹{finalPrice(product).toLocaleString('en-IN')}</b>
          {product.discountPercent > 0 && <small>MRP ₹{oldPrice.toLocaleString('en-IN')}</small>}
        </div>
        <div className="product-actions">
          <Link className="mini-gold" to={`/products/${product.id}`}>View Details</Link>
          {onWishlist && <button className="save-btn" onClick={() => onWishlist(product.id)}><Icon name="heart" size={16} />{wished ? 'Saved' : 'Save'}</button>}
        </div>
      </div>
    </article>
  );
}

export function DataTable({ columns, rows, renderActions }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}{renderActions && <th>Action</th>}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}
              {renderActions && <td>{renderActions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
