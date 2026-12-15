import { Link, useParams } from 'react-router-dom'
import { Review } from '../components/ExamView'
import type { Result } from '../services/exams'

export default function ResultPage({ history }: { history: Result[] }) {
  const { uuid } = useParams()
  const result = history.find(row => row.id === uuid)
  if (result) return <Review result={result}/>
  return <div className="page-title">
    <h1>Không tìm thấy bài thi</h1>
    <p>Bài thi này không có trong lịch sử trên thiết bị của bạn.</p>
    <Link className="link" to="/lich-su">Về lịch sử</Link>
  </div>
}
