import { useState } from "react";
import { Upload, FileCheck, DollarSign, Sparkles, ArrowRight } from "lucide-react";
import { Header } from "@/components/marketplace/Header";
import { Footer } from "@/components/marketplace/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { categories } from "@/data/lobsters";
import { toast } from "sonner";

const Sell = () => {
  const [category, setCategory] = useState<string>("內容創作");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("龍蝦已送出審核 🦞", { description: "我們會在 24 小時內完成 VirusTotal 掃描與人工審核。" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="bg-gradient-hero py-12">
        <div className="container max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur text-sm font-medium text-primary-deep mb-4">
            <Sparkles className="h-4 w-4" /> 賣家收益:平台僅抽 15%
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-3">把你的龍蝦上架</h1>
          <p className="text-muted-foreground">填寫以下資訊,讓買家認識你訓練的 AI Agent</p>
        </div>
      </section>

      <section className="container max-w-3xl py-12 -mt-6">
        <form onSubmit={submit} className="rounded-3xl bg-card border border-border/60 p-6 md:p-8 shadow-pop space-y-6">
          <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end">
            <div>
              <Label htmlFor="name">龍蝦名稱 *</Label>
              <Input id="name" placeholder="例:IG 貼文大師龍蝦" required className="mt-1.5 h-11" />
            </div>
            <div>
              <Label htmlFor="emoji">代表 Emoji</Label>
              <Input id="emoji" placeholder="🦞" maxLength={2} className="mt-1.5 h-11 w-20 text-center text-2xl" />
            </div>
          </div>

          <div>
            <Label htmlFor="tagline">一句話介紹 *</Label>
            <Input id="tagline" placeholder="自動生成爆款 IG 貼文 + Hashtag 排程" required className="mt-1.5 h-11" />
          </div>

          <div>
            <Label>類別 *</Label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1.5">
              {categories.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setCategory(c.name)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium border-2 transition-bounce ${category === c.name ? "border-primary bg-primary/10 text-primary" : "border-border/60 hover:border-primary/40"}`}
                >
                  {c.emoji} {c.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="desc">詳細描述 *</Label>
            <Textarea id="desc" rows={5} placeholder="描述龍蝦的能力、適用情境、預期效果..." required className="mt-1.5" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">售價 (NT$) *</Label>
              <div className="relative mt-1.5">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="price" type="number" placeholder="890" required className="pl-9 h-11" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">扣 15% 後實收:約 NT$757</p>
            </div>
            <div>
              <Label htmlFor="version">相容 OpenClaw 版本</Label>
              <Input id="version" placeholder="0.8+" className="mt-1.5 h-11" />
            </div>
          </div>

          <div>
            <Label>龍蝦包檔案 *</Label>
            <label className="mt-1.5 block border-2 border-dashed border-border rounded-2xl p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-smooth">
              <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
              <div className="font-semibold mb-1">拖曳或點擊上傳 .zip 包</div>
              <p className="text-xs text-muted-foreground">需包含 SOUL.md / AGENTS.md / SKILL.md + 範例資料</p>
              <input type="file" accept=".zip" className="hidden" />
            </label>
          </div>

          <div>
            <Label htmlFor="demo">Demo 連結 (選填)</Label>
            <Input id="demo" placeholder="https://youtube.com/..." className="mt-1.5 h-11" />
          </div>

          <div className="flex items-start gap-2 p-4 rounded-xl bg-secondary/50 border border-secondary text-sm">
            <FileCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold mb-0.5">上架前確認</div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                我聲明擁有此龍蝦的智慧財產權,且包內未含惡意程式碼。送出後會經過 VirusTotal 掃描與人工審核。
              </p>
            </div>
          </div>

          <Button type="submit" variant="hero" size="xl" className="w-full">
            送出審核 <ArrowRight className="h-5 w-5" />
          </Button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Sell;