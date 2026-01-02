import DiaryList from '../DiaryList';

export default function DiaryListExample() {
  const mockEntries = [
    {
      id: '1',
      slug: '今天的校園生活',
      title: '今天的校園生活',
      date: '2024-11-07',
      content: '今天在學校發生了很多有趣的事情。早上的時候和朋友一起去圖書館讀書，中午吃了超好吃的便當。',
      excerpt: '今天在學校發生了很多有趣的事情。早上的時候和朋友一起去圖書館讀書，中午吃了超好吃的便當。',
      mood: '😊 開心'
    },
    {
      id: '2',
      slug: '週末的小確幸',
      title: '週末的小確幸',
      date: '2024-11-05',
      content: '週末和家人一起去公園散步，天氣超好的！看到了很多可愛的小狗狗，心情變得很愉悅。',
      excerpt: '週末和家人一起去公園散步，天氣超好的！看到了很多可愛的小狗狗，心情變得很愉悅。',
      mood: '🌟 滿足'
    },
    {
      id: '3',
      slug: '學習新技能',
      title: '學習新技能',
      date: '2024-11-03',
      content: '今天開始學習新的程式語言，雖然一開始有點困難，但是慢慢理解之後覺得很有成就感。',
      excerpt: '今天開始學習新的程式語言，雖然一開始有點困難，但是慢慢理解之後覺得很有成就感。',
      mood: '💪 充實'
    }
  ];

  return <DiaryList entries={mockEntries} />;
}
