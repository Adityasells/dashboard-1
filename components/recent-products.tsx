"use client";

import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";

const products = [
  {
    name: "Nike SB Dunk Low",
    category: "Sneakers",
    stock: "24 left",
    price: "$319",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCk5zyl7ZKW14rArk8IlKwI8LbtABQSx7e9E6QFgGJWnLNm8Z7zrcdgr-jP0HJ9jPU-wVIytEkSqNQnfY9XK6pOKFgrCs-UlatPX2_0Me0HxBWWGoZp4jNJ0THy8gXkpEVKwoGG0FerkTTxxtmIq2ysRp1-eorNPT5WUMLxoxbDGVygQQKEXY1WEUpXaJp4h9kdX7GZxD_4Tgw8amkUwlrFhwMB6FLJ3pAsD4EnufmOufmeg0UmTa9mlG95YKqLUtWO5dAH54rZzb-",
    status: "available",
  },
  {
    name: "Badee Al Lotto",
    category: "Perfume",
    stock: "12 left",
    price: "$458",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWbTvkD3P0w-zSrRia06TsLFh8mWPseaddSrLxOtgi_dat8t3XRO2ea1Kjjxwrz7iJB65n7ijXuwysDvvLZjY_qJOqawOI8vEYqjQkZx69CZcaq2EJ57aeLJxF_UWjUkDN9OGEGY3bqCHKJ6UGVORIjs2nofOr10QjU1MtD3-OmoNHr7dNXPxjypuU3XxRhF5Ho_BjKVFmdI-eOCFfLbEvJvNgl7dltphV5HHc9VlNs-67KAW5HdanxEMhhftcnRtggwdofZhX9wsX",
    status: "available",
  },
  {
    name: "Macbook Pro M2",
    category: "Electronics",
    stock: "5 left",
    price: "$1,152",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA816b3KpngbWOHSU8SgiOebYDPPl3CxUZz223C5WDNvpuDV84ugvlOMvf7NiP5PeoCnnnWtKo7kS2Bh0o4VAZYTfU_RaNcbTpsiScsKYd_XninG7EzTDxzhcgj3mvLjofIwTw-wOI6L1_y_msBOKAsNfs0fssoZeVKEYXKFQr6WEzXINHPcZJJLIe2tJGVJ9babXLKJs8gazBdl9e65XspwP8AboCimUy5TAiuskLLSdtAn_JATmwls1HrfzioYYQ5CE9N9cb4kol6",
    status: "available",
  },
  {
    name: "iPhone 16 Pro",
    category: "Out of stock",
    stock: "Out of stock",
    price: "$825",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDD7M01bq7SALkFKhzT91iDIr-9uJC7uu9xlTWJIOTInOKlMfsNXxJgYtSIaAq0lzaW7OMhWDDfWHSx7tu6XQd3cjAjUuYA62DTatwyIsgZYgjXmSUadfwrxx97H2IctrhXDT7OEAbGFXdxqRyhjhFfbMzpIKsh7bHwQdtUGhttiJKckX3T7ceRz_RmyRu8UvJvBFZhF81x2LwHWfeXiuzg488ghA6c6hMoHAORvsiC-DBuhSQjWgJSaqX4qemCO1mizQ_dwbwHDYe1",
    status: "out-of-stock",
  },
];

export function RecentProducts() {
  return (
    <Card className="bg-white dark:bg-[#1C1D1B] p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-white dark:border-slate-800 h-fit">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-lg text-slate-900 dark:text-white">
          Recent Products
        </h2>
        <Button
          variant="link"
          className="text-black dark:text-white hover:text-slate-700 dark:hover:text-slate-300 text-xs font-bold p-0 h-auto flex items-center gap-1"
        >
          View All
          <ChevronRight className="w-3 h-3" />
        </Button>
      </div>
      
      <div className="space-y-5">
        {products.map((product, index) => (
          <div
            key={index}
            className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors"
          >
            <div className="relative">
              <Image
                src={product.image}
                alt={product.name}
                width={48}
                height={48}
                className={cn(
                  "w-12 h-12 rounded-lg object-cover bg-slate-100",
                  product.status === "out-of-stock" && "grayscale opacity-70"
                )}
              />
              <div className={cn(
                "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-[#1C1D1B]",
                product.status === "available" ? "bg-black dark:bg-white" : "bg-slate-400"
              )}></div>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className={cn(
                "text-sm font-bold truncate",
                product.status === "out-of-stock"
                  ? "text-slate-500"
                  : "text-slate-900 dark:text-white"
              )}>
                {product.name}
              </h4>
              <p className="text-[11px] text-slate-400 font-medium">
                {product.category} • {product.stock}
              </p>
            </div>
            
            <div className="text-right">
              <span className={cn(
                "text-sm font-bold",
                product.status === "out-of-stock"
                  ? "text-slate-400"
                  : "text-slate-900 dark:text-white"
              )}>
                {product.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}


