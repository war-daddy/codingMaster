"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { questionsByTopic, topics } from "@/data/questions";
import CodingChallenge from "@/components/CodingChallenge";
import ProblemList from "@/components/ProblemList";

const Practice = () => {
  const router = useRouter();
  const params = useParams();
  const topicId = params?.topicId as string;
  const questions = questionsByTopic[topicId || ""] || [];
  const topic = topics.find((t) => t.id === topicId);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  if (!topic || questions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">Topic not found.</p>
          <button onClick={() => router.push("/")} className="mt-4 text-primary hover:underline">
            ← Back to topics
          </button>
        </div>
      </div>
    );
  }

  // If topic is React, show problem list instead of quiz flow
  // We can extend this logic to other topics later if needed
  if (topic.id === 'react') {
    return <ProblemList topic={topic} questions={questions} />;
  }

  const q = questions[current];

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
    if (index === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const handleCodeComplete = () => {
    // For coding challenges, we assume completion means success for now
    // or we could add more complex logic.
    if (!answered) {
      setScore((s) => s + 1);
      setAnswered(true);
    }
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="w-full max-w-md animate-fade-in text-center">
          <div className="mb-6 font-mono text-6xl font-bold text-primary">{pct}%</div>
          <h2 className="mb-2 text-2xl font-semibold text-foreground">
            {pct >= 80 ? "Excellent!" : pct >= 50 ? "Good effort!" : "Keep practicing!"}
          </h2>
          <p className="mb-8 text-muted-foreground">
            You got {score} out of {questions.length} correct in {topic.name}.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => {
                setCurrent(0);
                setSelected(null);
                setAnswered(false);
                setScore(0);
                setFinished(false);
              }}
              className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Try Again
            </button>
            <button
              onClick={() => router.push("/")}
              className="rounded-lg border border-border px-6 py-3 font-medium text-foreground transition-colors hover:bg-secondary"
            >
              All Topics
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <button onClick={() => router.push("/")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back
          </button>
          <span className="font-mono text-sm text-foreground">{topic.name}</span>
          <span className="font-mono text-xs text-muted-foreground">
            {current + 1}/{questions.length}
          </span>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-secondary">
        <div
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question area */}
      <main className="container mx-auto max-w-4xl px-6 py-12">
        <div className="animate-fade-in" key={current}>
          <span className="mb-4 inline-block font-mono text-xs text-muted-foreground">
            Question {current + 1}
          </span>

          {q.type === 'code' ? (
            <CodingChallenge
              question={q as any}
              onComplete={handleCodeComplete}
              onNext={handleNext}
              isLast={current + 1 >= questions.length}
            />
          ) : (
            <>
              <h2 className="mb-8 text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
                {q.question}
              </h2>

              <div className="space-y-3">
                {q.options?.map((option, i) => {
                  let optionStyle = "border-border bg-card hover:border-primary/50 hover:bg-secondary";
                  if (answered) {
                    if (i === q.correctIndex) {
                      optionStyle = "border-success bg-success/10 text-success";
                    } else if (i === selected && i !== q.correctIndex) {
                      optionStyle = "border-destructive bg-destructive/10 text-destructive";
                    } else {
                      optionStyle = "border-border bg-card opacity-50";
                    }
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      disabled={answered}
                      className={`w-full rounded-lg border p-4 text-left font-mono text-sm transition-all ${optionStyle}`}
                    >
                      <span className="mr-3 text-muted-foreground">{String.fromCharCode(65 + i)}.</span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {answered && (
                <div className="mt-6 animate-fade-in rounded-lg border border-border bg-secondary p-4">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Explanation: </span>
                    {q.explanation}
                  </p>
                </div>
              )}

              {/* Next button */}
              {answered && (
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={handleNext}
                    className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    {current + 1 >= questions.length ? "See Results" : "Next Question →"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};


export default Practice;

