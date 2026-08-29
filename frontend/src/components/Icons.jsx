const paths = {
  search: 'M21 21l-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z',
  camera: 'M4 8.5h3l1.2-2h7.6l1.2 2h3v10H4v-10Zm8 7a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Z',
  user: 'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
  heart: 'M20.4 5.6a5.1 5.1 0 0 0-7.2 0L12 6.8l-1.2-1.2a5.1 5.1 0 0 0-7.2 7.2L12 21.2l8.4-8.4a5.1 5.1 0 0 0 0-7.2Z',
  bag: 'M6 8h12l-1 13H7L6 8Zm3 0a3 3 0 0 1 6 0',
  store: 'M4 10h16l-1.2-6H5.2L4 10Zm1 0v10h14V10M8 20v-6h8v6',
  chevronDown: 'm6 9 6 6 6-6',
  dashboard: 'M4 13h7V4H4v9Zm9 7h7V4h-7v16ZM4 20h7v-5H4v5Z',
  orders: 'M7 3h10l2 4v14H5V7l2-4Zm0 4h10M8 11h8M8 15h8',
  cart: 'M3 4h2l2.2 11h10.6L20 7H7M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  calendar: 'M7 3v4M17 3v4M4 9h16M5 5h14v16H5V5Z',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
  products: 'M4 7l8-4 8 4-8 4-8-4Zm0 5l8 4 8-4M4 17l8 4 8-4',
  users: 'M16 11a4 4 0 1 0 0-8M8 11a4 4 0 1 0 0-8M2 21a6 6 0 0 1 12 0M14 21a5 5 0 0 1 8 0',
  services: 'M14.7 6.3a4 4 0 0 0-5 5L4 17v3h3l5.7-5.7a4 4 0 0 0 5-5l-3 3-3-3 3-3Z',
  payments: 'M3 6h18v12H3V6Zm0 4h18M7 15h4',
  messages: 'M4 5h16v11H8l-4 4V5Z',
  reports: 'M5 19V5M5 19h14M9 16v-5M13 16V8M17 16v-8',
  tasks: 'M5 7h14M5 12h14M5 17h9M4 7l1 1 2-3',
  customers: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0',
  logout: 'M10 17l5-5-5-5M15 12H3M21 4v16h-8',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z',
  truck: 'M3 6h11v10H3V6Zm11 3h4l3 4v3h-7V9ZM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  exchange: 'M7 7h11l-3-3M17 17H6l3 3M18 7l-3 3M6 17l3-3',
  check: 'm5 12 4 4L19 6'
};

export default function Icon({ name = 'search', size = 20, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={paths[name] || paths.search} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
