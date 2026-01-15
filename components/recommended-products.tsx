"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";
import { cn } from "@/lib/utils";

const products = [
  {
    name: "AirPods Pro",
    category: "Audio Accessories",
    price: "$249",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4ZiEKeMpP8RhrDszk7IQAZEB-iSMcBr6CBlI3GJXTXJCXwWValLsRmsOvI-y4DN9lxmSWKUsOz3M3h-Ao1lWlDQmmCvZYH5U03Mx0DyyZG8UgkUwBBelr-6EBAR2Otd_mrerfFWicv1eVGzI9Ibh1CUCmtjvH0h44YobOvBVDMFIJX8BuZIiPfzkRA4c6EUmqnDJTHjGHJFBJQzIaYnBkTeExznEsvry0LdOsaoJCfZZX1A5EbBCXQrWXVLmv9zjx67_gBIhoy0z3",
    hoverColor: "group-hover:bg-slate-100 dark:group-hover:bg-slate-800",
  },
  {
    name: "Sony XM5",
    category: "Headphones",
    price: "$348",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Y3C3R5LlhAEgpAGyf_ADXP9AHRAReS43bfk9-Izh06lXT8_G8o7mxkn5EZU6XTtb-uFvUon1iUnsvG5BndUSIRBMZeVvLoLHt-49uhYNa7rY-pjYynBFG-dSkzWWwp0DZpLNtXwBDRnVnUQeOdDOV33cfS6TB3PtatFaM50SZ3aQJ1urcY4HyMt5nZashEGphrgXncFMYjbYD3Eec_GV652MneOmQny72F-2E3YQsrYsI0RrEID2pYteRxz0T7YxjXbLLivigZeL",
    hoverColor: "group-hover:bg-slate-100 dark:group-hover:bg-slate-800",
  },
  {
    name: "MacBook Air",
    category: "Laptop",
    price: "$1,199",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1mJmfXfriKdDg6U8zONOvmraAo5CovV0TEgO3gzKO0BcvwFhxu_b-Cc0abqHloKLdPnXMq6z7i3r7R5MobYqsqk7_y7Z5OtDKlx_AQwQ799u-LVN3IXbyy4tNOOeVIjT_XWNqmHiq5s5U4KL4sxkSVTjQH0IbdNCuuAFriHbDqkap5Lnb2TFtr2W-QaNV7j2P2fDNClCRS8Dqx1Y0c2ojK4xobFuUVlXyvOchWH73A0vEuWPQDg1-QYDW5IosA4txOlqEP2xiKzIs",
    hoverColor: "group-hover:bg-slate-100 dark:group-hover:bg-slate-700",
  },
];

export function RecommendedProducts() {
  return (
    <section>
      <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4 px-1">
        Recommended for you
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <Card
            key={index}
            className="bg-white dark:bg-[#1C1D1B] p-4 rounded-2xl border border-white dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all flex items-center gap-4 cursor-pointer group"
          >
            <div className={cn(
              "w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center transition-colors",
              product.hoverColor
            )}>
              <Image
                src={product.image}
                alt={product.name}
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                {product.name}
              </h4>
              <p className="text-[11px] text-slate-500">{product.category}</p>
            </div>
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              {product.price}
            </span>
          </Card>
        ))}
      </div>
    </section>
  );
}


