"use client"

import { useEffect, useState } from "react"
import { Clock, Flame } from "lucide-react"

const EXAM_DATE = new Date("2026-02-21T09:00:00+09:00")

function getTimeLeft() {
  const now = new Date()
  const diff = EXAM_DATE.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return { days, hours, minutes, seconds }
}

export function CountdownBox() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-lg border border-border bg-card p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Flame className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-card-foreground">
            {"합격까지 남은 시간"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {"공조냉동산업기사 필기 시험"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <TimeUnit value={timeLeft.days} label="일" />
        <TimeUnit value={timeLeft.hours} label="시간" />
        <TimeUnit value={timeLeft.minutes} label="분" />
        <TimeUnit value={timeLeft.seconds} label="초" />
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-md bg-primary/5 px-3 py-2">
        <Clock className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium text-primary">
          {"D-"}
          {timeLeft.days}
          {" 매일 꾸준히 하면 충분합니다!"}
        </span>
      </div>
    </div>
  )
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-secondary p-3">
      <span className="text-2xl font-bold font-mono text-card-foreground lg:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-xs text-muted-foreground mt-1">{label}</span>
    </div>
  )
}
