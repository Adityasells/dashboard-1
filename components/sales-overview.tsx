"use client";

import { useState, useEffect } from "react";
import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";

const monthlyData = [
  { day: "Mon", value: 4.2, highlight: false },
  { day: "Tue", value: 6.5, highlight: false },
  { day: "Wed", value: 5.5, highlight: false },
  { day: "Thu", value: 9.2, highlight: true },
  { day: "Fri", value: 5.0, highlight: false },
  { day: "Sat", value: 7.0, highlight: false },
  { day: "Sun", value: 6.0, highlight: false },
];

const weeklyData = [
  { day: "Week 1", value: 28.5, highlight: false },
  { day: "Week 2", value: 32.1, highlight: false },
  { day: "Week 3", value: 35.8, highlight: false },
  { day: "Week 4", value: 42.3, highlight: true },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 dark:bg-white text-white dark:text-black text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl relative">
        ${payload[0].value}m
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-white rotate-45"></div>
      </div>
    );
  }
  return null;
};

export function SalesOverview() {
  // Use lazy initialization to read from DOM only once
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });
  const [viewMode, setViewMode] = useState<"monthly" | "weekly">("monthly");

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const chartData = viewMode === "monthly" ? monthlyData : weeklyData;
  const totalSales = viewMode === "monthly" ? "$90.6m" : "$138.7m";
  const growthRate = viewMode === "monthly" ? "36.8%" : "42.3%";
  const highlightKey = viewMode === "monthly" ? "Thu" : "Week 4";

  return (
    <Card className="bg-white dark:bg-[#1C1D1B] p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-white dark:border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6 sm:mb-8">
        <div>
          <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-2">
            Sales Overview
          </h2>
          <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {totalSales}
            </span>
            <Badge className="text-[10px] sm:text-xs font-bold text-black dark:text-white bg-slate-100 dark:bg-slate-800 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border-0">
              <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5" />
              {growthRate}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-50 dark:bg-slate-800/50 p-1 rounded-full border border-slate-100 dark:border-slate-800">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("monthly")}
            className={cn(
              "px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold h-auto transition-all",
              viewMode === "monthly"
                ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            Monthly
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("weekly")}
            className={cn(
              "px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold h-auto transition-all",
              viewMode === "weekly"
                ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            Weekly
          </Button>
        </div>
      </div>
      
      <div className="h-56 sm:h-64 lg:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ 
              top: 10, 
              right: 0, 
              left: 0, 
              bottom: viewMode === "weekly" ? 10 : 0 
            }}
            barCategoryGap={viewMode === "weekly" ? "30%" : "20%"}
          >
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={(props: any) => {
                const { x, y, payload } = props;
                const isHighlighted = payload.value === highlightKey;
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      dy={16}
                      textAnchor="middle"
                      fill={
                        isHighlighted
                          ? isDark
                            ? "rgb(255, 255, 255)"
                            : "rgb(0, 0, 0)"
                          : "rgb(148, 163, 184)"
                      }
                      fontSize={viewMode === "weekly" ? 11 : 12}
                      fontWeight={isHighlighted ? 700 : 600}
                    >
                      {payload.value}
                    </text>
                  </g>
                );
              }}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "transparent" }}
            />
            <Bar
              dataKey="value"
              radius={[12, 12, 0, 0]}
              animationDuration={1000}
              animationBegin={0}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.highlight
                      ? isDark
                        ? "rgb(255, 255, 255)"
                        : "rgb(0, 0, 0)"
                      : isDark
                      ? "rgb(30, 41, 59)"
                      : "rgb(241, 245, 249)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

