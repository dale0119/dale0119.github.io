import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowLeft, Edit, Trash2, Heart } from "lucide-react";
import { Link } from "wouter";
import { DiaryEntry } from "./DiaryCard";

interface DiaryDetailProps {
  entry: DiaryEntry;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function DiaryDetail({ entry, onEdit, onDelete }: DiaryDetailProps) {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-6">
          <Link href="/diary" data-testid="link-back">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              返回日記列表
            </Button>
          </Link>
        </div>

        <Card className="p-8 sm:p-12 shadow-xl">
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1">
                <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-detail-title">
                  {entry.title}
                </h1>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span data-testid="text-detail-date">{entry.date}</span>
                  </div>
                  {entry.mood && (
                    <Badge variant="secondary" className="text-base" data-testid="text-detail-mood">
                      {entry.mood}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => {
                    console.log('Edit diary clicked');
                    onEdit?.();
                  }}
                  data-testid="button-edit"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={() => {
                    console.log('Delete diary clicked');
                    onDelete?.();
                  }}
                  data-testid="button-delete"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-card-foreground leading-relaxed whitespace-pre-wrap text-base sm:text-lg" data-testid="text-detail-content">
                  {entry.content}
                </p>
              </div>
            </div>

            <div className="border-t pt-6 flex items-center justify-between flex-wrap gap-4">
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={() => console.log('Like clicked')}
                data-testid="button-like-detail"
              >
                <Heart className="h-4 w-4" />
                喜歡這篇日記
              </Button>
              <div className="text-sm text-muted-foreground">
                字數：{entry.content.length}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
