import { Heart, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t bg-background">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-display text-lg font-semibold">我的日記</span>
          </div>
          
          <p className="text-muted-foreground text-sm max-w-md">
            謝謝你來看我的網站！
            <br />
            希望我的分享能為你帶來一些溫暖和快樂 ✨
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-primary fill-primary animate-pulse" />
            <span>by 小明</span>
          </div>

          <p className="text-xs text-muted-foreground">
            © 2024 我的日記. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
