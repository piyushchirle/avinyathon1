'use client';

import { useState } from 'react';
import {
  DollarSign, TrendingUp, TrendingDown, ArrowUpRight, Users, CreditCard, Wallet, PiggyBank
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { sites, spendingTrends, formatCurrency } from '@/data/sampleData';
import { useFinance } from '@/hooks/useFinance';

const cashFlowData = [
  { month: 'Oct', inflow: 8500000, outflow: 3200000 },
  { month: 'Nov', inflow: 7200000, outflow: 4100000 },
  { month: 'Dec', inflow: 9100000, outflow: 3800000 },
  { month: 'Jan', inflow: 6800000, outflow: 5200000 },
  { month: 'Feb', inflow: 10200000, outflow: 4600000 },
  { month: 'Mar', inflow: 11500000, outflow: 5800000 },
];

export default function FinancePage() {
  const { payments, loading } = useFinance();
  const [payFilter, setPayFilter] = useState('all');

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const totalBudget = sites.reduce((s, site) => s + site.budget, 0);
  const totalSpent = sites.reduce((s, site) => s + site.spent, 0);
  const totalPending = payments.filter(p => p.status !== 'paid').reduce((s, p) => s + p.amount, 0);
  const totalPaid = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);

  const filteredPayments = payFilter === 'all' ? payments : payments.filter(p => p.status === payFilter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-gray-100">Financial Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Budget tracking, payments, and cash flow analysis</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Budget', value: totalBudget, icon: PiggyBank, color: 'from-cyan-500 to-blue-600', trend: '+8.2%', up: true },
          { title: 'Total Spent', value: totalSpent, icon: Wallet, color: 'from-orange-500 to-red-600', trend: `${Math.round(totalSpent/totalBudget*100)}% utilized`, up: false },
          { title: 'Paid This Month', value: totalPaid, icon: CreditCard, color: 'from-green-500 to-emerald-600', trend: '6 workers', up: true },
          { title: 'Pending Payments', value: totalPending, icon: Users, color: 'from-purple-500 to-pink-600', trend: `${payments.filter(p=>p.status!=='paid').length} workers`, up: false },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="glass rounded-xl p-5 glass-hover transition-all duration-300 group">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${card.up ? 'text-green-400' : 'text-orange-400'}`}>
                  {card.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {card.trend}
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{formatCurrency(card.value)}</p>
              <p className="text-xs text-gray-500">{card.title}</p>
            </div>
          );
        })}
      </div>

      {/* Budget vs Actual per Site */}
      <div className="glass rounded-xl p-5 glow-border">
        <h3 className="text-sm font-semibold text-gray-200 mb-4">Budget vs Actual — Per Site</h3>
        <div className="space-y-4">
          {sites.filter(s => s.status === 'active').map(site => {
            const pct = Math.round((site.spent / site.budget) * 100);
            const isOver = pct > 85;
            return (
              <div key={site.id} className="p-4 rounded-lg bg-white/[0.03]">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-200">{site.name}</h4>
                    <p className="text-[11px] text-gray-500">{site.manager}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-200">{formatCurrency(site.spent)}</p>
                    <p className="text-[11px] text-gray-500">of {formatCurrency(site.budget)}</p>
                  </div>
                </div>
                <div className="h-2.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${Math.min(pct, 100)}%`,
                      background: isOver
                        ? 'linear-gradient(90deg, #f59e0b, #ef4444)'
                        : 'linear-gradient(90deg, #00d4ff88, #00d4ff)',
                      boxShadow: isOver ? '0 0 10px rgba(239,68,68,0.3)' : '0 0 8px rgba(0,212,255,0.3)'
                    }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] text-gray-500">{pct}% utilized</span>
                  {isOver && <span className="text-[10px] text-red-400 font-medium animate-pulse">⚠ Budget Warning</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cash Flow Chart */}
      <div className="glass rounded-xl p-5 glow-border-purple">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-200">Cash Flow</h3>
            <p className="text-xs text-gray-500 mt-0.5">Inflow vs outflow trend</p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-purple-400" />
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={cashFlowData}>
            <defs>
              <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
            <Tooltip
              contentStyle={{ background: '#161b22', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }}
              formatter={(value: number) => [formatCurrency(value)]}
            />
            <Area type="monotone" dataKey="inflow" stroke="#22c55e" strokeWidth={2} fill="url(#inflowGrad)" name="Inflow" />
            <Area type="monotone" dataKey="outflow" stroke="#ef4444" strokeWidth={2} fill="url(#outflowGrad)" name="Outflow" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Payments Table */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-200">Worker Payments</h3>
          <div className="flex items-center gap-1.5">
            {['all', 'paid', 'pending', 'overdue'].map(f => (
              <button
                key={f}
                onClick={() => setPayFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${payFilter === f ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'text-gray-500 hover:text-gray-300'}`}
              >{f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-white/[0.06]">
                <th className="text-left pb-3 font-medium">Worker</th>
                <th className="text-left pb-3 font-medium">Role</th>
                <th className="text-left pb-3 font-medium">Site</th>
                <th className="text-left pb-3 font-medium">Week</th>
                <th className="text-right pb-3 font-medium">Amount</th>
                <th className="text-center pb-3 font-medium">Status</th>
                <th className="text-right pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map(p => (
                <tr key={p.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 text-gray-200 font-medium">{p.workerName}</td>
                  <td className="py-3 text-gray-400">{p.role}</td>
                  <td className="py-3 text-gray-400 text-xs">{p.site}</td>
                  <td className="py-3 text-gray-400 text-xs">{p.week}</td>
                  <td className="py-3 text-gray-200 text-right font-medium">₹{p.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3 text-center">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      p.status === 'paid' ? 'bg-green-500/10 text-green-400' :
                      p.status === 'overdue' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                    }`}>{p.status}</span>
                  </td>
                  <td className="py-3 text-right">
                    {p.status !== 'paid' && (
                      <button className="text-xs text-cyan-400 hover:text-cyan-300 font-medium">Mark Paid</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
