export const demoUsers = [
  { id: 'u-admin', name: 'Aarohi Admin', email: 'admin@jewel.com', password: 'password123', role: 'admin', phone: '+91 9876500001', status: 'active' },
  { id: 'u-staff', name: 'Rohan Staff', email: 'staff@jewel.com', password: 'password123', role: 'staff', phone: '+91 9876500002', status: 'active' },
  { id: 'u-customer', name: 'Priya Customer', email: 'customer@jewel.com', password: 'password123', role: 'customer', phone: '+91 9876500003', status: 'active' }
];

export const categories = [
  { id: 'cat-rings', name: 'Rings', slug: 'rings', image: '/images/product-diamond-ring.jpg', description: 'Diamond, gold and everyday statement rings' },
  { id: 'cat-necklaces', name: 'Necklaces', slug: 'necklaces', image: '/images/product-polki-necklace.jpg', description: 'Pendants, chokers and necklace sets' },
  { id: 'cat-earrings', name: 'Earrings', slug: 'earrings', image: '/images/product-emerald-earrings.jpg', description: 'Studs, drops, jhumkas and hoops' },
  { id: 'cat-bangles', name: 'Bangles', slug: 'bangles', image: '/images/category-bangles.jpg', description: 'Temple bangles and modern bracelets' },
  { id: 'cat-bridal', name: 'Bridal', slug: 'bridal', image: '/images/product-bridal-set.jpg', description: 'Complete bridal and wedding collections' }
];

export const occasions = [
  { id: 'occ-wedding', title: 'Wedding', image: '/images/product-bridal-set.jpg', text: 'Bridal sets, haarams and heirloom pieces.' },
  { id: 'occ-festive', title: 'Festive', image: '/images/product-polki-necklace.jpg', text: 'Polki, gold and gemstone highlights.' },
  { id: 'occ-daily', title: 'Daily Wear', image: '/images/product-gold-band.jpg', text: 'Lightweight pieces for everyday elegance.' },
  { id: 'occ-gifting', title: 'Gifting', image: '/images/product-diamond-ring.jpg', text: 'Memorable gifts with premium packaging.' }
];

export const products = [
  {
    id: 'p1', categoryId: 'cat-rings', name: 'Aurora Diamond Ring', sku: 'RNG-DIA-001', metalType: 'Diamond', purity: '18K', gemstone: 'Diamond', weight: 3.6,
    price: 42500, makingCharges: 3200, discountPercent: 5, stock: 8, featured: true, bestseller: true, rating: 4.9, reviews: 118,
    tone: 'rose', image: '/images/product-diamond-ring.jpg', collection: 'Mia Inspired',
    description: 'Certified diamond ring with a delicate rose-inspired halo, premium finishing and everyday comfort.'
  },
  {
    id: 'p2', categoryId: 'cat-necklaces', name: 'Royal Polki Necklace', sku: 'NCK-PLK-002', metalType: 'Gold', purity: '22K', gemstone: 'Polki', weight: 31.2,
    price: 185000, makingCharges: 12500, discountPercent: 3, stock: 4, featured: true, bestseller: true, rating: 4.8, reviews: 86,
    tone: 'gold', image: '/images/product-polki-necklace.jpg', collection: 'Wedding Edit',
    description: 'Grand Polki necklace set for festivals, wedding functions and statement styling.'
  },
  {
    id: 'p3', categoryId: 'cat-earrings', name: 'Emerald Drop Earrings', sku: 'EAR-EMR-003', metalType: 'Gemstone', purity: '18K', gemstone: 'Emerald', weight: 7.9,
    price: 58600, makingCharges: 4600, discountPercent: 8, stock: 12, featured: true, bestseller: false, rating: 4.7, reviews: 64,
    tone: 'emerald', image: '/images/product-emerald-earrings.jpg', collection: 'Colour Gem',
    description: 'Elegant emerald drop earrings with lightweight comfort and fine stone setting.'
  },
  {
    id: 'p4', categoryId: 'cat-bangles', name: 'Classic Temple Bangles', sku: 'BNG-TMP-004', metalType: 'Gold', purity: '22K', gemstone: 'None', weight: 22.5,
    price: 142000, makingCharges: 9500, discountPercent: 0, stock: 6, featured: false, bestseller: false, rating: 4.8, reviews: 42,
    tone: 'sun', image: '/images/product-temple-bangles.jpg', collection: 'Heritage',
    description: 'Traditional temple bangles inspired by heritage motifs and daily durability.'
  },
  {
    id: 'p5', categoryId: 'cat-bridal', name: 'Maharani Bridal Set', sku: 'BRD-MHR-005', metalType: 'Gold', purity: '22K', gemstone: 'Ruby', weight: 58.4,
    price: 345000, makingCharges: 25000, discountPercent: 4, stock: 2, featured: true, bestseller: true, rating: 5.0, reviews: 51,
    tone: 'ruby', image: '/images/product-bridal-set.jpg', collection: 'Rivaah Inspired',
    description: 'A complete bridal jewellery set with ruby accents and handcrafted royal detailing.'
  },
  {
    id: 'p6', categoryId: 'cat-rings', name: 'Minimal Gold Band', sku: 'RNG-GLD-006', metalType: 'Gold', purity: '22K', gemstone: 'None', weight: 2.1,
    price: 18900, makingCharges: 1200, discountPercent: 0, stock: 20, featured: false, bestseller: false, rating: 4.6, reviews: 37,
    tone: 'champagne', image: '/images/product-gold-band.jpg', collection: 'Everyday Gold',
    description: 'A minimal everyday gold band made for comfort, gifting and stackable styling.'
  }
];

export const services = [
  { id: 's1', name: 'Custom Jewellery Design', type: 'custom_design', priceFrom: 2500, duration: 60, image: '/images/service-custom-design.jpg', description: 'Design your own ring, pendant, bangle or bridal set with expert consultation and CAD preview.' },
  { id: 's2', name: 'Jewellery Repair', type: 'repair', priceFrom: 499, duration: 45, image: '/images/service-custom-design.jpg', description: 'Chain repair, clasp fixing, resizing, stone setting and professional polishing.' },
  { id: 's3', name: 'Gold Exchange', type: 'exchange', priceFrom: 0, duration: 30, image: '/images/store-interior.jpg', description: 'Transparent gold valuation and exchange with bill, purity and weight process.' },
  { id: 's4', name: 'Cleaning & Polishing', type: 'cleaning', priceFrom: 299, duration: 30, image: '/images/category-bangles.jpg', description: 'Professional cleaning and shine restoration for daily-wear jewellery.' },
  { id: 's5', name: 'Jewellery Appraisal', type: 'appraisal', priceFrom: 999, duration: 40, image: '/images/product-diamond-ring.jpg', description: 'Valuation guidance, insurance support and premium purchase consultation.' }
];

export const storeLocation = {
  name: 'Aurum Palace Jewellery - Main Store',
  address: 'Shop 12, Prozone Road, Cidco, Aurangabad, Maharashtra 431001',
  phone: '+91 98765 43210',
  email: 'hello@aurumpalace.com',
  hours: 'Mon-Sat 10:30 AM - 8:30 PM • Sunday 11:00 AM - 6:00 PM',
  lat: 19.8762,
  lng: 75.3433,
  image: '/images/store-interior.jpg'
};

export const initialOrders = [
  { id: 'o1', orderNo: 'JW-20260822-1024', customerId: 'u-customer', customerName: 'Priya Customer', total: 47234, paymentStatus: 'paid', paymentMethod: 'upi', status: 'processing', staffId: 'u-staff', createdAt: '2026-08-22', items: [{ productId: 'p1', name: 'Aurora Diamond Ring', quantity: 1, lineTotal: 47234 }] },
  { id: 'o2', orderNo: 'JW-20260820-8891', customerId: 'u-customer', customerName: 'Priya Customer', total: 205145, paymentStatus: 'pending', paymentMethod: 'cod', status: 'confirmed', staffId: 'u-staff', createdAt: '2026-08-20', items: [{ productId: 'p2', name: 'Royal Polki Necklace', quantity: 1, lineTotal: 205145 }] }
];

export const initialAppointments = [
  { id: 'a1', serviceId: 's1', customerId: 'u-customer', customerName: 'Priya Customer', phone: '+91 9876500003', date: '2026-08-24', time: '12:00 PM', status: 'confirmed', staffId: 'u-staff', notes: 'Discuss custom pendant.' }
];

export const initialTasks = [
  { id: 't1', title: 'Verify bridal set stock', type: 'stock_check', status: 'todo', dueDate: '2026-08-23', assignedTo: 'u-staff', description: 'Confirm all bridal display pieces are tagged and available.' },
  { id: 't2', title: 'Call customer for ring pickup', type: 'customer_support', status: 'in_progress', dueDate: '2026-08-22', assignedTo: 'u-staff', description: 'Update Priya about order JW-20260822-1024.' }
];

export const initialMessages = [
  { id: 'm1', name: 'Sneha Patil', email: 'sneha@example.com', phone: '+91 90000 11111', subject: 'Custom ring enquiry', message: 'I want a custom engagement ring appointment.', status: 'new' }
];
