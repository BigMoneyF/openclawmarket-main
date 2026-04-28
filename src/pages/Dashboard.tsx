import { TrendingUp, DollarSign, Download, Star, Eye, MoreHorizontal } from "lucide-react";
import { Header } from "@/components/marketplace/Header";
import { Footer } from "@/components/marketplace/Footer";
import { Button } from "@/components/ui/button";
import { lobsters } from "@/data/lobsters";

const myLobsters = lobsters.slice(0, 3);

const stats = [
  { label: "本月收入", value: "NT$ 42,180", change: "+23%", icon: DollarSign, color: "text-success" },
  { label: "總銷售數", value: "187", change: "+12 本週", icon: Download, color: "text-primary" },
  { label: "平均評分", value: "4.8", change: "+0.2", icon: Star, color: "text-primary-glow" },
  { label: "頁面瀏覽", value: "3,420", change: "+18%", icon: Eye, color: "text-accent" },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="container py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm text-muted-foreground">嘉，午安 👋</p>
            <h1 className="text-3xl md:text-4xl font-black">賣家後台</h1>
          </div>
          <Button variant="hero" size="lg">+ 新增龍蝦</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-gradient-card border border-border/60 p-5 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <s.icon className={`h-5 w-5 ${s.color}`} />
                <span className="text-xs font-semibold text-success inline-flex items-center gap-0.5">
                  <TrendingUp className="h-3 w-3" /> {s.change}
                </span>
              </div>
              <div className="text-2xl font-black mb-0.5">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* My lobsters */}
        <div className="rounded-2xl bg-card border border-border/60 shadow-card overflow-hidden">
          <div className="p-5 border-b border-border/60 flex items-center justify-between">
            <h2 className="font-bold text-lg">我上架的龍蝦</h2>
            <Button variant="ghost" size="sm">查看全部</Button>
          </div>
          <div className="divide-y divide-border/60">
            {myLobsters.map((l) => (
              <div key={l.id} className="p-5 flex items-center gap-4 hover:bg-muted/40 transition-smooth">
                <div className="text-4xl">{l.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{l.name}</div>
                  <div className="text-xs text-muted-foreground">{l.category} · 上架 12 天</div>
                </div>
                <div className="hidden sm:block text-right">
                  <div className="text-xs text-muted-foreground">售價</div>
                  <div className="font-bold">NT${l.price}</div>
                </div>
                <div className="hidden md:block text-right">
                  <div className="text-xs text-muted-foreground">銷售</div>
                  <div className="font-bold">{l.installs}</div>
                </div>
                <div className="hidden md:block text-right">
                  <div className="text-xs text-muted-foreground">評分</div>
                  <div className="font-bold inline-flex items-center gap-0.5">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" /> {l.rating}
                  </div>
                </div>
                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent orders */}
        <div className="mt-8 rounded-2xl bg-card border border-border/60 shadow-card overflow-hidden">
          <div className="p-5 border-b border-border/60">
            <h2 className="font-bold text-lg">最近訂單</h2>
          </div>
          <div className="divide-y divide-border/60">
            {[
              { buyer: "Mia 小編", lobster: "IG 貼文大師龍蝦", amount: 890, date: "2 小時前" },
              { buyer: "電商阿凱", lobster: "Excel 巫師龍蝦", amount: 590, date: "5 小時前" },
              { buyer: "Lulu 設計師", lobster: "市場調查專家龍蝦", amount: 1490, date: "昨天" },
              { buyer: "創業小白", lobster: "IG 貼文大師龍蝦", amount: 890, date: "2 天前" },
            ].map((o, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/40 transition-smooth">
                <div>
                  <div className="font-medium text-sm">{o.buyer}</div>
                  <div className="text-xs text-muted-foreground">{o.lobster}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary">+NT${Math.round(o.amount * 0.85)}</div>
                  <div className="text-xs text-muted-foreground">{o.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;