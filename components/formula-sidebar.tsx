"use client"

import { Calculator } from "lucide-react"
import { topFormulas } from "@/lib/exam-data"
import { ScrollArea } from "@/components/ui/scroll-area"

export function FormulaSidebar() {
  return (
    <div className="rounded-lg border border-border bg-card p-5 lg:p-6 h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Calculator className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-card-foreground">
            {"필수 암기 공식 TOP 10"}
          </h2>
          <p className="text-sm text-muted-foreground">{"시험 직전 필수 체크"}</p>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-420px)] lg:h-[calc(100vh-360px)] pr-2">
        <div className="flex flex-col gap-3">
          {topFormulas.map((formula, index) => (
            <div
              key={formula.id}
              className="rounded-lg border border-border bg-secondary p-3 transition-colors hover:border-primary/30"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <span className="text-sm font-bold text-card-foreground">
                  {formula.title}
                </span>
              </div>
              <p className="font-mono text-sm font-semibold text-primary pl-8 mb-1">
                {formula.formula}
              </p>
              <p className="text-xs text-muted-foreground pl-8">
                {formula.unit}
              </p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
