"use client";

import {
    SandpackProvider,
    SandpackLayout,
    SandpackCodeEditor,
    SandpackPreview,
    SandpackTests,
} from "@codesandbox/sandpack-react";
import { useTheme } from "next-themes";

interface CodingChallengeProps {
    question: {
        question: string;
        startCode: string;
        testCode: string;
        description?: string;
    };
    onComplete: () => void;
    onNext: () => void;
    isLast: boolean;
}

const CodingChallenge = ({ question, onComplete, onNext, isLast }: CodingChallengeProps) => {
    const { theme } = useTheme();

    return (
        <div className="flex flex-col gap-6">
            <div className="space-y-4">
                <h2 className="text-xl font-semibold leading-relaxed text-foreground md:text-2xl">
                    {question.question}
                </h2>
                {question.description && (
                    <p className="text-muted-foreground">{question.description}</p>
                )}
            </div>

            <div className="overflow-hidden rounded-xl border border-border">
                <SandpackProvider
                    template="react"
                    theme={theme === "dark" ? "dark" : "light"}
                    files={{
                        "/App.js": question.startCode,
                        "/App.test.js": question.testCode,
                    }}
                    options={{
                        visibleFiles: ["/App.js"],
                        activeFile: "/App.js",
                    }}
                >
                    <SandpackLayout>
                        <SandpackCodeEditor showTabs />
                        <SandpackPreview />
                        <SandpackTests />
                    </SandpackLayout>
                </SandpackProvider>
            </div>

            <div className="flex justify-end gap-3">
                {/* Helper/Skip button could go here */}
                <button
                    onClick={onNext}
                    className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                    {isLast ? "Finish" : "Next Question →"}
                </button>
            </div>
        </div>
    );
};

export default CodingChallenge;
