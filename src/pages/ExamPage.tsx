import { useEffect, useState } from 'react'
import ExamView from '../components/ExamView'
import { Button } from '../components/ui/button'
import { begin, draftKey, examSize, readDraft, writeDraft, type Exam, type Result } from '../services/exams'

export default function ExamPage({ onFinish }: { onFinish: (result: Result) => void }) {
  const [draft, setDraft] = useState(readDraft)
  const [active, setActive] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.storageArea !== localStorage || (event.key !== draftKey && event.key !== null)) return
      const latest = readDraft()
      setDraft(latest)
      if (latest?.id !== draft?.id) setActive(false)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [draft?.id])

  function persist(next: Exam | null) {
    try {
      writeDraft(next)
      setDraft(next)
      setError('')
      return true
    } catch {
      setError('Không thể cập nhật bài đang làm trên thiết bị. Vui lòng thử lại.')
      return false
    }
  }

  function startNew() {
    if (readDraft() && !window.confirm('Bắt đầu bài mới sẽ thay thế bài đang làm. Bạn muốn tiếp tục?')) return
    if (persist(begin())) setActive(true)
  }

  function choose(index: number, answer: number) {
    const current = readDraft()
    if (!current || current.id !== draft?.id) {
      setDraft(current)
      setActive(false)
      return
    }
    persist({
      ...current,
      answers: current.answers.map((previous, i) => i === index ? answer : previous),
    })
  }

  function submit() {
    const current = readDraft()
    if (!current || current.id !== draft?.id) {
      setDraft(current)
      setActive(false)
      return
    }
    if (persist(null)) onFinish({ ...current, ended: Date.now() })
  }

  return <>
    {error && <p className="error" role="alert">{error}</p>}
    {active && draft ? <ExamView exam={draft} choose={choose} submit={submit}/> : <>
      <div className="page-title">
        <span className="eyebrow"><i/> Bài luyện tập</span>
        <h1>Kiến trúc máy tính</h1>
        <p>Mỗi bài mới gồm {examSize} câu ngẫu nhiên từ toàn bộ ngân hàng câu hỏi.</p>
      </div>
      <section className="panel question">
        <h2>{draft ? 'Bài thi đang làm' : 'Bắt đầu luyện tập'}</h2>
        {draft ? <>
          <p>Bắt đầu lúc {new Date(draft.started).toLocaleString('vi-VN')}</p>
          <p>Đã trả lời {draft.answers.filter(answer => answer !== null).length} / {draft.ids.length} câu</p>
        </> : <p>Bạn chưa có bài thi đang làm.</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          {draft && <Button onClick={() => setActive(true)}>Tiếp tục bài hiện tại</Button>}
          <Button variant={draft ? 'secondary' : 'primary'} onClick={startNew}>Bắt đầu làm bài mới</Button>
        </div>
      </section>
    </>}
  </>
}
