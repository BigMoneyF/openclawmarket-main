import { Link } from "react-router-dom";
import { Star, Download, ShieldCheck, BadgeCheck } from "lucide-react";
import { Lobster, categories } from "@/data/lobsters";

export const LobsterCard = ({ lobster }: { lobster: Lobster }) => {
  const cat = categories.find((c) => c.name === lobster.category);
  return (
    <Link
      to={`/lobster/${lobster.id}`}
      className="group relative flex flex-col rounded-2xl bg-gradient-card border border-border/60 shadow-card hover:shadow-pop hover:-translate-y-1 transition-bounce overflow-hidden"
    >
      <div className="relative aspect-[5/3] bg-gradient-hero flex items-center justify-center overflow-hidden">
        <span className="text-7xl group-hover:scale-110 group-hover:rotate-6 transition-bounce">{lobster.emoji}</span>
        {lobster.featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold tracking-wider shadow-soft">
            🔥 精選
          </span>
        )}
        {lobster.virusScan === "passed" && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-background/90 backdrop-blur text-[10px] font-semibold text-success">
            <ShieldCheck className="h-3 w-3" /> 已掃描
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col p-4 gap-2">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${cat?.color}`}>
            {cat?.emoji} {lobster.category}
          </span>
        </div>
        <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-smooth">
          {lobster.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{lobster.tagline}</p>

        <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="font-semibold text-foreground">{lobster.rating}</span>
            <span>({lobster.reviewCount})</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Download className="h-3.5 w-3.5" /> {lobster.installs.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border/60 mt-1">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-base">{lobster.seller.avatar}</span>
            <span className="text-muted-foreground truncate max-w-[100px]">{lobster.seller.name}</span>
            {lobster.seller.verified && <BadgeCheck className="h-3.5 w-3.5 text-accent shrink-0" />}
          </div>
          <div className="text-right">
            <div className="text-lg font-black text-primary leading-none">NT${lobster.price}</div>
          </div>
        </div>
      </div>
    </Link>
  );
};