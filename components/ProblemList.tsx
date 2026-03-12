"use client";

import Link from "next/link";
import { Question, Topic } from "@/data/questions";

interface ProblemListProps {
    topic: Topic;
    questions: Question[];
}

const ProblemList = ({ topic, questions }: ProblemListProps) => {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border">
                <div className="container mx-auto flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                            ← Back
                        </Link>
                        <div className="flex items-center gap-2">
                            <span className="flex h-8 w-8 items-center justify-center rounded bg-secondary font-mono text-lg text-primary">
                                {topic.icon}
                            </span>
                            <h1 className="font-semibold text-foreground">{topic.name}</h1>
                        </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {questions.length} problems
                    </div>
                </div>
            </header>

            {/* List */}
            <main className="container mx-auto max-w-4xl px-6 py-12">
                <div className="grid gap-4">
                    {questions.map((q, index) => (
                        <Link
                            key={q.id}
                            href={`/workspace/${topic.id}/${q.id}`}
                            className="group flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-sm"
                        >
                            <div className="flex items-center gap-4">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-mono text-muted-foreground">
                                    {index + 1}
                                </span>
                                <div>
                                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                                        {q.question}
                                    </h3>
                                    <p className="text-xs text-muted-foreground line-clamp-1">
                                        {q.description || "Click to solve this challenge"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={`text-xs font-mono px-2 py-1 rounded bg-secondary ${q.type === 'code' ? 'text-primary' : 'text-muted-foreground'
                                    }`}>
                                    {q.type === 'code' ? 'Code' : 'MCQ'}
                                </span>
                                <span className="text-muted-foreground group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default ProblemList;
