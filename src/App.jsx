import { useState, useEffect } from 'react'
import './App.css'

const STORAGE_KEY = 'memos'

const CATEGORIES = [
  { value: '仕事', label: '仕事' },
  { value: '個人', label: '個人' },
  { value: 'アイデア', label: 'アイデア' },
]

function App() {
  const [memos, setMemos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch (e) {
      console.error('メモの読み込みに失敗しました', e)
      return []
    }
  })
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('仕事')
  const [filterCategory, setFilterCategory] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [searchKeyword, setSearchKeyword] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memos))
    } catch (e) {
      console.error('メモの保存に失敗しました', e)
    }
  }, [memos])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    if (editingId) {
      setMemos(memos.map(memo =>
        memo.id === editingId
          ? { ...memo, title: title.trim(), content: content.trim(), category, updatedAt: Date.now() }
          : memo
      ))
      setEditingId(null)
    } else {
      const newMemo = {
        id: crypto.randomUUID(),
        title: title.trim(),
        content: content.trim(),
        category,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
      setMemos([newMemo, ...memos])
    }
    setTitle('')
    setContent('')
    setCategory('仕事')
  }

  const handleEdit = (memo) => {
    setEditingId(memo.id)
    setTitle(memo.title)
    setContent(memo.content)
    setCategory(memo.category || '仕事')
  }

  const handleCancel = () => {
    setEditingId(null)
    setTitle('')
    setContent('')
    setCategory('仕事')
  }

  const filteredMemos = memos.filter(memo => {
    if (filterCategory && memo.category !== filterCategory) return false
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.trim().toLowerCase()
      return memo.title.toLowerCase().includes(keyword) || memo.content.toLowerCase().includes(keyword)
    }
    return true
  })

  const handleDelete = (id) => {
    setMemos(memos.filter(memo => memo.id !== id))
    if (editingId === id) handleCancel()
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('ja-JP', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit',
    })
  }

  return (
    <div className="app">
      <h1>メモアプリ</h1>

      <form className="memo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="input-title"
          placeholder="タイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="input-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map(cat => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
        <textarea
          className="input-content"
          placeholder="メモの内容を入力..."
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? '更新' : '追加'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              キャンセル
            </button>
          )}
        </div>
      </form>

      <div className="search-bar">
        <input
          type="text"
          className="input-search"
          placeholder="キーワードで検索..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>

      <div className="filter-bar">
        <button
          className={`filter-btn${filterCategory === null ? ' active' : ''}`}
          onClick={() => setFilterCategory(null)}
        >
          すべて
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.value}
            className={`filter-btn${filterCategory === cat.value ? ' active' : ''}`}
            onClick={() => setFilterCategory(filterCategory === cat.value ? null : cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {filteredMemos.length === 0 ? (
        <p className="empty">
          {memos.length === 0
            ? 'メモがありません。上のフォームから追加してください。'
            : '該当するメモがありません。'}
        </p>
      ) : (
        <div className="memo-list">
          {filteredMemos.map(memo => (
            <div key={memo.id} className="memo-card">
              <div className="memo-header">
                <h2 className="memo-title">{memo.title}</h2>
                <div className="memo-actions">
                  <button className="btn-icon" onClick={() => handleEdit(memo)} title="編集">&#9998;</button>
                  <button className="btn-icon btn-icon-delete" onClick={() => handleDelete(memo.id)} title="削除">&times;</button>
                </div>
              </div>
              {memo.content && <p className="memo-content">{memo.content}</p>}
              <div className="memo-footer">
                {memo.category && <span className={`category-badge category-${memo.category}`}>{memo.category}</span>}
                <span className="memo-date">{formatDate(memo.updatedAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
