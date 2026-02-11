export interface QuizQuestion {
  id: number
  subject: string
  question: string
  options: string[]
  answer: number // 0-based index
  explanation: string
  theory?: string // Definition of core concept
  keywords?: string[] // Keywords for linking
  similar_ids?: number[] // IDs of similar questions
}

import questionsVol1 from "../src/data/questions.json"
import questionsVol2 from "../src/data/questions_vol2.json"
import questionsNcs from "../src/data/questions_ncs.json"
import questionsVol3 from "../src/data/questions_vol3.json"

export const exams = {
  vol1: { label: "2024 Vol.1 (기존)", data: questionsVol1 as QuizQuestion[] },
  vol2: { label: "2024 Vol.2 (실전)", data: questionsVol2 as QuizQuestion[] },
  ncs: { label: "NCS Vol.2 (34문항)", data: questionsNcs as QuizQuestion[] },
  vol3: { label: "2025 Vol.3 (신기술)", data: questionsVol3 as QuizQuestion[] },
}

export type ExamKey = keyof typeof exams
export const quizQuestions: QuizQuestion[] = exams.vol3.data // Default

export interface Formula {
  id: number
  title: string
  formula: string
  unit: string
}

export const topFormulas: Formula[] = [
  {
    id: 1,
    title: "성적계수 (COP)",
    formula: "COP = Qe / W",
    unit: "Qe: 냉동효과, W: 압축일",
  },
  {
    id: 2,
    title: "냉동톤 (RT)",
    formula: "1RT = 3,320 kcal/h",
    unit: "= 3.86 kW",
  },
  {
    id: 3,
    title: "냉동효과",
    formula: "qe = h1 - h4",
    unit: "h1: 증발기 출구, h4: 팽창밸브 출구",
  },
  {
    id: 4,
    title: "압축일량",
    formula: "W = h2 - h1",
    unit: "h2: 압축기 출구, h1: 압축기 입구",
  },
  {
    id: 5,
    title: "응축 부하",
    formula: "Qc = Qe + W",
    unit: "응축열량 = 냉동효과 + 압축일",
  },
  {
    id: 6,
    title: "현열비 (SHF)",
    formula: "SHF = Qs / Qt",
    unit: "Qs: 현열, Qt: 전열(현열+잠열)",
  },
  {
    id: 7,
    title: "냉매 순환량",
    formula: "G = Q / qe",
    unit: "G: 냉매순환량 (kg/h)",
  },
  {
    id: 8,
    title: "체적효율",
    formula: "ηv = 1 - c[(P2/P1)^(1/n) - 1]",
    unit: "c: 간극비, P: 압력",
  },
  {
    id: 9,
    title: "열통과율",
    formula: "K = 1 / (1/αi + Σ(δ/λ) + 1/αo)",
    unit: "α: 열전달계수, δ: 두께, λ: 열전도율",
  },
  {
    id: 10,
    title: "압축비",
    formula: "r = P2 / P1",
    unit: "P2: 고압, P1: 저압",
  },
]

export interface ChapterSummary {
  id: number
  chapter: string
  title: string
  keyPoints: string[]
}

export const chapterSummaries: ChapterSummary[] = [
  {
    id: 1,
    chapter: "1장",
    title: "냉동의 기초",
    keyPoints: [
      "냉동 사이클: 압축 → 응축 → 팽창 → 증발",
      "냉동톤(RT): 0°C 물 1톤을 24시간 동안 0°C 얼음으로 만드는 능력",
      "COP = 냉동효과 / 압축일",
      "카르노 사이클 COP = TL / (TH - TL)",
    ],
  },
  {
    id: 2,
    chapter: "2장",
    title: "냉매와 윤활유",
    keyPoints: [
      "냉매 구비조건: 증발잠열 큰 것, 임계온도 높은 것",
      "R-134a: 오존파괴지수(ODP)=0, 지구온난화지수(GWP)=1300",
      "R-410A: R-32/R-125 혼합냉매",
      "윤활유: 냉매와의 상용성, 유동점이 낮을 것",
    ],
  },
  {
    id: 3,
    chapter: "3장",
    title: "압축기",
    keyPoints: [
      "왕복동식: 피스톤 상하운동, 체적효율 중요",
      "스크류식: 양치형, 연속 압축, 용량제어 용이",
      "스크롤식: 소형, 저소음, 저진동",
      "원심식: 대용량, 서징(surging) 주의",
    ],
  },
  {
    id: 4,
    chapter: "4장",
    title: "응축기와 증발기",
    keyPoints: [
      "수냉식 응축기: 셸앤튜브, 이중관식",
      "공랭식 응축기: 자연대류, 강제대류",
      "증발식 응축기: 물의 증발잠열 이용",
      "만액식 vs 건식 증발기 차이점",
    ],
  },
  {
    id: 5,
    chapter: "5장",
    title: "공기조화 기초",
    keyPoints: [
      "공조 4요소: 온도, 습도, 기류, 청정도",
      "습공기선도 읽는 법: 건구온도, 습구온도, 노점온도",
      "현열비(SHF) = 현열 / 전열",
      "냉방부하: 외벽, 유리, 인체, 조명, 기기, 환기부하",
    ],
  },
  {
    id: 6,
    chapter: "6장",
    title: "덕트와 배관",
    keyPoints: [
      "덕트 설계: 등마찰손실법(가장 보편적)",
      "등속법, 정압재취법",
      "배관 시공: 트랩 설치(오일 반환), 경사 배관",
      "냉매 배관 재질: 동관(Cu) 사용",
    ],
  },
]

export interface WrongAnswer {
  id: number
  questionId: number
  question: string
  userAnswer: string
  correctAnswer: string
  addedAt: string
}
