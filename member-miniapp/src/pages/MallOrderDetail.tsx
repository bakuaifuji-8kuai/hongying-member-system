import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Package, Coins, CreditCard, MapPin, Phone, User, Clock, CheckCircle, Truck, Gift, QrCode, Copy, ChevronRight } from 'lucide-react'
import { Toast } from 'antd-mobile'

interface OrderDetail {
  orderNo: string
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  goodsName: string
  goodsImage: string
  points: number
  cash: number
  originalPrice: number
  quantity: number
  address: {
    receiver: string
    phone: string
    detail: string
  }
  exchangeMode: 'pure_points' | 'mixed'
  giftType: 'physical' | 'coupon' | 'parking'
  couponInfo?: {
    code: string
    expireDate: string
    usageInstructions: string
  }
  parkingInfo?: {
    hours: number
    validUntil: string
    parkingLot: string
  }
  createTime: string
  exchangeTime?: string
}

const MOCK_ORDER: OrderDetail = {
  orderNo: 'PO20260810001',
  status: 'completed',
  goodsName: '满100减20优惠券',
  goodsImage: '',
  points: 200,
  cash: 0,
  originalPrice: 20,
  quantity: 1,
  address: {
    receiver: '张先生',
    phone: '138****8888',
    detail: '湖南省长沙市天心区南郊生活广场A座',
  },
  exchangeMode: 'pure_points',
  giftType: 'coupon',
  couponInfo: {
    code: 'HW20260810A8B3C7D2',
    expireDate: '2026-12-31',
    usageInstructions: '1. 本券仅限泓盈商场内商户使用\n2. 单笔消费满100元可使用\n3. 不与其他优惠同享\n4. 有效期至2026年12月31日',
  },
  createTime: '2026-08-10 12:15:08',
  exchangeTime: '2026-08-10 12:15:10',
}

const STATUS_CONFIG = {
  pending: { label: '待发货', color: '#faad14', bgColor: '#fffbe6' },
  processing: { label: '配送中', color: '#1890ff', bgColor: '#e6f7ff' },
  completed: { label: '已完成', color: '#52c41a', bgColor: '#f6ffed' },
  cancelled: { label: '已取消', color: '#999', bgColor: '#f5f5f5' },
}

const GIFT_TYPE_CONFIG = {
  physical: { label: '实物礼品', icon: Package },
  coupon: { label: '优惠券', icon: CreditCard },
  parking: { label: '停车券', icon: Clock },
}

export default function MallOrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [order] = useState<OrderDetail>(MOCK_ORDER)
  const statusConfig = STATUS_CONFIG[order.status]
  const giftConfig = GIFT_TYPE_CONFIG[order.giftType]

  const copyCode = () => {
    if (order.couponInfo) {
      navigator.clipboard.writeText(order.couponInfo.code)
      Toast.show({ content: '券码已复制', icon: 'success' })
    }
  }

  return (
    <div className="page order-detail-page">
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <span className="header-title">兑换详情</span>
        <div style={{ width: 40 }} />
      </div>

      {/* Status Banner */}
      <div className="status-banner" style={{ background: statusConfig.bgColor }}>
        <div className="status-icon" style={{ color: statusConfig.color }}>
          {order.status === 'pending' && <Clock size={32} />}
          {order.status === 'processing' && <Truck size={32} />}
          {order.status === 'completed' && <CheckCircle size={32} />}
          {order.status === 'cancelled' && <CheckCircle size={32} />}
        </div>
        <div className="status-info">
          <div className="status-label" style={{ color: statusConfig.color }}>{statusConfig.label}</div>
          <div className="status-desc">
            {order.status === 'completed' && '兑换成功，感谢您的参与'}
            {order.status === 'pending' && '商品即将为您发货'}
            {order.status === 'processing' && '商品正在配送中'}
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="progress-steps">
        <div className={`step ${order.status === 'pending' ? 'active' : 'done'}`}>
          <div className="step-dot">1</div>
          <div className="step-label">提交订单</div>
        </div>
        <div className="step-line" />
        <div className={`step ${order.status === 'processing' ? 'active' : order.status !== 'pending' ? 'done' : ''}`}>
          <div className="step-dot">2</div>
          <div className="step-label">处理中</div>
        </div>
        <div className="step-line" />
        <div className={`step ${order.status === 'completed' ? 'active' : ''}`}>
          <div className="step-dot">3</div>
          <div className="step-label">完成</div>
        </div>
      </div>

      {/* Goods Info */}
      <div className="section goods-section">
        <div className="goods-image">
          <Gift size={40} color="#faad14" />
          <span className="gift-type-tag" style={{ color: '#faad14' }}>
            {giftConfig.label}
          </span>
        </div>
        <div className="goods-info">
          <div className="goods-name">{order.goodsName}</div>
          <div className="goods-orig-price">价值 ¥{order.originalPrice}</div>
          <div className="goods-quantity">x{order.quantity}</div>
        </div>
      </div>

      {/* Delivery Address (for physical goods) */}
      {order.giftType === 'physical' && (
        <div className="section address-section">
          <div className="section-title">
            <MapPin size={16} color="#666" />
            <span>收货地址</span>
          </div>
          <div className="address-info">
            <div className="address-user">
              <User size={14} />
              <span className="receiver">{order.address.receiver}</span>
              <span className="phone">{order.address.phone}</span>
            </div>
            <div className="address-detail">{order.address.detail}</div>
          </div>
        </div>
      )}

      {/* Coupon Info */}
      {order.giftType === 'coupon' && order.couponInfo && (
        <div className="section coupon-section">
          <div className="section-title">
            <CreditCard size={16} color="#faad14" />
            <span>优惠券信息</span>
          </div>
          <div className="coupon-card">
            <div className="coupon-code-row">
              <div className="coupon-code-label">券码</div>
              <div className="coupon-code-value">{order.couponInfo.code}</div>
              <button className="copy-btn" onClick={copyCode}>
                <Copy size={14} /> 复制
              </button>
            </div>
            <div className="coupon-qr">
              <QrCode size={80} color="#333" />
              <span>扫码使用</span>
            </div>
            <div className="coupon-expire">
              有效期至：{order.couponInfo.expireDate}
            </div>
            <div className="coupon-instructions">
              <div className="instructions-title">使用说明</div>
              <div className="instructions-content">{order.couponInfo.usageInstructions}</div>
            </div>
          </div>
        </div>
      )}

      {/* Parking Info */}
      {order.giftType === 'parking' && order.parkingInfo && (
        <div className="section parking-section">
          <div className="section-title">
            <Clock size={16} color="#1890ff" />
            <span>停车券信息</span>
          </div>
          <div className="parking-card">
            <div className="parking-hours">{order.parkingInfo.hours}小时停车券</div>
            <div className="parking-lot">停车场：{order.parkingInfo.parkingLot}</div>
            <div className="parking-valid">有效期至：{order.parkingInfo.validUntil}</div>
            <div className="parking-qr">
              <QrCode size={100} color="#1890ff" />
            </div>
          </div>
        </div>
      )}

      {/* Points & Cash */}
      <div className="section payment-section">
        <div className="section-title">
          <span>支付方式</span>
        </div>
        <div className="payment-row">
          <span className="payment-label">
            <Coins size={14} color="#faad14" />
            积分支付
          </span>
          <span className="payment-value points">-{order.points}</span>
        </div>
        {order.cash > 0 && (
          <div className="payment-row">
            <span className="payment-label">现金支付</span>
            <span className="payment-value cash">-¥{order.cash.toFixed(2)}</span>
          </div>
        )}
        <div className="payment-row total">
          <span>合计</span>
          <span className="total-value">
            {order.exchangeMode === 'mixed' ? (
              <>
                <span className="points-text">-{order.points}</span>
                <span className="plus-text">+</span>
                <span className="cash-text">¥{order.cash.toFixed(2)}</span>
              </>
            ) : (
              <span className="points-text">-{order.points} 积分</span>
            )}
          </span>
        </div>
      </div>

      {/* Order Info */}
      <div className="section order-section">
        <div className="order-row">
          <span className="order-label">订单编号</span>
          <span className="order-value">{order.orderNo}</span>
        </div>
        <div className="order-row">
          <span className="order-label">创建时间</span>
          <span className="order-value">{order.createTime}</span>
        </div>
        {order.exchangeTime && (
          <div className="order-row">
            <span className="order-label">兑换时间</span>
            <span className="order-value">{order.exchangeTime}</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {order.status === 'completed' && order.giftType === 'physical' && (
        <div className="action-bar">
          <button className="action-btn secondary" onClick={() => Toast.show({ content: '客服功能开发中' })}>
            联系客服
          </button>
          <button className="action-btn primary" onClick={() => Toast.show({ content: '再次兑换' })}>
            再次兑换
          </button>
        </div>
      )}

      <style>{`
        .order-detail-page {
          min-height: 100vh;
          background: #f5f7fa;
          padding-bottom: 80px;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .back-btn {
          width: 36px;
          height: 36px;
          background: #f5f5f5;
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .header-title {
          font-size: 17px;
          font-weight: 600;
        }

        .status-banner {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 16px;
        }

        .status-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .status-info {
          flex: 1;
        }

        .status-label {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .status-desc {
          font-size: 13px;
          color: #666;
        }

        .progress-steps {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px 16px;
          background: #fff;
          margin: 12px 16px;
          border-radius: 12px;
        }

        .step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .step-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #e0e0e0;
          color: #999;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
        }

        .step.active .step-dot,
        .step.done .step-dot {
          background: #faad14;
          color: #fff;
        }

        .step-label {
          font-size: 12px;
          color: #999;
        }

        .step.active .step-label,
        .step.done .step-label {
          color: #333;
        }

        .step-line {
          width: 40px;
          height: 2px;
          background: #e0e0e0;
          margin: 0 8px;
          margin-bottom: 20px;
        }

        .section {
          background: #fff;
          margin: 12px 16px;
          padding: 16px;
          border-radius: 12px;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .goods-section {
          display: flex;
          gap: 12px;
        }

        .goods-image {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #fef3e2, #fde1c5);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .goods-image .gift-type-tag {
          position: absolute;
          top: 4px;
          left: 4px;
          font-size: 10px;
          padding: 2px 6px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 6px;
        }

        .goods-info {
          flex: 1;
        }

        .goods-name {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .goods-orig-price {
          font-size: 13px;
          color: #999;
          text-decoration: line-through;
        }

        .goods-quantity {
          font-size: 13px;
          color: #666;
          margin-top: 4px;
        }

        .address-info {
          padding: 12px;
          background: #f9f9f9;
          border-radius: 8px;
        }

        .address-user {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .receiver {
          font-weight: 600;
        }

        .phone {
          color: #666;
        }

        .address-detail {
          font-size: 14px;
          color: #333;
          line-height: 1.5;
        }

        .coupon-card {
          background: linear-gradient(135deg, #fff9e6, #fff5cc);
          border-radius: 12px;
          padding: 16px;
        }

        .coupon-code-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .coupon-code-label {
          font-size: 13px;
          color: #666;
        }

        .coupon-code-value {
          flex: 1;
          font-size: 18px;
          font-weight: 700;
          font-family: monospace;
          letter-spacing: 2px;
          color: #333;
        }

        .copy-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background: #faad14;
          color: #fff;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
        }

        .coupon-qr {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: #fff;
          border-radius: 8px;
          margin-bottom: 16px;
        }

        .coupon-qr span {
          font-size: 12px;
          color: #999;
          margin-top: 8px;
        }

        .coupon-expire {
          font-size: 13px;
          color: #666;
          text-align: center;
          margin-bottom: 12px;
        }

        .coupon-instructions {
          background: rgba(255, 255, 255, 0.6);
          border-radius: 8px;
          padding: 12px;
        }

        .instructions-title {
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .instructions-content {
          font-size: 12px;
          color: #666;
          line-height: 1.8;
          white-space: pre-line;
        }

        .parking-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
          background: linear-gradient(135deg, #e6f7ff, #bae7ff);
          border-radius: 12px;
        }

        .parking-hours {
          font-size: 24px;
          font-weight: 700;
          color: #1890ff;
          margin-bottom: 12px;
        }

        .parking-lot {
          font-size: 14px;
          color: #666;
          margin-bottom: 8px;
        }

        .parking-valid {
          font-size: 13px;
          color: #999;
          margin-bottom: 16px;
        }

        .payment-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          font-size: 14px;
        }

        .payment-label {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #666;
        }

        .payment-value.points {
          color: #faad14;
          font-weight: 600;
        }

        .payment-value.cash {
          color: #f56c6c;
          font-weight: 600;
        }

        .payment-row.total {
          border-top: 1px solid #f0f0f0;
          margin-top: 8px;
          padding-top: 12px;
          font-weight: 600;
        }

        .total-value {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .points-text {
          color: #faad14;
        }

        .cash-text {
          color: #f56c6c;
        }

        .plus-text {
          color: #999;
        }

        .order-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          font-size: 13px;
        }

        .order-label {
          color: #999;
        }

        .order-value {
          color: #666;
        }

        .action-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          gap: 12px;
          padding: 16px;
          background: #fff;
          box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.05);
        }

        .action-btn {
          flex: 1;
          height: 44px;
          border-radius: 22px;
          font-size: 15px;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn.secondary {
          background: #f5f5f5;
          color: #666;
        }

        .action-btn.primary {
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          color: #fff;
        }
      `}</style>
    </div>
  )
}
