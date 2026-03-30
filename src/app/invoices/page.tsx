'use client';

import { useState } from 'react';
import {
  FileText, Plus, Search, AlertTriangle, Download, Eye, Upload, CheckCircle, XCircle, Clock, X
} from 'lucide-react';
import { formatCurrency } from '@/data/sampleData';
import { useInvoices } from '@/hooks/useInvoices';

export default function InvoicesPage() {
  const { invoices, loading } = useInvoices();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showGenerate, setShowGenerate] = useState(false);
  const [showOCR, setShowOCR] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const filtered = invoices.filter(inv => {
    const matchSearch = inv.vendor.toLowerCase().includes(search.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const duplicateInvoices = invoices.filter(i => i.isDuplicate);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-100">Invoice Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">GST-ready invoicing with AI fraud detection</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowOCR(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium hover:bg-purple-500/20 transition-all">
            <Upload className="w-4 h-4" />
            OCR Scan
          </button>
          <button onClick={() => setShowGenerate(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">
            <Plus className="w-4 h-4" />
            Generate Invoice
          </button>
        </div>
      </div>

      {/* Duplicate Alert */}
      {duplicateInvoices.length > 0 && (
        <div className="glass rounded-xl p-4 border border-red-500/20 bg-red-500/[0.03]">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm font-semibold text-red-400">🚨 Fraud Alert: Duplicate Invoice Detected</span>
          </div>
          {duplicateInvoices.map(inv => (
            <p key={inv.id} className="text-xs text-gray-400 ml-6">
              {inv.invoiceNumber} from {inv.vendor} — Amount: {formatCurrency(inv.totalAmount)}. This appears to match an existing invoice. <span className="text-red-400 font-medium cursor-pointer hover:underline">Review now →</span>
            </p>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search invoices..." className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500/40 transition-all" />
        </div>
        <div className="flex items-center gap-1.5">
          {['all', 'paid', 'pending', 'overdue'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${statusFilter === s ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Invoiced', value: invoices.reduce((s, i) => s + i.totalAmount, 0), icon: FileText, color: 'text-cyan-400 bg-cyan-500/10' },
          { label: 'Paid', value: invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.totalAmount, 0), icon: CheckCircle, color: 'text-green-400 bg-green-500/10' },
          { label: 'Outstanding', value: invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + i.totalAmount, 0), icon: Clock, color: 'text-orange-400 bg-orange-500/10' },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="glass rounded-xl p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
              <div>
                <p className="text-lg font-bold text-white">{formatCurrency(item.value)}</p>
                <p className="text-xs text-gray-500">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Invoice List */}
      <div className="space-y-3">
        {filtered.map((inv, i) => (
          <div
            key={inv.id}
            className={`glass rounded-xl p-5 glass-hover transition-all duration-300 cursor-pointer ${inv.isDuplicate ? 'border-red-500/30' : ''}`}
            onClick={() => setSelectedInvoice(selectedInvoice === inv.id ? null : inv.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  inv.status === 'paid' ? 'bg-green-500/10' : inv.status === 'overdue' ? 'bg-red-500/10' : 'bg-yellow-500/10'
                }`}>
                  {inv.status === 'paid' ? <CheckCircle className="w-5 h-5 text-green-400" /> :
                   inv.status === 'overdue' ? <XCircle className="w-5 h-5 text-red-400" /> :
                   <Clock className="w-5 h-5 text-yellow-400" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-gray-200">{inv.invoiceNumber}</h3>
                    {inv.isDuplicate && <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 font-bold animate-pulse">DUPLICATE</span>}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{inv.vendor} • {inv.site}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-200">{formatCurrency(inv.totalAmount)}</p>
                <p className="text-[11px] text-gray-500">GST: {formatCurrency(inv.gstAmount)}</p>
              </div>
            </div>

            {/* Expanded Detail */}
            {selectedInvoice === inv.id && (
              <div className="mt-4 pt-4 border-t border-white/[0.06] animate-slide-up">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                  <div><span className="text-[11px] text-gray-500 block">Date</span><span className="text-sm text-gray-200">{inv.date}</span></div>
                  <div><span className="text-[11px] text-gray-500 block">Due Date</span><span className="text-sm text-gray-200">{inv.dueDate}</span></div>
                  <div><span className="text-[11px] text-gray-500 block">Base Amount</span><span className="text-sm text-gray-200">{formatCurrency(inv.amount)}</span></div>
                  <div><span className="text-[11px] text-gray-500 block">GST (18%)</span><span className="text-sm text-gray-200">{formatCurrency(inv.gstAmount)}</span></div>
                </div>
                <table className="w-full text-xs">
                  <thead><tr className="text-gray-500 border-b border-white/[0.06]"><th className="text-left pb-2">Item</th><th className="text-right pb-2">Qty</th><th className="text-right pb-2">Rate</th><th className="text-right pb-2">Amount</th></tr></thead>
                  <tbody>
                    {inv.items.map((item, j) => (
                      <tr key={j} className="border-b border-white/[0.03]">
                        <td className="py-2 text-gray-300">{item.name}</td>
                        <td className="py-2 text-gray-400 text-right">{item.qty}</td>
                        <td className="py-2 text-gray-400 text-right">₹{item.rate.toLocaleString('en-IN')}</td>
                        <td className="py-2 text-gray-200 text-right font-medium">{formatCurrency(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="flex justify-end mt-3">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors"><Download className="w-3.5 h-3.5" />Download PDF</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Generate Invoice Modal */}
      {showGenerate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass rounded-2xl p-6 w-full max-w-lg border border-white/[0.1] shadow-2xl animate-slide-up max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-100">Generate Invoice</h2>
              <button onClick={() => setShowGenerate(false)} className="p-1 rounded-lg hover:bg-white/[0.06]"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="space-y-4">
              {['Vendor Name', 'Site', 'Item Description', 'Quantity', 'Rate per Unit'].map(field => (
                <div key={field}>
                  <label className="text-xs text-gray-400 font-medium mb-1 block">{field}</label>
                  <input className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500/40 transition-all" placeholder={`Enter ${field.toLowerCase()}`} />
                </div>
              ))}
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <p className="text-xs text-gray-500 mb-1">GST will be auto-calculated at 18%</p>
                <p className="text-sm text-gray-200">Format: GSTIN compliant with SAC/HSN codes</p>
              </div>
              <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">Generate & Preview</button>
            </div>
          </div>
        </div>
      )}

      {/* OCR Scanner Modal */}
      {showOCR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass rounded-2xl p-6 w-full max-w-md border border-white/[0.1] shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-100">Invoice OCR Scanner</h2>
              <button onClick={() => setShowOCR(false)} className="p-1 rounded-lg hover:bg-white/[0.06]"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="border-2 border-dashed border-white/[0.1] rounded-xl p-8 text-center hover:border-purple-500/30 transition-all cursor-pointer">
              <Upload className="w-10 h-10 text-purple-400 mx-auto mb-3" />
              <p className="text-sm text-gray-300 font-medium">Drop invoice image here</p>
              <p className="text-xs text-gray-500 mt-1">or click to browse (JPG, PNG, PDF)</p>
              <p className="text-[11px] text-purple-400 mt-3">🤖 AI will extract vendor, amount, GST, and items automatically</p>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-purple-500/5 border border-purple-500/10">
              <p className="text-xs text-purple-300 font-medium">Powered by Gemini Vision API</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Also checks for duplicate invoices in your database</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
