import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, X, Store, Gift, Calendar, ChevronRight, TrendingUp, ChevronLeft } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

interface SearchResult {
  id: number
  type: string
  name: string
  category?: string
  floor?: string
  tag?: string
  points?: number
  originalPrice?: number
  date?: string
  location?: string
}

interface SearchData {
  results: SearchResult[]
  hotKeywords: string[]
  historyKeywords: string[]
}

const TYPE_ICON: Record<string, typeof Store> = {
  merchant: Store,
  goods: Gift,
  activity: Calendar,
}

const TYPE_LABEL: Record<string, string> = {
  merchant: '商户',
  goods: '商品',
  activity: '活动',
}

export default function Search() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [data, setData] = useState<SearchData | null>(null)
  const [searched, setSearched] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    request
      .get<SearchData>('/capp/search')
      .then((d) => setData(d))
      .catch((e) => Toast.show({ content: (e as Error).message, icon: 'fail' }))
  }, [])

  async function doSearch(kw: string) {
    setKeyword(kw)
    if (!kw.trim()) {
      setSearched(false)
      return
    }
    try {
      const d = await request.get<SearchData>('/capp/search', { params: { keyword: kw } })
      setData(d)
      setSearched(true)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    }
  }

  const clearHistory = () => {
    if (data) {
      setData({ ...data, historyKeywords: [] })
    }
    Toast.show({ content: '已清空搜索历史' })
  }

  return (
    <div className="page search-page">
      {/* Search bar */}
      <header className="search-bar">
        <button className="search-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <div className="search-input-wrap">
          <SearchIcon size={16} className="search-input-icon" />
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            placeholder="搜索品牌 / 商品 / 活动"
            value={keyword}
            onChange={(e) => doSearch(e.target.value)}
          />
          {keyword && (
            <button className="search-clear" onClick={() => doSearch('')}>
              <X size={16} />
            </button>
          )}
        </div>
      </header>

      {/* Content */}
      <div className="search-body">
        {!searched ? (
          <>
            {/* Hot keywords */}
            {data?.hotKeywords?.length ? (
              <section className="section search-section">
                <div className="search-section-head">
                  <TrendingUp size={15} />
                  <span>热门搜索</span>
                </div>
                <div className="search-tags">
                  {data.hotKeywords.map((kw, i) => (
                    <button key={i} className="search-tag hot" onClick={() => doSearch(kw)}>
                      {kw}
                    </button>
                  ))}
                </div>
              </section>
            ) : null}

            {/* History keywords */}
            {data?.historyKeywords?.length ? (
              <section className="section search-section">
                <div className="search-section-head">
                  <span>搜索历史</span>
                  <button className="search-clear-btn" onClick={clearHistory}>
                    <X size={14} />
                    清空
                  </button>
                </div>
                <div className="search-tags">
                  {data.historyKeywords.map((kw, i) => (
                    <button key={i} className="search-tag" onClick={() => doSearch(kw)}>
                      {kw}
                    </button>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <>
            {/* Results */}
            <div className="search-result-count">
              共找到 {data?.results?.length ?? 0} 条结果
            </div>
            {data?.results?.length ? (
              data.results.map((r) => {
                const Icon = TYPE_ICON[r.type] || Store
                return (
                  <div key={`${r.type}-${r.id}`} className="search-result-item card">
                    <div className="search-result-icon">
                      <Icon size={18} />
                    </div>
                    <div className="search-result-info">
                      <div className="search-result-name-row">
                        <p className="search-result-name">{r.name}</p>
                        <span className="search-result-type">{TYPE_LABEL[r.type]}</span>
                      </div>
                      <p className="search-result-meta">
                        {r.category && <span>{r.category}</span>}
                        {r.floor && <span> · {r.floor}</span>}
                        {r.points && <span> · {r.points}金币</span>}
                        {r.location && <span> · {r.location}</span>}
                        {r.date && <span> · {r.date}</span>}
                      </p>
                    </div>
                    <ChevronRight size={16} className="search-result-arrow" />
                  </div>
                )
              })
            ) : (
              <div className="empty-state">
                <SearchIcon size={36} color="var(--ink-4)" />
                <span className="empty-text">未找到相关结果</span>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        .search-bar {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .search-back {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .search-input-wrap {
          flex: 1;
          display: flex; align-items: center; gap: 6px;
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 0 10px;
          height: 36px;
        }
        .search-input-icon { color: var(--text-muted); flex-shrink: 0; }
        .search-input {
          flex: 1; border: none; background: none; outline: none;
          font-size: 14px; color: var(--ink);
        }
        .search-clear {
          border: none; background: none; cursor: pointer;
          color: var(--text-muted); padding: 2px;
        }
        .search-body { padding: 12px; }
        .search-section { margin-bottom: 20px; }
        .search-section-head {
          display: flex; align-items: center; gap: 6px;
          font-size: 14px; font-weight: 600; color: var(--ink);
          margin-bottom: 12px;
        }
        .search-section-head button { margin-left: auto; }
        .search-clear-btn {
          display: flex; align-items: center; gap: 2px;
          font-size: 12px; color: var(--text-muted);
          border: none; background: none; cursor: pointer;
        }
        .search-tags {
          display: flex; flex-wrap: wrap; gap: 8px;
        }
        .search-tag {
          padding: 6px 14px;
          border-radius: 16px;
          background: var(--bg);
          border: 1px solid var(--line);
          font-size: 13px; color: var(--ink);
          cursor: pointer; transition: all .2s;
        }
        .search-tag.hot {
          background: var(--primary-soft);
          border-color: transparent;
          color: var(--primary);
        }
        .search-tag:active { transform: scale(.96); }
        .search-result-count {
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 10px;
        }
        .search-result-item {
          display: flex; align-items: center; gap: 12px;
          padding: 14px;
          margin-bottom: 8px;
        }
        .search-result-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .search-result-info { flex: 1; min-width: 0; }
        .search-result-name-row {
          display: flex; align-items: center; gap: 6px;
        }
        .search-result-name {
          font-size: 15px; font-weight: 600; color: var(--ink);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .search-result-type {
          font-size: 10px; color: var(--primary);
          background: var(--primary-soft);
          padding: 1px 6px; border-radius: 4px;
          flex-shrink: 0;
        }
        .search-result-meta {
          margin-top: 2px;
          font-size: 12px; color: var(--text-muted);
        }
        .search-result-arrow { color: var(--text-muted); flex-shrink: 0; }
      `}</style>
    </div>
  )
}
