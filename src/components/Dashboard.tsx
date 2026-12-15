import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiActivity, FiArrowRight, FiAward, FiBarChart2, FiBookOpen, FiCheckCircle, FiClock, FiCopy, FiFileText, FiFolder, FiLayers, FiPlay, FiTarget } from 'react-icons/fi'
import { duration, examSize, stats, type Result } from '../services/exams'
import Processor from './Processor'
import { Button } from './ui/button'

interface HistoryProps {
  history: Result[]
  onDelete: (row: Result) => void
}

export function History({ history, onDelete }: HistoryProps) {
  const [requestedPage, setPage] = useState(0)
  const [pendingDelete, setPendingDelete] = useState<Result | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  function requestDelete(row: Result) {
    setPendingDelete(row)
    dialog.current?.showModal()
  }
  function confirmDelete() {
    dialog.current?.close()
    if (pendingDelete) onDelete(pendingDelete)
  }
  const page = Math.min(requestedPage, Math.max(0, Math.ceil(history.length / 8) - 1))
  return <section className="panel history">
    <div className="section-heading"><div className="section-icon"><FiClock/></div><div><h2>Lịch sử</h2><p>Xem lại kết quả và chi tiết các lần thi.</p></div><span className="badge ml-auto">{history.length} bài thi</span></div>
    {history.length ? <><div className="table-wrap"><table><thead><tr>{['Bài thi','Thời điểm nộp','Thời lượng','Đúng / Sai / Bỏ trống','Điểm','Chính xác',''].map(t=><th key={t}>{t}</th>)}</tr></thead>
      <tbody>{history.slice(page*8,page*8+8).map((r,i)=>{const s=stats(r); return <tr key={r.id}><td>Lần {history.length-page*8-i}</td><td>{new Date(r.ended).toLocaleString('vi-VN')}</td><td>{duration(r.ended-r.started)}</td><td>{s.correct} / {s.wrong} / {s.skipped}</td><td>{s.score.toFixed(1)}</td><td>{s.rate}%</td><td>
        <div className="flex items-center gap-3">
          <Button asChild><Link to={`/lich-su/${r.id}`}>Chi tiết</Link></Button>
          <Button variant="secondary" aria-label={`Xóa bài thi lần ${history.length-page*8-i}`} onClick={()=>requestDelete(r)}>Xóa</Button>
        </div>
      </td></tr>})}</tbody></table></div>
      {history.length>8 && <div className="controls"><Button variant="secondary" disabled={!page} onClick={()=>setPage(page-1)}>Trước</Button>Trang {page+1}<Button variant="secondary" disabled={(page+1)*8>=history.length} onClick={()=>setPage(page+1)}>Sau</Button></div>}</> :
      <div className="empty"><div className="empty-art"><FiFolder/><FiFileText/></div><h3>Chưa có bài thi nào</h3><p>Hoàn thành bài thi đầu tiên để xem kết quả tại đây.</p></div>}
    <dialog ref={dialog} className="confirm" aria-labelledby="delete-title" onClose={()=>setPendingDelete(null)}>
      <h2 id="delete-title">Xóa kết quả bài thi?</h2>
      <p>{pendingDelete && `Kết quả bài thi nộp lúc ${new Date(pendingDelete.ended).toLocaleString('vi-VN')} sẽ bị xóa khỏi lịch sử.`}</p>
      <div className="controls">
        <Button variant="secondary" onClick={()=>dialog.current?.close()}>Hủy</Button>
        <Button variant="danger" onClick={confirmDelete}>Xác nhận xóa</Button>
      </div>
    </dialog>
  </section>
}

export default function Dashboard({history, onDelete, active}: HistoryProps & {active:boolean}) {
  const results = history.map(stats)
  const count = history.length
  const avg = count ? results.reduce((n,s)=>n+s.rate,0)/count : 0
  const metrics = [
    {icon:FiCopy,title:'Bài thi đã làm',value:count,unit:'bài thi',color:'blue'},
    {icon:FiTarget,title:'Độ chính xác',value:Math.round(avg),unit:'%',color:'green'},
    {icon:FiBarChart2,title:'Điểm trung bình',value:(avg/10).toFixed(1),unit:'/ 10',color:'violet'},
    {icon:FiAward,title:'Điểm cao nhất',value:results.reduce((m,s)=>Math.max(m,s.score),0).toFixed(1),unit:'/ 10',color:'gold'},
  ]
  return <>
    <div className="page-title"><span className="eyebrow"><i/> Không gian học tập</span><h1>Tổng quan</h1><p>Theo dõi kết quả và tiếp tục hành trình ôn luyện của bạn.</p></div>
    <section className="hero"><Processor/><div className="hero-copy"><span className="hero-label"><FiLayers/> Học phần</span><h2>Kiến trúc máy tính</h2><p>Luyện tập kiến thức qua các đề thi trắc nghiệm ngẫu nhiên.</p><div className="hero-meta"><span><FiBookOpen/>{examSize} câu hỏi / đề</span><b/><span><FiCheckCircle/>Chấm điểm tự động</span></div><Button asChild><Link to="/bai-thi"><FiPlay/>{active?'Tiếp tục làm bài':'Bắt đầu làm bài'}<FiArrowRight/></Link></Button></div></section>
    <div className="subheading"><FiActivity/><h2>Thống kê học tập</h2></div>
    <div className="metrics">{metrics.map(({icon:Icon,title,value,unit,color})=><div className="panel metric" key={title}><span className={`metric-icon ${color}`}><Icon/></span><span className="metric-title">{title}</span><div><strong>{value}</strong> <small>{unit}</small></div></div>)}</div>
    <History history={history} onDelete={onDelete}/>
  </>
}
