"use client"

import { useState } from "react"
import {
  BookOpenCheck,
  ListChecks,
  FileX2,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { chapterSummaries, quizQuestions, type WrongAnswer } from "@/lib/exam-data"
import { ScrollArea } from "@/components/ui/scroll-area"

interface BottomMenuProps {
  wrongAnswers: WrongAnswer[]
  onRemoveWrongAnswer: (id: number) => void
}

type Tab = "chapters" | "questions" | "wrong"

export function BottomMenu({ wrongAnswers, onRemoveWrongAnswer }: BottomMenuProps) {
  const [activeTab, setActiveTab] = useState<Tab>("chapters")
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null)

  const tabs = [
    { id: "chapters" as Tab, label: "개념 요약", icon: BookOpenCheck },
    { id: "questions" as Tab, label: "기출문제", icon: ListChecks },
    { id: "wrong" as Tab, label: "오답노트", icon: FileX2, count: wrongAnswers.length },
  ]

  return (
    <div className="rounded-lg border border-border bg-card">
      {/* Tab Headers */}
      <div className="flex border-b border-border">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-center gap-2 px-4 py-4 text-sm font-bold transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-card-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-xs font-bold text-destructive-foreground">
                  {tab.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="p-5">
        {activeTab === "chapters" && (
          <ScrollArea className="h-80">
            <div className="flex flex-col gap-2 pr-2">
              {chapterSummaries.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-lg border border-border bg-secondary"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedChapter(
                        expandedChapter === ch.id ? null : ch.id
                      )
                    }
                    className="flex w-full items-center justify-between p-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                        {ch.chapter}
                      </span>
                      <span className="text-sm font-bold text-card-foreground lg:text-base">
                        {ch.title}
                      </span>
                    </div>
                    {expandedChapter === ch.id ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>
                  {expandedChapter === ch.id && (
                    <div className="border-t border-border px-4 pb-4 pt-3">
                      <ul className="flex flex-col gap-2">
                        {ch.keyPoints.map((point, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-sm text-card-foreground leading-relaxed"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        )}

        {activeTab === "questions" && (
          <ScrollArea className="h-80">
            <div className="flex flex-col gap-2 pr-2">
              {quizQuestions.map((q, index) => (
                <div
                  key={q.id}
                  className="flex items-start gap-3 rounded-lg border border-border bg-secondary p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <span className="mb-1 inline-block rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {q.subject}
                    </span>
                    <p className="text-sm text-card-foreground leading-relaxed">
                      {q.question}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}

        {activeTab === "wrong" && (
          <ScrollArea className="h-80">
            {wrongAnswers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <FileX2 className="mb-3 h-12 w-12 text-muted-foreground/40" />
                <p className="text-base font-medium text-muted-foreground">
                  {"아직 오답이 없습니다"}
                </p>
                <p className="text-sm text-muted-foreground/60 mt-1">
                  {"퀴즈를 풀면서 틀린 문제가 여기에 기록됩니다"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2 pr-2">
                {wrongAnswers.map((wa) => (
                  <div
                    key={wa.id}
                    className="rounded-lg border border-destructive/30 bg-destructive/5 p-4"
                  >
                    <p className="text-sm font-medium text-card-foreground leading-relaxed mb-2">
                      {wa.question}
                    </p>
                    <div className="flex flex-col gap-1 mb-3">
                      <p className="text-xs text-destructive">
                        {"내 답: "}
                        {wa.userAnswer}
                      </p>
                      <p className="text-xs text-success">
                        {"정답: "}
                        {wa.correctAnswer}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {wa.addedAt}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onRemoveWrongAnswer(wa.id)}
                        className="h-8 text-xs"
                      >
                        {"학습 완료"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        )}
      </div>
    </div>
  )
}
