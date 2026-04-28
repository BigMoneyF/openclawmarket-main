import { useParams, Link } from "react-router-dom";
import { Star, Download, ShieldCheck, BadgeCheck, Cpu, Package, Calendar, ArrowLeft, ShoppingCart, Heart, Share2, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/marketplace/Header";
import { Footer } from "@/components/marketplace/Footer";
import { Button } from "@/components/ui/button";
import { lobsters, categories } from "@/data/lobsters";

const LobsterDetail = () => {
  const { id } = useParams();
  const lobster = lobsters.find((l) => l.id === id);

  if (!lobster) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="container py-24 text-center flex-1">
          <div className="text-6xl mb-4">🦐</div>
          <h1 className="text-2xl font-bold mb-2">找不到這隻龍蝦</h1>
          <Button variant="lobster" asChild className="mt-4"><Link to="/">回市集</Link></Button>
        </div>
        <Footer />
      </div>
    );
  }

  const cat = categories.find((c) => c.name === lobster.category);
  const reviews = [
    { user: "Mia 小編", avatar: "👩", rating: 5, date: "3 天前", text: "用了一週,IG 觸及率漲了 40%!模板超實用,完全省下我每天想文案的時間。" },
    { user: "電商阿凱", avatar: "🧑", rating: 5, date: "1 週前", text: "部署超簡單,bash 腳本一跑就好。賣家還主動回信教我怎麼接 API,讚!" },
    { user: "Lulu 設計師", avatar: "👩‍🎨", rating: 4, date: "2 週前", text: "整體很好,期待之後能加入更多本地化模板。" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="container py-6">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-smooth">
          <ArrowLeft className="h-4 w-4" /> 回市集
        </Link>
      </div>

      <section className="container grid lg:grid-cols-3 gap-8 pb-12">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl aspect-[16/9] bg-gradient-hero flex items-center justify-center shadow-card relative overflow-hidden">
            <span className="text-[10rem]">{lobster.emoji}</span>
            <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur text-sm font-semibold inline-flex items-center gap-1.5">
              {cat?.emoji} {lobster.category}
            </span>
          </div>

          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <h1 className="text-3xl md:text-4xl font-black">{lobster.name}</h1>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon"><Heart className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Share2 className="h-5 w-5" /></Button>
              </div>
            </div>
            <p className="text-lg text-muted-foreground">{lobster.tagline}</p>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
              <span className="inline-flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-bold">{lobster.rating}</span>
                <span className="text-muted-foreground">({lobster.reviewCount} 評價)</span>
              </span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Download className="h-4 w-4" /> {lobster.installs.toLocaleString()} 次安裝
              </span>
              <span className="inline-flex items-center gap-1 text-success font-medium">
                <ShieldCheck className="h-4 w-4" /> VirusTotal 通過
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-card">
            <h2 className="font-bold text-lg mb-3">這隻龍蝦會做什麼?</h2>
            <p className="text-muted-foreground leading-relaxed">{lobster.description}</p>

            <h3 className="font-bold mt-6 mb-3">使用案例</h3>
            <ul className="space-y-2">
              {["每天自動產出 5 篇貼文素材", "節省 80% 內容企劃時間", "支援多帳號管理與排程"].map((u, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <span>{u}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech specs */}
          <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-card">
            <h2 className="font-bold text-lg mb-4">規格與相容性</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <div className="text-xs text-muted-foreground">相容版本</div>
                  <div className="font-semibold text-sm">{lobster.compatibleVersion}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Cpu className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <div className="text-xs text-muted-foreground">建議 LLM</div>
                  <div className="font-semibold text-sm">{lobster.llm.join(" / ")}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:col-span-2">
                <Calendar className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <div className="text-xs text-muted-foreground">內含 Skills</div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {lobster.skills.map((s) => (
                      <code key={s} className="px-2 py-0.5 rounded bg-muted text-xs font-mono">{s}</code>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-card">
            <h2 className="font-bold text-lg mb-4">買家評價 ({lobster.reviewCount})</h2>
            <div className="space-y-5">
              {reviews.map((r, i) => (
                <div key={i} className="flex gap-3 pb-5 last:pb-0 last:border-0 border-b border-border/60">
                  <div className="text-3xl shrink-0">{r.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{r.user}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">{r.date}</span>
                    </div>
                    <div className="flex gap-0.5 mb-2">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className={`h-3.5 w-3.5 ${j < r.rating ? "fill-primary text-primary" : "text-muted"}`} />
                      ))}
                    </div>
                    <p className="text-sm text-foreground/90">{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky purchase */}
        <aside className="lg:sticky lg:top-24 h-fit space-y-4">
          <div className="rounded-2xl bg-gradient-card border-2 border-primary/20 p-6 shadow-pop">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-4xl font-black text-primary">NT${lobster.price}</span>
              <span className="text-sm text-muted-foreground">/ 永久授權</span>
            </div>
            <p className="text-xs text-muted-foreground mb-5">一次購買,終身可下載更新</p>

            <Button variant="hero" size="xl" className="w-full mb-2">
              <ShoppingCart className="h-5 w-5" /> 立即購買
            </Button>
            <Button variant="outline" size="lg" className="w-full">加入購物車</Button>

            <div className="mt-5 pt-5 border-t border-border/60 space-y-2.5 text-sm">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> 一鍵部署腳本</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> 7 天退款保證</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> VirusTotal 掃描通過</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> 賣家技術支援</div>
            </div>
          </div>

          {/* Seller */}
          <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-card">
            <div className="text-xs text-muted-foreground mb-3">賣家資訊</div>
            <div className="flex items-center gap-3">
              <div className="text-3xl">{lobster.seller.avatar}</div>
              <div className="flex-1">
                <div className="font-semibold text-sm flex items-center gap-1">
                  {lobster.seller.name}
                  {lobster.seller.verified && <BadgeCheck className="h-4 w-4 text-accent" />}
                </div>
                <div className="text-xs text-muted-foreground">已上架 12 隻龍蝦</div>
              </div>
            </div>
            <Button variant="soft" size="sm" className="w-full mt-4">查看賣家其他龍蝦</Button>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  );
};

export default LobsterDetail;