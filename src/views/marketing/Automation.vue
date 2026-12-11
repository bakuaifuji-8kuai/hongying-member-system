<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="任务名称">
          <el-input v-model="filterForm.name" placeholder="请输入任务名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="触发事件">
          <el-select v-model="filterForm.event" placeholder="请选择触发事件" clearable style="width: 180px">
            <el-option v-for="e in EVENT_OPTIONS" :key="e.value" :label="e.label" :value="e.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="进行中" name="running" />
        <el-tab-pane label="已暂停" name="paused" />
        <el-tab-pane label="全部" name="all" />
      </el-tabs>

      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新建任务
        </el-button>
        <el-button type="info" link @click="handleResetStorage" title="清空本地存储恢复默认">
          <el-icon><component :is="'RefreshLeft'" /></el-icon>重置本地数据
        </el-button>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="任务名称" min-width="180" />
        <el-table-column prop="event" label="触发事件" width="120" align="center">
          <template #default="{ row }">
            <el-tag size="small" type="info">{{ EVENT_LABEL_MAP[row.event] || row.event }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="执行动作" min-width="360">
          <template #default="{ row }">
            <div class="action-summary">
              <div v-for="(a, idx) in row.actions" :key="a.id" class="action-chip">
                <el-tag :type="ACTION_TAG_MAP[a.type]" size="small" effect="dark" class="action-type">
                  {{ ACTION_LABEL_MAP[a.type] }}
                </el-tag>
                <span class="action-detail">{{ formatActionDetail(a) }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="count" label="执行次数" width="100" align="center" />
        <el-table-column prop="lastTime" label="最近执行" width="170" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '进行中' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="info" link size="small" @click="handlePause(row)">暂停</el-button>
            <el-button v-else-if="row.status === '已暂停'" type="success" link size="small" @click="handleResume(row)">启用</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>

    <!-- 主任务弹窗 -->
    <el-dialog v-model="addVisible" :title="addIsEdit ? '编辑任务' : '新建任务'" width="760px" :close-on-click-modal="false">
      <el-form :model="addForm" label-width="100px" :rules="formRules" ref="formRef">
        <el-form-item label="任务名称" prop="name">
          <el-input v-model="addForm.name" placeholder="请输入任务名称（如：新会员注册送积分）" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="触发事件" prop="event">
          <el-select v-model="addForm.event" placeholder="请选择触发事件" style="width: 100%">
            <el-option v-for="e in EVENT_OPTIONS" :key="e.value" :label="e.label" :value="e.value" />
          </el-select>
        </el-form-item>

        <el-form-item label="执行动作" prop="actions">
          <div class="actions-editor">
            <div v-if="addForm.actions.length === 0" class="actions-empty">
              暂无执行动作，点击下方按钮添加
            </div>
            <div v-for="(a, idx) in addForm.actions" :key="a.id" class="action-card">
              <div class="action-card-header">
                <el-tag :type="ACTION_TAG_MAP[a.type]" effect="dark" class="action-type">
                  {{ ACTION_LABEL_MAP[a.type] }}
                </el-tag>
                <div class="action-card-ops">
                  <el-button type="primary" link size="small" @click="openActionEditor(a, idx)">编辑</el-button>
                  <el-button type="danger" link size="small" @click="removeAction(idx)">删除</el-button>
                </div>
              </div>
              <div class="action-card-body">{{ formatActionDetail(a) }}</div>
            </div>
            <el-button type="primary" plain @click="openActionEditor()">
              <el-icon><component :is="'Plus'" /></el-icon>
              添加执行动作
            </el-button>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <!-- 二级：添加/编辑 单个 action 的弹窗 -->
    <el-dialog v-model="actionVisible" :title="actionEditingIndex > -1 ? '编辑执行动作' : '添加执行动作'" width="600px" :close-on-click-modal="false">
      <el-form label-width="110px" :model="actionDraft">
        <el-form-item label="动作类型" required>
          <el-select v-model="actionDraft.type" placeholder="请选择动作类型" style="width: 100%" @change="handleActionTypeChange">
            <el-option v-for="a in ACTION_OPTIONS" :key="a.value" :label="a.label" :value="a.value" />
          </el-select>
        </el-form-item>

        <!-- 发送短信 -->
        <template v-if="actionDraft.type === 'send_sms'">
          <el-form-item label="短信模板" required>
            <el-select v-model="actionDraft.templateId" placeholder="请选择短信模板" style="width: 100%">
              <el-option v-for="t in smsTemplates" :key="t.id" :label="t.name" :value="t.id">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%">
                  <span>{{ t.name }}</span>
                  <span style="color: #94a3b8; font-size: 12px">{{ t.channel }}</span>
                </div>
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="currentSmsTemplate" label="模板内容">
            <div class="preview-box">{{ currentSmsTemplate.content }}</div>
          </el-form-item>
        </template>

        <!-- 发放优惠券 -->
        <template v-if="actionDraft.type === 'grant_coupon'">
          <el-form-item label="选择优惠券" required>
            <el-checkbox-group v-model="actionDraft.couponIds" class="coupon-checkboxes">
              <el-checkbox v-for="c in couponList" :key="c.id" :value="c.id">
                <div class="coupon-check-item">
                  <span class="coupon-name">{{ c.name }}</span>
                  <span class="coupon-meta">{{ c.type }} · {{ c.threshold > 0 ? `满${c.threshold}` : '无门槛' }}{{ c.value > 0 ? `减${c.value}` : '' }}</span>
                </div>
              </el-checkbox>
            </el-checkbox-group>
            <div v-if="actionDraft.couponIds.length === 0" class="field-hint">请至少选择 1 张优惠券</div>
          </el-form-item>
          <el-form-item label="发放数量" required>
            <el-input-number v-model="actionDraft.countPerUser" :min="1" :max="10" />
            <span class="field-suffix">每人限发 {{ actionDraft.countPerUser }} 次</span>
          </el-form-item>
          <el-form-item label="发放条件">
            <el-radio-group v-model="actionDraft.applyScope">
              <el-radio-button value="all">全部触发用户</el-radio-button>
              <el-radio-button value="filter">满足条件用户</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </template>

        <!-- 调整积分 -->
        <template v-if="actionDraft.type === 'adjust_points'">
          <el-form-item label="调整方式" required>
            <el-radio-group v-model="actionDraft.adjustType">
              <el-radio-button value="grant">赠送积分</el-radio-button>
              <el-radio-button value="deduct">扣减积分</el-radio-button>
              <el-radio-button value="set">重置为</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="积分数量" required>
            <el-input-number v-model="actionDraft.points" :min="1" :max="999999" />
          </el-form-item>
          <el-form-item label="积分来源">
            <el-select v-model="actionDraft.source" placeholder="请选择积分来源" style="width: 100%">
              <el-option v-for="s in POINT_SOURCE_OPTIONS" :key="s" :label="s" :value="s" />
            </el-select>
          </el-form-item>
          <el-form-item label="调整原因" required>
            <el-select v-model="actionDraft.reason" placeholder="请选择调整原因" style="width: 100%">
              <el-option v-for="r in POINT_REASON_OPTIONS" :key="r" :label="r" :value="r" />
            </el-select>
          </el-form-item>
        </template>

        <!-- 变更等级 -->
        <template v-if="actionDraft.type === 'change_level'">
          <el-form-item label="目标等级" required>
            <el-select v-model="actionDraft.targetLevel" placeholder="请选择目标会员等级" style="width: 100%">
              <el-option v-for="l in LEVEL_OPTIONS" :key="l" :label="l" :value="l" />
            </el-select>
          </el-form-item>
        </template>

        <!-- 添加标签 -->
        <template v-if="actionDraft.type === 'add_tag'">
          <el-form-item label="选择标签" required>
            <el-checkbox-group v-model="actionDraft.tagIds">
              <el-checkbox v-for="t in tagList" :key="t.id" :value="t.id">{{ t.name }}</el-checkbox>
            </el-checkbox-group>
            <div v-if="actionDraft.tagIds.length === 0" class="field-hint">请至少选择 1 个标签</div>
          </el-form-item>
        </template>
      </el-form>
      <template #footer>
        <el-button @click="actionVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAction">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Plus, RefreshLeft } from '@element-plus/icons-vue'

/* ============ 常量定义 ============ */

const EVENT_OPTIONS = [
  { value: 'register', label: '会员注册' },
  { value: 'birthday', label: '会员生日' },
  { value: 'consume_reach', label: '消费达标' },
  { value: 'points_change', label: '积分变动' },
  { value: 'level_change', label: '等级变更' },
  { value: 'dormant_wake', label: '沉睡唤醒' },
]

const EVENT_LABEL_MAP: Record<string, string> = {
  register: '会员注册',
  birthday: '会员生日',
  consume_reach: '消费达标',
  points_change: '积分变动',
  level_change: '等级变更',
  dormant_wake: '沉睡唤醒',
}

type ActionType = 'send_sms' | 'grant_coupon' | 'adjust_points' | 'change_level' | 'add_tag'

const ACTION_OPTIONS = [
  { value: 'send_sms', label: '发送短信' },
  { value: 'grant_coupon', label: '发放优惠券' },
  { value: 'adjust_points', label: '调整积分' },
  { value: 'change_level', label: '变更等级' },
  { value: 'add_tag', label: '添加标签' },
]

const ACTION_LABEL_MAP: Record<ActionType, string> = {
  send_sms: '发送短信',
  grant_coupon: '发放优惠券',
  adjust_points: '调整积分',
  change_level: '变更等级',
  add_tag: '添加标签',
}

const ACTION_TAG_MAP: Record<ActionType, string> = {
  send_sms: 'info',
  grant_coupon: 'success',
  adjust_points: 'warning',
  change_level: 'primary',
  add_tag: 'danger',
}

const LEVEL_OPTIONS = ['普通会员', '白银会员', '黄金会员', '钻石会员', '黑卡会员']

const POINT_SOURCE_OPTIONS = ['消费获取', '活动获取', '满额积分活动', '多倍积分活动', '积分调整']

const POINT_REASON_OPTIONS = [
  '会员投诉补偿',
  '活动补偿',
  '系统异常补偿',
  '员工操作失误',
  '积分过期延期',
  '违规积分扣回',
  '自动化任务执行',
  '其他',
]

/* ============ 本地结构化数据源 ============ */

const smsTemplates = ref([
  { id: 'S001', name: '会员注册欢迎短信', channel: '短信', content: '尊敬的{memberName}，欢迎注册泓盈会员！已赠送您{points}积分，立即登录小程序查看。' },
  { id: 'S002', name: '会员生日祝福短信', channel: '短信', content: '亲爱的{memberName}，祝您生日快乐！已为您赠送生日礼遇，欢迎到店消费。' },
  { id: 'S003', name: '积分到期提醒短信', channel: '短信', content: '尊敬的{memberName}，您的{expirePoints}积分将于{expireDate}到期，请尽快使用。' },
  { id: 'S004', name: '升级会员通知短信', channel: '短信', content: '恭喜{memberName}！您已成功升级为{level}，专属权益即刻生效。' },
  { id: 'S005', name: '沉睡唤醒短信', channel: '短信', content: '亲爱的{memberName}，我们想念您了！新会员礼限时领取，点击查看更多优惠。' },
])

// 复用 demoData 的 coupon 列表结构
interface CouponBrief {
  id: string; name: string; type: string; value: number; threshold: number
}
const couponList = ref<CouponBrief[]>([
  { id: 'C001', name: '满200减20券', type: '满减券', value: 20, threshold: 200 },
  { id: 'C002', name: '会员日8.5折券', type: '折扣券', value: 85, threshold: 0 },
  { id: 'C003', name: '50元无门槛券', type: '无门槛券', value: 50, threshold: 0 },
  { id: 'C004', name: '百货满500减80券', type: '满减券', value: 80, threshold: 500 },
  { id: 'C005', name: '超市9折券', type: '折扣券', value: 90, threshold: 0 },
  { id: 'C006', name: '新客满100减15券', type: '满减券', value: 15, threshold: 100 },
  { id: 'C007', name: '家电满2000减200券', type: '满减券', value: 200, threshold: 2000 },
  { id: 'C008', name: '20元停车券', type: '停车券', value: 20, threshold: 0 },
  { id: 'C009', name: '5元饮品券', type: '礼品券', value: 5, threshold: 0 },
])

const tagList = ref([
  { id: 'T01', name: '新会员' },
  { id: 'T02', name: '高价值' },
  { id: 'T03', name: '活跃' },
  { id: 'T04', name: '沉睡' },
  { id: 'T05', name: '黄金会员' },
  { id: 'T06', name: '家庭主妇' },
  { id: 'T07', name: '年轻白领' },
  { id: 'T08', name: '消费潜力大' },
])

/* ============ 类型定义 ============ */

interface ActionSendSms {
  id: string; type: 'send_sms'; templateId: string
}
interface ActionGrantCoupon {
  id: string; type: 'grant_coupon'
  couponIds: string[]; countPerUser: number; applyScope: 'all' | 'filter'
}
interface ActionAdjustPoints {
  id: string; type: 'adjust_points'
  adjustType: 'grant' | 'deduct' | 'set'; points: number; source: string; reason: string
}
interface ActionChangeLevel {
  id: string; type: 'change_level'; targetLevel: string
}
interface ActionAddTag {
  id: string; type: 'add_tag'; tagIds: string[]
}

type ActionConfig = ActionSendSms | ActionGrantCoupon | ActionAdjustPoints | ActionChangeLevel | ActionAddTag

interface AutomationItem {
  id: string
  name: string
  event: string
  actions: ActionConfig[]
  count: number
  lastTime: string
  status: '进行中' | '已暂停'
  tab: 'running' | 'paused'
}

/* ============ localStorage 持久化 ============ */

const STORAGE_KEY = 'lw_automation_tasks'
const STORAGE_VERSION = 'v1'

const DEFAULT_TASKS: AutomationItem[] = [
  {
    id: 'AT001', name: '新会员注册送积分', event: 'register', status: '进行中', tab: 'running',
    count: 1256, lastTime: '2026-08-30 10:25:30',
    actions: [
      { id: 'A1', type: 'adjust_points', adjustType: 'grant', points: 200, source: '活动获取', reason: '新会员注册送积分' },
      { id: 'A2', type: 'send_sms', templateId: 'S001' },
      { id: 'A3', type: 'add_tag', tagIds: ['T01'] },
    ],
  },
  {
    id: 'AT002', name: '会员生日祝福', event: 'birthday', status: '进行中', tab: 'running',
    count: 856, lastTime: '2026-08-29 09:30:15',
    actions: [
      { id: 'A1', type: 'send_sms', templateId: 'S002' },
      { id: 'A2', type: 'grant_coupon', couponIds: ['C003'], countPerUser: 1, applyScope: 'all' },
    ],
  },
  {
    id: 'AT003', name: '消费满500返券', event: 'consume_reach', status: '进行中', tab: 'running',
    count: 3260, lastTime: '2026-08-28 18:45:22',
    actions: [
      { id: 'A1', type: 'grant_coupon', couponIds: ['C001'], countPerUser: 1, applyScope: 'all' },
    ],
  },
  {
    id: 'AT004', name: '积分到期提醒', event: 'points_change', status: '进行中', tab: 'running',
    count: 5680, lastTime: '2026-08-27 14:30:18',
    actions: [
      { id: 'A1', type: 'send_sms', templateId: 'S003' },
    ],
  },
  {
    id: 'AT005', name: '升级钻石会员礼包', event: 'level_change', status: '进行中', tab: 'running',
    count: 256, lastTime: '2026-08-26 16:20:08',
    actions: [
      { id: 'A1', type: 'grant_coupon', couponIds: ['C004', 'C008'], countPerUser: 1, applyScope: 'all' },
      { id: 'A2', type: 'send_sms', templateId: 'S004' },
    ],
  },
  {
    id: 'AT006', name: '沉睡会员唤醒', event: 'dormant_wake', status: '已暂停', tab: 'paused',
    count: 1860, lastTime: '2026-08-20 11:25:18',
    actions: [
      { id: 'A1', type: 'send_sms', templateId: 'S005' },
      { id: 'A2', type: 'adjust_points', adjustType: 'grant', points: 100, source: '活动获取', reason: '沉睡会员唤醒奖励' },
    ],
  },
  {
    id: 'AT007', name: '消费满1000升级提醒', event: 'consume_reach', status: '已暂停', tab: 'paused',
    count: 456, lastTime: '2026-08-19 09:30:42',
    actions: [
      { id: 'A1', type: 'send_sms', templateId: 'S004' },
      { id: 'A2', type: 'add_tag', tagIds: ['T02'] },
    ],
  },
  {
    id: 'AT008', name: '会员降级预警', event: 'level_change', status: '已暂停', tab: 'paused',
    count: 326, lastTime: '2026-08-18 15:40:30',
    actions: [
      { id: 'A1', type: 'send_sms', templateId: 'S005' },
      { id: 'A2', type: 'grant_coupon', couponIds: ['C006'], countPerUser: 1, applyScope: 'all' },
    ],
  },
]

function loadTasks(): AutomationItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const ver = localStorage.getItem(STORAGE_KEY + '_version')
    if (raw && ver === STORAGE_VERSION) {
      const list = JSON.parse(raw) as AutomationItem[]
      if (Array.isArray(list) && list.length > 0) return list
    }
  } catch (e) {
    console.warn('读取自动化任务本地存储失败', e)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TASKS))
  localStorage.setItem(STORAGE_KEY + '_version', STORAGE_VERSION)
  return DEFAULT_TASKS
}

function saveTasks(list: AutomationItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  localStorage.setItem(STORAGE_KEY + '_version', STORAGE_VERSION)
}

/* ============ 页面状态 ============ */

const activeTab = ref('running')
const filterForm = reactive({ name: '', event: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const formRef = ref<FormInstance | null>(null)

const tableData = ref<AutomationItem[]>(loadTasks())
const total = ref(tableData.value.length)

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== 'all') list = list.filter(i => i.tab === activeTab.value)
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.event) list = list.filter(i => i.event === filterForm.event)
  return list
})

/* ============ 主任务弹窗 ============ */

const addVisible = ref(false)
const addIsEdit = ref(false)
const addTitle = computed(() => addIsEdit.value ? '编辑任务' : '新建任务')
const editId = ref('')

function makeEmptyAction(): ActionConfig {
  return { id: '', type: 'send_sms', templateId: '' } as unknown as ActionConfig
}

function newActionId() {
  return 'A' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function newTaskId() {
  return 'AT' + Date.now().toString(36).toUpperCase().slice(-8)
}

const addForm = reactive<{ id: string; name: string; event: string; actions: ActionConfig[] }>({
  id: '', name: '', event: '', actions: [],
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入任务名称', trigger: 'blur' }],
  event: [{ required: true, message: '请选择触发事件', trigger: 'change' }],
  actions: [{
    validator: (_rule: unknown, value: ActionConfig[]) => {
      if (!value || value.length === 0) return new Error('请至少添加一个执行动作')
      return true
    },
    trigger: 'change',
  }],
}

function handleTabChange() {}
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.event = '' }

function handleAdd() {
  addIsEdit.value = false
  editId.value = ''
  addForm.id = ''
  addForm.name = ''
  addForm.event = ''
  addForm.actions = []
  addVisible.value = true
}

function handleEdit(row: AutomationItem) {
  addIsEdit.value = true
  editId.value = row.id
  addForm.id = row.id
  addForm.name = row.name
  addForm.event = row.event
  addForm.actions = JSON.parse(JSON.stringify(row.actions))
  addVisible.value = true
}

function handleSave() {
  formRef.value?.validate((valid) => {
    if (!valid) return
    if (addIsEdit.value) {
      const idx = tableData.value.findIndex(i => i.id === editId.value)
      if (idx > -1) {
        tableData.value[idx] = {
          ...tableData.value[idx],
          name: addForm.name,
          event: addForm.event,
          actions: addForm.actions,
        }
      }
      ElMessage.success('修改成功')
    } else {
      tableData.value.unshift({
        id: newTaskId(),
        name: addForm.name,
        event: addForm.event,
        actions: addForm.actions,
        count: 0,
        lastTime: '-',
        status: '进行中',
        tab: 'running',
      })
      total.value = tableData.value.length
      ElMessage.success('新建成功')
    }
    saveTasks(tableData.value)
    addVisible.value = false
  })
}

function handlePause(row: AutomationItem) {
  ElMessageBox.confirm(`确认暂停任务【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已暂停'
      row.tab = 'paused'
      saveTasks(tableData.value)
      ElMessage.success('已暂停')
    })
    .catch(() => {})
}

function handleResume(row: AutomationItem) {
  ElMessageBox.confirm(`确认启用任务【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '进行中'
      row.tab = 'running'
      saveTasks(tableData.value)
      ElMessage.success('已启用')
    })
    .catch(() => {})
}

function handleDelete(row: AutomationItem) {
  ElMessageBox.confirm(`确认删除任务【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i.id !== row.id)
      total.value = tableData.value.length
      saveTasks(tableData.value)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleResetStorage() {
  ElMessageBox.confirm('确认清空本地存储并恢复默认 8 条演示数据?', '重置本地数据', {
    type: 'warning',
    confirmButtonText: '确认重置',
  }).then(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(STORAGE_KEY + '_version')
    tableData.value = loadTasks()
    total.value = tableData.value.length
    ElMessage.success('已重置为默认数据')
  }).catch(() => {})
}

/* ============ Action 二级弹窗 ============ */

const actionVisible = ref(false)
const actionEditingIndex = ref(-1)
const actionDraft = ref<ActionConfig>({ id: '', type: 'send_sms', templateId: '' } as unknown as ActionConfig)

function openActionEditor(existing?: ActionConfig, idx = -1) {
  if (existing) {
    actionEditingIndex.value = idx
    actionDraft.value = JSON.parse(JSON.stringify(existing))
  } else {
    actionEditingIndex.value = -1
    actionDraft.value = {
      id: newActionId(),
      type: 'send_sms',
      templateId: '',
    } as unknown as ActionConfig
  }
  actionVisible.value = true
}

function handleActionTypeChange() {
  const type = actionDraft.value.type as ActionType
  actionDraft.value = { id: actionDraft.value.id, type } as unknown as ActionConfig
  switch (type) {
    case 'send_sms':
      (actionDraft.value as ActionSendSms).templateId = ''
      break
    case 'grant_coupon':
      Object.assign(actionDraft.value as ActionGrantCoupon, {
        couponIds: [], countPerUser: 1, applyScope: 'all',
      })
      break
    case 'adjust_points':
      Object.assign(actionDraft.value as ActionAdjustPoints, {
        adjustType: 'grant', points: 100, source: '', reason: '',
      })
      break
    case 'change_level':
      (actionDraft.value as ActionChangeLevel).targetLevel = ''
      break
    case 'add_tag':
      (actionDraft.value as ActionAddTag).tagIds = []
      break
  }
}

function confirmAction() {
  const a = actionDraft.value
  // 校验
  let err = ''
  switch (a.type) {
    case 'send_sms':
      if (!(a as ActionSendSms).templateId) err = '请选择短信模板'
      break
    case 'grant_coupon':
      if (!(a as ActionGrantCoupon).couponIds?.length) err = '请至少选择 1 张优惠券'
      break
    case 'adjust_points': {
      const p = a as ActionAdjustPoints
      if (!p.points || p.points <= 0) err = '请输入有效的积分数量'
      else if (!p.reason) err = '请选择调整原因'
      break
    }
    case 'change_level':
      if (!(a as ActionChangeLevel).targetLevel) err = '请选择目标等级'
      break
    case 'add_tag':
      if (!(a as ActionAddTag).tagIds?.length) err = '请至少选择 1 个标签'
      break
  }
  if (err) { ElMessage.warning(err); return }

  if (actionEditingIndex.value > -1) {
    addForm.actions[actionEditingIndex.value] = a
  } else {
    addForm.actions.push(a)
  }
  actionVisible.value = false
}

function removeAction(idx: number) {
  addForm.actions.splice(idx, 1)
}

/* ============ 展示辅助 ============ */

const currentSmsTemplate = computed(() => {
  if (actionDraft.value.type === 'send_sms') {
    const tid = (actionDraft.value as ActionSendSms).templateId
    return smsTemplates.value.find(t => t.id === tid)
  }
  return null
})

function formatActionDetail(a: ActionConfig): string {
  switch (a.type) {
    case 'send_sms': {
      const t = smsTemplates.value.find(x => x.id === a.templateId)
      return t ? t.name : '未选模板'
    }
    case 'grant_coupon': {
      const names = (a.couponIds || []).map(id => couponList.value.find(c => c.id === id)?.name || id)
      const scopeText = a.applyScope === 'filter' ? '· 满足条件用户' : ''
      return `${names.join(', ')} ×${a.countPerUser}${scopeText}`
    }
    case 'adjust_points': {
      const typeText = { grant: '赠送', deduct: '扣减', set: '重置为' }[a.adjustType]
      return `${typeText} ${a.points}积分 · ${a.reason || '未填原因'}${a.source ? ' · ' + a.source : ''}`
    }
    case 'change_level':
      return `目标：${a.targetLevel}`
    case 'add_tag': {
      const names = (a.tagIds || []).map(id => tagList.value.find(t => t.id === id)?.name || id)
      return names.join(', ')
    }
  }
}

onMounted(() => {
  // 页面首次加载时 total 已在初始赋值
})
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
}
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

/* 执行动作列的 chip 摘要 */
.action-summary {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.action-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  line-height: 1.5;
  .action-type { flex-shrink: 0; font-size: 12px; }
  .action-detail { color: #475569; }
}

/* actions-editor (主弹窗里的动作列表) */
.actions-editor {
  width: 100%;
}
.actions-empty {
  padding: 20px;
  text-align: center;
  background: #f8fafc;
  border: 1px dashed #e2e8f0;
  border-radius: 6px;
  color: #94a3b8;
  font-size: 13px;
  margin-bottom: 12px;
}
.action-card {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  margin-bottom: 10px;
  overflow: hidden;
  &:hover { border-color: #6366f1; }
}
.action-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  .action-card-ops {
    display: flex; gap: 4px;
  }
}
.action-card-body {
  padding: 10px 12px;
  font-size: 13px;
  color: #334155;
  line-height: 1.6;
}

/* 二级弹窗内的辅助样式 */
.field-suffix {
  margin-left: 10px;
  font-size: 13px;
  color: #94a3b8;
}
.field-hint {
  margin-top: 6px;
  font-size: 12px;
  color: #ef4444;
}
.preview-box {
  padding: 10px 14px;
  background: #f1f5f9;
  border-radius: 6px;
  font-size: 13px;
  color: #334155;
  line-height: 1.7;
}
.coupon-checkboxes {
  display: flex;
  flex-direction: column;
  gap: 6px;
  .coupon-check-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-width: 300px;
    .coupon-name { font-weight: 500; color: #1e293b; }
    .coupon-meta { font-size: 12px; color: #94a3b8; }
  }
}
</style>
