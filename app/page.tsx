"use client"

import { useState, useCallback } from "react"
import { Snowflake } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CountdownBox } from "@/components/countdown-box"
import { QuizCard } from "@/components/quiz-card"
import { FormulaSidebar } from "@/components/formula-sidebar"
import { BottomMenu } from "@/components/bottom-menu"
import { exams, type ExamKey, type WrongAnswer } from "@/lib/exam-data"

export default function Home() {
  const [selectedExamKey, setSelectedExamKey] = useState<ExamKey>("vol3")
  const [wrongAnswers, setWrongAnswers] = useState<WrongAnswer[]>([])

  const handleAddWrongAnswer = useCallback((wa: WrongAnswer) => {
    setWrongAnswers((prev) => [wa, ...prev])
  }, [])

  const handleRemoveWrongAnswer = useCallback((id: number) => {
    setWrongAnswers((prev) => prev.filter((wa) => wa.id !== id))
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 lg:h-16 lg:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Snowflake className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-base font-bold text-foreground lg:text-lg">
              {"초스피드 암기 모드"}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              {"공조냉동산업기사 필기 대비"}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-5 lg:px-6 lg:py-6">
        {/* Top: Countdown */}
        <section className="mb-5 lg:mb-6" aria-label="시험 카운트다운">
          <CountdownBox />
        </section>

        {/* Exam Selector */}
        <section className="mb-5 flex justify-end lg:mb-6">
          <Select
            value={selectedExamKey}
            onValueChange={(value) => setSelectedExamKey(value as ExamKey)}
          >
            <SelectTrigger className="w-full sm:w-[280px] bg-card">
              <SelectValue placeholder="시험 선택" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(exams).map(([key, exam]) => (
                <SelectItem key={key} value={key}>
                  {exam.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>

        {/* Center: Quiz + Sidebar */}
        <section className="mb-5 grid gap-5 lg:mb-6 lg:grid-cols-5 lg:gap-6">
          <div className="lg:col-span-3" aria-label="기출문제 퀴즈">
            <QuizCard
              key={selectedExamKey}
              questions={exams[selectedExamKey].data}
              onAddWrongAnswer={handleAddWrongAnswer}
            />
          </div>
          <div className="lg:col-span-2" aria-label="필수 암기 공식">
            <FormulaSidebar />
          </div>
        </section>

        {/* Bottom: Tabs */}
        <section aria-label="챕터별 학습">
          <BottomMenu
            wrongAnswers={wrongAnswers}
            onRemoveWrongAnswer={handleRemoveWrongAnswer}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4">
        <p className="text-center text-xs text-muted-foreground">
          {"D-10 합격 기원! 포기하지 말고 끝까지 화이팅!"}
        </p>
      </footer>
    </div>
  )
}
