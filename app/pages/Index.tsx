import { topics } from "@/data/questions";
import TopicCard from "@/components/TopicCard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xl font-bold text-primary">&lt;/&gt;</span>
            <span className="text-lg font-semibold text-foreground">CodeDrill</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">practice &gt; perfect</span>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
          <span className="text-foreground">Sharpen your </span>
          <span className="text-gradient">coding skills</span>
        </h1>
        <p className="mx-auto max-w-lg text-muted-foreground">
          Pick a topic, answer MCQs, and level up. Quick rounds designed for daily practice.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 font-mono text-xs text-muted-foreground">
          <span className="h-2 w-2 animate-pulse-glow rounded-full bg-primary" />
          {topics.length} topics available
        </div>
      </section>

      {/* Topic Grid */}
      <section className="container mx-auto px-6 pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
