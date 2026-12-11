import { useState } from 'react'
import { Coins, TrendingUp, TrendingDown, Gift, CheckCircle, ShoppingCart, Calendar, Search } from 'lucide-react'

interface PointsLog {
  id: number
  type: 'earn' | 'consume' | 'reward' | 'expire'
  typeName: string
  amount: number
  balance: number
  remark: string
  orderNo?: string
  time: string
}

const MOCK_LOGS: PointsLog[] = [
  { id: 1, type: 'earn', typeName: '消费获取', amount: 128, balance: 5128, remark: '泓盈商场购物消费', orderNo: 'SO20260810001', time: '2026-08-10 14:30:25' },
  { id: 2, type: 'consume', typeName: '积分兑换', amount: -200, balance: 5000, remark: '兑换满100减20优惠券', orderNo: 'PO20260810002', time: '2026-08-10 12:15:08' },
  { id: 3, type: 'reward', typeName: '活动奖励', amount: 500, balance: 5200, remark: '会员活动参与奖励', time: '2026-08-09 16:00:00' },
  { id: 4, type: 'earn', typeName: '签到奖励', amount: 5, balance: 4700, remark: '每日签到', time: '2026-08-09 08:00:12' },
  { id: 5, type: 'earn', typeName: '消费获取', amount: 56, balance: 4695, remark: '餐饮消费', orderNo: 'SO20260808003', time: '2026-08-08 19:25:33' },
  { id: 6, type: 'consume', typeName: '积分兑换', amount: -500, balance: 4639, remark: '兑换停车券', orderNo: 'PO20260808004', time: '2026-08-08 10:45:20' },
  { id: 7, type: 'reward', typeName: '新人礼包', amount: 200, balance: 5139, remark: '注册新人礼包奖励', time: '2026-08-07 10:20:00' },
  { id: 8, type: 'earn', typeName: '消费获取', amount: 320, balance: 4939, remark: '超市购物消费', orderNo: 'SO20260807005', time: '2026-08-07 15:30:45' },
  { id: 9, type: 'expire', typeName: '过期扣除', amount: -50, balance: 4619, remark: '季度过期积分扣除', time: '2026-08-06 00:00:00' },
  { id: 10, type: 'earn', typeName: '消费获取', amount: 88, balance: 4669, remark: '服装店消费', orderNo: 'SO20260805006', time: '2026-08-05 18:45:15' },
]

const FILTER_TABS = [
  { key: 'all', label: '全部' },
  { key: 'earn', label: '获取' },
  { key: 'consume', label: '消耗' },
  { key: 'reward', label: '奖励' },
  { key: 'expire', label: '过期' },
]

const TYPE_CONFIG: Record<string, { icon: React.ElementType; color: string; bgColor: string }> = {
  earn: { icon: TrendingUp, color: '#52c41a', bgColor: '#f6ffed' },
  consume: { icon: TrendingDown, color: '#fa541c', bgColor: '#fff2e8' },
  reward: { icon: Gift, color: '#722ed1', bgColor: '#f9f0ff' },
  expire: { icon: CheckCircle, color: '#8c8c8c', bgColor: '#f5f5f5' },
}

export default function PointsHistory() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [showSearch, setShowSearch] = useState(false)
  const [searchKeyword, setSearchKeyword] = useState('')

  const filteredLogs = MOCK_LOGS.filter(log => {
    if (activeFilter !== 'all' && log.type !== activeFilter) return false
    if (searchKeyword && !log.remark.includes(searchKeyword) && !log.orderNo?.includes(searchKeyword)) return false
    return true
  })

  const totalEarn = filteredLogs.filter(l => l.amount > 0).reduce((sum, l) => sum + l.amount, 0)
  const totalConsume = filteredLogs.filter(l => l.amount < 0).reduce((sum, l) => sum + Math.abs(l.amount), 0)

  return (
    <div className="page points-history-page">
      {/* Summary Cards */}
      <div className="summary-section">
        <div className="summary-card total">
          <div className="summary-label">当前积分</div>
          <div className="summary-value">5,128</div>
        </div>
        <div className="summary-row">
          <div className="summary-card earn">
            <TrendingUp size={20} />
            <div className="summary-info">
              <div className="summary-label">获取</div>
              <div className="summary-value small">+{totalEarn}</div>
            </div>
          </div>
          <div className="summary-card consume">
            <TrendingDown size={20} />
            <div className="summary-info">
              <div className="summary-label">消耗</div>
              <div className="summary-value small">-{totalConsume}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-section">
        <div className="filter-tabs">
          {FILTER_TABS.map(tab => (
            <button
              key={tab.key}
              className={`filter-tab ${activeFilter === tab.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="search-btn" onClick={() => setShowSearch(!showSearch)}>
          <Search size={18} />
        </button>
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="搜索备注或订单号"
            value={searchKeyword}
            onChange={e => setSearchKeyword(e.target.value)}
            className="search-input"
          />
        </div>
      )}

      {/* Log List */}
      <div className="log-list">
        {filteredLogs.length === 0 ? (
          <div className="empty-state">
            <Coins size={48} color="#d0d0d0" />
            <p>暂无积分记录</p>
          </div>
        ) : (
          filteredLogs.map(log => {
            const config = TYPE_CONFIG[log.type]
            const Icon = config.icon
            return (
              <div key={log.id} className="log-item">
                <div className="log-icon" style={{ background: config.bgColor, color: config.color }}>
                  <Icon size={20} />
                </div>
                <div className="log-info">
                  <div className="log-type">{log.typeName}</div>
                  <div className="log-remark">{log.remark}</div>
                  <div className="log-meta">
                    <span className="log-time">
                      <Calendar size={12} /> {log.time}
                    </span>
                    {log.orderNo && <span className="log-order">订单：{log.orderNo}</span>}
                  </div>
                </div>
                <div className={`log-amount ${log.amount > 0 ? 'positive' : 'negative'}`}>
                  {log.amount > 0 ? '+' : ''}{log.amount}
                  <div className="log-balance">余额 {log.balance}</div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Tips */}
      <div className="tips-section">
        <div className="tip-item">
          <CheckCircle size={14} />
          <span>积分有效期为12个月，到期将自动扣除</span>
        </div>
        <div className="tip-item">
          <CheckCircle size={14} />
          <span>每消费1元可获得1积分</span>
        </div>
      </div>

      <style>{`
        .points-history-page {
          min-height: 100vh;
          background: #f5f7fa;
          padding-bottom: 40px;
        }

        .summary-section {
          padding: 16px;
        }

        .summary-card {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        }

        .summary-card.total {
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          color: #fff;
          margin-bottom: 12px;
        }

        .summary-row {
          display: flex;
          gap: 12px;
        }

        .summary-card.earn, .summary-card.consume {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .summary-card.earn {
          color: #52c41a;
        }

        .summary-card.consume {
          color: #fa541c;
        }

        .summary-label {
          font-size: 12px;
          opacity: 0.8;
        }

        .summary-value {
          font-size: 28px;
          font-weight: 700;
        }

        .summary-value.small {
          font-size: 18px;
        }

        .summary-info {
          display: flex;
          flex-direction: column;
        }

        .filter-section {
          display: flex;
          align-items: center;
          padding: 0 16px;
          margin-bottom: 12px;
        }

        .filter-tabs {
          flex: 1;
          display: flex;
          gap: 8px;
        }

        .filter-tab {
          padding: 8px 14px;
          background: #fff;
          border: none;
          border-radius: 20px;
          font-size: 13px;
          color: #606266;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-tab.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: #fff;
        }

        .search-btn {
          width: 36px;
          height: 36px;
          background: #fff;
          border: none;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #606266;
          cursor: pointer;
          margin-left: 8px;
        }

        .search-bar {
          padding: 0 16px 12px;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #e0e0e0;
          border-radius: 10px;
          font-size: 14px;
          background: #fff;
          box-sizing: border-box;
        }

        .log-list {
          padding: 0 16px;
        }

        .log-item {
          display: flex;
          align-items: center;
          background: #fff;
          padding: 14px 16px;
          border-radius: 12px;
          margin-bottom: 10px;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
        }

        .log-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .log-info {
          flex: 1;
          margin: 0 12px;
          min-width: 0;
        }

        .log-type {
          font-size: 14px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 2px;
        }

        .log-remark {
          font-size: 12px;
          color: #606266;
          margin-bottom: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .log-meta {
          display: flex;
          gap: 12px;
          font-size: 11px;
          color: #909399;
        }

        .log-time, .log-order {
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .log-amount {
          text-align: right;
          flex-shrink: 0;
        }

        .log-amount.positive {
          color: #52c41a;
          font-size: 16px;
          font-weight: 600;
        }

        .log-amount.negative {
          color: #fa541c;
          font-size: 16px;
          font-weight: 600;
        }

        .log-balance {
          font-size: 11px;
          color: #909399;
          font-weight: normal;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          color: #909399;
        }

        .empty-state p {
          margin-top: 12px;
          font-size: 14px;
        }

        .tips-section {
          padding: 20px 16px 0;
        }

        .tip-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #909399;
          margin-bottom: 8px;
        }
      `}</style>
    </div>
  )
}
