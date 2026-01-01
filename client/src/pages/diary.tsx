import Header from "@/components/Header";
import DiaryList from "@/components/DiaryList";
import Footer from "@/components/Footer";
import { diaries } from "@/data/diaries";
import { DiaryEntry } from "@/components/DiaryCard";

export default function DiaryPage() {
  // 將 diaries 轉換為 DiaryEntry 格式以保持兼容性
  const entries: DiaryEntry[] = diaries.map(diary => ({
    id: diary.id,
    slug: diary.slug,
    title: diary.title,
    date: diary.date,
    content: diary.content,
    excerpt: diary.excerpt,
    mood: diary.mood,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 sm:py-12 bg-gradient-to-b from-background via-accent/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <DiaryList entries={entries} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
