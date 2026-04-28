import { useState, useMemo } from "react";
import { Search, Sparkles, ArrowRight, ShieldCheck, Zap, TrendingUp } from "lucide-react";
import { Header } from "@/components/marketplace/Header";
import { Footer } from "@/components/marketplace/Footer";
import { LobsterCard } from "@/components/marketplace/LobsterCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { lobsters, categories, Category } from "@/data/lobsters";
import heroImg from "@/assets/hero-lobsters.jpg";

const Marketplace = () => {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<Category | "全部">("全部");

  const filtered = useMemo(() => {
    return lobsters.filter((l) => {
      const matchCat = activeCat === "全部" || l.category === activeCat;
      const matchQuery = !query || l.name.includes(query) || l.tagline.includes(query) || l.description.includes(query);
      return matchCat && matchQuery;
    });
  }, [query, activeCat]);

  const featured = lobsters.filter((l) => l.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur border border-primary/20 text-sm font-medium text-primary-deep">
              <Sparkles className="h-4 w-4" /> 全台首個 OpenClaw 交易市集
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              訓練好的<span className="text-primary">龍蝦</span>,
              <br />一鍵買回家 🦞
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              不用自己養龍蝦!直接買專家訓練好的 AI Agent 包,
              下載即用,立刻幫你自動化工作。
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋:IG 貼文、Excel、市場調查..."
                  className="pl-12 h-14 rounded-xl bg-background border-2 border-border/60 text-base shadow-soft focus-visible:ring-primary"
                />
              </div>
              <Button variant="hero" size="xl">
                找龍蝦 <ArrowRight className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-success" /> VirusTotal 掃描</span>
              <span className="inline-flex items-center gap-1.5"><Zap className="h-4 w-4 text-primary" /> 一鍵部署</span>
              <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-accent" /> 7 天退款</span>
            </div>
          </div>

          <div className="relative animate-float hidden md:block">
            <img src={heroImg} alt="多隻可愛龍蝦正在工作的插畫" width={1536} height={1024} className="w-full h-auto rounded-3xl shadow-pop" />
          </div>
        </div>

        {/* decorative bubbles */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" aria-hidden />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" aria-hidden />
      </section>

      {/* Categories */}
      <section className="container py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black">挑你的龍蝦類型</h2>
            <p className="text-muted-foreground text-sm mt-1">每隻龍蝦都受過嚴格訓練</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCat("全部")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-bounce ${activeCat === "全部" ? "bg-primary text-primary-foreground shadow-soft" : "bg-muted hover:bg-secondary"}`}
          >
            🦞 全部
          </button>
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => setActiveCat(c.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-bounce ${activeCat === c.name ? "bg-primary text-primary-foreground shadow-soft" : "bg-muted hover:bg-secondary"}`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </section>

      {/* Featured */}
      {activeCat === "全部" && !query && (
        <section className="container pb-12">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-2xl md:text-3xl font-black">🔥 本週精選</h2>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold">熱門</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((l) => <LobsterCard key={l.id} lobster={l} />)}
          </div>
        </section>
      )}

      {/* All / Filtered */}
      <section className="container pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-black">
            {query ? `搜尋「${query}」` : activeCat === "全部" ? "全部龍蝦" : activeCat}
          </h2>
          <span className="text-sm text-muted-foreground">{filtered.length} 隻龍蝦</span>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-muted/50">
            <div className="text-6xl mb-4">🦐</div>
            <p className="text-muted-foreground">找不到符合的龍蝦,換個關鍵字試試</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((l) => <LobsterCard key={l.id} lobster={l} />)}
          </div>
        )}
      </section>

      {/* CTA Sell */}
      <section className="container pb-16">
        <div className="rounded-3xl bg-gradient-primary p-10 md:p-14 text-center shadow-lobster relative overflow-hidden">
          <div className="text-6xl mb-4 inline-block animate-wiggle">🦞💰</div>
          <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-3">
            你的龍蝦也能賺錢
          </h2>
          <p className="text-primary-foreground/90 mb-6 max-w-lg mx-auto">
            把你訓練好的 AI Agent 上架,平台僅收 15% 手續費,讓專業變現金流
          </p>
          <Button variant="soft" size="xl" asChild>
            <a href="/sell">立即上架 <ArrowRight className="h-5 w-5" /></a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Marketplace;