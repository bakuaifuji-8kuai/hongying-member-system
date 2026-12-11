import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ticket, ChevronRight, Clock, CheckCircle, XCircle, Gift, Users, Store, Calendar } from 'lucide-react'
import { Toast } from 'antd-mobile'

interface VoucherTier {
  threshold: number
  discount: number
  label: string
}

interface Voucher {
  id: number
  name: string
  code: string
  image: string
  tiers: VoucherTier[]
  status: 'ongoing' | 'ended' | 'upcoming'
  statusText: string
  startDate: string
  endDate: string
  store: string
  category: string
  claimedCount: number
  usedCount: number
  description: string
}

const MOCK_VOUCHERS: Voucher[] = [
  {
    id: 1,
    name: '泓盈商场购物团抵券',
    code: 'TV20260801001',
    image: 'shopping',
    tiers: [
      { threshold: 500, discount: 30, label: '团500抵30' },
      { threshold: 1000, discount: 80, label: '团1000抵80' },
      { threshold: 2000, discount: 200, label: '团2000抵200' },
    ],
    status: 'ongoing',
    statusText: '进行中',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    store: '泓盈商场(常兴店)',
    category: '购百',
    claimedCount: 128,
    usedCount: 56,
    description: '全场通用，可与店内其他优惠同享',
  },
  {
    id: 2,
    name: '餐饮美食团抵券',
    code: 'TV20260801002',
    image: 'food',
    tiers: [
      { threshold: 200, discount: 20, label: '团200抵20' },
      { threshold: 500, discount: 60, label: '团500抵60' },
    ],
    status: 'ongoing',
    statusText: '进行中',
    startDate: '2026-08-05',
    endDate: '2026-09-05',
    store: '泓盈商场(购物公园店)',
    category: '餐饮',
    claimedCount: 89,
    usedCount: 32,
    description: '餐饮专区指定商户适用',
  },
  {
    id: 3,
    name: '超市日用团抵券',
    code: 'TV20260701003',
    image: 'grocery',
    tiers: [
      { threshold: 300, discount: 20, label: '团300抵20' },
      { threshold: 800, discount: 60, label: '团800抵60' },
      { threshold: 1500, discount: 150, label: '团1500抵150' },
    ],
    status: 'ended',
    statusText: '已结束',
    startDate: '2026-07-01',
    endDate: '2026-07-31',
    store: '泓盈商场(中心店)',
    category: '超市',
    claimedCount: 256,
    usedCount: 198,
    description: '超市全场通用',
  },
  {
    id: 4,
    name: '黄金珠宝团抵券',
    code: 'TV20260901004',
    image: 'jewelry',
    tiers: [
      { threshold: 2000, discount: 100, label: '团2000抵100' },
      { threshold: 5000, discount: 300, label: '团5000抵300' },
    ],
    status: 'upcoming',
    statusText: '待发布',
    startDate: '2026-09-01',
    endDate: '2026-09-30',
    store: '泓盈商场(常兴店)',
    category: '珠宝',
    claimedCount: 0,
    usedCount: 0,
    description: '黄金珠宝专区适用，限量发售',
  },
]

const STATUS_TABS = [
  { key: 'all', label: '全部' },
  { key: 'ongoing', label: '进行中' },
  { key: 'ended', label: '已结束' },
]

const IMAGE_GRADIENTS: Record<string, string> = {
  shopping: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  food: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  grocery: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  jewelry: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
}

export default function GroupVoucher() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null)

  const filteredVouchers = MOCK_VOUCHERS.filter(v => {
    if (activeTab === 'all') return true
    return v.status === activeTab
  })

  const handleVoucherClick = (voucher: Voucher) => {
    setSelectedVoucher(voucher)
  }

  const handleClaim = (voucher: Voucher, tier: VoucherTier) => {
    if (voucher.status !== 'ongoing') {
      Toast.show({ content: '活动未在进行中', icon: 'none' })
      return
    }
    Toast.show({ content: `领取成功！${tier.label}`, icon: 'success' })
    setSelectedVoucher(null)
  }

  const getStatusIcon = (status: Voucher['status']) => {
    switch (status) {
      case 'ongoing': return <CheckCircle size={14} />
      case 'ended': return <XCircle size={14} />
      default: return <Clock size={14} />
    }
  }

  const getStatusColor = (status: Voucher['status']) => {
    switch (status) {
      case 'ongoing': return '#52c41a'
      case 'ended': return '#999'
      default: return '#faad14'
    }
  }

  return (
    <div className="page group-voucher-page">
      {/* Header */}
      <div className="page-header">
        <div className="header-bg" />
        <div className="header-content">
          <div className="header-title">
            <Ticket size={22} />
            <span>团抵券专区</span>
          </div>
          <div className="header-subtitle">组团更优惠，满额立减</div>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="tabs-container">
        {STATUS_TABS.map(tab => (
          <button
            key={tab.key}
            className={`tab-item ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Voucher List */}
      <div className="voucher-list">
        {filteredVouchers.length === 0 ? (
          <div className="empty-state">
            <Ticket size={48} color="#d0d0d0" />
            <p>暂无相关团抵券</p>
          </div>
        ) : (
          filteredVouchers.map(voucher => (
            <div key={voucher.id} className="voucher-card" onClick={() => handleVoucherClick(voucher)}>
              <div className="voucher-image" style={{ background: IMAGE_GRADIENTS[voucher.image] || IMAGE_GRADIENTS.shopping }}>
                <Gift size={32} color="#fff" />
                <div className="voucher-status" style={{ background: getStatusColor(voucher.status) }}>
                  {getStatusIcon(voucher.status)}
                  <span>{voucher.statusText}</span>
                </div>
              </div>
              <div className="voucher-info">
                <div className="voucher-name">{voucher.name}</div>
                <div className="voucher-meta">
                  <span className="meta-item">
                    <Store size={12} /> {voucher.store}
                  </span>
                  <span className="meta-item">
                    <Calendar size={12} /> {voucher.startDate} 至 {voucher.endDate}
                  </span>
                </div>
                <div className="voucher-tiers">
                  {voucher.tiers.map((tier, idx) => (
                    <span key={idx} className="tier-tag">
                      {tier.label}
                    </span>
                  ))}
                </div>
                <div className="voucher-stats">
                  <span>已领取 {voucher.claimedCount}</span>
                  <span>已使用 {voucher.usedCount}</span>
                </div>
              </div>
              <ChevronRight className="card-arrow" size={18} />
            </div>
          ))
        )}
      </div>

      {/* Voucher Detail Modal */}
      {selectedVoucher && (
        <div className="modal-overlay" onClick={() => setSelectedVoucher(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{selectedVoucher.name}</div>
              <button className="modal-close" onClick={() => setSelectedVoucher(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-image" style={{ background: IMAGE_GRADIENTS[selectedVoucher.image] || IMAGE_GRADIENTS.shopping }}>
                <Gift size={48} color="#fff" />
              </div>

              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">活动编码</span>
                  <span className="detail-value">{selectedVoucher.code}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">活动时间</span>
                  <span className="detail-value">{selectedVoucher.startDate} 至 {selectedVoucher.endDate}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">适用门店</span>
                  <span className="detail-value">{selectedVoucher.store}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">活动业态</span>
                  <span className="detail-value">{selectedVoucher.category}</span>
                </div>
              </div>

              <div className="detail-desc">
                <p>{selectedVoucher.description}</p>
              </div>

              <div className="tiers-section">
                <h4>选择挡位</h4>
                <div className="tiers-list">
                  {selectedVoucher.tiers.map((tier, idx) => (
                    <div key={idx} className="tier-card">
                      <div className="tier-info">
                        <div className="tier-threshold">
                          满 <strong>¥{tier.threshold}</strong> 可用
                        </div>
                        <div className="tier-discount">
                          立减 <strong>¥{tier.discount}</strong>
                        </div>
                      </div>
                      <button
                        className="claim-btn"
                        onClick={() => handleClaim(selectedVoucher, tier)}
                        disabled={selectedVoucher.status !== 'ongoing'}
                      >
                        {selectedVoucher.status === 'ongoing' ? '立即领取' : '已结束'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="usage-tips">
                <h4>使用说明</h4>
                <ul>
                  <li>领取后7天内有效</li>
                  <li>单笔消费满对应金额可使用</li>
                  <li>不可与其他优惠同享</li>
                  <li>仅限指定门店使用</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .group-voucher-page {
          min-height: 100vh;
          background: #f5f7fa;
          padding-bottom: 40px;
        }

        .page-header {
          position: relative;
          padding: 32px 20px 40px;
          overflow: hidden;
        }

        .header-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .header-content {
          position: relative;
          z-index: 1;
          color: #fff;
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 20px;
          font-weight: 600;
        }

        .header-subtitle {
          margin-top: 6px;
          font-size: 13px;
          opacity: 0.9;
        }

        .tabs-container {
          display: flex;
          background: #fff;
          padding: 0 16px;
          margin: -20px 16px 0;
          border-radius: 12px 12px 0 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          position: relative;
          z-index: 2;
        }

        .tab-item {
          flex: 1;
          padding: 14px 0;
          background: none;
          border: none;
          font-size: 15px;
          color: #606266;
          cursor: pointer;
          position: relative;
          transition: color 0.2s;
        }

        .tab-item.active {
          color: #667eea;
          font-weight: 600;
        }

        .tab-item.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 30px;
          height: 3px;
          background: #667eea;
          border-radius: 2px;
        }

        .voucher-list {
          padding: 0 16px;
        }

        .voucher-card {
          display: flex;
          align-items: center;
          background: #fff;
          margin-bottom: 12px;
          border-radius: 16px;
          padding: 14px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
          cursor: pointer;
          transition: transform 0.2s;
        }

        .voucher-card:active {
          transform: scale(0.98);
        }

        .voucher-image {
          width: 80px;
          height: 80px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          flex-shrink: 0;
          position: relative;
        }

        .voucher-status {
          position: absolute;
          top: -6px;
          right: -6px;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 2px 6px;
          border-radius: 10px;
          font-size: 10px;
          color: #fff;
        }

        .voucher-info {
          flex: 1;
          margin: 0 12px;
          min-width: 0;
        }

        .voucher-name {
          font-size: 15px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 6px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .voucher-meta {
          display: flex;
          gap: 12px;
          margin-bottom: 6px;
          font-size: 12px;
          color: #909399;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .voucher-tiers {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          margin-bottom: 6px;
        }

        .tier-tag {
          background: linear-gradient(135deg, #fff7e6 0%, #ffe7ba 100%);
          color: #d46b08;
          padding: 3px 8px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 500;
        }

        .voucher-stats {
          display: flex;
          gap: 16px;
          font-size: 11px;
          color: #c0c4cc;
        }

        .card-arrow {
          color: #c0c4cc;
          flex-shrink: 0;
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

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: flex-end;
          z-index: 1000;
        }

        .modal-content {
          width: 100%;
          background: #fff;
          border-radius: 20px 20px 0 0;
          max-height: 85vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 20px;
          border-bottom: 1px solid #f0f0f0;
        }

        .modal-title {
          font-size: 17px;
          font-weight: 600;
          color: #303133;
        }

        .modal-close {
          background: none;
          border: none;
          font-size: 24px;
          color: #999;
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .detail-image {
          width: 100%;
          height: 120px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .detail-section {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 14px;
          margin-bottom: 14px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          font-size: 13px;
        }

        .detail-label {
          color: #909399;
        }

        .detail-value {
          color: #303133;
        }

        .detail-desc {
          background: #fffbe6;
          border-radius: 12px;
          padding: 12px 14px;
          margin-bottom: 16px;
        }

        .detail-desc p {
          margin: 0;
          font-size: 13px;
          color: #614700;
          line-height: 1.6;
        }

        .tiers-section {
          margin-bottom: 16px;
        }

        .tiers-section h4 {
          margin: 0 0 10px;
          font-size: 15px;
          color: #303133;
        }

        .tiers-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .tier-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #f8f9fa;
          border-radius: 12px;
          padding: 14px;
        }

        .tier-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .tier-threshold {
          font-size: 14px;
          color: #606266;
        }

        .tier-threshold strong {
          color: #303133;
        }

        .tier-discount {
          font-size: 18px;
          color: #f56c6c;
          font-weight: 600;
        }

        .tier-discount strong {
          font-size: 22px;
        }

        .claim-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: #fff;
          border: none;
          border-radius: 20px;
          padding: 8px 20px;
          font-size: 14px;
          cursor: pointer;
        }

        .claim-btn:disabled {
          background: #dcdfe6;
          cursor: not-allowed;
        }

        .usage-tips {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 14px;
        }

        .usage-tips h4 {
          margin: 0 0 10px;
          font-size: 14px;
          color: #303133;
        }

        .usage-tips ul {
          margin: 0;
          padding-left: 18px;
          font-size: 12px;
          color: #909399;
          line-height: 1.8;
        }
      `}</style>
    </div>
  )
}
