export interface Material {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  maxQuantity: number;
  pricePerUnit: number;
  site: string;
  lastUpdated: string;
  status: 'ok' | 'low' | 'critical';
}

export interface Payment {
  id: string;
  workerName: string;
  role: string;
  amount: number;
  week: string;
  status: 'paid' | 'pending' | 'overdue';
  site: string;
  date: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  vendor: string;
  amount: number;
  gstAmount: number;
  totalAmount: number;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  items: { name: string; qty: number; rate: number; amount: number }[];
  site: string;
  isDuplicate?: boolean;
}

export interface Site {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  budget: number;
  spent: number;
  progress: number;
  status: 'active' | 'completed' | 'paused';
  manager: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'inventory' | 'finance' | 'fraud' | 'prediction' | 'general';
  priority: 'high' | 'medium' | 'low';
  timestamp: string;
  read: boolean;
  site?: string;
}

export const materials: Material[] = [
  { id: 'm1', name: 'OPC Cement (43 Grade)', category: 'Cement', quantity: 450, unit: 'bags', maxQuantity: 1000, pricePerUnit: 380, site: 'Nashik Heights Tower A', lastUpdated: '2026-03-29', status: 'ok' },
  { id: 'm2', name: 'TMT Steel Bars (12mm)', category: 'Steel', quantity: 120, unit: 'tonnes', maxQuantity: 500, pricePerUnit: 52000, site: 'Nashik Heights Tower A', lastUpdated: '2026-03-28', status: 'low' },
  { id: 'm3', name: 'River Sand', category: 'Sand', quantity: 80, unit: 'cu.m', maxQuantity: 300, pricePerUnit: 2200, site: 'Green Valley Phase 2', lastUpdated: '2026-03-29', status: 'ok' },
  { id: 'm4', name: 'Red Bricks', category: 'Bricks', quantity: 15000, unit: 'pieces', maxQuantity: 50000, pricePerUnit: 8, site: 'Nashik Heights Tower A', lastUpdated: '2026-03-27', status: 'ok' },
  { id: 'm5', name: 'Crushed Stone (20mm)', category: 'Aggregate', quantity: 25, unit: 'cu.m', maxQuantity: 200, pricePerUnit: 1800, site: 'Green Valley Phase 2', lastUpdated: '2026-03-29', status: 'critical' },
  { id: 'm6', name: 'PPC Cement', category: 'Cement', quantity: 200, unit: 'bags', maxQuantity: 800, pricePerUnit: 360, site: 'Samarth Residency', lastUpdated: '2026-03-28', status: 'ok' },
  { id: 'm7', name: 'TMT Steel Bars (8mm)', category: 'Steel', quantity: 35, unit: 'tonnes', maxQuantity: 200, pricePerUnit: 50000, site: 'Samarth Residency', lastUpdated: '2026-03-29', status: 'low' },
  { id: 'm8', name: 'Plywood (18mm)', category: 'Wood', quantity: 500, unit: 'sheets', maxQuantity: 1500, pricePerUnit: 1200, site: 'Nashik Heights Tower A', lastUpdated: '2026-03-26', status: 'ok' },
];

export const payments: Payment[] = [
  { id: 'p1', workerName: 'Ramesh Patil', role: 'Mason', amount: 12000, week: 'Week 12', status: 'paid', site: 'Nashik Heights Tower A', date: '2026-03-22' },
  { id: 'p2', workerName: 'Suresh Jadhav', role: 'Carpenter', amount: 10000, week: 'Week 12', status: 'paid', site: 'Nashik Heights Tower A', date: '2026-03-22' },
  { id: 'p3', workerName: 'Anil Wagh', role: 'Electrician', amount: 14000, week: 'Week 12', status: 'pending', site: 'Green Valley Phase 2', date: '2026-03-29' },
  { id: 'p4', workerName: 'Vijay Kale', role: 'Plumber', amount: 11000, week: 'Week 12', status: 'pending', site: 'Nashik Heights Tower A', date: '2026-03-29' },
  { id: 'p5', workerName: 'Sanjay More', role: 'Laborer', amount: 7000, week: 'Week 12', status: 'overdue', site: 'Samarth Residency', date: '2026-03-15' },
  { id: 'p6', workerName: 'Prakash Shinde', role: 'Supervisor', amount: 18000, week: 'Week 12', status: 'paid', site: 'Green Valley Phase 2', date: '2026-03-22' },
  { id: 'p7', workerName: 'Ganesh Bhosle', role: 'Mason', amount: 12000, week: 'Week 11', status: 'paid', site: 'Nashik Heights Tower A', date: '2026-03-15' },
  { id: 'p8', workerName: 'Rajesh Pawar', role: 'Helper', amount: 5500, week: 'Week 12', status: 'pending', site: 'Samarth Residency', date: '2026-03-29' },
];

export const invoices: Invoice[] = [
  {
    id: 'inv1', invoiceNumber: 'SD-INV-2026-0042', vendor: 'Ambuja Cements Ltd', amount: 171000, gstAmount: 30780, totalAmount: 201780,
    date: '2026-03-25', dueDate: '2026-04-25', status: 'pending', site: 'Nashik Heights Tower A',
    items: [{ name: 'OPC Cement 43 Grade', qty: 450, rate: 380, amount: 171000 }]
  },
  {
    id: 'inv2', invoiceNumber: 'SD-INV-2026-0041', vendor: 'Tata Steel BSL', amount: 6240000, gstAmount: 1123200, totalAmount: 7363200,
    date: '2026-03-20', dueDate: '2026-04-20', status: 'paid', site: 'Nashik Heights Tower A',
    items: [{ name: 'TMT Steel Bars 12mm', qty: 120, rate: 52000, amount: 6240000 }]
  },
  {
    id: 'inv3', invoiceNumber: 'SD-INV-2026-0040', vendor: 'Lokesh Sand Suppliers', amount: 176000, gstAmount: 31680, totalAmount: 207680,
    date: '2026-03-18', dueDate: '2026-04-18', status: 'paid', site: 'Green Valley Phase 2',
    items: [{ name: 'River Sand', qty: 80, rate: 2200, amount: 176000 }]
  },
  {
    id: 'inv4', invoiceNumber: 'SD-INV-2026-0039', vendor: 'Ambuja Cements Ltd', amount: 171000, gstAmount: 30780, totalAmount: 201780,
    date: '2026-03-16', dueDate: '2026-04-16', status: 'overdue', site: 'Samarth Residency',
    items: [{ name: 'PPC Cement', qty: 450, rate: 380, amount: 171000 }], isDuplicate: true
  },
  {
    id: 'inv5', invoiceNumber: 'SD-INV-2026-0038', vendor: 'Shree Electrical Works', amount: 85000, gstAmount: 15300, totalAmount: 100300,
    date: '2026-03-12', dueDate: '2026-04-12', status: 'paid', site: 'Green Valley Phase 2',
    items: [{ name: 'Electrical Wiring Set', qty: 1, rate: 85000, amount: 85000 }]
  },
];

export const sites: Site[] = [
  { id: 's1', name: 'Nashik Heights Tower A', location: 'College Road, Nashik', lat: 19.9975, lng: 73.7898, budget: 45000000, spent: 28500000, progress: 63, status: 'active', manager: 'Rajesh Sharma' },
  { id: 's2', name: 'Green Valley Phase 2', location: 'Gangapur Road, Nashik', lat: 20.0063, lng: 73.7730, budget: 32000000, spent: 18200000, progress: 45, status: 'active', manager: 'Amit Deshmukh' },
  { id: 's3', name: 'Samarth Residency', location: 'Panchavati, Nashik', lat: 20.0119, lng: 73.7920, budget: 28000000, spent: 25800000, progress: 88, status: 'active', manager: 'Vivek Kulkarni' },
  { id: 's4', name: 'Trimbak View Apartments', location: 'Trimbak Road, Nashik', lat: 19.9807, lng: 73.7574, budget: 20000000, spent: 20000000, progress: 100, status: 'completed', manager: 'Sunil Patel' },
];

export const alerts: Alert[] = [
  { id: 'a1', title: '⚠️ Low Stock Alert', message: 'Crushed Stone (20mm) at Green Valley Phase 2 is critically low (25/200 cu.m). Reorder immediately.', type: 'inventory', priority: 'high', timestamp: '2026-03-30T10:30:00', read: false, site: 'Green Valley Phase 2' },
  { id: 'a2', title: '🚨 Duplicate Invoice Detected', message: 'Invoice SD-INV-2026-0039 from Ambuja Cements appears to be a duplicate of SD-INV-2026-0042. Potential fraud risk ₹2,01,780.', type: 'fraud', priority: 'high', timestamp: '2026-03-30T09:15:00', read: false, site: 'Samarth Residency' },
  { id: 'a3', title: '📊 Budget Warning', message: 'Samarth Residency has consumed 92% of budget (₹2.58Cr / ₹2.80Cr). Projected overrun of ₹3.2L.', type: 'finance', priority: 'high', timestamp: '2026-03-29T16:00:00', read: false, site: 'Samarth Residency' },
  { id: 'a4', title: '🔮 Material Prediction', message: 'Based on usage patterns, TMT Steel Bars (12mm) will run out in 8 days at Nashik Heights. Current burn rate: 15 tonnes/week.', type: 'prediction', priority: 'medium', timestamp: '2026-03-29T14:00:00', read: true },
  { id: 'a5', title: '💰 Payment Overdue', message: 'Payment of ₹7,000 to Sanjay More (Laborer) is overdue by 15 days.', type: 'finance', priority: 'medium', timestamp: '2026-03-29T11:00:00', read: true, site: 'Samarth Residency' },
  { id: 'a6', title: '📈 Abnormal Usage Detected', message: 'Cement consumption at Nashik Heights is 23% higher than expected for current construction phase. AI recommends audit.', type: 'fraud', priority: 'medium', timestamp: '2026-03-28T09:00:00', read: true, site: 'Nashik Heights Tower A' },
  { id: 'a7', title: '✅ Delivery Confirmed', message: 'River Sand delivery of 80 cu.m received at Green Valley Phase 2. Geo-verified.', type: 'general', priority: 'low', timestamp: '2026-03-27T15:30:00', read: true, site: 'Green Valley Phase 2' },
];

export const spendingTrends = [
  { month: 'Oct', amount: 3200000 },
  { month: 'Nov', amount: 4100000 },
  { month: 'Dec', amount: 3800000 },
  { month: 'Jan', amount: 5200000 },
  { month: 'Feb', amount: 4600000 },
  { month: 'Mar', amount: 5800000 },
];

export const materialUsage = [
  { name: 'Cement', used: 850, total: 1800, color: '#00d4ff' },
  { name: 'Steel', used: 155, total: 700, color: '#ff6b2b' },
  { name: 'Sand', used: 180, total: 300, color: '#a855f7' },
  { name: 'Bricks', used: 35000, total: 50000, color: '#22c55e' },
  { name: 'Aggregate', used: 175, total: 200, color: '#facc15' },
];

export const aiInsights = [
  "🛡️ AI prevented ₹2,01,780 loss by detecting a duplicate invoice from Ambuja Cements.",
  "📊 Budget overrun predicted for Samarth Residency — recommend holding non-critical purchases.",
  "🔮 TMT Steel reorder needed in 8 days for Nashik Heights Tower A.",
  "⚡ Cement consumption anomaly detected — 23% above forecast at Nashik Heights.",
  "✅ Material delivery patterns are optimal for Green Valley Phase 2 this month.",
];

export const formatCurrency = (amount: number): string => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const formatNumber = (num: number): string => {
  return num.toLocaleString('en-IN');
};
