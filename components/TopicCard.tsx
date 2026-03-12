import Link from "next/link";
import type { Topic } from "@/data/questions";

const difficultyColors: Record<string, string> = {
  Beginner: "text-success",
  Intermediate: "text-warning",
  Advanced: "text-destructive",
};

const TopicCard = ({ topic }: { topic: Topic }) => {
  return (
    <Link href={`/practice/${topic.id}`}>
      <div className="group w-full rounded-lg border border-border bg-card p-6 text-left transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
        <div className="mb-4 flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-md bg-secondary font-mono text-lg text-primary">
            {topic.icon}
          </span>
          <span className={`font-mono text-xs font-semibold ${difficultyColors[topic.difficulty]}`}>
            {topic.difficulty}
          </span>
        </div>
        <h3 className="mb-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {topic.name}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">{topic.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground">
            {topic.questionCount} questions
          </span>
          <span className="text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Start →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TopicCard;
