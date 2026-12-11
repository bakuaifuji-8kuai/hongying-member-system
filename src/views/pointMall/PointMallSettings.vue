<template>
  <div class="page-container">
    <div class="stats-overview">
      <div class="stat-card" :class="{ 'stat-disabled': !settings.enabled }">
        <div class="stat-icon" :class="settings.enabled ? 'icon-success' : 'icon-danger'">
          <el-icon :size="24"><component :is="settings.enabled ? CircleCheck : CircleClose" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ settings.enabled ? '已开启' : '已关闭' }}</div>
          <div class="stat-label">积分商城状态</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon icon-primary">
          <el-icon :size="24"><Goods /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.goodsCount }}</div>
          <div class="stat-label">商品总数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon icon-warning">
          <el-icon :size="24"><Tickets /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.todayOrders }}</div>
          <div class="stat-label">今日兑换订单数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon icon-info">
          <el-icon :size="24"><Coin /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.monthPoints.toLocaleString() }}</div>
          <div class="stat-label">本月消耗积分</div>
        </div>
      </div>
    </div>

    <div class="page-section">
      <div class="section-card">
        <div class="card-title">积分商城总开关</div>
        <div class="card-content">
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">积分商城</div>
              <div class="setting-desc">关闭后，会员端将不可访问积分商城</div>
            </div>
            <el-switch v-model="settings.enabled" active-text="开启" inactive-text="关闭" />
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">允许积分+现金混合兑换</div>
              <div class="setting-desc">关闭后，仅支持纯积分兑换</div>
            </div>
            <el-switch v-model="settings.allowMixed" />
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">会员端显示积分兑换入口</div>
              <div class="setting-desc">控制小程序首页是否显示积分商城入口</div>
            </div>
            <el-switch v-model="settings.showEntry" />
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="card-title">兑换通用规则</div>
        <div class="card-content">
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">默认每人每日限购</div>
              <div class="setting-desc">新商品默认的每日限购数量（0表示不限）</div>
            </div>
            <el-input-number v-model="settings.defaultDailyLimit" :min="0" :max="999" :controls="false" style="width: 150px" />
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">默认每人总限购</div>
              <div class="setting-desc">新商品默认的总限购数量（0表示不限）</div>
            </div>
            <el-input-number v-model="settings.defaultTotalLimit" :min="0" :max="9999" :controls="false" style="width: 150px" />
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">默认自提有效期</div>
              <div class="setting-desc">自提订单默认的有效天数</div>
            </div>
            <el-input-number v-model="settings.defaultPickupDays" :min="1" :max="365" :controls="false" style="width: 150px" />
            <span class="unit">天</span>
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">支付超时时间</div>
              <div class="setting-desc">积分+现金订单的支付超时时间，超时后自动取消</div>
            </div>
            <el-input-number v-model="settings.payTimeout" :min="5" :max="120" :controls="false" style="width: 150px" />
            <span class="unit">分钟</span>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="card-title">积分规则</div>
        <div class="card-content">
          <div class="rule-tips">
            <el-alert type="info" :closable="false" show-icon>
              <div class="tips-title">积分使用说明</div>
              <ul class="tips-list">
                <li>会员通过消费、签到、活动等方式获取积分，积分可在积分商城兑换礼品。</li>
                <li>积分价值用于积分+现金混合兑换模式中，计算积分抵扣金额。</li>
                <li>当会员积分低于「最低使用积分」时，无法参与积分兑换。</li>
                <li>积分兑换订单提交后，所需积分将立即扣除，不可撤销。</li>
                <li>如需退还积分，请在订单完成后联系管理员处理。</li>
              </ul>
            </el-alert>
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">积分价值</div>
              <div class="setting-desc">1积分等于多少元（用于积分+现金模式的抵扣计算）</div>
            </div>
            <el-input-number v-model="settings.pointValue" :min="0.001" :max="1" :precision="4" :step="0.001" :controls="false" style="width: 150px" />
            <span class="unit">元/积分</span>
          </div>
          <div class="setting-row">
            <div class="setting-info">
              <div class="setting-label">最低使用积分</div>
              <div class="setting-desc">会员参与积分兑换所需的最低积分门槛</div>
            </div>
            <el-input-number v-model="settings.minPoints" :min="0" :max="99999" :controls="false" style="width: 150px" />
            <span class="unit">积分</span>
          </div>
          <div class="flow-link-row">
            <el-divider />
            <div class="flow-link" @click="goToPointFlow">
              <el-icon :size="16"><Document /></el-icon>
              <span>查看积分流水明细</span>
              <el-icon :size="14"><ArrowRight /></el-icon>
            </div>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="card-title">兑换说明模板</div>
        <div class="card-content">
          <el-input v-model="settings.exchangeNotice" type="textarea" :rows="4" placeholder="请输入兑换说明模板" style="width: 100%" />
          <div class="template-tip">可用变量：<code v-for="v in templateVars" :key="v" class="var-tag">{{ v }}</code>　
          </div>
        </div>
      </div>
    </div>

    <div class="form-footer">
      <el-button type="primary" :loading="saving" @click="handleSave">保存设置</el-button>
      <el-button :disabled="saving" @click="handleReset">重置</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  CircleCheck,
  CircleClose,
  Goods,
  Tickets,
  Coin,
  Document,
  ArrowRight,
} from '@element-plus/icons-vue'

interface PointMallSettings {
  enabled: boolean
  allowMixed: boolean
  showEntry: boolean
  defaultDailyLimit: number
  defaultTotalLimit: number
  defaultPickupDays: number
  payTimeout: number
  pointValue: number
  minPoints: number
  exchangeNotice: string
}

const STORAGE_KEY = 'pointMallSettings'

const templateVars = ['{{会员昵称}}', '{{礼品名称}}', '{{所需积分}}', '{{应付现金}}', '{{提货方式}}']

const DEFAULT_SETTINGS: PointMallSettings = {
  enabled: true,
  allowMixed: true,
  showEntry: true,
  defaultDailyLimit: 0,
  defaultTotalLimit: 0,
  defaultPickupDays: 7,
  payTimeout: 30,
  pointValue: 0.01,
  minPoints: 100,
  exchangeNotice:
    '尊敬的{{会员昵称}}，您兑换的{{礼品名称}}（消耗{{所需积分}}积分{{应付现金>0 ? "+ ¥"+应付现金 : ""}}）已处理，请留意提货方式{{提货方式}}。',
}

const router = useRouter()
const saving = ref(false)

const settings = reactive<PointMallSettings>({ ...DEFAULT_SETTINGS })

const stats = reactive({
  goodsCount: 0,
  todayOrders: 0,
  monthPoints: 0,
})

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Partial<PointMallSettings>
      Object.assign(settings, DEFAULT_SETTINGS, saved)
    }
  } catch (e) {
    console.warn('读取积分商城设置失败，使用默认值', e)
  }
}

function loadStats() {
  stats.goodsCount = 12
  stats.todayOrders = 8
  stats.monthPoints = 25680
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch (e) {
    console.warn('保存积分商城设置失败', e)
  }
}

function handleSave() {
  saving.value = true
  setTimeout(() => {
    saveToStorage()
    saving.value = false
    ElMessage.success('保存成功')
  }, 500)
}

function handleReset() {
  ElMessageBox.confirm('确认重置所有设置为默认值吗？', '提示', { type: 'warning' })
    .then(() => {
      Object.assign(settings, DEFAULT_SETTINGS)
      saveToStorage()
      ElMessage.success('已重置并保存')
    })
    .catch(() => {})
}

function goToPointFlow() {
  router.push('/marketing/point-flow')
}

onMounted(() => {
  loadFromStorage()
  loadStats()
})
</script>

<style scoped lang="scss">
.stats-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 16px;

  .stat-card {
    background: #fff;
    border-radius: 4px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    transition: box-shadow 0.2s;

    &:hover {
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }

    &.stat-disabled {
      .stat-value {
        color: #f56c6c;
      }
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;

      &.icon-success {
        background: linear-gradient(135deg, #67c23a, #529b2e);
      }
      &.icon-danger {
        background: linear-gradient(135deg, #f56c6c, #d9534f);
      }
      &.icon-primary {
        background: linear-gradient(135deg, #409eff, #337ecc);
      }
      &.icon-warning {
        background: linear-gradient(135deg, #e6a23c, #b88230);
      }
      &.icon-info {
        background: linear-gradient(135deg, #909399, #73767a);
      }
    }

    .stat-info {
      flex: 1;

      .stat-value {
        font-size: 22px;
        font-weight: 600;
        color: #303133;
        line-height: 1.2;
      }

      .stat-label {
        font-size: 13px;
        color: #909399;
        margin-top: 4px;
      }
    }
  }
}

.page-section {
  .section-card {
    background: #fff;
    border-radius: 4px;
    margin-bottom: 16px;
    padding: 20px;
  }
  .card-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 20px;
    padding-left: 10px;
    border-left: 3px solid #409eff;
  }
  .setting-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
    border-bottom: 1px solid #f2f6fc;
    &:last-child { border-bottom: none; }
  }
  .setting-info {
    flex: 1;
    margin-right: 20px;
  }
  .setting-label {
    font-size: 14px;
    color: #303133;
    font-weight: 500;
    margin-bottom: 4px;
  }
  .setting-desc {
    font-size: 12px;
    color: #909399;
  }
  .unit {
    color: #909399;
    font-size: 13px;
    margin-left: 8px;
  }
  .template-tip {
    color: #909399;
    font-size: 12px;
    margin-top: 8px;
    .var-tag {
      display: inline-block;
      padding: 2px 6px;
      margin: 0 4px;
      background: #f0f4fa;
      color: #409eff;
      border-radius: 3px;
      font-family: monospace;
      font-size: 12px;
    }
  }
  .rule-tips {
    margin-bottom: 16px;
    :deep(.el-alert__description) {
      margin-top: 8px;
    }
    .tips-title {
      font-weight: 500;
      font-size: 13px;
      margin-bottom: 6px;
    }
    .tips-list {
      margin: 0;
      padding-left: 18px;
      font-size: 12px;
      color: #606266;
      line-height: 1.8;
    }
  }
  .flow-link-row {
    .flow-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      margin-top: 4px;
      color: #409eff;
      font-size: 13px;
      cursor: pointer;
      border-radius: 4px;
      transition: background 0.2s;

      &:hover {
        background: #ecf5ff;
        color: #66b1ff;
      }
    }
  }
}
.form-footer {
  background: #fff;
  padding: 16px 20px;
  border-radius: 4px;
  display: flex;
  gap: 10px;
  justify-content: center;
}
</style>