import { Link } from "@tanstack/react-router";
import { Egg, LayoutGrid, UserRound, Gift, Heart, MessageCircle } from "lucide-react";
import { collections } from "@/data/products";

const icons = [Egg, LayoutGrid, UserRound, Gift, Heart, MessageCircle];

export function CollectionNav({ onNavigate }: { onNavigate?: () => void }) {
  return <nav aria-label="Linhas de produtos" className="border-t border-border bg-background">
    <div className="container-site grid grid-cols-3 gap-1 py-2 md:grid-cols-6">
      {collections.map((item, i) => {
        const Icon = icons[i] ?? LayoutGrid;
        return <Link key={item.slug} to={item.path} onClick={onNavigate} className="flex min-h-11 items-center justify-center gap-2 rounded-md px-1 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary md:text-sm" activeProps={{ className: "bg-secondary text-primary" }}>
          <Icon className="h-4 w-4 shrink-0" /><span>{item.name}</span>
        </Link>;
      })}
    </div>
  </nav>;
}