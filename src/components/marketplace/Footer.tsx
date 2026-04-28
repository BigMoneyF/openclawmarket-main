import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="mt-24 border-t border-border/60 bg-gradient-warm">
    <div className="container py-12 grid gap-8 md:grid-cols-4">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🦞</span>
          <span className="font-black text-lg text-primary">龍蝦市集</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          台灣 OpenClaw AI Agent 第一交易市集。買賣訓練好的龍蝦,讓自動化更簡單。
        </p>
      </div>
      <div>
        <h4 className="font-bold text-sm mb-3">市集</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link to="/" className="hover:text-primary transition-smooth">逛龍蝦</Link></li>
          <li><Link to="/sell" className="hover:text-primary transition-smooth">上架龍蝦</Link></li>
          <li><Link to="/dashboard" className="hover:text-primary transition-smooth">賣家後台</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-sm mb-3">資源</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a className="hover:text-primary transition-smooth">部署教學</a></li>
          <li><a className="hover:text-primary transition-smooth">打包規範</a></li>
          <li><a className="hover:text-primary transition-smooth">社群討論</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-sm mb-3">關於</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a className="hover:text-primary transition-smooth">服務條款</a></li>
          <li><a className="hover:text-primary transition-smooth">隱私政策</a></li>
          <li><a className="hover:text-primary transition-smooth">退款政策</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
      © 2026 龍蝦市集 Open Claw Marketplace · Made with 🦞 in Taiwan
    </div>
  </footer>
);