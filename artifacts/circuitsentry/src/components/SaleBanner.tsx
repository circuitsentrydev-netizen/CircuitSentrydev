import { useEffect, useState } from "react";
import { getSaleStatus } from "@/hooks/use-sale";
import { Tag, X, Clock } from "lucide-react";
import { Link } from "wouter";

export function SaleBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const sale = getSaleStatus();

  useEffect(() => {
    if (!sale.isActive || !sale.weekEnd) return;

    function update() {
      const now = new Date();
      const diff = sale.weekEnd!.getTime() - now.getTime();
      if (diff <= 0) { setTimeLeft("Ending soon"); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      setTimeLeft(d > 0 ? `${d}d ${h}h ${m}m left` : `${h}h ${m}m left`);
    }
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [sale.isActive, sale.weekEnd]);

  if (!sale.isActive || dismissed) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[60] bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#1d4ed8] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 justify-center flex-wrap text-sm font-medium">
          <span className="flex items-center gap-1.5 font-bold text-yellow-300 text-base">
            <Tag className="w-4 h-4" />
            🎉 WEBSITE SALE — {sale.discountPercent}% OFF
          </span>
          <span className="text-white/90">
            All website packages discounted this week only!
          </span>
          {timeLeft && (
            <span className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full font-semibold">
              <Clock className="w-3 h-3" />
              {timeLeft}
            </span>
          )}
          <Link
            href="/quote"
            className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full hover:bg-yellow-300 transition-colors whitespace-nowrap"
          >
            Get Discounted Quote →
          </Link>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 text-white/70 hover:text-white transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
