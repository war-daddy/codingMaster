"use client";

import { useParams } from "next/navigation";
import { questionsByTopic, topics } from "@/data/questions";
import Workspace from "@/components/Workspace";

export default function WorkspacePage() {
    const params = useParams();
    const topicId = params?.topicId as string;
    const problemId = Number(params?.problemId);

    const topic = topics.find((t) => t.id === topicId);
    const questions = questionsByTopic[topicId || ""] || [];
    const question = questions.find((q) => q.id === problemId);

    if (!topic || !question) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p className="text-muted-foreground">Problem not found.</p>
            </div>
        );
    }

    // Find next problem ID for "Next" button logic
    const currentIndex = questions.findIndex(q => q.id === problemId);
    const nextProblem = questions[currentIndex + 1];

    return (
        <Workspace
            topic={topic}
            question={question}
            nextProblemId={nextProblem?.id}
        />
    );
}
