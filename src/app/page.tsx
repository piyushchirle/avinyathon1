'use client';

import { useState, useEffect, useRef } from 'react';
import {
  DollarSign, Package, Clock, MapPin, TrendingUp, TrendingDown,
  Plus, Users, FileText, Zap, Shield, ArrowUpRight, AlertTriangle
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { materials, payments, sites, spendingTrends, materialUsage, aiInsights, alerts, formatCurrency } from '@/data/sampleData';

function AnimatedCounter({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    animate();
  }, [target]);
  return <span ref={ref}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
}

const statCards = [
  { title: 'Total Investment', value: 72500000, prefix: '₹', format: true, icon: DollarSign, trend: '+12.5%', trendUp: true, color: 'from-cyan-500 to-blue-600', glowColor: 'rgba(0,212,255,0.15)' },
  { title: 'Inventory Value', value: 15200000, prefix: '₹', format: true, icon: Package, trend: '-3.2%', trendUp: false, color: 'from-purple-500 to-pink-600', glowColor: 'rgba(168,85,247,0.15)' },
  { title: 'Pending Payments', value: 37500, prefix: '₹', format: false, icon: Clock, trend: '4 workers', trendUp: false, color: 'from-orange-500 to-red-600', glowColor: 'rgba(255,107,43,0.15)' },
  { title: 'Active Sites', value: 3, prefix: '', format: false, icon: MapPin, trend: '1 completed', trendUp: true, color: 'from-green-500 to-emerald-600', glowColor: 'rgba(34,197,94,0.15)' },
];

export default function Dashboard() {
  const [insightIndex, setInsightIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const interval = setInterval(() => setInsightIndex(i => (i + 1) % aiInsights.length), 5000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return <DashboardSkeleton />;

  const pendingPayments = payments.filter(p => p.status === 'pending' || p.status === 'overdue');
  const highAlerts = alerts.filter(a => a.priority === 'high' && !a.read);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* AI Insight Strip */}
      <div className="glass rounded-xl px-5 py-3.5 glow-border-purple flex items-center gap-3 overflow-hidden">
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">AI Insight</span>
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-sm text-gray-300 truncate transition-all duration-500 key={insightIndex}">
            {aiInsights[insightIndex]}
          </p>
        </div>
        <Shield className="w-5 h-5 text-purple-500/30 flex-shrink-0" />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="glass rounded-xl p-5 glass-hover transition-all duration-300 group cursor-pointer"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  style={{ boxShadow: `0 4px 15px ${card.glowColor}` }}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${card.trendUp ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                  {card.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {card.trend}
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-1">
                {card.format
                  ? formatCurrency(card.value)
                  : <AnimatedCounter target={card.value} prefix={card.prefix} />
                }
              </p>
              <p className="text-xs text-gray-500">{card.title}</p>
            </div>
          );
        })}
      </div>

      {/* High Priority Alerts */}
      {highAlerts.length > 0 && (
        <div className="glass rounded-xl p-4 border border-red-500/20 bg-red-500/[0.03]">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm font-semibold text-red-400">Critical Alerts</span>
          </div>
          <div className="space-y-2">
            {highAlerts.map(alert => (
              <div key={alert.id} className="flex items-start gap-3 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0 animate-pulse" />
                <div>
                  <span className="text-gray-300 font-medium">{alert.title}</span>
                  <p className="text-gray-500 mt-0.5">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending Trends */}
        <div className="glass rounded-xl p-5 glow-border">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-gray-200">Spending Trends</h3>
              <p className="text-xs text-gray-500 mt-0.5">Monthly expenditure overview</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-cyan-400" />
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={spendingTrends}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/100000).toFixed(0)}L`} />
              <Tooltip
                contentStyle={{ background: '#161b22', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
                labelStyle={{ color: '#9ca3af' }}
                formatter={(value: number) => [`₹${(value/100000).toFixed(1)}L`, 'Spent']}
              />
              <Area type="monotone" dataKey="amount" stroke="#00d4ff" strokeWidth={2} fill="url(#spendGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Material Usage */}
        <div className="glass rounded-xl p-5 glow-border-orange">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-gray-200">Material Usage</h3>
              <p className="text-xs text-gray-500 mt-0.5">Stock utilization across all sites</p>
            </div>
            <Package className="w-4 h-4 text-orange-400" />
          </div>
          <div className="space-y-4">
            {materialUsage.map((mat, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-300 font-medium">{mat.name}</span>
                  <span className="text-xs text-gray-500">{Math.round((mat.used/mat.total)*100)}%</span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${(mat.used/mat.total)*100}%`,
                      background: `linear-gradient(90deg, ${mat.color}88, ${mat.color})`,
                      boxShadow: `0 0 8px ${mat.color}40`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions + Pending Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold text-gray-200 mb-4">Quick Actions</h3>
          <div className="space-y-2.5">
            {[
              { label: 'Add Material', icon: Plus, color: 'from-cyan-500 to-blue-600', desc: 'Log new inventory' },
              { label: 'Pay Workers', icon: Users, color: 'from-orange-500 to-red-600', desc: 'Process weekly wages' },
              { label: 'Generate Invoice', icon: FileText, color: 'from-purple-500 to-pink-600', desc: 'Create GST invoice' },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all group">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-gray-200 font-medium">{action.label}</p>
                    <p className="text-[11px] text-gray-500">{action.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pending Payments */}
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-200">Pending Payments</h3>
            <span className="text-xs text-orange-400 font-medium">{pendingPayments.length} pending</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-white/[0.06]">
                  <th className="text-left pb-3 font-medium">Worker</th>
                  <th className="text-left pb-3 font-medium">Role</th>
                  <th className="text-left pb-3 font-medium">Amount</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {pendingPayments.map(p => (
                  <tr key={p.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                    <td className="py-2.5 text-gray-200 font-medium">{p.workerName}</td>
                    <td className="py-2.5 text-gray-400">{p.role}</td>
                    <td className="py-2.5 text-gray-200">₹{p.amount.toLocaleString('en-IN')}</td>
                    <td className="py-2.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        p.status === 'overdue' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                      }`}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Site Overview */}
      <div className="glass rounded-xl p-5 glow-border-purple">
        <h3 className="text-sm font-semibold text-gray-200 mb-4">Site Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sites.map(site => (
            <div key={site.id} className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-gray-200 truncate">{site.name}</h4>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  site.status === 'active' ? 'bg-green-500/10 text-green-400' : site.status === 'completed' ? 'bg-blue-500/10 text-blue-400' : 'bg-gray-500/10 text-gray-400'
                }`}>{site.status}</span>
              </div>
              <p className="text-[11px] text-gray-500 mb-3">{site.location}</p>
              <div className="mb-2">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-gray-300 font-medium">{site.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-1000"
                    style={{ width: `${site.progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-500">Budget</span>
                <span className="text-gray-300">{formatCurrency(site.spent)} / {formatCurrency(site.budget)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-14 rounded-xl bg-white/[0.04] animate-pulse" />
      <div className="grid grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 rounded-xl bg-white/[0.04] animate-pulse" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="h-72 rounded-xl bg-white/[0.04] animate-pulse" />
        ))}
      </div>
    </div>
  );
}
