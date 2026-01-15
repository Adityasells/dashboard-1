"use client";

import { Search, Plus, Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  onMenuClick?: () => void;
}

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mb-6 sm:mb-8 lg:mb-10 sticky top-0 z-20 bg-[#FAFAF7]/80 dark:bg-[#111210]/80 backdrop-blur-md py-4 -mt-4 px-1">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="lg:hidden w-10 h-10 rounded-lg bg-white dark:bg-[#1C1D1B] text-slate-400 hover:text-black dark:hover:text-white transition-colors shadow-sm border border-slate-100 dark:border-slate-800"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-xl sm:text-2xl lg:text-[26px] font-semibold text-slate-900 dark:text-white tracking-tight">
          Dashboard
        </h1>
      </div>
      
      <div className="hidden sm:flex flex-1 max-w-lg px-4 lg:px-12">
        <div className="relative group w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors w-5 h-5" />
          <Input
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-[#1C1D1B] border-none rounded-full focus:ring-2 focus:ring-black/50 dark:focus:ring-white/50 shadow-[0_10px_30px_rgba(0,0,0,0.04)] text-sm font-medium placeholder-slate-400"
            placeholder="Search for stats, customers, or products..."
          />
        </div>
      </div>
      
      {/* Mobile search */}
      <div className="sm:hidden w-full">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors w-5 h-5" />
          <Input
            className="w-full pl-12 pr-4 py-2.5 bg-white dark:bg-[#1C1D1B] border-none rounded-full focus:ring-2 focus:ring-black/50 dark:focus:ring-white/50 shadow-[0_10px_30px_rgba(0,0,0,0.04)] text-sm font-medium placeholder-slate-400"
            placeholder="Search..."
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-3 lg:gap-5 w-full sm:w-auto justify-end">
        <Button className="bg-black dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-black px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold shadow-lg shadow-black/25 dark:shadow-white/25 transition-all text-xs sm:text-sm">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Create New</span>
        </Button>
        
        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-1 sm:mx-2 hidden sm:block"></div>
        
        <Button
          variant="ghost"
          size="icon"
          className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#1C1D1B] text-slate-400 hover:text-black dark:hover:text-white transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-800"
        >
          <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2.5 w-2 h-2 bg-black dark:bg-white rounded-full border border-white dark:border-[#1C1D1B]"></span>
        </Button>
        
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group">
          <Avatar className="w-9 h-9 sm:w-10 sm:h-10 ring-2 ring-white dark:ring-slate-800 shadow-md">
            <AvatarImage
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSeBpzD7a5Iuded3iv5DouscNsu2ykA-kez9d6ZNuHaVXopivfswh782EurseKMVkLy4YPeilb0Y6uHOHBX9lSyV90TxBHLKnRMMU44y1NA2nND_lcHHHCQzNWqComjQWjpN1-vHxLWQo01ZygDR48jDHiusQHglyoQ2e6yFfaTX6yReQ6pih8xgBpUtA6i4D9wc2QvI95nr4iZSPvS-z6qj_wcnrsuhcJeaW-ngI3mIBUhmKa-Ofok-xrO-2ZEm6OdMOKUYQeJoeA"
              alt="User Profile"
            />
          </Avatar>
        </div>
      </div>
    </header>
  );
}

