import { useState, useEffect, useMemo } from 'react'
import {
  Crown, Coins, Ticket, Gift, Car, Star, ChevronRight, CheckCircle, Sparkles, Shield,
  Percent, Van, ShieldCheck,
} from 'lucide-react'
import { Toast } from 'antd-mobile'
import request from '../services/request'

// ======= 接口定义（与 mock-server 对齐）=======

interface BenefitItem {
  id?: number
  code: string
  type: '折扣' | '积分' | '优惠券' | '服务'
  name: string
  icon: string
  value: string
  rule: string
  status: number
}

interface GiftItem {
  type: string
  name: string
  count: number
}

interface LevelData {
  id: number
  levelName: string
  levelCode: string
  levelNo: number
  upgradeMode: string
  growthThreshold: number
  upgradeCondition: string
  benefitIds: string[]
  giftItems: GiftItem[]
  validityRuleName: string
  downgradeGrowth: number
  themeColor: string
  description: string
  sort: number
}

interface MemberGrowth {
  levelName: string
  levelCode: string
  levelThemeColor: string
  growthValue: number
  totalGrowth: number
  progress: number
  nextLevelName?: string
  nextLevelThreshold?: number
  levelExpireTime?: string | null
  downgradeTarget?: string | null
}

// ======= icon 映射（mock-server 返回 string → lucide-react 组件）=======

const ICON_MAP: Record<string, React.ElementType> = {
  Percent, Star, Ticket, Gift, Van, Car, Crown, ShieldCheck, Coins, Sparkles, CheckCircle, ChevronRight, Shield,
}

function resolveIcon(iconName: string): React.ElementType {
  // lucide-react 没有 "Discount"、"Service"，这里做一层兼容映射
  const aliasMap: Record<string, React.ElementType> = {
    Discount: Percent,
    Service: ShieldCheck,
  }
  if (aliasMap[iconName]) return aliasMap[iconName]
  return ICON_MAP[iconName] || Star
}

// ======= 分类配置（type → 前端分类）=======

const TYPE_TO_CAT: Record<string, string> = {
  '积分': 'points',
  '折扣': 'discount',
  '优惠券': 'discount',
  '服务': 'service',
}

const CATEGORY_CONFIG: Record<string, { key: string; label: string; color: string; bgColor: string }> = {
  points: { key: 'points', label: '积分类', color: '#faad14', bgColor: '#fffbe6' },
  discount: { key: 'discount', label: '折扣类', color: '#52c41a', bgColor: '#f6ffed' },
  service: { key: 'service', label: '服务类', color: '#1890ff', bgColor: '#e6f7ff' },
}

// ======= 等级卡片：根据主题色生成渐变 =======

function buildGradient(themeColor: string): string {
  // 简单把同色做两种透明度形成渐变
  const lighter = themeColor + 'cc'
  const darker = themeColor
  return `linear-gradient(135deg, ${lighter} 0%, ${darker} 100%)`
}

export default function MemberBenefits() {
  const [levels, setLevels] = useState<LevelData[]>([])
  const [benefits, setBenefits] = useState<BenefitItem[]>([])
  const [growth, setGrowth] = useState<MemberGrowth | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      request.get<LevelData[]>('/capp/vip-levels'),
      request.get<BenefitItem[]>('/capp/benefits'),
      request.get<any>('/capp/member'),
    ])
      .then(([lvls, bens, mem]) => {
        setLevels(Array.isArray(lvls) ? lvls : [])
        setBenefits(Array.isArray(bens) ? bens : [])
        const member = (mem && typeof mem === 'object') ? mem : {}
        setGrowth({
          levelName: member.levelName || '普通会员',
          levelCode: member.levelCode || 'LEVEL_01',
          levelThemeColor: member.levelThemeColor || '#94a3b8',
          growthValue: member.growthValue ?? member.currentGrowth ?? 0,
          totalGrowth: member.totalGrowth ?? member.growthValue ?? 0,
          progress: member.progress ?? 0,
          nextLevelName: member.nextLevelName,
          nextLevelThreshold: member.nextLevelThreshold,
          levelExpireTime: member.levelExpireTime ?? null,
          downgradeTarget: member.downgradeTarget ?? null,
        })
      })
      .catch((err) => {
        console.error('Failed to fetch member benefits data', err)
      })
      .finally(() => setLoading(false))
  }, [])

  // 当前等级对象
  const currentLevel = useMemo<LevelData | undefined>(() => {
    if (!growth || !levels.length) return undefined
    return levels.find((l) => l.levelCode === growth.levelCode) || levels[0]
  }, [levels, growth])

  // 下一级对象
  const nextLevel = useMemo<LevelData | undefined>(() => {
    if (!growth || !levels.length) return undefined
    return levels.find((l) => l.levelName === growth.nextLevelName)
  }, [levels, growth])

  // 当前等级可用权益 code 集合
  const currentBenefitCodes = useMemo<Set<string>>(() => {
    if (!currentLevel) return new Set<string>()
    return new Set(currentLevel.benefitIds || [])
  }, [currentLevel])

  // 权益按 type 分组
  const benefitsByCategory = useMemo(() => {
    const groups: Record<string, BenefitItem[]> = { points: [], discount: [], service: [] }
    for (const b of benefits) {
      const cat = TYPE_TO_CAT[b.type]
      if (cat && groups[cat]) {
        groups[cat].push(b)
      }
    }
    return groups
  }, [benefits])

  // 进度百分比
  const progressPercent = useMemo(() => {
    if (!growth) return 0
    // 优先用后端返回的 progress
    if (growth.progress && growth.progress > 0) {
      return Math.min(growth.progress, 100)
    }
    // 否则自己算
    if (currentLevel && nextLevel && growth.nextLevelThreshold) {
      const base = currentLevel.growthThreshold
      const span = growth.nextLevelThreshold - base
      if (span > 0) {
        return Math.min(100, Math.max(0, ((growth.growthValue - base) / span) * 100))
      }
    }
    return 0
  }, [growth, currentLevel, nextLevel])

  // 升级目标成长值
  const upgradeTarget = useMemo(() => {
    if (growth?.nextLevelThreshold) return growth.nextLevelThreshold
    return nextLevel?.growthThreshold
  }, [growth, nextLevel])

  const handleClaimGift = () => {
    Toast.show({ content: '升级礼包领取成功！', icon: 'success' })
  }

  if (loading) {
    return (
      <div className="page member-benefits-page">
        <div className="loading">加载中...</div>
        <style>{`
          .member-benefits-page { min-height: 100vh; background: #f5f7fa; padding-bottom: 40px; display: flex; align-items: center; justify-content: center; }
          .loading { font-size: 14px; color: #909399; }
        `}</style>
      </div>
    )
  }

  // ==== 以下为模板 ====

  const cardBg = growth ? buildGradient(growth.levelThemeColor || '#94a3b8') : 'linear-gradient(135deg, #d0d0d0 0%, #a0a0a0 100%)'

  return (
    <div className="page member-benefits-page">
      {/* 到期/降级 banner（仅当有设置时显示） */}
      {growth?.levelExpireTime && (
        <div
          className="expire-banner"
          style={{ background: '#fff2e8', color: '#d46b08', padding: '10px 16px', fontSize: 12 }}
        >
          ⚠️ 您的{growth.levelName}将于 {growth.levelExpireTime}
          {growth.downgradeTarget ? `到期，未达标将降级为 ${growth.downgradeTarget}` : '到期'}
        </div>
      )}

      {/* Level Card */}
      <div className="level-section">
        <div className="level-card" style={{ background: cardBg }}>
          <div className="level-card-glow" />
          <div className="level-content">
            <div className="level-badge">
              <Crown size={20} />
              <span>{growth?.levelName ?? '会员'}</span>
            </div>
            <div className="level-growth">
              <div className="growth-label">当前成长值</div>
              <div className="growth-value">{growth?.growthValue ?? 0}</div>
              <div className="growth-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
                </div>
                <div className="progress-info">
                  {nextLevel ? (
                    <>
                      <span>
                        距{nextLevel.levelName}还差 {Math.max((upgradeTarget ?? 0) - (growth?.growthValue ?? 0), 0)} 成长值
                      </span>
                      <span>{upgradeTarget ?? 0}</span>
                    </>
                  ) : (
                    <>
                      <span>已是最高等级 🎉</span>
                      <span>{growth?.growthValue ?? 0}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="level-tips">
              {currentLevel?.validityRuleName
                ? `等级规则：${currentLevel.validityRuleName}`
                : '累计消费越多，享受的权益越多'}
            </div>
          </div>
        </div>
      </div>

      {/* Level Comparison */}
      <div className="comparison-section">
        <h3 className="section-title">等级对比</h3>
        <div className="level-comparison">
          {levels.map((level) => {
            const LevelIcon = Crown
            const isCurrent = growth ? level.levelCode === growth.levelCode : false
            const isNext = nextLevel ? level.levelCode === nextLevel.levelCode : false
            return (
              <div
                key={level.id}
                className={`comparison-item ${isCurrent ? 'current' : ''} ${isNext ? 'next' : ''}`}
              >
                <div className="comparison-icon" style={{ background: buildGradient(level.themeColor) }}>
                  <LevelIcon size={16} color="#fff" />
                </div>
                <div className="comparison-name">{level.levelName}</div>
                <div className="comparison-growth">{level.growthThreshold}+</div>
                {isCurrent && <div className="current-tag">当前</div>}
                {isNext && <div className="next-tag">下一级</div>}
              </div>
            )
          })}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="benefits-section">
        <h3 className="section-title">我的权益</h3>

        {Object.values(CATEGORY_CONFIG).map((cat) => {
          const categoryBenefits = benefitsByCategory[cat.key] || []
          if (categoryBenefits.length === 0) return null
          return (
            <div key={cat.key} className="benefit-category">
              <div className="category-header" style={{ borderLeftColor: cat.color }}>
                <span className="category-label" style={{ background: cat.bgColor, color: cat.color }}>
                  {cat.label}
                </span>
              </div>
              <div className="benefit-list">
                {categoryBenefits.map((benefit) => {
                  const Icon = resolveIcon(benefit.icon)
                  const enabled = currentBenefitCodes.has(benefit.code)
                  return (
                    <div key={benefit.code} className={`benefit-item ${enabled ? '' : 'disabled'}`}>
                      <div className="benefit-icon" style={{ background: cat.bgColor, color: cat.color }}>
                        <Icon size={18} />
                      </div>
                      <div className="benefit-info">
                        <div className="benefit-title">
                          {benefit.name}
                          {enabled ? (
                            <CheckCircle size={14} className="enabled-icon" />
                          ) : (
                            <span className="lock-tag">升级解锁</span>
                          )}
                        </div>
                        <div className="benefit-desc">{benefit.rule}</div>
                      </div>
                      <div className="benefit-value" style={{ color: enabled ? cat.color : '#c0c4cc' }}>
                        {benefit.value}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Upgrade Gift（下一级的礼包，若已是最高则显示当前等级礼包） */}
      {(() => {
        const targetLevel = nextLevel || currentLevel
        if (!targetLevel || !targetLevel.giftItems || targetLevel.giftItems.length === 0) return null
        return (
          <div className="gift-section">
            <h3 className="section-title">
              {nextLevel ? '升级礼包预览' : '当前等级礼包'}
            </h3>
            <div className="gift-card">
              <div className="gift-header">
                <div className="gift-icon">
                  <Gift size={24} />
                </div>
                <div className="gift-info">
                  <div className="gift-title">{targetLevel.levelName}升级礼包</div>
                  <div className="gift-desc">升级后立即发放</div>
                </div>
              </div>
              <div className="gift-list">
                {targetLevel.giftItems.map((item, idx) => {
                  const GiftIcon = item.type === 'points' ? Coins : item.type === 'parking' ? Car : item.type === 'physical' ? Gift : Ticket
                  return (
                    <div key={idx} className="gift-item">
                      <div className={`gift-mini-icon ${item.type}`}>
                        <GiftIcon size={14} />
                      </div>
                      <span className="gift-name">{item.name}</span>
                      <span className="gift-count">x{item.count}</span>
                    </div>
                  )
                })}
              </div>
              <button className="claim-gift-btn" onClick={handleClaimGift}>
                {nextLevel ? '立即升级享受' : '领取当前等级礼包'}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )
      })()}

      {/* Bottom spacer */}
      <div className="bottom-spacer" />

      <style>{`
        .member-benefits-page {
          min-height: 100vh;
          background: #f5f7fa;
          padding-bottom: 40px;
        }

        .level-section {
          padding: 20px 16px 0;
        }

        .level-card {
          position: relative;
          border-radius: 20px;
          padding: 24px;
          color: #fff;
          overflow: hidden;
        }

        .level-card-glow {
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 50%;
        }

        .level-content {
          position: relative;
          z-index: 1;
        }

        .level-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.25);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .level-growth {
          margin-bottom: 16px;
        }

        .growth-label {
          font-size: 13px;
          opacity: 0.9;
          margin-bottom: 6px;
        }

        .growth-value {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .growth-progress {
          width: 100%;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .progress-fill {
          height: 100%;
          background: #fff;
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          opacity: 0.9;
        }

        .level-tips {
          background: rgba(255, 255, 255, 0.15);
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 12px;
        }

        .comparison-section {
          margin: 20px 16px;
        }

        .section-title {
          font-size: 17px;
          font-weight: 600;
          color: #303133;
          margin: 0 0 12px;
        }

        .level-comparison {
          display: flex;
          justify-content: space-between;
          background: #fff;
          border-radius: 16px;
          padding: 20px 12px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        }

        .comparison-item {
          position: relative;
          text-align: center;
          flex: 1;
        }

        .comparison-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 6px;
          color: #fff;
        }

        .comparison-name {
          font-size: 12px;
          color: #303133;
          margin-bottom: 4px;
        }

        .comparison-growth {
          font-size: 11px;
          color: #909399;
        }

        .comparison-item.current .comparison-name {
          color: #667eea;
          font-weight: 600;
        }

        .comparison-item.next .comparison-name {
          color: #faad14;
          font-weight: 600;
        }

        .current-tag, .next-tag {
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 8px;
          color: #fff;
          white-space: nowrap;
        }

        .current-tag {
          background: #667eea;
        }

        .next-tag {
          background: #faad14;
        }

        .benefits-section {
          margin: 20px 16px;
        }

        .benefit-category {
          margin-bottom: 16px;
        }

        .category-header {
          margin-bottom: 10px;
          padding-left: 10px;
          border-left: 3px solid;
        }

        .category-label {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 500;
        }

        .benefit-list {
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        }

        .benefit-item {
          display: flex;
          align-items: center;
          padding: 14px 16px;
          border-bottom: 1px solid #f0f0f0;
        }

        .benefit-item:last-child {
          border-bottom: none;
        }

        .benefit-item.disabled {
          opacity: 0.6;
        }

        .benefit-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .benefit-info {
          flex: 1;
          margin: 0 12px;
          min-width: 0;
        }

        .benefit-title {
          font-size: 14px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .enabled-icon {
          color: #52c41a;
        }

        .lock-tag {
          font-size: 11px;
          color: #faad14;
          background: #fffbe6;
          padding: 2px 6px;
          border-radius: 6px;
        }

        .benefit-desc {
          font-size: 12px;
          color: #909399;
        }

        .benefit-value {
          font-size: 13px;
          font-weight: 500;
          flex-shrink: 0;
        }

        .gift-section {
          margin: 20px 16px;
        }

        .gift-card {
          background: linear-gradient(135deg, #fff9e6 0%, #fff3cd 100%);
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #ffe58f;
        }

        .gift-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .gift-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .gift-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
        }

        .gift-desc {
          font-size: 12px;
          color: #909399;
        }

        .gift-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 16px;
        }

        .gift-item {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.7);
          padding: 10px 12px;
          border-radius: 10px;
        }

        .gift-mini-icon {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .gift-mini-icon.points { background: #faad14; }
        .gift-mini-icon.coupon { background: #52c41a; }
        .gift-mini-icon.parking { background: #1890ff; }
        .gift-mini-icon.physical { background: #722ed1; }

        .gift-name {
          flex: 1;
          font-size: 13px;
          color: #606266;
        }

        .gift-count {
          font-size: 13px;
          font-weight: 500;
          color: #f56c6c;
        }

        .claim-gift-btn {
          width: 100%;
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          color: #fff;
          border: none;
          border-radius: 12px;
          padding: 14px;
          font-size: 15px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          cursor: pointer;
        }

        .claim-gift-btn:active {
          opacity: 0.9;
        }

        .bottom-spacer {
          height: 20px;
        }
      `}</style>
    </div>
  )
}
