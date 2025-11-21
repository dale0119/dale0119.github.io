import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection 
          name="小明"
          bio="嗨！我是一名充滿好奇心的學生，喜歡探索新事物、記錄生活點滴。&#10;在這個快節奏的世界裡，我希望能透過文字和照片，留住那些珍貴的瞬間。&#10;無論是學習的成長、生活的感悟，還是簡單的日常小事，都是我生命中重要的一部分。&#10;&#10;希望我的分享能為你帶來一些共鳴或啟發 💫"
        />
      </main>
      <Footer />
    </div>
  );
}
