import { History } from '../components/Dashboard'
import type { Result } from '../services/exams'

export default function HistoryPage({ history, onDelete }: {
  history: Result[]
  onDelete: (row: Result) => void
}) {
  return <>
    <div className="page-title">
      <span className="eyebrow"><i/> Không gian học tập</span>
      <h1>Lịch sử</h1>
      <p>Tất cả các bài thi đã hoàn thành của bạn.</p>
    </div>
    <History history={history} onDelete={onDelete}/>
  </>
}
