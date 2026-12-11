<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">成长值规则配置</h2>
      <p class="page-subtitle">配置11种会员成长值获取场景，支持开关、成长值数量、每日上限、有效期</p>
    </div>

    <!-- 顶部概览 + 保存按钮 -->
    <div class="top-bar">
      <div class="summary">
        <el-tag type="info">共 {{ scenarios.length }} 个场景</el-tag>
        <el-tag type="success">已启用 {{ enabledCount }} 个</el-tag>
        <el-tag type="danger">已停用 {{ disabledCount }} 个</el-tag>
      </div>
      <div class="actions">
        <el-button @click="handleReset">重置为默认</el-button>
        <el-button type="primary" :icon="Check" @click="handleSave">保存配置</el-button>
      </div>
    </div>

    <!-- 11 个场景 Tab -->
    <el-tabs v-model="activeTab" class="main-tabs" type="border-card">
      <el-tab-pane v-for="sc in scenarios" :key="sc.key" :label="sc.label" :name="sc.key">
        <div class="scenario-card">
          <div class="scenario-header">
            <div class="scenario-info">
              <h3>{{ sc.label }}</h3>
              <p class="scenario-desc">{{ sc.desc }}</p>
            </div>
            <div class="scenario-switch">
              <span class="switch-label">{{ sc.enabled ? '已启用' : '已停用' }}</span>
              <el-switch
                v-model="sc.enabled"
                active-text="开"
                inactive-text="关"
                inline-prompt
              />
            </div>
          </div>

          <el-divider v-if="!sc.enabled" content-position="left">场景已停用，以下规则暂不生效</el-divider>

          <el-form v-if="sc.enabled" label-width="140px" class="scenario-form">
            <!-- 核心成长值 -->
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="基础成长值" required>
                  <el-input-number
                    v-model="sc.value"
                    :min="0"
                    :max="10000"
                    controls-position="right"
                    style="width: 100%"
                  />
                  <div class="form-tip">每次触发获得 {{ sc.value }} 点成长值</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="每日累计上限">
                  <el-input-number
                    v-model="sc.dailyLimit"
                    :min="0"
                    :max="100000"
                    controls-position="right"
                    style="width: 100%"
                  />
                  <div class="form-tip">0 表示不限制每日总量</div>
                </el-form-item>
              </el-col>
            </el-row>

            <!-- 有效期 -->
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="成长值有效期">
                  <el-select v-model="sc.validityType" style="width: 100%">
                    <el-option label="永久有效" value="permanent" />
                    <el-option label="固定月数" value="months" />
                    <el-option label="固定天数" value="days" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  v-if="sc.validityType === 'months'"
                  label="有效月数"
                >
                  <el-input-number v-model="sc.validityValue" :min="1" :max="60" controls-position="right" style="width: 100%" />
                </el-form-item>
                <el-form-item
                  v-else-if="sc.validityType === 'days'"
                  label="有效天数"
                >
                  <el-input-number v-model="sc.validityValue" :min="1" :max="3650" controls-position="right" style="width: 100%" />
                </el-form-item>
                <div v-else class="form-tip no-label">永久有效，永不过期</div>
              </el-col>
            </el-row>

            <!-- 附加规则（每个场景独有） -->
            <template v-if="sc.key === 'consume'">
              <el-divider content-position="left">消费场景附加规则</el-divider>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="成长值比例">
                    <el-select v-model="sc.consumeRatio" style="width: 100%">
                      <el-option label="1元 = 1成长值" value="1" />
                      <el-option label="1元 = 2成长值" value="2" />
                      <el-option label="1元 = 5成长值" value="5" />
                      <el-option label="自定义倍率" value="custom" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="生效商业体">
                    <el-select v-model="sc.commercialScope" multiple collapse-tags collapse-tags-tooltip style="width: 100%">
                      <el-option label="洋湖水街" value="kaide" />
                      <el-option label="天心阁古玩城" value="bixiang" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row v-if="sc.consumeRatio === 'custom'" :gutter="20">
                <el-col :span="12">
                  <el-form-item label="自定义倍率">
                    <el-input-number v-model="sc.consumeCustomRatio" :min="0.1" :step="0.1" :max="100" controls-position="right" style="width: 100%" />
                    <div class="form-tip">1元 = {{ sc.consumeCustomRatio }} 成长值</div>
                  </el-form-item>
                </el-col>
              </el-row>
            </template>

            <template v-if="sc.key === 'signin'">
              <el-divider content-position="left">签到连续奖励</el-divider>
              <el-form-item label="连续签到7天额外奖励">
                <el-input-number v-model="sc.signinBonus" :min="0" :max="500" controls-position="right" style="width: 200px" />
                <div class="form-tip">连续签到满7天时，额外发放 {{ sc.signinBonus }} 成长值（与基础成长值叠加）</div>
              </el-form-item>
            </template>

            <template v-if="sc.key === 'birthday'">
              <el-divider content-position="left">生日月额外奖励</el-divider>
              <el-form-item label="生日月额外倍数">
                <el-input-number v-model="sc.birthdayMultiplier" :min="1" :max="10" controls-position="right" style="width: 200px" />
                <div class="form-tip">会员生日月内，成长值按 {{ sc.birthdayMultiplier }} 倍发放</div>
              </el-form-item>
            </template>

            <template v-if="sc.key === 'task'">
              <el-divider content-position="left">任务完成奖励（仅用于任务系统）</el-divider>
              <el-form-item label="任务类型" inline>
                <el-tag v-for="t in ['完善资料', '首次消费', '首次评价', '首次分享']" :key="t" class="mr-2">{{ t }}</el-tag>
                <div class="form-tip">不同任务可在「任务管理」中单独配置成长值</div>
              </el-form-item>
            </template>
          </el-form>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 操作日志 -->
    <div class="log-section">
      <div class="log-header">
        <h4>最近配置变更</h4>
        <el-button link type="primary" @click="showAllLogs = !showAllLogs">{{ showAllLogs ? '收起' : '展开' }}</el-button>
      </div>
      <el-table v-show="showAllLogs" :data="changeLogs" border stripe size="small" max-height="240">
        <el-table-column prop="time" label="时间" width="170" align="center" />
        <el-table-column prop="operator" label="操作人" width="100" align="center" />
        <el-table-column prop="scene" label="场景" width="140" />
        <el-table-column prop="action" label="操作内容" min-width="300" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Check } from '@element-plus/icons-vue'

// localStorage 持久化
const LS_GROWTH_RULES = 'lw_growth_rules'

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function saveLS<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn('[GrowthValueRules] saveLS failed:', e)
  }
}

interface Scenario {
  key: string
  label: string
  desc: string
  enabled: boolean
  value: number
  dailyLimit: number
  validityType: 'permanent' | 'months' | 'days'
  validityValue: number
  // 附加字段
  consumeRatio?: string
  consumeCustomRatio?: number
  commercialScope?: string[]
  signinBonus?: number
  birthdayMultiplier?: number
}

const defaultScenarios = (): Scenario[] => [
  { key: 'consume', label: '消费成长', desc: '会员消费时按消费金额比例发放成长值', enabled: true, value: 1, dailyLimit: 0, validityType: 'months', validityValue: 24, consumeRatio: '1', consumeCustomRatio: 1, commercialScope: ['kaide', 'bixiang'] },
  { key: 'evaluate', label: '评价', desc: '会员对消费订单发表有效评价时发放', enabled: true, value: 20, dailyLimit: 100, validityType: 'permanent', validityValue: 0 },
  { key: 'share', label: '分享推荐', desc: '会员分享商品/活动给好友时发放', enabled: true, value: 10, dailyLimit: 50, validityType: 'months', validityValue: 12 },
  { key: 'birthday', label: '生日福利', desc: '会员生日当月首次领取时发放', enabled: true, value: 100, dailyLimit: 0, validityType: 'months', validityValue: 36, birthdayMultiplier: 2 },
  { key: 'task', label: '任务完成', desc: '完成新手任务、日常任务等时发放', enabled: true, value: 50, dailyLimit: 200, validityType: 'permanent', validityValue: 0 },
  { key: 'invite', label: '邀请好友', desc: '邀请好友注册并完成首单后发放给邀请人', enabled: true, value: 200, dailyLimit: 1000, validityType: 'permanent', validityValue: 0 },
  { key: 'profile', label: '完善资料', desc: '首次完善会员资料时发放', enabled: false, value: 30, dailyLimit: 30, validityType: 'permanent', validityValue: 0 },
  { key: 'signin', label: '每日签到', desc: '会员每日签到时发放，连续签到有额外奖励', enabled: true, value: 5, dailyLimit: 35, validityType: 'permanent', validityValue: 0, signinBonus: 50 },
  { key: 'pointExchange', label: '积分兑换', desc: '会员使用积分兑换商品时同步发放成长值', enabled: true, value: 10, dailyLimit: 100, validityType: 'months', validityValue: 12 },
  { key: 'pointSpend', label: '积分消耗', desc: '除兑换外其他积分消费行为（如抽奖、抵扣）', enabled: false, value: 5, dailyLimit: 50, validityType: 'months', validityValue: 6 },
  { key: 'activityJoin', label: '活动参与', desc: '报名参与线下/线上活动后发放', enabled: true, value: 30, dailyLimit: 300, validityType: 'permanent', validityValue: 0 },
]

const scenarios = reactive(loadLS(LS_GROWTH_RULES, defaultScenarios()))
const activeTab = ref('consume')
const showAllLogs = ref(false)

const enabledCount = computed(() => scenarios.filter(s => s.enabled).length)
const disabledCount = computed(() => scenarios.filter(s => !s.enabled).length)

const now = () => new Date().toLocaleString('zh-CN')

interface Log { time: string; operator: string; scene: string; action: string }
const changeLogs = ref<Log[]>([
  { time: '2026-08-30 14:20:15', operator: '管理员', scene: '每日签到', action: '修改：基础成长值 8 → 5' },
  { time: '2026-08-29 10:12:30', operator: '管理员', scene: '消费成长', action: '修改：生效商业体 洋湖水街+天心阁古玩城 → 洋湖水街+天心阁古玩城（不变）' },
  { time: '2026-08-28 09:05:45', operator: '管理员', scene: '邀请好友', action: '新增场景，成长值 200' },
  { time: '2026-08-25 16:40:00', operator: '管理员', scene: '完善资料', action: '停用场景' },
])

function handleSave() {
  const disabled = scenarios.filter(s => !s.enabled).map(s => s.label)
  const enabled = scenarios.filter(s => s.enabled).length
  ElMessageBox.confirm(
    `确认保存配置？\n\n当前启用 ${enabled} 个场景\n已停用场景：${disabled.join('、') || '无'}`,
    '保存确认', { type: 'info' }
  ).then(() => {
    // 模拟保存成功
    scenarios.forEach(sc => {
      if (sc.enabled) {
        changeLogs.value.unshift({
          time: now(), operator: '管理员', scene: sc.label,
          action: `保存：基础成长值 ${sc.value}，每日上限 ${sc.dailyLimit || '不限'}，有效期 ${sc.validityType === 'permanent' ? '永久' : sc.validityType === 'months' ? sc.validityValue + '个月' : sc.validityValue + '天'}`
        })
      }
    })
    changeLogs.value = changeLogs.value.slice(0, 10)
    saveLS(LS_GROWTH_RULES, JSON.parse(JSON.stringify(scenarios)))
    ElMessage.success('配置保存成功')
  }).catch(() => {})
}

function handleReset() {
  ElMessageBox.confirm('确认重置为默认配置？当前未保存的修改将丢失。', '重置确认', { type: 'warning' })
    .then(() => {
      scenarios.splice(0, scenarios.length, ...defaultScenarios())
      activeTab.value = 'consume'
      saveLS(LS_GROWTH_RULES, JSON.parse(JSON.stringify(scenarios)))
      ElMessage.success('已重置为默认配置')
    }).catch(() => {})
}
</script>

<style scoped>
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.top-bar {
  display: flex; justify-content: space-between; align-items: center;
  background: #fff; padding: 12px 16px; border-radius: 8px; margin-bottom: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.summary { display: flex; gap: 8px; }
.actions { display: flex; gap: 8px; }

.main-tabs { background: #fff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }

.scenario-card { padding: 20px; }
.scenario-header {
  display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;
}
.scenario-info h3 { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 6px; }
.scenario-desc { font-size: 13px; color: #909399; margin: 0; }
.scenario-switch { display: flex; align-items: center; gap: 8px; }
.switch-label { font-size: 14px; color: #606266; }

.scenario-form { padding-top: 8px; }
.form-tip { font-size: 12px; color: #909399; margin-top: 4px; }
.form-tip.no-label { padding-left: 140px; }

.log-section { background: #fff; border-radius: 8px; padding: 16px; margin-top: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.log-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.log-header h4 { font-size: 14px; font-weight: 600; color: #606266; margin: 0; }
</style>
