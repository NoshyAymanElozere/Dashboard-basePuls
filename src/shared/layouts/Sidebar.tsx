import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Package, Boxes, ShoppingCart, Users, Truck,
  FileText, CreditCard, BarChart3, TrendingUp, Settings, HelpCircle, LogOut,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { cn } from '@/shared/utils/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/components/misc'
import { Badge } from '@/shared/components/badge'

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Products', href: '/products', icon: Package },
  { label: 'Inventory', href: '/inventory', icon: Boxes },
  { label: 'Orders', href: '/orders', icon: ShoppingCart, badge: 5 },
  { label: 'Customers', href: '/customers', icon: Users },
  { label: 'Suppliers', href: '/suppliers', icon: Truck },
  { label: 'Invoices', href: '/invoices', icon: FileText },
  { label: 'Payments', href: '/payments', icon: CreditCard },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Analytics', href: '/analytics', icon: TrendingUp },
]

const bottomItems = [
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Help', href: '/help', icon: HelpCircle },
]

interface SidebarProps {
  collapsed: boolean
  onCollapse: (v: boolean) => void
}

export function Sidebar({ collapsed, onCollapse }: SidebarProps) {
  const location = useLocation()

  return (
    <aside
      className={cn(
        'relative flex flex-col h-full bg-[#fcfdfd] dark:bg-[#090f1d] border-r border-gray-100 dark:border-zinc-800/80 shadow-sm transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex h-20 items-center px-4 border-b border-gray-50 dark:border-zinc-800/40">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#134e3a] text-white">
            <span className="text-xl font-black">D</span>
          </div>
          {!collapsed && (
            <span className="text-xl font-bold text-[#111827] dark:text-gray-100 tracking-tight">Donezo</span>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => onCollapse(!collapsed)}
        className={cn(
          'absolute -right-3 top-16 z-10 flex h-6 w-6 items-center justify-center rounded-full',
          'border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-md hover:bg-gray-50 dark:hover:bg-zinc-750 transition-colors'
        )}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="h-3 w-3 text-gray-500 dark:text-gray-400" /> : <ChevronLeft className="h-3 w-3 text-gray-500 dark:text-gray-400" />}
      </button>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3">
        {!collapsed && (
          <p className="px-5 mb-2 text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
            Menu
          </p>
        )}
        <ul className="space-y-1 px-2">
          {navItems.map((item) => (
            <NavItem key={item.href} item={item} collapsed={collapsed} />
          ))}
        </ul>

        {!collapsed && (
          <p className="px-5 mt-6 mb-2 text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
            System
          </p>
        )}
        <ul className="space-y-1 px-2">
          {bottomItems.map((item) => (
            <NavItem key={item.href} item={item} collapsed={collapsed} />
          ))}
        </ul>
      </nav>

      {/* User section */}
      {!collapsed && (
        <div className="border-t border-gray-100 dark:border-zinc-800/80 p-3 bg-gray-50/50 dark:bg-zinc-800/10">
          <div className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-gray-100/50 dark:hover:bg-zinc-800/30 transition-colors cursor-pointer">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#134e3a]/25 to-[#134e3a]/10 text-[#134e3a] text-sm font-bold border border-[#134e3a]/10 shadow-xs">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-gray-800 dark:text-gray-200">John Doe</p>
              <p className="truncate text-[10px] text-gray-400 dark:text-zinc-500 font-semibold">Administrator</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}

interface NavItemProps {
  item: { label: string; href: string; icon: React.ElementType; badge?: number }
  collapsed: boolean
}

function NavItem({ item, collapsed }: NavItemProps) {
  const Icon = item.icon
  const navLink = (
    <NavLink
      to={item.href}
      end={item.href === '/'}
      className={({ isActive }) =>
        cn(
          'group flex h-10 items-center gap-3.5 rounded-xl px-3.5 text-sm font-semibold transition-all duration-200 relative',
          'text-gray-500 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/50 hover:text-gray-900 dark:hover:text-zinc-100',
          isActive && 'bg-[#f0fdf4] dark:bg-emerald-950/20 text-[#134e3a] dark:text-emerald-400'
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#134e3a] dark:bg-emerald-400" />
          )}
          <Icon className={cn('h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-105', isActive ? 'text-[#134e3a] dark:text-emerald-400' : 'text-gray-400 dark:text-zinc-500 group-hover:text-gray-600 dark:group-hover:text-zinc-300')} />
          {!collapsed && (
            <>
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <Badge className="h-5 min-w-5 px-1 text-[10px] bg-[#134e3a] dark:bg-emerald-600 text-white font-bold rounded-lg border-none flex items-center justify-center">
                  {item.badge}
                </Badge>
              )}
            </>
          )}
        </>
      )}
    </NavLink>
  )

  if (collapsed) {
    return (
      <li>
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{navLink}</TooltipTrigger>
          <TooltipContent side="right" className="font-semibold text-xs dark:bg-zinc-800 dark:text-zinc-100">{item.label}</TooltipContent>
        </Tooltip>
      </li>
    )
  }

  return <li>{navLink}</li>
}
