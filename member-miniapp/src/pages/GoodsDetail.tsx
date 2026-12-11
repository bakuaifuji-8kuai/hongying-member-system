import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Gift, Coins, ChevronLeft, Package, CheckCircle2, CreditCard, Clock, MapPin, Copy, QrCode, AlertCircle } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request, { getUserInfo } from '../services/request'

interface GoodsDetailItem {
  label: string
  value: string
}

interface GoodsData {
  id: number
  name: string
  points: number
  cash?: number
  originalPrice: number
  stock: number
  category: string
  description: string
  details: GoodsDetailItem[]
  images: string[]
  giftType: 'physical' | 'coupon' | 'parking'
  exchangeMode: 'pure_points' | 'mixed'
  couponInfo?: {
    usageInstructions: string[]
    expireDate: string
    merchantList?: string[]
  }
  parkingInfo?: {
    validHours: number
    parkingLot: string
    expireDate: string
  }
}

const MOCK_GOODS: GoodsData = {
  id: 1,
  name: '满100减20优惠券',
  points: 200,
  cash: 0,
  originalPrice: 20,
  stock: 1000,
  category: '优惠券',
  description: '泓盈商场通用券，全场大部分商户可使用，单笔消费满100元即可抵扣20元，有效期长达6个月。',
  details: [
    { label: '适用范围', value: '全场通用' },
    { label: '有效期', value: '6个月' },
    { label: '最低消费', value: '100元' },
    { label: '使用限制', value: '不与其他优惠同享' },
  ],
  images: [],
  giftType: 'coupon',
  exchangeMode: 'pure_points',
  couponInfo: {
    usageInstructions: [
      '1. 本券仅限泓盈商场内商户使用',
      '2. 单笔消费满100元可使用本券',
      '3. 本券不与其他优惠同享',
      '4. 有效期内可使用，过期作废',
      '5. 优惠券兑换后不支持退换',
    ],
    expireDate: '2026-12-31',
    merchantList: ['泓盈商场全场商户', '泓盈超市', '泓盈餐饮广场'],
  },
}

export default function GoodsDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [data, setData] = useState<GoodsData | null>(null)
  const [loading, setLoading] = useState(false)
  const [showExchangeModal, setShowExchangeModal] = useState(false)
  const userCoins = getUserInfo()?.points ?? 0

  useEffect(() => {
    // 使用mock数据
    setData(MOCK_GOODS)
    if (id) {
      request
        .get<unknown, GoodsData>(`/capp/goods-detail/${id}`)
        .then((d) => setData(d))
        .catch((e) => console.error(e))
    }
  }, [id])

  const getGiftTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      physical: '实物礼品',
      coupon: '优惠券',
      parking: '停车券',
    }
    return map[type] || type
  }

  const getGiftTypeColor = (type: string) => {
    const map: Record<string, string> = {
      physical: '#faad14',
      coupon: '#52c41a',
      parking: '#1890ff',
    }
    return map[type] || '#999'
  }

  const checkCanExchange = () => {
    if (!data) return { canExchange: false, reason: '商品信息加载中' }
    if (userCoins < data.points) {
      return { canExchange: false, reason: `积分不足，需要${data.points}积分` }
    }
    if (data.exchangeMode === 'mixed' && data.cash) {
      return { canExchange: true, reason: '' }
    }
    return { canExchange: true, reason: '' }
  }

  const handleExchangeClick = () => {
    const check = checkCanExchange()
    if (!check.canExchange) {
      Toast.show({ content: check.reason, icon: 'fail' })
      return
    }
    setShowExchangeModal(true)
  }

  const handleConfirmExchange = async () => {
    if (loading || !data) return
    setLoading(true)
    try {
      const res = await request.post<unknown, { message: string; orderNo: string }>(`/capp/goods-exchange/${id}`)
      Toast.show({ content: res.message || '兑换成功', icon: 'success' })
      setShowExchangeModal(false)
      // 跳转到订单详情页
      if (res.orderNo) {
        navigate(`/mall/order/${res.orderNo}`)
      }
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  const soldOut = (data?.stock ?? 0) <= 0
  const exchangeInfo = checkCanExchange()

  return (
    <div className="page goods-detail-page">
      <header className="gd-header">
        <button className="gd-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="gd-title">商品详情</span>
        <span className="gd-placeholder" />
      </header>

      <div className="gd-body">
        {/* Gradient header section */}
        <div className="gd-hero" style={{ background: `linear-gradient(135deg, ${getGiftTypeColor(data?.giftType || 'physical')}cc 0%, ${getGiftTypeColor(data?.giftType || 'physical')} 100%)` }}>
          <div className="gd-hero-glow" />
          <div className="gd-hero-icon">
            <Gift size={48} />
          </div>
          <span className="gd-hero-cat">{data?.category || '精选好物'}</span>
          <span className="gift-type-tag" style={{ background: getGiftTypeColor(data?.giftType || 'physical') }}>
            {getGiftTypeLabel(data?.giftType || 'physical')}
          </span>
        </div>

        {/* Goods info */}
        <section className="section card gd-info-card">
          <h1 className="gd-name">{data?.name || '——'}</h1>
          <div className="gd-price-row">
            {data?.exchangeMode === 'mixed' && data?.cash ? (
              <div className="mixed-price-display">
                <div className="mixed-price-item">
                  <Coins size={18} color="#faad14" />
                  <span className="gd-points-val">{data.points}</span>
                  <span className="gd-points-unit">积分</span>
                </div>
                <span className="mixed-plus">+</span>
                <div className="mixed-price-item">
                  <span className="cash-val">¥{data.cash}</span>
                  <span className="cash-unit">现金</span>
                </div>
              </div>
            ) : (
              <div className="gd-points-price">
                <Coins size={18} color="var(--accent-deep)" />
                <span className="gd-points-val">{data?.points ?? 0}</span>
                <span className="gd-points-unit">金币</span>
              </div>
            )}
            {data?.originalPrice ? (
              <span className="gd-original">¥{data.originalPrice.toFixed(2)}</span>
            ) : null}
          </div>
          <div className="gd-meta-row">
            <div className="gd-stock">
              <Package size={14} color="var(--text-muted)" />
              <span>库存：{soldOut ? '0' : data?.stock}件</span>
            </div>
            {soldOut && (
              <span className="gd-soldout-tag">已兑完</span>
            )}
          </div>
          {/* 用户积分提示 */}
          <div className="user-points-hint">
            <span>当前积分：</span>
            <span className="user-points-val">{userCoins.toLocaleString()}</span>
            {data && userCoins < data.points && (
              <span className="points-not-enough">（积分不足，还差{(data.points - userCoins).toLocaleString()}积分）</span>
            )}
          </div>
        </section>

        {/* Coupon Info Section */}
        {data?.giftType === 'coupon' && data.couponInfo && (
          <section className="section card gd-coupon-card">
            <div className="section-head" style={{ padding: '14px 16px 8px' }}>
              <div className="section-title">
                <CreditCard size={16} color="#52c41a" />
                <span>优惠券信息</span>
              </div>
            </div>
            <div className="coupon-preview">
              <div className="coupon-left">
                <div className="coupon-amount">
                  <span className="currency">¥</span>
                  <span className="amount">20</span>
                </div>
                <div className="coupon-condition">满100元可用</div>
              </div>
              <div className="coupon-right">
                <div className="coupon-title">{data.name}</div>
                <div className="coupon-expire">
                  <Clock size={12} /> 有效期至 {data.couponInfo.expireDate}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Parking Info Section */}
        {data?.giftType === 'parking' && data.parkingInfo && (
          <section className="section card gd-parking-card">
            <div className="section-head" style={{ padding: '14px 16px 8px' }}>
              <div className="section-title">
                <Clock size={16} color="#1890ff" />
                <span>停车券信息</span>
              </div>
            </div>
            <div className="parking-preview">
              <div className="parking-hours-big">{data.parkingInfo.validHours}小时</div>
              <div className="parking-lot-info">
                <MapPin size={14} /> {data.parkingInfo.parkingLot}
              </div>
              <div className="parking-expire">有效期至 {data.parkingInfo.expireDate}</div>
            </div>
          </section>
        )}

        {/* Description */}
        <section className="section card gd-desc-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>商品介绍</span>
            </div>
          </div>
          <p className="gd-desc-text">{data?.description || '暂无介绍'}</p>
        </section>

        {/* Usage Instructions for Coupon */}
        {data?.giftType === 'coupon' && data.couponInfo && (
          <section className="section card gd-instructions-card">
            <div className="section-head" style={{ padding: '14px 16px 8px' }}>
              <div className="section-title">
                <span className="accent-bar" />
                <span>使用说明</span>
              </div>
            </div>
            <div className="instructions-list">
              {data.couponInfo.usageInstructions.map((instr, i) => (
                <div key={i} className="instruction-item">
                  {instr}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Details */}
        <section className="section card gd-details-card">
          <div className="section-head" style={{ padding: '14px 16px 8px' }}>
            <div className="section-title">
              <span className="accent-bar" />
              <span>规格参数</span>
            </div>
          </div>
          {(data?.details || []).length ? (
            <div className="gd-details-list">
              {(data?.details || []).map((d, i) => (
                <div key={i} className="gd-detail-row">
                  <span className="gd-detail-label">{d.label}</span>
                  <span className="gd-detail-val">{d.value}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Package size={36} color="var(--ink-4)" />
              <span className="empty-text">暂无规格信息</span>
            </div>
          )}
        </section>
      </div>

      {/* Bottom action */}
      <div className="gd-action-bar">
        <div className="gd-action-price">
          {data?.exchangeMode === 'mixed' && data?.cash ? (
            <>
              <Coins size={16} color="var(--accent-deep)" />
              <span className="gd-action-val">{data.points}</span>
              <span className="gd-action-unit">积分</span>
              <span className="mixed-sep">+</span>
              <span className="cash-action-val">¥{data.cash}</span>
            </>
          ) : (
            <>
              <Coins size={16} color="var(--accent-deep)" />
              <span className="gd-action-val">{data?.points ?? 0}</span>
              <span className="gd-action-unit">金币</span>
            </>
          )}
        </div>
        <button
          className={`gd-action-btn ${soldOut ? 'soldout' : ''} ${!exchangeInfo.canExchange ? 'disabled' : ''}`}
          disabled={soldOut || loading || !exchangeInfo.canExchange}
          onClick={handleExchangeClick}
        >
          {soldOut ? (
            <>
              <CheckCircle2 size={16} />
              已兑完
            </>
          ) : loading ? (
            '兑换中…'
          ) : !exchangeInfo.canExchange ? (
            exchangeInfo.reason || '无法兑换'
          ) : (
            '立即兑换'
          )}
        </button>
      </div>

      {/* Exchange Confirm Modal */}
      {showExchangeModal && data && (
        <div className="modal-overlay" onClick={() => !loading && setShowExchangeModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">确认兑换</div>
            <div className="modal-body">
              <div className="confirm-goods">
                <Gift size={40} color="#faad14" />
                <div className="confirm-goods-info">
                  <div className="confirm-goods-name">{data.name}</div>
                  <div className="confirm-goods-stock">库存充足</div>
                </div>
              </div>
              <div className="confirm-price">
                {data.exchangeMode === 'mixed' && data.cash ? (
                  <div className="confirm-mixed">
                    <span className="confirm-points">
                      <Coins size={14} /> {data.points} 积分
                    </span>
                    <span className="confirm-plus">+</span>
                    <span className="confirm-cash">¥{data.cash}</span>
                  </div>
                ) : (
                  <div className="confirm-points">
                    <Coins size={16} /> {data.points} 积分
                  </div>
                )}
              </div>
              <div className="confirm-user-points">
                当前积分：{userCoins.toLocaleString()}
                {data.exchangeMode !== 'mixed' && userCoins >= data.points && (
                  <span className="enough-tip"> 足够兑换</span>
                )}
              </div>
              {data.giftType === 'coupon' && (
                <div className="confirm-notice">
                  <AlertCircle size={14} />
                  <span>兑换成功后券码将发送至您的账户，请注意查收</span>
                </div>
              )}
              {data.giftType === 'parking' && (
                <div className="confirm-notice">
                  <AlertCircle size={14} />
                  <span>停车券需在有效期内使用，过期作废</span>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button
                className="modal-btn cancel"
                onClick={() => !loading && setShowExchangeModal(false)}
                disabled={loading}
              >
                取消
              </button>
              <button
                className="modal-btn confirm"
                onClick={handleConfirmExchange}
                disabled={loading}
              >
                {loading ? '兑换中…' : '确认兑换'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gd-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .gd-back, .gd-placeholder { width: 32px; height: 32px; }
        .gd-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .gd-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .gd-body { padding: 12px; padding-bottom: 100px; }
        .gd-hero {
          position: relative;
          padding: 36px 20px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          color: #fff;
          text-align: center;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }
        .gd-hero-glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(255, 255, 255, 0.15) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .gd-hero-icon {
          position: relative;
          width: 88px; height: 88px;
          margin: 0 auto 10px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .gd-hero-cat {
          position: relative;
          display: inline-block;
          padding: 4px 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.2);
          font-size: 12px;
        }
        .gift-type-tag {
          position: absolute;
          top: 12px;
          right: 12px;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 11px;
          background: rgba(255, 255, 255, 0.3);
        }
        .gd-info-card { padding: 16px; }
        .gd-name {
          margin: 0;
          font-size: 18px; font-weight: 700;
          color: var(--ink);
          line-height: 1.4;
        }
        .gd-price-row {
          display: flex; align-items: baseline; gap: 10px;
          margin-top: 10px;
          flex-wrap: wrap;
        }
        .gd-points-price {
          display: flex; align-items: baseline; gap: 3px;
        }
        .gd-points-val { font-size: 26px; font-weight: 700; color: var(--accent-deep); }
        .gd-points-unit { font-size: 13px; color: var(--accent-deep); font-weight: 600; }
        .gd-original {
          font-size: 13px; color: var(--text-muted);
          text-decoration: line-through;
        }
        .mixed-price-display {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mixed-price-item {
          display: flex;
          align-items: baseline;
          gap: 2px;
        }
        .mixed-plus {
          color: #999;
          font-weight: 600;
        }
        .cash-val {
          font-size: 20px;
          font-weight: 700;
          color: #f56c6c;
        }
        .cash-unit {
          font-size: 12px;
          color: #f56c6c;
          font-weight: 600;
        }
        .gd-meta-row {
          display: flex; align-items: center; gap: 10px;
          margin-top: 12px;
        }
        .gd-stock {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
        }
        .gd-soldout-tag {
          padding: 2px 8px;
          border-radius: 10px;
          background: var(--line);
          color: var(--text-muted);
          font-size: 11px;
        }
        .user-points-hint {
          margin-top: 12px;
          padding: 10px 12px;
          background: #f9f9f9;
          border-radius: 8px;
          font-size: 13px;
          color: #666;
        }
        .user-points-val {
          font-weight: 600;
          color: #faad14;
        }
        .points-not-enough {
          color: #f56c6c;
        }
        .gd-coupon-card { padding: 0; }
        .coupon-preview {
          display: flex;
          align-items: stretch;
          margin: 12px 16px 16px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
        }
        .coupon-left {
          flex: 0 0 120px;
          background: linear-gradient(135deg, #ff7875 0%, #f5222d 100%);
          color: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 16px;
          position: relative;
        }
        .coupon-left::after {
          content: '';
          position: absolute;
          right: -6px;
          top: 50%;
          transform: translateY(-50%);
          width: 12px;
          height: 12px;
          background: #fff;
          border-radius: 50%;
        }
        .coupon-amount {
          display: flex;
          align-items: baseline;
        }
        .coupon-amount .currency {
          font-size: 20px;
          font-weight: 600;
        }
        .coupon-amount .amount {
          font-size: 36px;
          font-weight: 700;
          line-height: 1;
        }
        .coupon-condition {
          font-size: 12px;
          margin-top: 4px;
          opacity: 0.9;
        }
        .coupon-right {
          flex: 1;
          background: #fff;
          padding: 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .coupon-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
        }
        .coupon-expire {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #999;
        }
        .gd-parking-card { padding: 0; }
        .parking-preview {
          margin: 12px 16px 16px;
          padding: 24px;
          background: linear-gradient(135deg, #e6f7ff 0%, #bae7ff 100%);
          border-radius: 12px;
          text-align: center;
        }
        .parking-hours-big {
          font-size: 32px;
          font-weight: 700;
          color: #1890ff;
          margin-bottom: 12px;
        }
        .parking-lot-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 14px;
          color: #666;
          margin-bottom: 8px;
        }
        .parking-expire {
          font-size: 12px;
          color: #999;
        }
        .gd-desc-card { padding: 0 0 14px; }
        .gd-desc-text {
          padding: 4px 16px 0;
          margin: 0;
          font-size: 14px;
          line-height: 1.7;
          color: var(--ink);
        }
        .gd-instructions-card { padding: 0 0 8px; }
        .instructions-list {
          padding: 4px 16px 12px;
        }
        .instruction-item {
          font-size: 13px;
          color: #666;
          line-height: 1.8;
          padding: 4px 0;
        }
        .gd-details-card { padding: 0 0 8px; }
        .gd-details-list { padding: 4px 16px 8px; }
        .gd-detail-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .gd-detail-row:last-child { border-bottom: none; }
        .gd-detail-label { font-size: 13px; color: var(--text-muted); }
        .gd-detail-val { font-size: 13px; font-weight: 600; color: var(--ink); }
        .gd-action-bar {
          position: fixed; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 12px;
          padding: 10px 14px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line);
          box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.06);
          z-index: 20;
        }
        .gd-action-price {
          display: flex; align-items: baseline; gap: 3px;
          flex: 1;
        }
        .gd-action-val { font-size: 22px; font-weight: 700; color: var(--accent-deep); }
        .gd-action-unit { font-size: 13px; color: var(--accent-deep); font-weight: 600; }
        .mixed-sep {
          font-size: 16px;
          color: #999;
          margin: 0 4px;
        }
        .cash-action-val {
          font-size: 20px;
          font-weight: 700;
          color: #f56c6c;
        }
        .gd-action-btn {
          padding: 12px 28px;
          border: none;
          border-radius: 24px;
          background: var(--primary);
          color: #fff;
          font-size: 15px; font-weight: 700;
          cursor: pointer;
          transition: all .2s;
          display: flex; align-items: center; gap: 4px;
        }
        .gd-action-btn:active { transform: scale(.98); }
        .gd-action-btn:disabled {
          background: var(--line); color: var(--text-muted);
          cursor: not-allowed;
        }
        .gd-action-btn.soldout { background: var(--line); color: var(--text-muted); }
        .gd-action-btn.disabled {
          background: #e0e0e0;
          color: #999;
        }

        /* Modal styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 20px;
        }
        .modal-content {
          width: 100%;
          max-width: 340px;
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
        }
        .modal-title {
          padding: 20px 16px 0;
          font-size: 17px;
          font-weight: 600;
          text-align: center;
        }
        .modal-body {
          padding: 16px;
        }
        .confirm-goods {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: #f9f9f9;
          border-radius: 12px;
          margin-bottom: 16px;
        }
        .confirm-goods-info {
          flex: 1;
        }
        .confirm-goods-name {
          font-size: 15px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .confirm-goods-stock {
          font-size: 12px;
          color: #52c41a;
        }
        .confirm-price {
          text-align: center;
          margin-bottom: 12px;
        }
        .confirm-points {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 24px;
          font-weight: 700;
          color: #faad14;
        }
        .confirm-mixed {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 20px;
          font-weight: 600;
        }
        .confirm-plus {
          color: #999;
        }
        .confirm-cash {
          color: #f56c6c;
        }
        .confirm-user-points {
          text-align: center;
          font-size: 13px;
          color: #666;
          margin-bottom: 12px;
        }
        .enough-tip {
          color: #52c41a;
          margin-left: 4px;
        }
        .confirm-notice {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 12px;
          background: #fffbe6;
          border-radius: 8px;
          font-size: 12px;
          color: #fa8c16;
        }
        .modal-actions {
          display: flex;
          gap: 12px;
          padding: 16px;
          border-top: 1px solid #f0f0f0;
        }
        .modal-btn {
          flex: 1;
          height: 44px;
          border-radius: 22px;
          font-size: 15px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }
        .modal-btn.cancel {
          background: #f5f5f5;
          color: #666;
        }
        .modal-btn.confirm {
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          color: #fff;
        }
        .modal-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
