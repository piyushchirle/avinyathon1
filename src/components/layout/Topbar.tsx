'use client';

import { useState, useEffect } from 'react';
import { Bell, Wifi, WifiOff, Search, Plus, Zap } from 'lucide-react';
import { alerts } from '@/data/sampleData';

export default function Topbar() {
  const [time, setTime] = useState('');
  const [isOnline, setIsOnline] = useState(true);
  const [showAlerts, setShowAlerts] = useState(false);
  const unreadCount = alerts.filter(a => !a.read).length;

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => { clearInterval(interval); window.removeEventListener('online', handleOnline); window.removeEventListener('offline', handleOffline); };
  }, []);

  return (
    <header className="sticky top-0 z-40 glass border-b border-white/[0.06] px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left: Search */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search materials, invoices, workers..."
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500/40 focus:shadow-[0_0_12px_rgba(0,212,255,0.1)] transition-all"
            />
          </div>
        </div>

        {/* Right: Status + Actions */}
        <div className="flex items-center gap-4">
          {/* Quick Actions */}
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium hover:from-cyan-500/20 hover:to-purple-500/20 transition-all">
            <Plus className="w-3.5 h-3.5" />
            Quick Add
          </button>

          {/* AI Status */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <Zap className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="text-[11px] text-purple-300 font-medium">AI Active</span>
          </div>

          {/* Online Status */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04]">
            {isOnline ? (
              <><Wifi className="w-3.5 h-3.5 text-green-400" /><span className="text-[11px] text-green-400 font-medium">Online</span></>
            ) : (
              <><WifiOff className="w-3.5 h-3.5 text-red-400" /><span className="text-[11px] text-red-400 font-medium">Offline</span></>
            )}
          </div>

          {/* Time */}
          <div className="text-xs text-gray-400 font-mono tabular-nums min-w-[90px] text-right">{time}</div>

          {/* Alerts */}
          <div className="relative">
            <button
              onClick={() => setShowAlerts(!showAlerts)}
              className="relative p-2 rounded-lg hover:bg-white/[0.04] transition-colors"
            >
              <Bell className="w-4.5 h-4.5 text-gray-400" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_8px_rgba(239,68,68,0.5)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {showAlerts && (
              <div className="absolute right-0 top-full mt-2 w-80 glass rounded-xl border border-white/[0.08] shadow-2xl overflow-hidden animate-slide-up">
                <div className="px-4 py-3 border-b border-white/[0.06]">
                  <h3 className="text-sm font-semibold text-gray-200">Alerts</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {alerts.slice(0, 5).map(alert => (
                    <div key={alert.id} className={`px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors ${!alert.read ? 'bg-cyan-500/[0.03]' : ''}`}>
                      <p className="text-xs font-medium text-gray-200">{alert.title}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">{alert.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
