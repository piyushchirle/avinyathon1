'use client';

import { MapPin, Building2, Users, DollarSign } from 'lucide-react';
import { sites, formatCurrency } from '@/data/sampleData';

export default function SitesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-gray-100">Site Management</h1>
        <p className="text-sm text-gray-500 mt-0.5">Geo-tagged construction sites overview</p>
      </div>

      {/* Map Placeholder */}
      <div className="glass rounded-xl overflow-hidden glow-border" style={{ height: '350px' }}>
        <div className="w-full h-full bg-gradient-to-br from-[#0a1628] to-[#0d1117] flex items-center justify-center relative">
          {/* Stylized map background */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00d4ff" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Site markers */}
          <div className="relative w-full h-full">
            {sites.map((site, i) => {
              const positions = [
                { left: '30%', top: '35%' },
                { left: '55%', top: '25%' },
                { left: '65%', top: '55%' },
                { left: '40%', top: '65%' },
              ];
              const pos = positions[i];
              return (
                <div key={site.id} className="absolute group" style={pos}>
                  <div className="relative">
                    {/* Ping animation */}
                    {site.status === 'active' && (
                      <div className="absolute w-6 h-6 -top-1 -left-1 rounded-full bg-cyan-500/30 animate-ping" />
                    )}
                    <div className={`w-4 h-4 rounded-full border-2 shadow-lg ${
                      site.status === 'active' ? 'bg-cyan-400 border-cyan-300 shadow-cyan-500/50' :
                      site.status === 'completed' ? 'bg-green-400 border-green-300 shadow-green-500/50' :
                      'bg-gray-400 border-gray-300'
                    }`} />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block animate-fade-in z-10">
                      <div className="glass rounded-lg p-3 border border-white/[0.1] shadow-xl min-w-[200px]">
                        <p className="text-xs font-semibold text-gray-200">{site.name}</p>
                        <p className="text-[11px] text-gray-500">{site.location}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                            site.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
                          }`}>{site.status}</span>
                          <span className="text-[10px] text-gray-500">{site.progress}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Center label */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="flex flex-col items-center gap-2 opacity-40">
                <MapPin className="w-8 h-8 text-cyan-500" />
                <span className="text-xs text-cyan-500 font-medium">Nashik Region</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Site Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sites.map(site => {
          const budgetPct = Math.round((site.spent / site.budget) * 100);
          const isOver = budgetPct > 85;
          return (
            <div key={site.id} className="glass rounded-xl p-5 glass-hover transition-all duration-300">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    site.status === 'active' ? 'bg-cyan-500/10' : site.status === 'completed' ? 'bg-green-500/10' : 'bg-gray-500/10'
                  }`}>
                    <Building2 className={`w-5 h-5 ${
                      site.status === 'active' ? 'text-cyan-400' : site.status === 'completed' ? 'text-green-400' : 'text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-200">{site.name}</h3>
                    <p className="text-[11px] text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{site.location}</p>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  site.status === 'active' ? 'bg-green-500/10 text-green-400' : site.status === 'completed' ? 'bg-blue-500/10 text-blue-400' : 'bg-gray-500/10 text-gray-400'
                }`}>{site.status}</span>
              </div>

              <div className="space-y-3">
                {/* Progress */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-gray-400">Construction Progress</span>
                    <span className="text-gray-200 font-medium">{site.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-1000" style={{ width: `${site.progress}%` }} />
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-gray-400">Budget Utilization</span>
                    <span className={`font-medium ${isOver ? 'text-red-400' : 'text-gray-200'}`}>{budgetPct}%</span>
                  </div>
                  <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{
                      width: `${Math.min(budgetPct, 100)}%`,
                      background: isOver ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #22c55e88, #22c55e)'
                    }} />
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-gray-500" />
                    <span className="text-[11px] text-gray-400">{site.manager}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-3.5 h-3.5 text-gray-500" />
                    <span className="text-[11px] text-gray-400">{formatCurrency(site.budget)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
