import DiaryCard, { DiaryEntry } from "./DiaryCard";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface DiaryListProps {
  entries: DiaryEntry[];
}

export default function DiaryList({ entries }: DiaryListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredEntries, setFilteredEntries] = useState(entries);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = entries.filter(entry => 
      entry.title.toLowerCase().includes(query.toLowerCase()) ||
      (entry.excerpt || entry.content).toLowerCase().includes(query.toLowerCase())
    );
    setFilteredEntries(filtered);
    console.log(`Searching for: ${query}, found ${filtered.length} results`);
  };

  return (
    <div className="space-y-8">
      <div className="mb-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">我的日記</h2>
        <p className="text-muted-foreground">記錄生活的每一個精彩瞬間</p>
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
          <p className="text-muted-foreground">試試其他關鍵字</p>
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
