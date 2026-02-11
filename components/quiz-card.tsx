"use client"

import { useState, useCallback } from "react"
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { type QuizQuestion, type WrongAnswer } from "@/lib/exam-data"

interface QuizCardProps {
  questions: QuizQuestion[]
  onAddWrongAnswer: (wrongAnswer: WrongAnswer) => void
}

export function QuizCard({ questions, onAddWrongAnswer }: QuizCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)

  const currentQuestion: QuizQuestion = questions[currentIndex] || questions[0]

  const handleSelectOption = useCallback((index: number) => {
    if (showAnswer) return
    setSelectedOption(index)
  }, [showAnswer])

  const handleCheckAnswer = useCallback(() => {
    if (selectedOption === null) return
    setShowAnswer(true)
    setTotalAnswered((prev) => prev + 1)

    if (selectedOption === currentQuestion.answer) {
      setCorrectCount((prev) => prev + 1)
    } else {
      onAddWrongAnswer({
        id: Date.now(),
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        userAnswer: currentQuestion.options[selectedOption],
        correctAnswer: currentQuestion.options[currentQuestion.answer],
        addedAt: new Date().toLocaleString("ko-KR"),
      })
    }
  }, [selectedOption, currentQuestion, onAddWrongAnswer])

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % questions.length)
    setSelectedOption(null)
    setShowAnswer(false)
  }, [questions.length])

  const handleReset = useCallback(() => {
    setCurrentIndex(0)
    setSelectedOption(null)
    setShowAnswer(false)
    setCorrectCount(0)
    setTotalAnswered(0)
  }, [])

  const isCorrect = selectedOption === currentQuestion.answer

  return (
    <div className="rounded-lg border border-border bg-card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-card-foreground">
              {"오늘의 기출문제 퀴즈"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {currentQuestion.subject}
              {" · "}
              {currentIndex + 1}
              {"/"}
              {questions.length}
            </p>
          </div>
        </div>
        {totalAnswered > 0 && (
          <div className="text-right">
            <p className="text-sm font-medium text-card-foreground">
              {correctCount}
              {"/"}
              {totalAnswered}
              {" 정답"}
            </p>
            <p className="text-xs text-muted-foreground">
              {"정답률 "}
              {Math.round((correctCount / totalAnswered) * 100)}
              {"%"}
            </p>
          </div>
        )}
      </div>

      <div className="mb-5 rounded-lg bg-secondary p-4">
        <p className="text-base font-medium leading-relaxed text-card-foreground lg:text-lg">
          {"Q. "}
          {currentQuestion.question}
        </p>
      </div>

      <div className="flex flex-col gap-3 mb-5">
        {currentQuestion.options.map((option, index) => {
          let optionStyle =
            "flex items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors cursor-pointer"

          if (showAnswer) {
            if (index === currentQuestion.answer) {
              optionStyle += " border-success bg-success/10 text-success-foreground"
            } else if (index === selectedOption) {
              optionStyle += " border-destructive bg-destructive/10 text-destructive-foreground"
            } else {
              optionStyle += " border-border bg-card text-muted-foreground opacity-50"
            }
          } else if (index === selectedOption) {
            optionStyle += " border-primary bg-primary/10 text-card-foreground"
          } else {
            optionStyle += " border-border bg-card text-card-foreground hover:border-muted-foreground"
          }

          return (
            <button
              key={index}
              type="button"
              className={optionStyle}
              onClick={() => handleSelectOption(index)}
              disabled={showAnswer}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                {index + 1}
              </span>
              <span className="text-sm leading-relaxed lg:text-base pt-0.5">
                {option}
              </span>
              {showAnswer && index === currentQuestion.answer && (
                <CheckCircle2 className="ml-auto h-5 w-5 shrink-0 text-success mt-1" />
              )}
              {showAnswer &&
                index === selectedOption &&
                index !== currentQuestion.answer && (
                  <XCircle className="ml-auto h-5 w-5 shrink-0 text-destructive mt-1" />
                )}
            </button>
          )
        })}
      </div>

      {showAnswer && (
        <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {/* Result Card */}
          <div
            className={`rounded-lg p-5 border ${isCorrect
                ? "bg-success/10 border-success/30"
                : "bg-destructive/10 border-destructive/30"
              }`}
          >
            <div className="flex items-center gap-2 mb-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive" />
              )}
              <p
                className={`text-base font-bold ${isCorrect ? "text-success" : "text-destructive"
                  }`}
              >
                {isCorrect ? "정답입니다!" : "오답입니다!"}
              </p>
            </div>

            {/* Deep Learning: Detailed Solution */}
            <div className="mt-3 pt-3 border-t border-border/50">
              <h3 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                <span>📝 상세 풀이</span>
              </h3>
              <div className="text-sm text-card-foreground leading-relaxed whitespace-pre-wrap font-mono bg-background/50 p-3 rounded-md border border-border/50">
                {currentQuestion.explanation}
              </div>
            </div>
          </div>

          {/* Deep Learning: Theory & Keywords */}
          {currentQuestion.theory && (
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-5">
              <h3 className="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                <span>심층 학습: 핵심 이론</span>
              </h3>
              <p className="text-sm text-card-foreground leading-relaxed mb-4 whitespace-pre-wrap">
                {currentQuestion.theory}
              </p>
              {currentQuestion.keywords && (
                <div className="flex flex-wrap gap-2">
                  {currentQuestion.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-background border border-border rounded-md text-xs text-muted-foreground"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Deep Learning: Similar Questions */}
          {currentQuestion.similar_ids && currentQuestion.similar_ids.length > 0 && (
            <div className="rounded-lg border border-border bg-secondary/30 p-5">
              <h3 className="text-sm font-bold text-card-foreground mb-3">
                🔗 유사 문제 추천
              </h3>
              <div className="space-y-2">
                {currentQuestion.similar_ids.map((simId) => {
                  const simIdx = questions.findIndex((q) => q.id === simId)
                  if (simIdx === -1) return null
                  const simQ = questions[simIdx]
                  return (
                    <button
                      key={simId}
                      onClick={() => {
                        setCurrentIndex(simIdx)
                        setSelectedOption(null)
                        setShowAnswer(false)
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }}
                      className="w-full text-left p-3 rounded-md border border-border bg-card hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-between group"
                    >
                      <div className="truncate pr-4">
                        <span className="text-xs font-bold text-muted-foreground mr-2">
                          Q{simId}.
                        </span>
                        <span className="text-sm text-card-foreground group-hover:text-accent-foreground truncate">
                          {simQ.question}
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-accent-foreground shrink-0" />
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-3">
        {!showAnswer ? (
          <Button
            onClick={handleCheckAnswer}
            disabled={selectedOption === null}
            className="flex-1 h-12 text-base font-bold"
          >
            {"정답 확인"}
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            className="flex-1 h-12 text-base font-bold"
          >
            {"다음 문제"}
            <ChevronRight className="ml-1 h-5 w-5" />
          </Button>
        )}
        <Button
          variant="outline"
          onClick={handleReset}
          className="h-12 px-4 bg-transparent"
          aria-label="처음부터 다시"
        >
          <RotateCcw className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
