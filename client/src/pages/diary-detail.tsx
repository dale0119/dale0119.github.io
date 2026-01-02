import { useRoute } from "wouter";
import Header from "@/components/Header";
import DiaryDetail from "@/components/DiaryDetail";
import Footer from "@/components/Footer";
import { DiaryEntry } from "@/components/DiaryCard";
import { diaries } from "@/data/diaries";

export default function DiaryDetailPage() {
  const [, params] = useRoute("/diary/:slug");
  const diary = diaries.find((d) => d.slug === params?.slug);

  if (!diary) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold mb-2">找不到日記</h2>
            <p className="text-muted-foreground">這篇日記可能不存在</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // 將 diary 轉換為 DiaryEntry 格式
  const entry: DiaryEntry = {
    id: diary.id,
    slug: diary.slug,
    title: diary.title,
    date: diary.date,
    content: diary.content,
    excerpt: diary.excerpt,
    mood: diary.mood,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background via-accent/5 to-background">
        <DiaryDetail 
          entry={entry}
        />
      </main>
      <Footer />
    </div>
  );
}
