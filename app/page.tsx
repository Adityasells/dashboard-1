"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { StatsCards } from "@/components/stats-cards";
import { SalesOverview } from "@/components/sales-overview";
import { ExpertAdvice } from "@/components/expert-advice";
import { RecommendedProducts } from "@/components/recommended-products";
import { RecentActivity } from "@/components/recent-activity";
import { RecentProducts } from "@/components/recent-products";
import { DarkModeToggle } from "@/components/dark-mode-toggle";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggle = () => {
    // Use functional update to ensure we get the latest state
    setIsCollapsed((prev) => !prev);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="bg-[#FAFAF7] dark:bg-[#111210] text-slate-800 dark:text-slate-100 min-h-screen flex selection:bg-black/20 dark:selection:bg-white/20 selection:text-black dark:selection:text-white">
     
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <Sidebar 
        isCollapsed={isCollapsed} 
        isMobileOpen={isMobileMenuOpen}
        onToggle={handleToggle} 
      />
      
      <main className={cn(
        "flex-1 overflow-y-auto min-h-screen transition-all duration-300",
        "p-4 sm:p-6 lg:p-8 pb-8 sm:pb-10 lg:pb-12",
        "ml-0 lg:ml-[260px]",
        isCollapsed && "lg:ml-[80px]"
      )}>
        <DashboardHeader onMenuClick={() => setIsMobileMenuOpen((prev) => !prev)} />
        
        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          <div className="col-span-12 lg:col-span-9 space-y-6 sm:space-y-8">
            <StatsCards />
            <SalesOverview />
            <ExpertAdvice />
            <RecommendedProducts />
          </div>
          
          <div className="col-span-12 lg:col-span-3 space-y-6 sm:space-y-8">
            <RecentActivity />
            <RecentProducts />
          </div>
        </div>
      </main>
      
      <DarkModeToggle />
    </div>
  );
}
