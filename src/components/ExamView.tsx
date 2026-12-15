import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiCheck, FiClock } from 'react-icons/fi'
import { duration, questions, stats, type Exam, type Result } from '../services/exams'
import { Button } from './ui/button'

export function Review({ result }: { result: Result }) {
  const s = stats(result)
  return <><Link className="back" to="/lich-su"><FiArrowLeft /> Lịch sử</Link><div className="page-title"><span className="eyebrow"><i /> Kết quả bài thi</span><h1>Kiến trúc máy tính</h1><p>{new Date(result.ended).toLocaleString('vi-VN')} · Thời lượng {duration(result.ended - result.started)}</p></div>
    <div className="panel summary"><strong>{s.score.toFixed(1)} / 10 điểm</strong><span>Đúng: {s.correct}</span><span>Sai: {s.wrong}</span><span>Bỏ trống: {s.skipped}</span><span>Chính xác: {s.rate}%</span></div>
    {result.ids.map((id, i) => {
      const question = questions.get(id)!
      const selected = result.answers[i]
      return <article className="panel question" key={id}>
        <span className="eyebrow">Câu {i + 1}</span>
        <h2>{question.text}</h2>
        {question.options.map((option, index) => {
          let state = ''
          if (index === question.answer) state = selected === null ? 'skipped' : 'correct'
          else if (index === selected) state = 'wrong'
          return <div key={index} className={`option ${state}`}>
            <b>{String.fromCharCode(65 + index)}</b>
            <span>{option}</span>
          </div>
        })}
      </article>
    })}</>
}
export default function ExamView({ exam, choose, submit }: { exam: Exam; choose: (i: number, a: number) => void; submit: () => void }) {
  const [index, setIndex] = useState(0)
  const [now, setNow] = useState(Date.now)
  const dialog = useRef<HTMLDialogElement>(null)
  function requestSubmit() { dialog.current?.showModal() }
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer) }, [])
  const q = questions.get(exam.ids[index])!
  const done = exam.answers.filter(a => a !== null).length
  return <><div className="page-title"><span className="eyebrow"><i /> Bài luyện tập</span><h1>Kiến trúc máy tính</h1><p>Chọn một đáp án cho mỗi câu hỏi.</p></div><div className="exam-layout">
    <article className="panel question"><div className="row"><span className="eyebrow">Câu {index + 1} / {exam.ids.length}</span><span className="badge"><FiClock /> {duration(now - exam.started)}</span></div><h2>{q.text}</h2>{q.options.map((o, j) => <button aria-pressed={exam.answers[index] === j} className={`option ${exam.answers[index] === j ? 'selected' : ''}`} key={j} onClick={() => choose(index, j)}><b>{String.fromCharCode(65 + j)}</b>{o}</button>)}<div className="controls"><Button variant="secondary" disabled={!index} onClick={() => setIndex(index - 1)}><FiArrowLeft /> Câu trước</Button>{index < exam.ids.length - 1 ? <Button variant="secondary" onClick={() => setIndex(index + 1)}>Câu sau <FiArrowRight /></Button> : <Button onClick={requestSubmit}>Nộp bài</Button>}</div></article>
    <aside className="panel navigator"><h2>Tiến độ làm bài</h2><p>{done} / {exam.ids.length} câu đã trả lời</p><progress aria-label="Số câu đã trả lời" value={done} max={exam.ids.length} /><div className="number-grid">{exam.ids.map((id, i) => <button key={id} aria-label={`Câu ${i + 1}${exam.answers[i] !== null ? ', đã trả lời' : ''}`} aria-current={i === index ? 'step' : undefined} className={`${exam.answers[i] !== null ? 'answered' : ''} ${i === index ? 'current' : ''}`} onClick={() => setIndex(i)}>{i + 1}</button>)}</div><Button onClick={requestSubmit}><FiCheck /> Nộp bài</Button></aside></div>
    <dialog ref={dialog} className="confirm" aria-label="Xác nhận nộp bài"><h2>Nộp bài thi?</h2><p>{done === exam.ids.length ? 'Bạn đã trả lời tất cả câu hỏi.' : `Bạn còn ${exam.ids.length - done} câu chưa trả lời.`} Bạn sẽ xem được kết quả ngay sau khi nộp.</p><div className="controls"><Button variant="secondary" onClick={() => dialog.current?.close()}>Làm tiếp</Button><Button onClick={submit}>Xác nhận nộp</Button></div></dialog></>
}
