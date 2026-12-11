<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">事件设置</h2>
      <p class="page-subtitle">配置会员行为事件触发条件、受众范围与奖励内容，支持模板快速创建</p>
    </div>

    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="事件名称">
          <el-input v-model="filterForm.name" placeholder="请输入事件名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="事件类型">
          <el-select v-model="filterForm.type" placeholder="请选择" clearable style="width: 180px">
            <el-option label="注册" value="注册" />
            <el-option label="消费" value="消费" />
            <el-option label="生日" value="生日" />
            <el-option label="签到" value="签到" />
            <el-option label="资料" value="资料" />
            <el-option label="互动" value="互动" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择" clearable style="width: 120px">
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新建事件
        </el-button>
        <el-dropdown trigger="click" style="margin-right: 10px" @command="handleTemplate">
          <el-button type="warning" plain>
            <el-icon><component :is="'MagicStick'" /></el-icon>模板快速创建<el-icon class="el-icon--right"><component :is="'ArrowDown'" /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item v-for="tpl in eventTemplates" :key="tpl.name" :command="tpl">
                {{ tpl.name }}（{{ tpl.desc }}）
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </div>

      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="事件名称" width="150" show-overflow-tooltip />
        <el-table-column prop="code" label="事件编码" width="130" align="center" />
        <el-table-column prop="type" label="事件类型" width="90" align="center">
          <template #default="{ row }">
            <el-tag>{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="trigger" label="触发条件" min-width="200" show-overflow-tooltip />
        <el-table-column label="受众范围" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">{{ getAudienceDesc(row) }}</template>
        </el-table-column>
        <el-table-column label="奖励内容" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">{{ getRewardDesc(row) }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="240" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as EventItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as EventItem)">编辑</el-button>
            <el-button :type="row.status === 1 ? 'danger' : 'success'" link size="small" @click="handleToggle(row as EventItem)">{{ row.status === 1 ? '禁用' : '启用' }}</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as EventItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 详情 -->
    <el-dialog v-model="detailVisible" title="事件详情" width="680px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="事件名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="事件编码">{{ currentRow.code }}</el-descriptions-item>
        <el-descriptions-item label="事件类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow.status === 1 ? 'success' : 'info'">{{ currentRow.status === 1 ? '启用' : '禁用' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="触发条件" :span="2">{{ currentRow.trigger }}</el-descriptions-item>
        <el-descriptions-item label="受众范围" :span="2">{{ getAudienceDesc(currentRow) }}</el-descriptions-item>
        <el-descriptions-item label="奖励内容" :span="2">{{ getRewardDesc(currentRow) }}</el-descriptions-item>
        <el-descriptions-item label="边界控制" :span="2">{{ getLimitDesc(currentRow) }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 新建/编辑 -->
    <el-dialog v-model="formVisible" :title="isEdit ? '编辑事件' : '新建事件'" width="760px" top="6vh">
      <el-form :model="form" label-width="110px" class="event-form">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="* 事件名称" required>
              <el-input v-model="form.name" placeholder="请输入事件名称" maxlength="30" show-word-limit />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="* 事件编码" required>
              <el-input v-model="form.code" placeholder="如：EVT_CUSTOM" maxlength="20" show-word-limit />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="* 事件类型" required>
          <el-select v-model="form.type" style="width: 180px" @change="onTypeChange">
            <el-option label="注册" value="注册" />
            <el-option label="消费" value="消费" />
            <el-option label="生日" value="生日" />
            <el-option label="签到" value="签到" />
            <el-option label="资料" value="资料" />
            <el-option label="互动" value="互动" />
          </el-select>
        </el-form-item>

        <!-- 触发条件：结构化配置 -->
        <el-form-item label="* 触发条件" required>
          <div class="trigger-config">
            <el-select v-model="form.triggerKey" placeholder="选择触发条件" style="width: 240px" @change="onTriggerKeyChange">
              <el-option-group v-for="grp in triggerGroups" :key="grp.group" :label="grp.group">
                <el-option v-for="opt in grp.options" :key="opt.value" :label="opt.label" :value="opt.value" />
              </el-option-group>
            </el-select>
            <span v-if="form.triggerParam && form.triggerParam.label" class="trigger-param">
              <el-input-number
                v-if="form.triggerParam.type === 'number'"
                v-model="form.triggerValue"
                :min="1" :max="9999"
                style="width: 140px; margin-left: 8px"
              />
              <el-input
                v-else-if="form.triggerParam.type === 'text'"
                v-model="form.triggerValueText"
                placeholder="请输入" style="width: 160px; margin-left: 8px"
              />
              <span class="param-unit">{{ form.triggerParam.label }}</span>
            </span>
            <div class="trigger-preview">当前条件：<b>{{ form.trigger }}</b></div>
          </div>
        </el-form-item>

        <!-- 受众范围 -->
        <el-form-item label="* 受众范围" required>
          <div class="audience-config">
            <el-radio-group v-model="form.audienceType" @change="onAudienceTypeChange">
              <el-radio value="all">全部会员</el-radio>
              <el-radio value="level">按会员等级</el-radio>
              <el-radio value="tag">按会员标签</el-radio>
            </el-radio-group>
            <div v-if="form.audienceType === 'level'" class="audience-sub">
              <el-select v-model="form.audienceLevels" multiple placeholder="选择会员等级" style="width: 320px">
                <el-option v-for="lv in memberLevels" :key="lv" :label="lv" :value="lv" />
              </el-select>
            </div>
            <div v-else-if="form.audienceType === 'tag'" class="audience-sub">
              <el-select v-model="form.audienceTags" multiple filterable placeholder="选择会员标签（可搜索）" style="width: 320px">
                <el-option v-for="tg in memberTags" :key="tg" :label="tg" :value="tg" />
              </el-select>
            </div>
            <div class="audience-preview">受众描述：<b>{{ getAudienceDesc(form as any) }}</b></div>
          </div>
        </el-form-item>

        <!-- 奖励内容 -->
        <el-form-item label="* 奖励内容" required>
          <div class="reward-config">
            <div class="reward-item" v-for="(r, idx) in form.rewards" :key="idx">
              <el-select v-model="r.type" style="width: 130px">
                <el-option label="积分" value="points" />
                <el-option label="成长值" value="growth" />
                <el-option label="优惠券" value="coupon" />
              </el-select>
              <!-- 积分 -->
              <template v-if="r.type === 'points'">
                <el-input-number v-model="r.value" :min="1" :max="99999" style="width: 140px; margin-left: 8px" />
                <span class="param-unit">分</span>
              </template>
              <!-- 成长值 -->
              <template v-else-if="r.type === 'growth'">
                <el-radio-group v-model="r.growthMode" style="margin-left: 8px">
                  <el-radio value="fixed">固定值</el-radio>
                  <el-radio value="ratio">按消费比例</el-radio>
                </el-radio-group>
                <el-input-number v-if="r.growthMode === 'fixed'" v-model="r.value" :min="1" :max="99999" style="width: 120px; margin-left: 8px" />
                <el-input-number v-else v-model="r.value" :min="1" :max="100" :precision="1" style="width: 120px; margin-left: 8px" />
                <span class="param-unit">{{ r.growthMode === 'fixed' ? '成长值' : '%' }}</span>
              </template>
              <!-- 优惠券 -->
              <template v-else-if="r.type === 'coupon'">
                <el-select v-model="r.couponType" style="width: 130px; margin-left: 8px">
                  <el-option label="满减券" value="满减券" />
                  <el-option label="折扣券" value="折扣券" />
                </el-select>
                <el-input-number v-model="r.value" :min="1" :max="99" style="width: 110px; margin-left: 8px" />
                <span class="param-unit">张</span>
              </template>
              <el-button type="danger" link size="small" @click="removeReward(idx)" style="margin-left: 8px">移除</el-button>
            </div>
            <el-button type="primary" link size="small" @click="addReward"><el-icon><component :is="'Plus'" /></el-icon>添加奖励</el-button>
          </div>
        </el-form-item>

        <!-- 边界控制 -->
        <el-form-item label="边界控制">
          <div class="limit-config">
            <div class="limit-item">
              <span class="limit-label">等级上限</span>
              <el-select v-model="form.maxLevel" clearable placeholder="不限" style="width: 180px">
                <el-option v-for="lv in memberLevels" :key="lv" :label="lv" :value="lv" />
              </el-select>
            </div>
            <div class="limit-item">
              <span class="limit-label">每日触发上限</span>
              <el-input-number v-model="form.dayLimit" :min="0" :max="99999" style="width: 130px" />
              <span class="param-unit">次</span>
            </div>
            <div class="limit-item">
              <span class="limit-label">累计触发上限</span>
              <el-input-number v-model="form.totalLimit" :min="0" :max="999999" style="width: 130px" />
              <span class="param-unit">次</span>
            </div>
            <div v-if="form.type === '消费'" class="limit-item">
              <span class="limit-label">累计统计周期</span>
              <el-radio-group v-model="form.statCycle">
                <el-radio value="自然月">自然月</el-radio>
                <el-radio value="按注册周期">按注册周期</el-radio>
              </el-radio-group>
            </div>
          </div>
        </el-form-item>

        <el-form-item label="状态">
          <el-switch v-model="form.status" />
          <span>{{ form.status ? '启用' : '禁用' }}</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterForm = reactive({ name: '', type: '', status: '' as string | number })

interface RewardItem {
  type: 'points' | 'growth' | 'coupon'
  value: number
  growthMode?: 'fixed' | 'ratio'
  couponType?: string
}

interface EventItem {
  name: string
  code: string
  type: string
  trigger: string
  integral: string
  status: number
  triggerKey?: string
  audienceType?: 'all' | 'level' | 'tag'
  audienceLevels?: string[]
  audienceTags?: string[]
  rewards?: RewardItem[]
  maxLevel?: string
  dayLimit?: number
  totalLimit?: number
  statCycle?: string
}

// ===== 结构化触发条件配置表（按事件类型分类） =====
const triggerGroups = [
  {
    group: '注册',
    options: [
      { value: 'REG_COMPLETE', label: '新会员完成注册并验证手机号' },
      { value: 'REG_SOURCE', label: '通过指定渠道注册' },
    ],
  },
  {
    group: '消费',
    options: [
      { value: 'BUY_AMOUNT', label: '单笔消费满额', param: { label: '元', type: 'number' } },
      { value: 'BUY_COUNT', label: '累计消费次数达', param: { label: '次', type: 'number' } },
      { value: 'BUY_AMOUNT_TOTAL', label: '累计消费金额达', param: { label: '元', type: 'number' } },
      { value: 'BUY_FIRST', label: '首次消费' },
    ],
  },
  {
    group: '生日',
    options: [
      { value: 'BIRTH_DAY', label: '生日当天自动触发' },
      { value: 'BIRTH_MONTH', label: '生日当月自动触发' },
    ],
  },
  {
    group: '签到',
    options: [
      { value: 'SIGN_DAILY', label: '每日签到' },
      { value: 'SIGN_CONSECUTIVE', label: '连续签到天数达', param: { label: '天', type: 'number' } },
    ],
  },
  {
    group: '资料',
    options: [
      { value: 'PROFILE_COMPLETE', label: '完善个人资料项' },
      { value: 'PROFILE_ADDRESS', label: '新增收货地址' },
    ],
  },
  {
    group: '互动',
    options: [
      { value: 'INTERACT_SHARE', label: '分享活动至社交平台' },
      { value: 'INTERACT_REVIEW', label: '完成订单商品评价' },
      { value: 'INTERACT_INVITE', label: '邀请的好友成功注册' },
    ],
  },
]

function findTriggerOption(value: string) {
  for (const grp of triggerGroups) {
    const opt = grp.options.find((o) => o.value === value)
    if (opt) return opt
  }
  return null
}

// ===== 模板（7个预设） =====
const eventTemplates = [
  { name: '每日签到送积分', desc: '签到+10分', type: '签到', triggerKey: 'SIGN_DAILY', trigger: '每日签到', rewards: [{ type: 'points', value: 10 }] },
  { name: '连续签到7天奖励', desc: '连续签到7天', type: '签到', triggerKey: 'SIGN_CONSECUTIVE', trigger: '连续签到7天', rewards: [{ type: 'points', value: 100 }] },
  { name: '注册送新人礼', desc: '注册+50分', type: '注册', triggerKey: 'REG_COMPLETE', trigger: '新会员完成注册并验证手机号', rewards: [{ type: 'points', value: 50 }] },
  { name: '单笔满200送积分', desc: '满200送100分', type: '消费', triggerKey: 'BUY_AMOUNT', trigger: '单笔消费满200元', rewards: [{ type: 'points', value: 100 }] },
  { name: '生日祝福礼包', desc: '生日+200分', type: '生日', triggerKey: 'BIRTH_DAY', trigger: '会员生日当天自动触发', rewards: [{ type: 'points', value: 200 }] },
  { name: '完善资料送优惠券', desc: '资料+满减券', type: '资料', triggerKey: 'PROFILE_COMPLETE', trigger: '会员完善个人资料项', rewards: [{ type: 'coupon', couponType: '满减券', value: 1 }] },
  { name: '邀请好友注册', desc: '互动+成长值', type: '互动', triggerKey: 'INTERACT_INVITE', trigger: '邀请的好友成功注册', rewards: [{ type: 'growth', growthMode: 'fixed', value: 50 }] },
]

const memberLevels = ['普通会员', '银卡会员', '金卡会员', '钻石会员']
const memberTags = ['高价值会员', '价格敏感型', '品牌忠实者', '活跃会员', '沉睡会员', '新注册会员', '本月生日会员', '优惠券使用者', '首单会员', '邀请达人']

const tableData = ref<EventItem[]>([
  { name: '会员注册', code: 'EVT_REGISTER', type: '注册', trigger: '新会员完成注册并验证手机号', integral: '+50', status: 1, triggerKey: 'REG_COMPLETE', audienceType: 'all', rewards: [{ type: 'points', value: 50 }] },
  { name: '首次消费', code: 'EVT_FIRST_BUY', type: '消费', trigger: '单笔消费满200元', integral: '+100', status: 1, triggerKey: 'BUY_AMOUNT', audienceType: 'all', rewards: [{ type: 'points', value: 100 }] },
  { name: '生日祝福', code: 'EVT_BIRTHDAY', type: '生日', trigger: '会员生日当天自动触发', integral: '+200', status: 1, triggerKey: 'BIRTH_DAY', audienceType: 'all', rewards: [{ type: 'points', value: 200 }] },
  { name: '每日签到', code: 'EVT_SIGN_IN', type: '签到', trigger: '每日签到', integral: '+10', status: 1, triggerKey: 'SIGN_DAILY', audienceType: 'all', rewards: [{ type: 'points', value: 10 }] },
  { name: '连续签到7天', code: 'EVT_SIGN_7', type: '签到', trigger: '连续签到7天', integral: '+100', status: 1, triggerKey: 'SIGN_CONSECUTIVE', audienceType: 'all', rewards: [{ type: 'points', value: 100 }] },
  { name: '完善资料', code: 'EVT_PROFILE', type: '资料', trigger: '会员完善个人资料项', integral: '+50', status: 1, triggerKey: 'PROFILE_COMPLETE', audienceType: 'all', rewards: [{ type: 'points', value: 50 }] },
  { name: '金卡会员专属消费礼', code: 'EVT_GOLD_BUY', type: '消费', trigger: '单笔消费满500元', integral: '+300', status: 1, triggerKey: 'BUY_AMOUNT', audienceType: 'level', audienceLevels: ['金卡会员'], rewards: [{ type: 'points', value: 300 }], maxLevel: '钻石会员', dayLimit: 1 },
  { name: '沉睡会员唤醒', code: 'EVT_SLEEP_WAKE', type: '互动', trigger: '分享活动至社交平台', integral: '+80', status: 1, triggerKey: 'INTERACT_SHARE', audienceType: 'tag', audienceTags: ['沉睡会员'], rewards: [{ type: 'coupon', couponType: '满减券', value: 2 }] },
  { name: '分享有礼', code: 'EVT_SHARE', type: '互动', trigger: '分享活动至社交平台', integral: '+20', status: 0, triggerKey: 'INTERACT_SHARE', audienceType: 'all', rewards: [{ type: 'points', value: 20 }] },
  { name: '邀请新会员', code: 'EVT_INVITE', type: '互动', trigger: '邀请的好友成功注册', integral: '+100', status: 1, triggerKey: 'INTERACT_INVITE', audienceType: 'all', rewards: [{ type: 'growth', growthMode: 'fixed', value: 50 }] },
])

const detailVisible = ref(false)
const currentRow = ref<EventItem>()

const formVisible = ref(false)
const isEdit = ref(false)

const emptyForm = () => ({
  name: '',
  code: '',
  type: '',
  trigger: '',
  triggerKey: '',
  triggerValue: 100,
  triggerValueText: '',
  audienceType: 'all' as 'all' | 'level' | 'tag',
  audienceLevels: [] as string[],
  audienceTags: [] as string[],
  rewards: [{ type: 'points' as const, value: 10, growthMode: 'fixed' as const, couponType: '满减券' }],
  maxLevel: '',
  dayLimit: 0,
  totalLimit: 0,
  statCycle: '自然月',
  status: 1,
  integral: 50,
})

const form = reactive<any>(emptyForm())

function getTriggerParam(key: string) {
  const opt = findTriggerOption(key)
  return (opt && (opt as any).param) || null
}

function onTypeChange() {
  // 切换事件类型时，如果当前触发条件不属于新类型，则清空
  if (form.triggerKey) {
    const opt = findTriggerOption(form.triggerKey)
    if (opt && opt.group !== form.type) {
      form.triggerKey = ''
      form.trigger = ''
      form.triggerValue = 100
    }
  }
}

function onTriggerKeyChange() {
  const opt = findTriggerOption(form.triggerKey)
  if (!opt) { form.trigger = ''; return }
  form.triggerParam = getTriggerParam(form.triggerKey)
  buildTriggerText()
}

function buildTriggerText() {
  const opt = findTriggerOption(form.triggerKey)
  if (!opt) return
  const param = (opt as any).param
  if (param) {
    const v = param.type === 'number' ? form.triggerValue : form.triggerValueText
    form.trigger = opt.label.replace(param.label, '') + v + param.label
  } else {
    form.trigger = opt.label
  }
}

function onAudienceTypeChange() {
  if (form.audienceType !== 'level') form.audienceLevels = []
  if (form.audienceType !== 'tag') form.audienceTags = []
}

function getAudienceDesc(row: any): string {
  if (row.audienceType === 'level') return '等级：' + ((row.audienceLevels || []).join('、') || '未设置')
  if (row.audienceType === 'tag') return '标签：' + ((row.audienceTags || []).join('、') || '未设置')
  return '全部会员'
}

function getRewardDesc(row: any): string {
  const rewards = row.rewards || []
  if (rewards.length === 0) return (row.integral || '') + '积分'
  return rewards.map((r: any) => {
    if (r.type === 'points') return r.value + '积分'
    if (r.type === 'growth') return (r.growthMode === 'ratio' ? r.value + '%消费比例' : r.value + '成长值')
    if (r.type === 'coupon') return (r.couponType || '券') + '×' + r.value
    return ''
  }).filter(Boolean).join(' + ')
}

function getLimitDesc(row: any): string {
  const parts: string[] = []
  if (row.maxLevel) parts.push('等级上限：' + row.maxLevel)
  if (row.dayLimit) parts.push('每日上限：' + row.dayLimit + '次')
  if (row.totalLimit) parts.push('累计上限：' + row.totalLimit + '次')
  if (row.statCycle) parts.push('统计周期：' + row.statCycle)
  return parts.join('；') || '无'
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.type = ''; filterForm.status = '' }

function handleView(row: EventItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleAdd() {
  isEdit.value = false
  Object.assign(form, emptyForm())
  formVisible.value = true
}

function handleTemplate(tpl: any) {
  isEdit.value = false
  Object.assign(form, emptyForm(), {
    name: tpl.name,
    type: tpl.type,
    triggerKey: tpl.triggerKey,
    trigger: tpl.trigger,
    rewards: JSON.parse(JSON.stringify(tpl.rewards)),
  })
  formVisible.value = true
  ElMessage.success(`已套用模板：${tpl.name}`)
}

function handleEdit(row: EventItem) {
  isEdit.value = true
  currentRow.value = row
  Object.assign(form, emptyForm(), {
    name: row.name,
    code: row.code,
    type: row.type,
    trigger: row.trigger,
    triggerKey: row.triggerKey || '',
    audienceType: row.audienceType || 'all',
    audienceLevels: [...(row.audienceLevels || [])],
    audienceTags: [...(row.audienceTags || [])],
    rewards: row.rewards && row.rewards.length ? JSON.parse(JSON.stringify(row.rewards)) : [{ type: 'points', value: parseInt(String(row.integral).replace('+', '')) || 10, growthMode: 'fixed', couponType: '满减券' }],
    maxLevel: row.maxLevel || '',
    dayLimit: row.dayLimit || 0,
    totalLimit: row.totalLimit || 0,
    statCycle: row.statCycle || '自然月',
    status: row.status,
  })
  formVisible.value = true
}

function handleToggle(row: EventItem) {
  const action = row.status === 1 ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}事件【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = row.status === 1 ? 0 : 1; ElMessage.success(`已${action}`) })
    .catch(() => {})
}

function handleDelete(row: EventItem) {
  ElMessageBox.confirm(`确认删除事件【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleExport() {
  ElMessage.success('正在导出事件设置数据')
}

function addReward() {
  form.rewards.push({ type: 'points', value: 10, growthMode: 'fixed', couponType: '满减券' })
}

function removeReward(idx: number) {
  if (form.rewards.length === 1) { ElMessage.warning('至少保留一项奖励'); return }
  form.rewards.splice(idx, 1)
}

function handleSubmit() {
  if (!form.name.trim()) { ElMessage.warning('请输入事件名称'); return }
  if (!form.code.trim()) { ElMessage.warning('请输入事件编码'); return }
  if (!form.type) { ElMessage.warning('请选择事件类型'); return }
  if (!form.triggerKey) { ElMessage.warning('请选择触发条件'); return }
  if (form.audienceType === 'level' && form.audienceLevels.length === 0) { ElMessage.warning('请选择会员等级'); return }
  if (form.audienceType === 'tag' && form.audienceTags.length === 0) { ElMessage.warning('请选择会员标签'); return }

  const payload: EventItem = {
    name: form.name,
    code: form.code,
    type: form.type,
    trigger: form.trigger,
    integral: form.rewards[0]?.type === 'points' ? '+' + form.rewards[0].value : '—',
    status: form.status,
    triggerKey: form.triggerKey,
    audienceType: form.audienceType,
    audienceLevels: [...form.audienceLevels],
    audienceTags: [...form.audienceTags],
    rewards: JSON.parse(JSON.stringify(form.rewards)),
    maxLevel: form.maxLevel,
    dayLimit: form.dayLimit,
    totalLimit: form.totalLimit,
    statCycle: form.statCycle,
  }

  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.name === currentRow.value?.name)
    if (index !== -1) tableData.value[index] = payload
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift(payload)
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>

<style scoped lang="scss">
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-header { margin-bottom: 12px }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 }
.filter-bar { padding: 8px 12px 0; background: #fafbfc; border-radius: 6px; margin-bottom: 12px; border: 1px solid #eef0f3 }
.table-container { background: #fff; border-radius: 8px; padding: 12px }
.action-bar { display: flex; align-items: center; padding: 0 0 12px }

.trigger-config {
  width: 100%;
  .trigger-param { display: inline-flex; align-items: center; }
  .param-unit { margin-left: 6px; color: #909399; font-size: 13px; }
  .trigger-preview {
    margin-top: 8px; font-size: 13px; color: #606266;
    background: #f7f8fa; padding: 6px 10px; border-radius: 4px;
    b { color: #409eff; }
  }
}

.audience-config {
  width: 100%;
  .audience-sub { margin-top: 8px; }
  .audience-preview {
    margin-top: 8px; font-size: 13px; color: #606266;
    background: #f7f8fa; padding: 6px 10px; border-radius: 4px;
    b { color: #409eff; }
  }
}

.reward-config {
  width: 100%;
  .reward-item { display: flex; align-items: center; margin-bottom: 8px; }
  .param-unit { margin-left: 6px; color: #909399; font-size: 13px; }
}

.limit-config {
  width: 100%;
  .limit-item { display: flex; align-items: center; margin-bottom: 8px; }
  .limit-label { width: 100px; color: #606266; font-size: 13px; }
  .param-unit { margin-left: 6px; color: #909399; font-size: 13px; }
}
</style>
