import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar, Save, X } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DiaryFormProps {
  initialData?: {
    title: string;
    date: string;
    content: string;
    mood?: string;
  };
  onSave?: (data: { title: string; date: string; content: string; mood?: string }) => void;
  onCancel?: () => void;
}

export default function DiaryForm({ initialData, onSave, onCancel }: DiaryFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [content, setContent] = useState(initialData?.content || "");
  const [mood, setMood] = useState(initialData?.mood || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { title, date, content, mood });
    onSave?.({ title, date, content, mood });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Card className="p-8 sm:p-12 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="font-display text-3xl font-bold mb-2">
                {initialData ? '編輯日記' : '寫新日記'}
              </h2>
              <p className="text-muted-foreground">記錄下今天發生的事情吧～</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title" className="text-base font-semibold">標題</Label>
              <Input
                id="title"
                placeholder="給今天一個標題..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-lg"
                required
                data-testid="input-title"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-base font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  日期
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  data-testid="input-date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mood" className="text-base font-semibold">心情</Label>
                <Select value={mood} onValueChange={setMood}>
                  <SelectTrigger id="mood" data-testid="select-mood">
                    <SelectValue placeholder="選擇今天的心情" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="😊 開心">😊 開心</SelectItem>
                    <SelectItem value="🌟 滿足">🌟 滿足</SelectItem>
                    <SelectItem value="💪 充實">💪 充實</SelectItem>
                    <SelectItem value="😌 平靜">😌 平靜</SelectItem>
                    <SelectItem value="🤔 思考">🤔 思考</SelectItem>
                    <SelectItem value="😢 難過">😢 難過</SelectItem>
                    <SelectItem value="😴 疲憊">😴 疲憊</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-base font-semibold">內容</Label>
              <Textarea
                id="content"
                placeholder="寫下今天發生的事情..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={12}
                className="resize-none text-base"
                required
                data-testid="input-content"
              />
              <p className="text-sm text-muted-foreground text-right">
                {content.length} 字
              </p>
            </div>

            <div className="flex gap-4 pt-4 flex-wrap">
              <Button 
                type="submit" 
                size="lg" 
                className="gap-2 flex-1 sm:flex-initial"
                data-testid="button-save"
              >
                <Save className="h-5 w-5" />
                儲存日記
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                size="lg" 
                className="gap-2 flex-1 sm:flex-initial"
                onClick={() => {
                  console.log('Cancel clicked');
                  onCancel?.();
                }}
                data-testid="button-cancel"
              >
                <X className="h-5 w-5" />
                取消
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
