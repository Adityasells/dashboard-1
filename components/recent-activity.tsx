"use client";

import { MessageSquare, ShoppingCart, Share2, X, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const activities = [
  {
    user: "Sarah Chen",
    time: "15m ago",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATt0Ya9ryb6lhX9p7R1yFuVim-W1Q-AB_z2sBlyWiVeQNhGrg7rX8HmbgbrXki_LjhlrK9bOnFR8oEVKA2pzhXCPuknITK171NnwLXf2KsHxMTbZvEpvHq_J-iO5htfwpOFPHYBDBR6OMYa_XWDBRakPp7iWNQoKvo-dyRI6tbhqu1rdhMquEjZ0yAmrj7OLIfAbQ0B6K_sjR5-CZFL5Kl2f96Ri3y6NH-Um-V4s66j6hJYWfsqYoDn5y17CVdanXQ0qFOV7UL_HTD",
    type: "comment",
    icon: MessageSquare,
    content: 'Commented on "Q4 Sales Report": "Excellent analysis! The trends look promising."',
    color: "bg-black dark:bg-white",
  },
  {
    user: "Michael Torres",
    time: "2h ago",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATIx53d1ksynoyaE43ZMs_PInC7cydu3C60cEDrzA1ErYjTRfXTMHIqvCwDT_nnOOM9ToQGZ_cb9c1KKfkIctYS1FCUwZxIwlUBFLqBSs_8Tc5E0ufqML9suVA2En1ovebe82BOP4PandeHwPxosDgO6b8NMkBhb4kAFTfC9U1pWz7WN7aNLlRKHgqNQuMZfpArOvH-4eIwJdA2jLoqI8eiVCpNRu_NsFH3agwVapVSQaCQfhPEcNaKdZvi_fALgQOnNUU8BgzGVKF",
    type: "purchase",
    icon: ShoppingCart,
    content: 'Completed order "Enterprise Plan"',
    color: "bg-slate-600 dark:bg-slate-400",
  },
  {
    user: "Emma Wilson",
    time: "4h ago",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkK6wEThM5L9o1GIuSHOGm26yJaY-iNr646TxaoFxwlJgCArrSY32Z1TQ1BV2I0IjtoijXLHW0hYBfIuCZ_tUNAAjag6zuT_1Bs-hoLwwbJ96m04jss6JFJpdV-k6ka7-URmwdYX61_fI05NLW7dP5Md7bCU3j8LeLMN3A9AHBOK6vQpFyDOypNMViMdiC-g39Ky4YhIISWGC6RE_83k-pL0sclnjWznQoSbFwxzU-tPRmFETHpnhGDkhwcKygPCn_5soNsWuNcAD_",
    type: "invite",
    icon: Share2,
    content: 'Shared access to "Customer Analytics Dashboard"',
    color: "bg-slate-700 dark:bg-slate-300",
    showActions: true,
  },
];

export function RecentActivity() {
  return (
    <Card className="bg-white dark:bg-[#1C1D1B] p-6 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-white dark:border-slate-800 h-fit">
      <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6">
        Recent Activity
      </h2>
      <div className="space-y-8">
        {activities.map((activity, index) => (
          <div key={index} className="relative pl-6 border-l border-slate-100 dark:border-slate-800">
            <div className={cn(
              "absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-white dark:ring-[#1C1D1B]",
              activity.color
            )}></div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={activity.image} alt={activity.user} />
                </Avatar>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {activity.user}
                </span>
                <span className="text-[10px] text-slate-400">{activity.time}</span>
              </div>
              <div className="flex items-start gap-2">
                {activity.icon && (
                  <activity.icon className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                )}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activity.type === "comment" ? (
                    <>
                      Commented on{" "}
                      <span className="font-semibold text-black dark:text-white">Q4 Sales Report</span>:<br />
                      <span className="italic text-slate-400">
                        &ldquo;Excellent analysis! The trends look promising.&rdquo;
                      </span>
                    </>
                  ) : activity.type === "purchase" ? (
                    <>
                      Completed order{" "}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Enterprise Plan
                      </span>
                    </>
                  ) : (
                    <>
                      Shared access to{" "}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Customer Analytics Dashboard
                      </span>
                    </>
                  )}
                </p>
              </div>
              {activity.showActions && (
                <div className="flex gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="px-3 py-1.5 rounded-lg border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors h-auto"
                  >
                    <X className="w-3 h-3 mr-1" />
                    Decline
                  </Button>
                  <Button
                    size="sm"
                    className="px-3 py-1.5 rounded-lg bg-black dark:bg-white text-[10px] font-bold text-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-sm shadow-black/30 dark:shadow-white/30 h-auto"
                  >
                    <Check className="w-3 h-3 mr-1" />
                    Accept
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}


