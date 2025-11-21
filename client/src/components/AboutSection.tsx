import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Music, Book, Coffee, Camera, Palette, Code } from "lucide-react";
import heroImage from "@assets/generated_images/Cute_student_character_avatar_49e6b521.png";

const interests = [
  { icon: Music, label: "音樂", color: "text-pink-500" },
  { icon: Book, label: "閱讀", color: "text-purple-500" },
  { icon: Coffee, label: "咖啡", color: "text-amber-500" },
  { icon: Camera, label: "攝影", color: "text-blue-500" },
  { icon: Palette, label: "畫畫", color: "text-rose-500" },
  { icon: Code, label: "程式", color: "text-green-500" },
];

interface AboutSectionProps {
  name?: string;
  bio?: string;
}

export default function AboutSection({ 
  name = "小明",
  bio = "嗨！我是一名充滿好奇心的學生，喜歡探索新事物、記錄生活點滴。\n在這個快節奏的世界裡，我希望能透過文字和照片，留住那些珍貴的瞬間。\n無論是學習的成長、生活的感悟，還是簡單的日常小事，都是我生命中重要的一部分。\n\n希望我的分享能為你帶來一些共鳴或啟發 💫"
}: AboutSectionProps) {
  return (
    <section id="about-section" className="py-16 sm:py-24 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            關於我
          </h2>
          <p className="text-muted-foreground text-lg">讓我來介紹一下自己吧～</p>
        </div>

        <Card className="p-8 sm:p-12 shadow-xl">
          <div className="flex flex-col items-center text-center space-y-6">
            <Avatar className="w-32 h-32 border-4 border-primary/20">
              <AvatarImage src={heroImage} alt={name} />
              <AvatarFallback className="text-2xl font-display">{name[0]}</AvatarFallback>
            </Avatar>

            <div>
              <h3 className="font-display text-3xl font-bold mb-2" data-testid="text-name">{name}</h3>
              <Badge variant="secondary" className="text-sm">學生 · 生活紀錄者</Badge>
            </div>

            <div className="max-w-2xl">
              <p className="text-base sm:text-lg leading-relaxed text-card-foreground whitespace-pre-line" data-testid="text-bio">
                {bio}
              </p>
            </div>

            <div className="pt-6 w-full">
              <h4 className="font-display text-xl font-semibold mb-4 text-foreground">我的興趣愛好</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {interests.map((interest) => (
                  <div
                    key={interest.label}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-accent/30 hover-elevate active-elevate-2 transition-all cursor-pointer"
                    onClick={() => console.log(`${interest.label} clicked`)}
                    data-testid={`card-interest-${interest.label}`}
                  >
                    <interest.icon className={`h-8 w-8 ${interest.color}`} />
                    <span className="text-sm font-medium">{interest.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
