"use client";

import { TrendingUp, TrendingDown, Building2, Target, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const stats = [
  {
    icon: Building2,
    label: "Total Balance",
    value: "$312,900",
    change: "+16.8%",
    changeType: "positive" as const,
    description: "vs last month",
  
  },
  {
    icon: Target,
    label: "Achievement Rate",
    value: "64%",
    progress: 64,
    target: "$500k",
    bgIcon: Target,
  },
  {
    icon: Users,
    label: "Total Customers",
    value: "1,520",
    change: "-06.8%",
    changeType: "negative" as const,
    description: "vs last month",

  },
];

export function StatsCards() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
   
        
        return (
          <Card
            key={index}
            className="bg-white dark:bg-[#1C1D1B] p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-white dark:border-slate-800 relative overflow-hidden group hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
          >
            <div className="flex flex-col h-full justify-between relative z-10">
              <div className="flex items-center gap-3 text-slate-500 mb-6">
                <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-semibold">{stat.label}</span>
              </div>
              
              <div>
                <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white block mb-2">
                  {stat.value}
                </span>
                
                {stat.change && (
                  <div className="flex items-center gap-2">
                    <Badge
                      className={cn(
                        "text-xs font-bold px-2.5 py-1 rounded-full border",
                        stat.changeType === "positive"
                          ? "text-black dark:text-white bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                          : "text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                      )}
                    >
                      {stat.changeType === "positive" ? (
                        <TrendingUp className="w-3 h-3 mr-0.5" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-0.5" />
                      )}
                      {stat.change}
                    </Badge>
                    <span className="text-xs text-slate-400 font-medium">
                      {stat.description}
                    </span>
                  </div>
                )}
                
                {stat.progress !== undefined && (
                  <>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 mt-3 overflow-hidden">
                      <div
                        className="bg-black dark:bg-white h-2 rounded-full transition-all"
                        style={{ width: `${stat.progress}%` }}
                      />
                    </div>
                    <div className="mt-2 text-xs text-slate-400 font-medium">
                      Target: {stat.target}
                    </div>
                  </>
                )}
              </div>
            </div>
 
          </Card>
        );
      })}
    </section>
  );
}


