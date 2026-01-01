import DiaryCard from '../DiaryCard';

export default function DiaryCardExample() {
  const mockEntry = {
    id: '1',
    slug: '今天的校園生活',
    title: '今天的校園生活',
    date: '2024-11-07',
    content: '今天在學校發生了很多有趣的事情。早上的時候和朋友一起去圖書館讀書，中午吃了超好吃的便當。下午的課程學到了很多新知識，讓我覺得很充實。晚上回家後和家人聊天，分享了一天的點滴。',
    excerpt: '今天在學校發生了很多有趣的事情。早上的時候和朋友一起去圖書館讀書，中午吃了超好吃的便當。下午的課程學到了很多新知識，讓我覺得很充實。晚上回家後和家人聊天，分享了一天的點滴。',
    mood: '😊 開心'
  };

  return <DiaryCard entry={mockEntry} />;
}
