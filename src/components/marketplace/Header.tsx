import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingBag, Upload, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import lobsterMascot from "@/assets/lobster-mascot.png";

export const Header = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/85 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={lobsterMascot} alt="龍蝦市集 Logo" className="h-10 w-10 group-hover:animate-wiggle" width={40} height={40} />
          <div className="flex flex-col leading-none">
            <span className="font-black text-lg text-primary">龍蝦市集</span>
            <span className="text-[10px] text-muted-foreground tracking-wider">OPEN CLAW MARKET</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link to="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${isActive("/") ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>逛市集</Link>
          <Link to="/sell" className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${isActive("/sell") ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>上架龍蝦</Link>
          <Link to="/dashboard" className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${isActive("/dashboard") ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>賣家後台</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex"><Search className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">2</span>
          </Button>
          <Button variant="lobster" size="sm" asChild>
            <Link to="/sell"><Upload className="h-4 w-4" /> 上架</Link>
          </Button>
          <Button variant="ghost" size="icon"><User className="h-5 w-5" /></Button>
        </div>
      </div>
    </header>
  );
};