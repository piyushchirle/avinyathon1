'use client';

import { useState } from 'react';
import { Package, Search, Filter, Plus, AlertTriangle, QrCode, TrendingDown, X, Zap } from 'lucide-react';
import { formatCurrency } from '@/data/sampleData';
import { useInventory } from '@/hooks/useInventory';

export default function InventoryPage() {
  const { materials, loading, addMaterial } = useInventory();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  
  // Form State
  const [newMat, setNewMat] = useState({ name: '', category: '', quantity: '', unit: '', maxQuantity: '', pricePerUnit: '', site: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Loading State
  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const categories = ['all', ...Array.from(new Set(materials.map(m => m.category)))];
  const filtered = materials.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || m.category === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-100">Inventory Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Real-time material tracking across all sites</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Material
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search materials..."
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500/40 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-gray-500" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === cat
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                  : 'bg-white/[0.04] text-gray-400 border border-transparent hover:bg-white/[0.06]'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
            <Package className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">{materials.length}</p>
            <p className="text-xs text-gray-500">Total Materials</p>
          </div>
        </div>
        <div className="glass rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">{materials.filter(m => m.status === 'critical' || m.status === 'low').length}</p>
            <p className="text-xs text-gray-500">Low Stock Items</p>
          </div>
        </div>
        <div className="glass rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">{formatCurrency(materials.reduce((sum, m) => sum + m.quantity * m.pricePerUnit, 0))}</p>
            <p className="text-xs text-gray-500">Total Inventory Value</p>
          </div>
        </div>
      </div>

      {/* Material Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((mat, i) => {
          const pct = (mat.quantity / mat.maxQuantity) * 100;
          const barColor = mat.status === 'critical' ? '#ef4444' : mat.status === 'low' ? '#f59e0b' : '#00d4ff';
          return (
            <div
              key={mat.id}
              className="glass rounded-xl p-4 glass-hover transition-all duration-300 group"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">{mat.name}</h3>
                  <p className="text-[11px] text-gray-500 mt-0.5">{mat.site}</p>
                </div>
                {mat.status !== 'ok' && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    mat.status === 'critical' ? 'bg-red-500/15 text-red-400 animate-pulse' : 'bg-yellow-500/15 text-yellow-400'
                  }`}>{mat.status}</span>
                )}
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-gray-400">{mat.quantity.toLocaleString()} / {mat.maxQuantity.toLocaleString()} {mat.unit}</span>
                  <span className="text-gray-300 font-medium">{Math.round(pct)}%</span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${pct}%`,
                      background: `linear-gradient(90deg, ${barColor}88, ${barColor})`,
                      boxShadow: `0 0 8px ${barColor}40`
                    }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                <span className="text-[11px] text-gray-500">₹{mat.pricePerUnit.toLocaleString('en-IN')}/{mat.unit.replace(/s$/, '')}</span>
                <div className="flex items-center gap-2">
                  <QrCode className="w-3.5 h-3.5 text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors" />
                  <span className="text-[10px] text-gray-600">{mat.category}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Material Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass rounded-2xl p-6 w-full max-w-md border border-white/[0.1] shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-100">Add New Material</h2>
              <button onClick={() => setShowAdd(false)} className="p-1 rounded-lg hover:bg-white/[0.06]"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              const success = await addMaterial({
                name: newMat.name,
                category: newMat.category,
                quantity: Number(newMat.quantity),
                unit: newMat.unit,
                maxQuantity: Number(newMat.maxQuantity),
                pricePerUnit: Number(newMat.pricePerUnit),
                site: newMat.site,
                lastUpdated: new Date().toISOString().split('T')[0],
                status: Number(newMat.quantity) < Number(newMat.maxQuantity) * 0.2 ? 'critical' : 'ok',
              });
              setIsSubmitting(false);
              if (success) setShowAdd(false);
            }} className="space-y-4">
              {['Name', 'Category', 'Quantity', 'Unit', 'MaxQuantity', 'PricePerUnit', 'Site'].map(field => {
                const key = field.charAt(0).toLowerCase() + field.slice(1) as keyof typeof newMat;
                return (
                  <div key={field}>
                    <label className="text-xs text-gray-400 font-medium mb-1 block">{field.replace(/([A-Z])/g, ' $1').trim()}</label>
                    <input 
                      required
                      type={['Quantity', 'MaxQuantity', 'PricePerUnit'].includes(field) ? 'number' : 'text'}
                      value={newMat[key]}
                      onChange={(e) => setNewMat({ ...newMat, [key]: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500/40 transition-all" 
                      placeholder={`Enter ${field.toLowerCase()}`} 
                    />
                  </div>
                );
              })}
              <button type="submit" disabled={isSubmitting} className="w-full relative py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50">
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2"><Zap className="w-4 h-4 animate-pulse" /> Saving...</span>
                ) : 'Add Material'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
