import { useRoute } from "wouter";
import Header from "@/components/Header";
import DiaryDetail from "@/components/DiaryDetail";
import Footer from "@/components/Footer";
import { DiaryEntry } from "@/components/DiaryCard";

const mockEntries: Record<string, DiaryEntry> = {
  '1': {
    id: '1',
    title: '今天的校園生活',
    date: '2024-11-07',
    content: `今天在學校發生了很多有趣的事情。

早上的時候和朋友一起去圖書館讀書，找到了一本很棒的書籍，讓我深受啟發。書中講述了關於時間管理和自我成長的內容，讓我開始思考如何更好地規劃自己的學習和生活。

中午和同學們一起在食堂吃午餐，大家聊得很開心，分享了很多有趣的故事。有人分享了最近看的電影，有人聊起了自己的興趣愛好，氣氛非常融洽。這種和朋友相處的時光總是讓人覺得特別珍貴。

下午的課程特別精彩，老師講解得很清楚，我學到了很多新知識。尤其是關於專案管理的部分，讓我對未來的職涯規劃有了更清晰的想法。感覺自己又成長了一些，這種充實的感覺真的很棒。

放學後，我在學校的圖書館待了一會兒，完成了一些作業。窗外的夕陽很美，灑進圖書館的光線讓整個空間都變得溫暖起來。這種安靜專注的時光，讓我感到特別平靜和滿足。

晚上回家後，和家人一起吃晚餐，聊了聊今天的點點滴滴。爸爸媽媽聽了我的分享後都很開心，還鼓勵我繼續保持學習的熱情。家人的支持總是讓我充滿動力。

總的來說，今天是充實而美好的一天。從學習到人際交往，從思考到成長，每一個環節都讓我有所收穫。希望明天也能有這樣美好的時光！`,
    mood: '😊 開心'
  },
  '2': {
    id: '2',
    title: '週末的小確幸',
    date: '2024-11-05',
    content: `週末和家人一起去公園散步，天氣超好的！

早上起床後，看到窗外陽光明媚，心情就變得特別好。和家人商量後，決定一起去附近的公園走走，享受這難得的好天氣。

公園裡人不多，空氣清新，到處都是綠意盎然的景色。我們沿著小徑慢慢走著，邊走邊聊天，談論著生活中的點點滴滴。這種輕鬆愉快的氛圍，讓平時忙碌的心靈得到了放鬆。

在公園裡看到了很多可愛的小狗狗，它們在草地上奔跑玩耍，看起來特別開心。我特別喜歡其中一隻金毛犬，它對每個人都很友善，讓我忍不住想要養一隻寵物。

下午我們在公園附近的咖啡廳休息，我點了一杯拿鐵，搭配一塊提拉米蘇。坐在窗邊，看著外面來來往往的人群，悠閒地度過了美好的時光。這種簡單的幸福，讓人特別珍惜。

回家的路上，夕陽將天空染成了橘紅色，特別美。和家人一起看著這美麗的景色，心中充滿了感恩。能有這樣平凡卻溫馨的時光，真的是一種幸福。`,
    mood: '🌟 滿足'
  },
  '3': {
    id: '3',
    title: '學習新技能',
    date: '2024-11-03',
    content: `今天開始學習新的程式語言，雖然一開始有點困難，但是慢慢理解之後覺得很有成就感。

作為一名學生，我一直想學習程式設計，終於在今天邁出了第一步。選擇了 Python 作為入門語言，因為聽說它比較適合初學者，而且應用範圍很廣。

早上打開電腦，開始跟著線上教學影片學習。一開始看到那些代碼，感覺有點懵，完全不知道從何下手。但是我告訴自己要耐心，慢慢來，一步一步理解。

經過幾個小時的學習，我寫出了第一個程式 - 經典的 "Hello, World!"。雖然只是一個簡單的程式，但看到螢幕上顯示出我寫的文字時，心中充滿了喜悅和成就感。這種創造的感覺真的很棒！

下午繼續學習，開始接觸變數、條件判斷和迴圈等概念。雖然有些地方還不是很理解，但透過不斷練習和查詢資料，慢慢開始掌握了基本的語法。

我決定每天都要花至少一個小時來練習程式設計，相信只要持續努力，一定能夠掌握這項技能。學習新事物的過程雖然艱辛，但每一次的進步都讓人感到興奮。

今天是我程式學習之路的起點，期待未來能夠用程式創造出有趣的作品！`,
    mood: '💪 充實'
  },
};

export default function DiaryDetailPage() {
  const [, params] = useRoute("/diary/:id");
  const entry = params?.id ? mockEntries[params.id] : null;

  if (!entry) {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background via-accent/5 to-background">
        <DiaryDetail 
          entry={entry}
          onEdit={() => console.log('Edit diary')}
          onDelete={() => console.log('Delete diary')}
        />
      </main>
      <Footer />
    </div>
  );
}
