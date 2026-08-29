import { createContext, useContext, useMemo, useState } from 'react';
import { categories, initialAppointments, initialMessages, initialOrders, initialTasks, products as demoProducts, services as demoServices } from '../data/demoData';
import { useAuth } from './AuthContext';

const ShopContext = createContext(null);
const read = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const imageFallbacks = ['/images/product-diamond-ring.jpg', '/images/product-polki-necklace.jpg', '/images/product-emerald-earrings.jpg', '/images/product-temple-bangles.jpg', '/images/product-bridal-set.jpg', '/images/product-gold-band.jpg'];

function normalizeProducts(list) {
  return list.map((product, index) => {
    const demo = demoProducts.find((item) => item.id === product.id) || {};
    return {
      ...demo,
      ...product,
      image: product.image || demo.image || imageFallbacks[index % imageFallbacks.length],
      collection: product.collection || demo.collection || 'Aurum Edit',
      rating: product.rating || demo.rating || 4.6,
      reviews: product.reviews || demo.reviews || 0,
      tone: product.tone || demo.tone || 'gold',
      icon: product.icon || demo.icon || ''
    };
  });
}

function normalizeServices(list) {
  return list.map((service, index) => {
    const demo = demoServices.find((item) => item.id === service.id) || {};
    return {
      ...demo,
      ...service,
      image: service.image || demo.image || '/images/service-custom-design.jpg',
      icon: service.icon || demo.icon || ''
    };
  });
}

function finalPrice(product) {
  const base = Number(product.price) + Number(product.makingCharges || 0);
  return Math.round(base - base * (Number(product.discountPercent || 0) / 100));
}

export function ShopProvider({ children }) {
  const { user } = useAuth();
  const [products, setProducts] = useState(() => normalizeProducts(read('aurum_products', demoProducts)));
  const [services, setServices] = useState(() => normalizeServices(read('aurum_services', demoServices)));
  const [cart, setCart] = useState(() => read('aurum_cart', []));
  const [wishlist, setWishlist] = useState(() => read('aurum_wishlist', []));
  const [orders, setOrders] = useState(() => read('aurum_orders', initialOrders));
  const [appointments, setAppointments] = useState(() => read('aurum_appointments', initialAppointments));
  const [tasks, setTasks] = useState(() => read('aurum_tasks', initialTasks));
  const [messages, setMessages] = useState(() => read('aurum_messages', initialMessages));

  const userCart = useMemo(() => cart.filter((item) => item.userId === user?.id), [cart, user]);
  const cartProducts = useMemo(() => userCart.map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) })).filter((item) => item.product), [userCart, products]);
  const cartTotal = useMemo(() => cartProducts.reduce((sum, item) => sum + finalPrice(item.product) * item.quantity, 0), [cartProducts]);

  const persist = (key, setter) => (next) => {
    setter(next);
    write(key, next);
  };

  const addToCart = (productId, quantity = 1) => {
    if (!user) throw new Error('Login required');
    const existing = cart.find((item) => item.userId === user.id && item.productId === productId);
    const next = existing
      ? cart.map((item) => item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...cart, { id: `c-${Date.now()}`, userId: user.id, productId, quantity }];
    persist('aurum_cart', setCart)(next);
  };

  const updateCart = (id, quantity) => persist('aurum_cart', setCart)(cart.map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  const removeFromCart = (id) => persist('aurum_cart', setCart)(cart.filter((item) => item.id !== id));
  const clearCart = () => persist('aurum_cart', setCart)(cart.filter((item) => item.userId !== user?.id));

  const toggleWishlist = (productId) => {
    if (!user) throw new Error('Login required');
    const exists = wishlist.find((item) => item.userId === user.id && item.productId === productId);
    const next = exists ? wishlist.filter((item) => item.id !== exists.id) : [...wishlist, { id: `w-${Date.now()}`, userId: user.id, productId }];
    persist('aurum_wishlist', setWishlist)(next);
  };

  const placeOrder = ({ address, paymentMethod, fulfillmentType = 'delivery' }) => {
    if (!user) throw new Error('Login required');
    if (!cartProducts.length) throw new Error('Cart is empty');
    const tax = Math.round(cartTotal * 0.03);
    const shippingFee = fulfillmentType === 'delivery' && cartTotal < 50000 ? 250 : 0;
    const total = cartTotal + tax + shippingFee;
    const order = {
      id: `o-${Date.now()}`,
      orderNo: `JW-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: user.id,
      customerName: user.name,
      total,
      subtotal: cartTotal,
      tax,
      shippingFee,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      status: paymentMethod === 'cod' ? 'pending' : 'confirmed',
      address,
      fulfillmentType,
      createdAt: new Date().toISOString().slice(0, 10),
      items: cartProducts.map((item) => ({ productId: item.productId, name: item.product.name, quantity: item.quantity, lineTotal: finalPrice(item.product) * item.quantity }))
    };
    const nextOrders = [order, ...orders];
    persist('aurum_orders', setOrders)(nextOrders);
    clearCart();
    return order;
  };

  const bookAppointment = (payload) => {
    if (!user) throw new Error('Login required');
    const appointment = { id: `a-${Date.now()}`, customerId: user.id, customerName: user.name, phone: user.phone, status: 'pending', ...payload };
    persist('aurum_appointments', setAppointments)([appointment, ...appointments]);
    return appointment;
  };

  const sendMessage = (payload) => {
    const message = { id: `m-${Date.now()}`, status: 'new', ...payload };
    persist('aurum_messages', setMessages)([message, ...messages]);
    return message;
  };

  const updateOrderStatus = (id, status) => persist('aurum_orders', setOrders)(orders.map((order) => order.id === id ? { ...order, status } : order));
  const updateAppointmentStatus = (id, status) => persist('aurum_appointments', setAppointments)(appointments.map((item) => item.id === id ? { ...item, status } : item));
  const updateTaskStatus = (id, status) => persist('aurum_tasks', setTasks)(tasks.map((task) => task.id === id ? { ...task, status } : task));
  const updateMessageStatus = (id, status) => persist('aurum_messages', setMessages)(messages.map((m) => m.id === id ? { ...m, status } : m));

  const saveProduct = (payload) => {
    const product = { ...payload, id: payload.id || `p-${Date.now()}`, icon: payload.icon || '', image: payload.image || '/images/product-diamond-ring.jpg', collection: payload.collection || 'Aurum Edit', tone: payload.tone || 'gold', featured: Boolean(payload.featured), rating: payload.rating || 4.6, reviews: payload.reviews || 0, price: Number(payload.price), makingCharges: Number(payload.makingCharges || 0), discountPercent: Number(payload.discountPercent || 0), stock: Number(payload.stock || 0) };
    const next = products.some((p) => p.id === product.id) ? products.map((p) => p.id === product.id ? product : p) : [product, ...products];
    persist('aurum_products', setProducts)(next);
  };

  const saveService = (payload) => {
    const service = { ...payload, id: payload.id || `s-${Date.now()}`, priceFrom: Number(payload.priceFrom || 0), duration: Number(payload.duration || 30), icon: payload.icon || '', image: payload.image || '/images/service-custom-design.jpg' };
    const next = services.some((s) => s.id === service.id) ? services.map((s) => s.id === service.id ? service : s) : [service, ...services];
    persist('aurum_services', setServices)(next);
  };

  const value = {
    categories,
    products,
    services,
    cartProducts,
    cartTotal,
    wishlist,
    orders,
    appointments,
    tasks,
    messages,
    finalPrice,
    addToCart,
    updateCart,
    removeFromCart,
    clearCart,
    toggleWishlist,
    placeOrder,
    bookAppointment,
    sendMessage,
    updateOrderStatus,
    updateAppointmentStatus,
    updateTaskStatus,
    updateMessageStatus,
    saveProduct,
    saveService
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
