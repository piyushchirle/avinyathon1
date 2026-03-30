'use client';

import { useState } from 'react';
import { Bell, AlertTriangle, ShieldAlert, TrendingUp, Package, DollarSign, Info, CheckCircle } from 'lucide-react';
import { alerts } from '@/data/sampleData';

const typeIcons: Record<string, typeof AlertTriangle> = {
  inventory: Package,
  finance: DollarSign,
  fraud: ShieldAlert,
  prediction: TrendingUp,
  general: Info,
};

const priorityConfig = {
  high: { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-400', dot: 'bg-red-400' },
  medium: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', text: 'text-yellow-400', dot: 'bg-yellow-400' },
  low: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400', dot: 'bg-green-400' },
};

export default function AlertsPage() {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = alerts.filter(a => {
    const matchPriority = filter === 'all' || a.priority === filter;
    const matchType = typeFilter === 'all' || a.type === typeFilter;
    return matchPriority && matchType;
  });

  const unread = alerts.filter(a => !a.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-100">Smart Alert System</h1>
          <p className="text-sm text-gray-500 mt-0.5">Priority-based alerts with AI-powered detection</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">{unread} unread</span>
          <button className="px-3 py-1.5 rounded-lg text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition-all font-medium">
            Mark All Read
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {(['high', 'medium', 'low'] as const).map(p => {
          const count = alerts.filter(a => a.priority === p).length;
          const config = priorityConfig[p];
          return (
            <div key={p} className={`glass rounded-xl p-4 border ${config.border} flex items-center gap-3`}>
              <div className={`w-3 h-3 rounded-full ${config.dot} ${p === 'high' ? 'animate-pulse' : ''}`} />
              <div>
                <p className={`text-lg font-bold ${config.text}`}>{count}</p>
                <p className="text-xs text-gray-500 capitalize">{p} Priority</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Priority:</span>
          {['all', 'high', 'medium', 'low'].map(f => (
            <button key={f} onClick={() => setFilter(f as typeof filter)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Type:</span>
          {['all', 'inventory', 'finance', 'fraud', 'prediction'].map(t => (
            <button key={t} onClick={() => setTypeFilter(t)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${typeFilter === t ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
              {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.map((alert, i) => {
          const config = priorityConfig[alert.priority];
          const Icon = typeIcons[alert.type] || Info;
          const time = new Date(alert.timestamp);
          return (
            <div
              key={alert.id}
              className={`glass rounded-xl p-4 transition-all duration-300 glass-hover border ${!alert.read ? config.border : 'border-transparent'} ${!alert.read ? config.bg : ''}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg ${config.bg} border ${config.border} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${config.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-gray-200">{alert.title}</h3>
                    {!alert.read && <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{alert.message}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] text-gray-600">
                      {time.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} • {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {alert.site && <span className="text-[10px] text-gray-600">📍 {alert.site}</span>}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${config.bg} ${config.text} font-medium capitalize`}>{alert.priority}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.04] text-gray-500 capitalize">{alert.type}</span>
                  </div>
                </div>
                {!alert.read && (
                  <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors flex-shrink-0" title="Mark read">
                    <CheckCircle className="w-4 h-4 text-gray-500 hover:text-green-400" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Audit Log */}
      <div className="glass rounded-xl p-5 glow-border-purple">
        <h3 className="text-sm font-semibold text-gray-200 mb-4">Recent Audit Log</h3>
        <div className="space-y-2">
          {[
            { action: 'Login', user: 'Samarth Dev (Admin)', time: '10:30 AM', detail: 'IP: 103.x.x.x' },
            { action: 'Invoice Generated', user: 'System', time: '09:45 AM', detail: 'SD-INV-2026-0042' },
            { action: 'Fraud Alert Triggered', user: 'AI Engine', time: '09:15 AM', detail: 'Duplicate invoice detected' },
            { action: 'Payment Processed', user: 'Samarth Dev', time: '08:30 AM', detail: '₹12,000 to Ramesh Patil' },
            { action: 'Material Updated', user: 'Amit Deshmukh', time: 'Yesterday', detail: 'River Sand +80 cu.m' },
          ].map((log, i) => (
            <div key={i} className="flex items-center gap-4 py-2 border-b border-white/[0.04] text-xs">
              <span className="text-gray-500 w-20">{log.time}</span>
              <span className="text-gray-200 w-40 font-medium">{log.action}</span>
              <span className="text-gray-400 flex-1">{log.user}</span>
              <span className="text-gray-500">{log.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
