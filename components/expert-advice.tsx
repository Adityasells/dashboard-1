"use client";

import { Lightbulb, Flame, BarChart3, Brain, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const adviceCards = [
  {
    icon: Lightbulb,
    title: "Growth Hacking 101",
    author: "Sarah",
    time: "3 min",
    authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYsAHgd0TIuuP17IoBKSPBPRCxeTC2DDH9pu1zdLHTSHhq0BLGeR77Knf1UNokNnBekQKAryPHPsHlHT7EyBARuQTQeqkz1VmGFJiQBFYlRzg2MTWAJrf96ZQDSXmGUlLPw5yig3DCWshVB7IHSpVWJ5NRGRSL-7yUFQpJAuom6yVtYsBoIb2b9x2hZOXhIcKvhCuzZSVIR_FTrITGA3MUHlkHxSXfPSJkloaNIPZ_pM5HJQtnJKDzPLt3WF1drxNmskQRqBznj6wz",
    bgColor: "bg-white dark:bg-slate-900/10",
    borderColor: "border-slate-200 dark:border-slate-800",
    iconBg: "bg-white dark:bg-slate-800",
    iconColor: "text-black dark:text-white",
    badge: { text: "New", variant: "default" as const },
    hoverColor: "group-hover:text-black dark:group-hover:text-white",
  },
  {
    icon: Flame,
    title: "Sales Strategy 2024",
    author: "Mike",
    time: "5 min",
    authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBaSz-vW83tfMxnZpYwI1Q4bcDOQbDQSt8k6v9fGUjFFmJhPgPydb8x76IIg1D6zXaMqGlwzUMxREZjQxU76UKDGYVEamSQnuqBT37jq55hTsU4Bzb_4_aMpNCHcp9_ndOmIUS2od1nE7mf-wksv0Hx9yqvb0jBYeEcm80xx16Fx-2SlfEXjXH11m9XaJL-LHOccE7-bUW2dGe0LM-zAaKDhITU7iPE6mliA8cY6XJH-oC0xk2QkOnc7DiFb8WZNhJn78WVLObapkl",
    bgColor: "bg-white dark:bg-slate-900/10",  
    borderColor: "border-slate-200 dark:border-slate-800",
    iconBg: "bg-white dark:bg-slate-800",
    iconColor: "text-black dark:text-white",
    badge: { text: "Hot", variant: "default" as const, className: "bg-black dark:bg-white text-white dark:text-black" },
    hoverColor: "group-hover:text-black dark:group-hover:text-white",
  },
  {
    icon: BarChart3,
    title: "Data Visualization",
    author: "Alex",
    time: "4 min",
    authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsny4JYSbZmTGjFsQX_OEB7Buln7pRWDwI_1K2xE_u9QkrvGnVzKGBLuFFF0toWk_7mwuLgsk_nEfyBcKqWW36Y6-rUVYnzk03VtuJPqOAoATV6rIC61rARtN7dOYHRcXkmiVO41JQuV082iVLqz2Itzfl4Fwdw3xj1Cj5kPOknavpkg2tX68p5NvSHp-DKCrAh4Fmnuz74ZQ16B6iZMWIoebM8GPnR-NDlOkMH8ghAaH83WKAcpRcvizvx7PJlucUvcp3UgrmC738",
    bgColor: "bg-white dark:bg-slate-900/10",
    borderColor: "border-slate-200 dark:border-slate-800",
    iconBg: "bg-white dark:bg-slate-800",
    iconColor: "text-black dark:text-white",
    badge: { text: "New", variant: "default" as const },
    hoverColor: "group-hover:text-black dark:group-hover:text-white",
  },
  {
    icon: Brain,
    title: "Customer Psychology",
    author: "Jane",
    time: "6 min",
    authorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxuzf-IGfYHpHk4kk9sBEJq0fiymIUdSh-hRicS03GxdYJg9qVTKU_dG2ygBwOI6WTbv-wE8MZ2ZCLDBPjrAULMdGNBsEcWmWpGsHaDf6FJ42NJbN3KA-MwJ_0iLbc0Rs9Z18CPXdFlP4k4JXbGd3nowp3QWNrM_W6wgBormmu-Mo2co721QIngldEzMy5nZTUGJduBptH3XcuhfSracBBMF7tk27yjL0R6971D7OmszVUUauiPG9te5LZ7LlUUh26CYrFMpkek-lH",
        bgColor: "bg-white dark:bg-slate-900/10",
    borderColor: "border-slate-200 dark:border-slate-800",
    iconBg: "bg-white dark:bg-slate-800",
    iconColor: "text-black dark:text-white",
    hoverColor: "group-hover:text-black dark:group-hover:text-white",
  },
];

export function ExpertAdvice() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6 px-1">
        <h2 className="font-bold text-lg text-slate-900 dark:text-white">
          Expert Advice
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="w-9 h-9 rounded-full border-slate-200 dark:border-slate-800 text-slate-500 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-9 h-9 rounded-full border-slate-200 dark:border-slate-800 text-slate-500 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all shadow-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto scrollbar-hide pb-4">
        {adviceCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className={cn(
                "min-w-[220px] p-5 rounded-2xl flex flex-col justify-between h-44 border group hover:shadow-md transition-shadow cursor-pointer",
                card.bgColor,
                card.borderColor
              )}
            >
              <div className="flex justify-between items-start">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shadow-sm", card.iconBg)}>
                  <Icon className={cn("w-5 h-5", card.iconColor)} />
                </div>
                {card.badge && (
                  <Badge
                    className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded-md shadow-sm border-0",
                      card.badge.className || "bg-white dark:bg-slate-800 text-black dark:text-white"
                    )}
                  >
                    {card.badge.text}
                  </Badge>
                )}
              </div>
              
              <div>
                <h3 className={cn(
                  "font-bold text-slate-900 dark:text-white text-sm mb-2 transition-colors",
                  card.hoverColor
                )}>
                  {card.title}
                </h3>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6 border border-white">
                    <AvatarImage src={card.authorImage} alt={card.author} />
                  </Avatar>
                  <span className="text-[11px] text-slate-500 font-medium">
                    By {card.author} • {card.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}


