"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Play, Layout, ChevronRight } from "lucide-react";
import {
    SandpackProvider,
    SandpackLayout,
    SandpackCodeEditor,
    SandpackPreview,
    SandpackTests,
} from "@codesandbox/sandpack-react";
import { useTheme } from "next-themes";
import { Question, Topic } from "@/data/questions";
import { useRouter } from "next/navigation";

interface WorkspaceProps {
    topic: Topic;
    question: Question;
    nextProblemId?: number;
}

const Workspace = ({ topic, question, nextProblemId }: WorkspaceProps) => {
    const { theme } = useTheme();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');
    const [showSuccess, setShowSuccess] = useState(false);

    if (question.type !== 'code') {
        return (
            <div className="flex min-h-screen items-center justify-center p-4">
                <div className="text-center">
                    <p>This workspace is optimized for coding challenges.</p>
                    <Link href={`/practice/${topic.id}`} className="text-primary hover:underline mt-2 inline-block">
                        Go back
                    </Link>
                </div>
            </div>
        )
    }

    const handleSubmit = () => {
        // In a real app, we would verify test results here.
        // For now, we'll simulate a successful submission.
        setShowSuccess(true);
    };

    const handleNext = () => {
        if (nextProblemId) {
            setShowSuccess(false);
            router.push(`/workspace/${topic.id}/${nextProblemId}`);
        } else {
            router.push(`/practice/${topic.id}`);
        }
    };

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-background">
            {/* Header */}
            <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4">
                <div className="flex items-center gap-4">
                    <Link
                        href={`/practice/${topic.id}`}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span className="hidden sm:inline">Problem List</span>
                    </Link>
                    <div className="h-4 w-px bg-border" />
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{question.question}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleSubmit}
                        className="flex items-center gap-2 rounded-md bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700 transition-colors"
                    >
                        <Play className="h-4 w-4" />
                        Submit
                    </button>
                    {nextProblemId && (
                        <button
                            onClick={handleNext}
                            className="flex items-center gap-2 rounded-md border border-border bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
                        >
                            Next
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </header>

            {/* Success Overlay */}
            {showSuccess && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-fade-in">
                    <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 text-center shadow-xl">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/20">
                            <Layout className="h-8 w-8 text-success" />
                        </div>
                        <h2 className="mb-2 text-2xl font-bold text-foreground">Problem Solved!</h2>
                        <p className="mb-6 text-muted-foreground">Great job! You've passed all the test cases.</p>
                        <div className="flex justify-center gap-3">
                            <button
                                onClick={() => setShowSuccess(false)}
                                className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-secondary"
                            >
                                Stay Here
                            </button>
                            <button
                                onClick={handleNext}
                                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                            >
                                {nextProblemId ? 'Next Problem →' : 'Back to List'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content - Split Layout */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left Panel - Problem Description */}
                <div className="w-1/3 min-w-[300px] border-r border-border overflow-y-auto bg-card p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold mb-4">{question.question}</h1>
                        <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground">
                            <p>{question.description}</p>
                        </div>
                    </div>

                    <div className="rounded-lg bg-secondary/50 p-4 border border-border">
                        <h3 className="font-medium mb-2 text-foreground">Instructions</h3>
                        <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                            <li>Write your code in the editor on the right.</li>
                            <li>The component should be exported as default.</li>
                            <li>Tests will run automatically to verify your solution.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Panel - Editor */}
                <div className="flex-1 overflow-hidden">
                    <SandpackProvider
                        template="react"
                        theme={theme === "dark" ? "dark" : "light"}
                        files={{
                            "/App.js": question.startCode || "",
                            "/App.test.js": question.testCode || "",
                        }}
                        options={{
                            visibleFiles: ["/App.js"],
                            activeFile: "/App.js",
                        }}
                    >
                        <SandpackLayout style={{ height: "100%", borderRadius: 0, border: 'none' }}>
                            <SandpackCodeEditor
                                showTabs
                                showLineNumbers
                                showInlineErrors
                                style={{ height: "100%" }}
                            />
                            <div className="h-full flex flex-col border-l border-border" style={{ width: '50%' }}>
                                <SandpackPreview style={{ flex: 1 }} showOpenInCodeSandbox={false} />
                                <div className="flex-1 border-t border-border overflow-auto bg-background">
                                    <SandpackTests style={{ height: '100%', display: 'block' }} />
                                </div>
                            </div>
                        </SandpackLayout>
                    </SandpackProvider>
                </div>
            </div>
        </div>
    );
};

export default Workspace;
