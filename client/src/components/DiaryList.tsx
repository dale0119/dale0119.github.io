import DiaryCard, { DiaryEntry } from "./DiaryCard";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface DiaryListProps {
  entries: DiaryEntry[];
  onNewDiary?: () => void;
}

export default function DiaryList({ entries, onNewDiary }: DiaryListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredEntries, setFilteredEntries] = useState(entries);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = entries.filter(entry => 
      entry.title.toLowerCase().includes(query.toLowerCase()) ||
      entry.content.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredEntries(filtered);
    console.log(`Searching for: ${query}, found ${filtered.length} results`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">我的日記</h2>
          <p className="text-muted-foreground">記錄生活的每一個精彩瞬間</p>
        </div>
        <Button 
          size="lg" 
          className="gap-2 rounded-full"
          onClick={() => {
            console.log('New diary clicked');
            onNewDiary?.();
          }}
          data-testid="button-new-diary"
        >
          <Plus className="h-5 w-5" />
          寫新日記
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜尋日記標題或內容..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            data-testid="input-search"
          />
        </div>
        <Button 
          variant="outline" 
          className="gap-2"
          onClick={() => console.log('Filter clicked')}
          data-testid="button-filter"
        >
          <Filter className="h-4 w-4" />
          篩選
        </Button>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/30 mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-2xl font-semibold mb-2">找不到日記</h3>
          <p className="text-muted-foreground mb-6">試試其他關鍵字，或者開始寫一篇新的日記吧！</p>
          <Button onClick={() => {
            console.log('New diary from empty state');
            onNewDiary?.();
          }} data-testid="button-new-diary-empty">
            <Plus className="h-4 w-4 mr-2" />
            寫新日記
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEntries.map((entry) => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
