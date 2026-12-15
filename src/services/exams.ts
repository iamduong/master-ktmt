import data from '../resource/kien_truc_may_tinh.json'

function plain(text: string) {
  return text.normalize('NFC').replace(/<katex latex="([^"]*)">.*?<\/katex>/gi, '$1')
    .replace(/<sup>/gi, '^').replace(/<\/?(?:p|sup|span)>/gi, ' ')
    .replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim()
}

const bank = data.results.map(row => ({
  id: row.id,
  text: plain(row.question).replace(/^câu\s*\d+\s*[.:)]\s*/i, ''),
  answer: row.answer,
  options: row.options.map(o =>
    plain(o.text).replace(/^[A-F][.)]\s*/i, '').replace(/\s*\*$/, '').trim()),
}))
export const questions = new Map(bank.map(q => [q.id, q]))
export const examSize = 50
export interface Exam {
  id: string
  started: number
  ids: string[]
  answers: (number | null)[]
}
export interface Result extends Exam { ended: number }

export function begin(): Exam {
  const pool = [...bank]
  for (let i = 0; i < examSize; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return { id: crypto.randomUUID(), started: Date.now(), ids: pool.slice(0, examSize).map(q => q.id), answers: Array(examSize).fill(null) }
}
export function stats(exam: Exam) {
  const correct = exam.ids.filter((id, i) => exam.answers[i] === questions.get(id)?.answer).length
  const skipped = exam.answers.filter(a => a === null).length
  const rate = correct / exam.ids.length * 100
  return { correct, skipped, wrong: exam.ids.length - correct - skipped, rate, score: rate / 10 }
}
export function duration(ms: number) {
  const seconds = Math.max(0, Math.floor(ms / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
const historyKey = 'ExamLab_History'
export const draftKey = 'ExamLab_Draff'

function isExam(row: Partial<Exam> | null): row is Exam {
  if (!row || typeof row.id !== 'string' || !Number.isFinite(row.started) ||
    !Array.isArray(row.ids) || row.ids.length !== examSize) return false
  const answers = row.answers
  return Array.isArray(answers) && answers.length === examSize && row.ids.every((id, i) => {
    const question = questions.get(id)
    const answer = answers[i]
    return question && (answer === null || Number.isInteger(answer) && question.options[answer] !== undefined)
  })
}

export function readDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey) ?? 'null')
    return isExam(draft) ? draft : null
  } catch {
    return null
  }
}

export function writeDraft(exam: Exam | null) {
  if (exam) localStorage.setItem(draftKey, JSON.stringify(exam))
  else localStorage.removeItem(draftKey)
}

export function load(): Result[] {
  const rows: unknown = JSON.parse(localStorage.getItem(historyKey) ?? '[]')
  if (!Array.isArray(rows) || !rows.every(r => isExam(r) && Number.isFinite((r as Result).ended))) {
    throw new Error('Lịch sử không hợp lệ.')
  }
  return rows
}
export function save(result: Result) {
  const history = [result, ...load().filter(row => row.id !== result.id)]
  localStorage.setItem(historyKey, JSON.stringify(history))
  return history
}

export function removeResult(id: string) {
  const remaining = load().filter(row => row.id !== id)
  localStorage.setItem(historyKey, JSON.stringify(remaining))
}
