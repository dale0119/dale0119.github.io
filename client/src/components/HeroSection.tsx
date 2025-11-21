import { Button } from "@/components/ui/button";
import { Heart, Star, Cloud, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Cute_student_character_avatar_49e6b521.png";

export default function HeroSection() {
  const handleExploreClick = () => {
    console.log('Explore diary clicked');
    const diarySection = document.getElementById('about-section');
    diarySection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-gradient-to-br from-background via-accent/10 to-background">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>
          <Star className="h-8 w-8 text-primary" />
        </div>
        <div className="absolute top-40 right-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
          <Heart className="h-6 w-6 text-primary" />
        </div>
        <div className="absolute bottom-40 left-1/4 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3.5s' }}>
          <Cloud className="h-10 w-10 text-accent" />
        </div>
        <div className="absolute top-1/3 right-1/3 animate-bounce" style={{ animationDelay: '2s', animationDuration: '4s' }}>
          <Sparkles className="h-7 w-7 text-primary" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="font-handwritten text-2xl text-primary">嗨！你好呀～</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              歡迎來到
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                我的小天地
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
              這裡是我記錄生活點滴的地方，分享我的日常、想法和成長故事。希望你也能在這裡找到一些有趣或溫暖的東西 ✨
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                size="lg" 
                className="gap-2 text-base px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                onClick={handleExploreClick}
                data-testid="button-explore"
              >
                <Sparkles className="h-5 w-5" />
                探索我的日記
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="gap-2 text-base px-8 py-6 rounded-full"
                onClick={() => console.log('About me clicked')}
                data-testid="button-about"
              >
                <Heart className="h-5 w-5" />
                認識我
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-2xl"></div>
              <img 
                src={heroImage} 
                alt="可愛的學生角色"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-contain rounded-full"
                data-testid="img-hero"
              />
              <div className="absolute -top-4 -right-4 animate-bounce" style={{ animationDuration: '2s' }}>
                <div className="bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
                  <Heart className="h-6 w-6" fill="currentColor" />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 animate-bounce" style={{ animationDelay: '1s', animationDuration: '2.5s' }}>
                <div className="bg-accent text-accent-foreground rounded-full p-3 shadow-lg">
                  <Star className="h-6 w-6" fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
