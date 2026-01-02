import DiaryDetail from '../DiaryDetail';

export default function DiaryDetailExample() {
  const mockEntry = {
    id: '1',
    slug: '今天的校園生活',
    title: '今天的校園生活',
    date: '2024-11-07',
    content: `今天在學校發生了很多有趣的事情。

早上的時候和朋友一起去圖書館讀書，找到了一本很棒的書籍，讓我深受啟發。中午和同學們一起在食堂吃午餐，大家聊得很開心，分享了很多有趣的故事。

下午的課程特別精彩，老師講解得很清楚，我學到了很多新知識。感覺自己又成長了一些，這種充實的感覺真的很棒。

晚上回家後，和家人一起吃晚餐，聊了聊今天的點點滴滴。爸爸媽媽聽了我的分享後都很開心，還鼓勵我繼續保持學習的熱情。

總的來說，今天是充實而美好的一天。希望明天也能有這樣美好的時光！`,
    excerpt: '今天在學校發生了很多有趣的事情。',
    mood: '😊 開心'
  };

  return <DiaryDetail entry={mockEntry} />;
}
