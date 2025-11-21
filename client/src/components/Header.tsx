import { Link, useLocation } from "wouter";
import { Heart, BookOpen, User, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 transition-all cursor-pointer">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="font-display text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                我的日記
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-2">
            <Link href="/" data-testid="link-nav-home">
              <Button 
                variant={location === "/" ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <User className="h-4 w-4" />
                關於我
              </Button>
            </Link>
            <Link href="/diary" data-testid="link-nav-diary">
              <Button 
                variant={location === "/diary" ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <BookOpen className="h-4 w-4" />
                我的日記
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
