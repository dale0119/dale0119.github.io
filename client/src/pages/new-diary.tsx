import { useLocation } from "wouter";
import Header from "@/components/Header";
import DiaryForm from "@/components/DiaryForm";
import Footer from "@/components/Footer";

export default function NewDiaryPage() {
  const [, setLocation] = useLocation();

  const handleSave = (data: { title: string; date: string; content: string; mood?: string }) => {
    console.log('Saving new diary:', data);
    setLocation('/diary');
  };

  const handleCancel = () => {
    setLocation('/diary');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background via-accent/5 to-background">
        <DiaryForm onSave={handleSave} onCancel={handleCancel} />
      </main>
      <Footer />
    </div>
  );
}
