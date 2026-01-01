import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, Heart } from "lucide-react";
import { Link } from "wouter";

export interface DiaryEntry {
  id: string;
  title: string;
  slug: string;
  date: string;
  content: string;
  excerpt?: string;
  mood?: string;
}

interface DiaryCardProps {
  entry: DiaryEntry;
}

export default function DiaryCard({ entry }: DiaryCardProps) {
  const getPreview = (entry: DiaryEntry) => {
    if (entry.excerpt) {
      return entry.excerpt;
    }
    const preview = entry.content.slice(0, 120);
    return preview.length < entry.content.length ? preview + "..." : preview;
  };

  return (
    <Card 
      className="group hover:-translate-y-1 transition-all duration-300 shadow-md hover:shadow-xl"
      data-testid={`card-diary-${entry.id}`}
    >
      <CardHeader className="gap-2 space-y-0 pb-4">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <h3 className="font-display text-xl font-bold line-clamp-2 flex-1" data-testid={`text-title-${entry.id}`}>
            {entry.title}
          </h3>
          {entry.mood && (
            <Badge variant="secondary" className="shrink-0">
              {entry.mood}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span data-testid={`text-date-${entry.id}`}>{entry.date}</span>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-card-foreground leading-relaxed line-clamp-3" data-testid={`text-preview-${entry.id}`}>
          {getPreview(entry)}
        </p>
      </CardContent>

      <CardFooter className="pt-4 border-t flex items-center justify-between gap-2 flex-wrap">
        <Button 
          variant="ghost" 
          size="sm" 
          className="gap-2 text-muted-foreground hover:text-primary"
          onClick={() => console.log(`Like diary ${entry.id}`)}
          data-testid={`button-like-${entry.id}`}
        >
          <Heart className="h-4 w-4" />
          喜歡
        </Button>
        <Link href={`/diary/${entry.slug}`} data-testid={`link-read-${entry.id}`}>
          <Button size="sm" variant="ghost" className="gap-2">
            閱讀全文
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
