'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard, Package, DollarSign, FileText, Bot, MapPin, Bell, Shield,
  ChevronLeft, ChevronRight, LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/finance', label: 'Finance', icon: DollarSign },
  { href: '/invoices', label: 'Invoices', icon: FileText },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Bot },
  { href: '/sites', label: 'Sites', icon: MapPin },
  { href: '/alerts', label: 'Alerts', icon: Bell },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <>
      {/* Mobile overlay */}
      <aside
        className={`fixed top-0 left-0 h-screen z-50 flex flex-col transition-all duration-300 ease-in-out
          ${collapsed ? 'w-[72px]' : 'w-[240px]'}
          glass border-r border-white/[0.06]`
        }
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/[0.06]">
          <div className="relative flex-shrink-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0d1117] animate-pulse" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-sm font-bold gradient-text whitespace-nowrap">Agentic Armor</h1>
              <p className="text-[10px] text-gray-500 whitespace-nowrap">Construction OS</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative
                  ${isActive
                    ? 'bg-cyan-500/10 text-cyan-400'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.04]'
                  }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-cyan-400 shadow-[0_0_8px_rgba(0,212,255,0.5)]" />
                )}
                <Icon className={`w-[18px] h-[18px] flex-shrink-0 transition-all duration-200 ${isActive ? 'text-cyan-400 drop-shadow-[0_0_6px_rgba(0,212,255,0.5)]' : 'group-hover:text-gray-300'}`} />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                {isActive && item.href === '/alerts' && !collapsed && (
                  <span className="ml-auto text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-full font-bold">3</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <div className="border-t border-white/[0.06] p-2">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/[0.04] transition-all text-xs"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /><span>Collapse</span></>}
          </button>
        </div>

        {/* User */}
        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-200 truncate">{user?.email || 'User'}</p>
                <p className="text-[10px] text-gray-500 capitalize">Commander</p>
              </div>
            )}
            {!collapsed && (
              <button onClick={signOut} title="Sign Out">
                <LogOut className="w-3.5 h-3.5 text-gray-500 hover:text-red-400 cursor-pointer transition-colors" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Spacer */}
      <div className={`flex-shrink-0 transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-[240px]'}`} />
    </>
  );
}
