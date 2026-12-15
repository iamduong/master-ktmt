import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useMatch, useNavigate } from 'react-router-dom'
import { FiBookOpen, FiChevronRight, FiClock, FiCpu, FiEdit3, FiGrid, FiHome, FiLayers, FiMonitor } from 'react-icons/fi'
import Dashboard from './components/Dashboard'
import ExamPage from './pages/ExamPage'
import HistoryPage from './pages/HistoryPage'
import ResultPage from './pages/ResultPage'
import { load, readDraft, removeResult, save, type Result } from './services/exams'
import './App.css'

const nav = [
  { path: '/', label: 'Trang chủ', icon: FiGrid },
  { path: '/bai-thi', label: 'Làm bài thi', icon: FiEdit3 },
  { path: '/lich-su', label: 'Lịch sử', icon: FiClock },
]

export default function App() {
  const [initial] = useState(() => {
    try { return { history: load(), error: '' } }
    catch { return { history: [], error: 'Không thể đọc lịch sử thi trên trình duyệt này.' } }
  })
  const [history, setHistory] = useState<Result[]>(initial.history)
  const [error, setError] = useState(initial.error)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const detail = useMatch('/lich-su/:uuid')
  const title = detail ? 'Chi tiết bài thi' :
    nav.find(item => item.path === (pathname.replace(/\/$/, '') || '/'))?.label ?? 'Không tìm thấy trang'
  useEffect(() => {
    document.title = `${title} · ExamLab`
    window.scrollTo(0, 0)
  }, [pathname, title])

  function deleteResult(row: Result) {
    try {
      removeResult(row.id)
      setHistory(previous => previous.filter(item => item.id !== row.id))
      setError('')
    } catch {
      setError('Không thể xóa bài thi khỏi lịch sử. Vui lòng thử lại.')
    }
  }

  function finish(result: Result) {
    try {
      setHistory(save(result))
      setError('')
    } catch {
      setHistory(previous => [result, ...previous])
      setError('Không thể lưu lịch sử trên thiết bị. Kết quả chỉ có trong phiên này.')
    }
    navigate(`/lich-su/${result.id}`, { replace: true })
  }

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span><FiLayers/></span>ExamLab<b>.</b></div>
      <div className="side-content">
        <div className="side-label">Không gian làm việc</div>
        <nav>{nav.map(({ path, label, icon: Icon }) =>
          <NavLink key={path} to={path} end={path === '/'}><Icon/>{label}</NavLink>
        )}</nav>
      </div>
      <div className="side-bottom"><FiMonitor/><div><strong>Không gian cá nhân</strong><small>Lưu trên thiết bị</small></div></div>
    </aside>
    <div className="workspace">
      <header>
        <div className="crumb"><FiHome/><FiChevronRight/>{title}</div>
        <div className="header-subject"><FiCpu/> Kiến trúc máy tính</div>
      </header>
      <main>
        {error && <p className="error" role="alert">{error}</p>}
        <Routes>
          <Route path="/" element={<Dashboard history={history} onDelete={deleteResult} active={!!readDraft()}/>}/>
          <Route path="/bai-thi" element={<ExamPage onFinish={finish}/>}/>
          <Route path="/lich-su" element={<HistoryPage history={history} onDelete={deleteResult}/>}/>
          <Route path="/lich-su/:uuid" element={<ResultPage history={history}/>}/>
          <Route path="*" element={<div className="page-title"><h1>Không tìm thấy trang</h1><Link className="link" to="/">Về trang chủ</Link></div>}/>
        </Routes>
        <footer><FiBookOpen/> ExamLab <span>Không gian luyện thi trắc nghiệm</span></footer>
      </main>
    </div>
  </div>
}
