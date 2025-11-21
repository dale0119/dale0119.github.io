import { useState } from "react";
import Header from "@/components/Header";
import DiaryList from "@/components/DiaryList";
import Footer from "@/components/Footer";
import { DiaryEntry } from "@/components/DiaryCard";

export default function DiaryPage() {
  const [mockEntries] = useState<DiaryEntry[]>([
    {
      id: '1',
      title: '今天的校園生活',
      date: '2024-11-07',
      content: '今天在學校發生了很多有趣的事情。早上的時候和朋友一起去圖書館讀書，中午吃了超好吃的便當。下午的課程學到了很多新知識，讓我覺得很充實。晚上回家後和家人聊天，分享了一天的點滴。',
      mood: '😊 開心'
    },
    {
      id: '2',
      title: '週末的小確幸',
      date: '2024-11-05',
      content: '週末和家人一起去公園散步，天氣超好的！看到了很多可愛的小狗狗，心情變得很愉悅。下午在咖啡廳喝了杯拿鐵，悠閒地度過了美好的時光。',
      mood: '🌟 滿足'
    },
    {
      id: '3',
      title: '學習新技能',
      date: '2024-11-03',
      content: '今天開始學習新的程式語言，雖然一開始有點困難，但是慢慢理解之後覺得很有成就感。決定每天都要花一點時間練習，相信自己一定能掌握！',
      mood: '💪 充實'
    },
    {
      id: '4',
      title: '和朋友的聚會',
      date: '2024-11-01',
      content: '好久沒和朋友見面了，今天大家一起聚餐，聊了很多有趣的話題。感覺友誼真的很珍貴，希望以後能更常和大家相聚。',
      mood: '😊 開心'
    },
    {
      id: '5',
      title: '雨天的思考',
      date: '2024-10-28',
      content: '今天下了一整天的雨，窩在家裡看書、聽音樂。雨天總是特別適合靜下心來思考人生，想了很多關於未來的規劃。',
      mood: '🤔 思考'
    },
    {
      id: '6',
      title: '第一次做烘焙',
      date: '2024-10-25',
      content: '今天第一次嘗試做蛋糕，雖然過程有點手忙腳亂，但最後成品還不錯！家人都說很好吃，讓我很有成就感。下次想挑戰更難的甜點！',
      mood: '🌟 滿足'
    },
  ]);

  const handleNewDiary = () => {
    console.log('Navigate to new diary form');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 sm:py-12 bg-gradient-to-b from-background via-accent/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <DiaryList entries={mockEntries} onNewDiary={handleNewDiary} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
