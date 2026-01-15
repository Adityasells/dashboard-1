"use client";

import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Store, 
  Wallet, 
  BarChart3,
  HelpCircle,
  Settings,
  Zap,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "#", active: true },
  { icon: Users, label: "Customers", href: "#" },
  { icon: ShoppingBag, label: "Products", href: "#" },
  { icon: Store, label: "Shop", href: "#", badge: "3" },
  { icon: Wallet, label: "Wallet", href: "#" },
  { icon: BarChart3, label: "Analytics", href: "#" },
];

const bottomNavItems = [
  { icon: HelpCircle, label: "Support", href: "#" },
  { icon: Settings, label: "Settings", href: "#" },
];

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  isMobileOpen?: boolean;
}

export function Sidebar({ isCollapsed, onToggle, isMobileOpen = false }: SidebarProps) {
  return (
    <aside className={cn(
      "bg-white dark:bg-[#1C1D1B] border-r border-slate-100 dark:border-slate-800 flex flex-col fixed h-full z-30 transition-all duration-300",
      "lg:translate-x-0",
      isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      isCollapsed ? "w-[80px] lg:w-[80px]" : "w-[260px] lg:w-[260px]"
    )}>
      <div className={cn(
        "flex items-center gap-3 relative",
        isCollapsed ? "p-4 justify-center" : "p-8"
      )}>
        <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-black shadow-lg shadow-black/30 dark:shadow-white/30">
          <Zap className="w-5 h-5" />
        </div>
        {!isCollapsed && (
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            TRAXIS
          </span>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onToggle}
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2",
            isCollapsed && "right-1/2 translate-x-1/2"
          )}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>
      
      <nav className={cn(
        "flex-1 space-y-1.5 mt-2",
        isCollapsed ? "px-2" : "px-6"
      )}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl font-medium transition-all group relative",
                isCollapsed ? "px-3 justify-center" : "px-4",
                "py-3",
                item.active
                  ? "bg-black/10 dark:bg-white/10 text-black dark:text-white font-semibold shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className={cn(
                "w-5 h-5 shrink-0",
                item.active ? "text-black dark:text-white" : "text-slate-400 group-hover:text-black dark:group-hover:text-white transition-colors"
              )} />
              {!isCollapsed && (
                <>
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge className="ml-auto bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-bold border-0">
                      {item.badge}
                    </Badge>
                  )}
                  {!item.active && !item.badge && (
                    <ChevronRight className="ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </>
              )}
              {isCollapsed && item.badge && (
                <Badge className="absolute -top-1 -right-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] px-1.5 py-0.5 rounded-full font-bold border-0 min-w-[18px] h-[18px] flex items-center justify-center">
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>
      
      <div className={cn(
        "pb-8 space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-6",
        isCollapsed ? "px-2" : "px-6"
      )}>
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-xl transition-all font-medium group",
                isCollapsed ? "px-3 justify-center" : "px-4"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 text-slate-400 group-hover:text-black dark:group-hover:text-white transition-colors shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

