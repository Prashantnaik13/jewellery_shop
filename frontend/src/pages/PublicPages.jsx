import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { EmptyState, PageHeader, ProductCard, StatusBadge } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { occasions, storeLocation } from '../data/demoData';

export function HomePage() {
  const { products, services, categories } = useShop();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 3);

  return (
    <main>
      <section className="luxury-hero">
        <div className="hero-left">
          <span className="eyebrow">Wedding edit 2026</span>
          <h1>Jewellery that feels personal, premium and timeless.</h1>
          <p>Explore curated collections, book expert services, checkout securely, track orders and manage every jewellery shop workflow through role-wise panels.</p>
          <div className="hero-actions">
            <Link className="gold-btn" to="/products">Shop Jewellery</Link>
            <Link className="ghost-btn dark" to="/services">Book Appointment</Link>
          </div>
          <div className="hero-metrics">
            <div><b>916</b><span>Hallmarked</span></div>
            <div><b>3%</b><span>GST estimate</span></div>
            <div><b>24h</b><span>Order support</span></div>
          </div>
        </div>
        <div className="hero-image-card">
          <img src="/images/hero-bridal-jewellery.jpg" alt="Luxury bridal jewellery" />
          <div className="hero-offer-card"><span>New Arrival</span><b>Bridal Signature Set</b><small>Ruby • Polki • 22K Gold</small></div>
        </div>
      </section>

      <section className="home-search-panel">
        <div><b>Find your perfect piece</b><span>Rings, necklaces, earrings, bangles, bridal sets</span></div>
        <Link to="/products?category=cat-rings">Rings</Link>
        <Link to="/products?category=cat-bridal">Bridal</Link>
        <Link to="/products?metal=Gold">Gold</Link>
        <Link to="/products?metal=Diamond">Diamond</Link>
      </section>

      <section className="section-block refined-section">
        <div className="section-title"><span className="eyebrow">Collections</span><h2>Shop by category</h2><Link to="/products">View all</Link></div>
        <div className="category-grid premium-categories">
          {categories.map((cat) => <Link className="category-card image-category" key={cat.id} to={`/products?category=${cat.id}`}><img src={cat.image} alt={cat.name} /><div><h3>{cat.name}</h3><p>{cat.description}</p></div></Link>)}
        </div>
      </section>

      <section className="section-block editorial-banner">
        <div className="editorial-copy">
          <span className="eyebrow light">Aurum Promise</span>
          <h2>Transparent buying journey from product to payment.</h2>
          <p>Every screen is designed like a real jewellery website: filters, wishlist, price breakup, GST, order tracking, staff workflow and admin reports.</p>
        </div>
        <div className="promise-grid">
          {['Certified purity', 'Insured delivery', 'Exchange support', 'Service appointments'].map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="section-block">
        <div className="section-title"><span className="eyebrow">Featured</span><h2>Premium picks for you</h2><Link to="/products">Explore more</Link></div>
        <div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="section-block occasion-section">
        <div className="section-title"><span className="eyebrow">Occasion</span><h2>Shop by moment</h2></div>
        <div className="occasion-grid">
          {occasions.map((item) => <Link to="/products" className="occasion-card" key={item.id}><img src={item.image} alt={item.title} /><div><h3>{item.title}</h3><p>{item.text}</p></div></Link>)}
        </div>
      </section>

      <section className="section-block service-preview">
        <div className="section-title"><span className="eyebrow">Facilities</span><h2>Real-world jewellery services</h2><Link to="/services">Book service</Link></div>
        <div className="service-grid">{services.slice(0, 3).map((s) => <Link to="/services" className="service-card image-service" key={s.id}><img src={s.image} alt={s.name} /><div><h3>{s.name}</h3><p>{s.description}</p></div></Link>)}</div>
      </section>

      <section className="process-grid refined-process">
        {[
          ['01', 'Login / Register', 'Customer logs in for cart, payment, appointment and order history.'],
          ['02', 'Select & wishlist', 'Search, filter, open details, save favourites and add to cart.'],
          ['03', 'Checkout & pay', 'Delivery/pickup, GST, shipping and payment confirmation.'],
          ['04', 'Track & manage', 'Customer tracks orders; staff and admin manage fulfilment.']
        ].map(([num, title, text]) => <div className="process-card" key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></div>)}
      </section>

      <section className="store-strip">
        <img src={storeLocation.image} alt="Aurum showroom" />
        <div><span className="eyebrow">Store Locator</span><h2>Visit our premium showroom</h2><p>{storeLocation.address}</p><Link className="gold-btn" to="/contact">Map & Contact</Link></div>
      </section>
    </main>
  );
}

export function ProductsPage() {
  const { products, categories, wishlist, toggleWishlist } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [metal, setMetal] = useState(params.get('metal') || 'all');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    setQuery(params.get('q') || '');
    setCategory(params.get('category') || 'all');
    setMetal(params.get('metal') || 'all');
  }, [params]);

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      (category === 'all' || p.categoryId === category) &&
      (metal === 'all' || p.metalType === metal) &&
      `${p.name} ${p.metalType} ${p.purity} ${p.collection}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'new') list = [...list].reverse();
    if (sort === 'featured') list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [products, query, category, metal, sort]);

  const wishlistAction = (productId) => {
    if (!user) return navigate('/login', { state: { from: '/products' } });
    toggleWishlist(productId);
  };

  return (
    <main className="page-container collection-page">
      <PageHeader eyebrow="All jewellery" title="Curated jewellery collection" text="A professional product listing with filters, search, sort, wishlist and product details." />
      <div className="shop-layout">
        <aside className="filter-sidebar">
          <h3>Filters</h3>
          {/* <label>Search<input placeholder="Search jewellery" value={query} onChange={(e) => setQuery(e.target.value)} /></label> */}
          <label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}><option value="all">All categories</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label>Metal<select value={metal} onChange={(e) => setMetal(e.target.value)}><option value="all">All metals</option><option>Gold</option><option>Diamond</option><option>Gemstone</option></select></label>
          <label>Sort<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured first</option><option value="new">Newest</option><option value="low">Price low to high</option><option value="high">Price high to low</option></select></label>
          <div className="filter-help"><b>Need help?</b><span>Book a video/store consultation for size, purity and custom design guidance.</span><Link to="/services">Book service</Link></div>
        </aside>
        <section>
          <div className="collection-toolbar"><span>{filtered.length} designs found</span><span>Free insured delivery on premium orders</span></div>
          <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} onWishlist={wishlistAction} wished={wishlist.some((w) => w.userId === user?.id && w.productId === product.id)} />)}</div>
          {!filtered.length && <EmptyState title="No products found" text="Try removing filters or search with a different keyword." />}
        </section>
      </div>
    </main>
  );
}

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { products, categories, finalPrice, addToCart, toggleWishlist, wishlist } = useShop();
  const product = products.find((p) => p.id === id);
  const category = categories.find((c) => c.id === product?.categoryId);
  const wished = wishlist.some((item) => item.productId === product?.id && item.userId === user?.id);
  const [message, setMessage] = useState('');

  if (!product) return <NotFoundPage />;

  const requireLogin = (action) => {
    if (!user) return navigate('/login', { state: { from: `/products/${id}` } });
    action();
  };

  const base = Number(product.price) + Number(product.makingCharges || 0);
  const discount = Math.round(base * Number(product.discountPercent || 0) / 100);
  const payableBeforeTax = finalPrice(product);

  return (
    <main className="detail-page premium-detail">
      <section className="detail-gallery">
        <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products">Jewellery</Link> / <span>{category?.name}</span></div>
        <div className="detail-photo"><img src={product.image} alt={product.name} /></div>
        <div className="thumb-row"><img src={product.image} alt="thumbnail" /><img src={category?.image} alt="collection" /></div>
      </section>
      <section className="detail-info">
        <span className="eyebrow">{product.collection} • {product.sku}</span>
        <h1>{product.name}</h1>
        <div className="rating-row"><b>Rating {product.rating}</b><span>{product.reviews} verified reviews</span><StatusBadge value={product.stock > 0 ? 'In Stock' : 'Out of Stock'} /></div>
        <p>{product.description}</p>
        <div className="detail-price">₹{payableBeforeTax.toLocaleString('en-IN')} <small>Price before checkout GST and delivery charges</small></div>
        <div className="price-breakup">
          <p><span>Gold/Product Value</span><b>₹{Number(product.price).toLocaleString('en-IN')}</b></p>
          <p><span>Making Charges</span><b>₹{Number(product.makingCharges || 0).toLocaleString('en-IN')}</b></p>
          <p><span>Discount</span><b>- ₹{discount.toLocaleString('en-IN')}</b></p>
          <p className="total"><span>Estimated payable before tax</span><b>₹{payableBeforeTax.toLocaleString('en-IN')}</b></p>
        </div>
        <div className="spec-grid">
          <span><b>Metal</b>{product.metalType}</span><span><b>Purity</b>{product.purity}</span><span><b>Weight</b>{product.weight}g</span><span><b>Gemstone</b>{product.gemstone}</span><span><b>Stock</b>{product.stock} pcs</span><span><b>Certificate</b>Hallmarked</span>
        </div>
        <div className="detail-actions">
          <button className="gold-btn" onClick={() => requireLogin(() => { addToCart(product.id); setMessage('Added to cart. You can checkout securely.'); })}>Add to Cart</button>
          <button className="ghost-btn dark" onClick={() => requireLogin(() => { toggleWishlist(product.id); setMessage(wished ? 'Removed from wishlist.' : 'Added to wishlist.'); })}>{wished ? 'Saved in Wishlist' : 'Save to Wishlist'}</button>
          <Link className="ghost-btn dark" to="/services">Book Customization</Link>
        </div>
        {message && <div className="alert success">{message}</div>}
        <div className="assurance-row"><span>BIS Hallmark</span><span>Lifetime exchange</span><span>Secure payment</span><span>Insured delivery</span></div>
        <div className="delivery-check"><b>Check delivery and store pickup</b><div><input placeholder="Enter pincode" /><button className="mini-gold">Check</button></div></div>
      </section>
    </main>
  );
}

export function ServicesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { services, bookAppointment } = useShop();
  const [form, setForm] = useState({ serviceId: 's1', date: '2026-08-24', time: '12:00 PM', notes: '' });
  const [message, setMessage] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!user) return navigate('/login', { state: { from: '/services' } });
    bookAppointment(form);
    setMessage('Appointment booked. Admin/staff can confirm it from their panel.');
  };

  return (
    <main className="page-container service-page">
      <PageHeader eyebrow="Services" title="Expert jewellery services" text="Professional after-sales flows: custom design, repair, exchange, cleaning and appraisal." />
      <div className="service-grid large">{services.map((s) => <article className="service-card image-service" key={s.id}><img src={s.image} alt={s.name} /><div><h3>{s.name}</h3><p>{s.description}</p><b>From ₹{s.priceFrom.toLocaleString('en-IN')}</b><small>{s.duration} mins consultation</small></div></article>)}</div>
      <section className="booking-panel premium-booking">
        <div><span className="eyebrow">Appointment</span><h2>Book a store consultation</h2><p>Login first, choose service, select slot and track confirmation in customer dashboard.</p><div className="appointment-benefits"><span>Expert consultant</span><span>Transparent estimate</span><span>Repair status follow-up</span></div></div>
        <form onSubmit={submit} className="form-grid compact">
          <label>Service<select value={form.serviceId} onChange={(e) => setForm({ ...form, serviceId: e.target.value })}>{services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          <label>Date<input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
          <label>Time<select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}><option>11:00 AM</option><option>12:00 PM</option><option>3:00 PM</option><option>5:30 PM</option></select></label>
          <label>Notes<textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Describe repair/custom design requirement" /></label>
          <button className="gold-btn wide">Book Appointment</button>
          {message && <div className="alert success">{message}</div>}
        </form>
      </section>
    </main>
  );
}

export function ContactPage() {
  const { sendMessage } = useShop();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); sendMessage(form); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); setSent(true); };
  return (
    <main className="page-container contact-page">
      <PageHeader eyebrow="Map & Contact" title="Visit Aurum Palace" text="Premium store locator screen with map, showroom details and enquiry workflow." />
      <section className="contact-grid">
        <div className="map-card premium-map">
          <img className="store-photo" src={storeLocation.image} alt="Aurum Palace showroom" />
          <div className="map-canvas"><span className="map-pin">AP</span><div className="road one"></div><div className="road two"></div><div className="road three"></div></div>
          <h2>{storeLocation.name}</h2>
          <p>{storeLocation.address}</p>
          <p><b>Phone:</b> {storeLocation.phone}</p>
          <p><b>Email:</b> {storeLocation.email}</p>
          <p><b>Hours:</b> {storeLocation.hours}</p>
          <a className="gold-btn" href={`https://www.google.com/maps?q=${storeLocation.lat},${storeLocation.lng}`} target="_blank" rel="noreferrer">Open Google Maps</a>
        </div>
        <form onSubmit={submit} className="contact-form form-grid">
          <span className="eyebrow">Enquiry</span>
          <h2>Talk to a jewellery expert</h2>
          <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Subject<input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
          <label>Message<textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
          <button className="gold-btn wide">Submit Message</button>
          {sent && <div className="alert success">Message saved. Admin/staff can reply from panel.</div>}
        </form>
      </section>
    </main>
  );
}

export function UnauthorizedPage() {
  return <main className="page-container"><PageHeader eyebrow="403" title="Unauthorized" text="Your role does not have permission to access this screen." actions={<Link className="gold-btn" to="/">Go Home</Link>} /></main>;
}

export function NotFoundPage() {
  return <main className="page-container"><PageHeader eyebrow="404" title="Screen not found" text="The page you are looking for does not exist." actions={<Link className="gold-btn" to="/">Go Home</Link>} /></main>;
}
