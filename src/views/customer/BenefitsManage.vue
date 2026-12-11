<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="240"
  >
    <template #type="{ row }">
      <el-tag :type="benefitTagType(row.type)">{{ row.type }}</el-tag>
    </template>
    <template #icon="{ row }">
      <el-icon :size="20"><component :is="row.icon" /></el-icon>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
    </template>
    <template #levels="{ row }">
      <el-tag v-for="lv in row.levels" :key="lv" size="small" style="margin-right: 4px; margin-bottom: 4px">{{ lv }}</el-tag>
    </template>
    <template #configuredLevels="{ row }">
      <el-tag v-for="lv in row.configuredLevels" :key="lv" type="success" size="small" style="margin-right: 4px; margin-bottom: 4px">{{ lv }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button :type="row.status === 1 ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row)">
        {{ row.status === 1 ? '禁用' : '启用' }}
      </el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="权益详情" width="640px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="权益类型">
        <el-tag :type="currentRow ? benefitTagType(currentRow.type) : undefined">{{ currentRow?.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="权益名称">{{ currentRow?.name }}</el-descriptions-item>
      <el-descriptions-item label="权益编码">{{ currentRow?.code }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentRow?.status === 1 ? 'success' : 'danger'">{{ currentRow?.status === 1 ? '启用' : '禁用' }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="适用业态">{{ currentRow?.business }}</el-descriptions-item>
      <el-descriptions-item label="权益价值">{{ currentRow?.value }}</el-descriptions-item>
      <el-descriptions-item label="生效时间">{{ currentRow?.startTime }}</el-descriptions-item>
      <el-descriptions-item label="失效时间">{{ currentRow?.endTime }}</el-descriptions-item>
      <el-descriptions-item label="创建人">{{ currentRow?.creator }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{ currentRow?.createTime }}</el-descriptions-item>
      <el-descriptions-item label="权益规则" :span="2">{{ currentRow?.rule }}</el-descriptions-item>
      <el-descriptions-item label="适用会员等级" :span="2">
        <el-tag v-for="lv in currentRow?.levels || []" :key="lv" size="small" style="margin-right: 4px">{{ lv }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="已配置会员等级" :span="2">
        <el-tag v-for="lv in currentRow?.configuredLevels || []" :key="lv" type="success" size="small" style="margin-right: 4px">{{ lv }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="使用说明" :span="2">{{ currentRow?.description }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑权益' : '新建权益'" width="700px">
    <el-form :model="form" label-width="120px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="* 权益类型" required>
            <el-select v-model="form.type" style="width: 100%">
              <el-option label="折扣" value="折扣" />
              <el-option label="积分" value="积分" />
              <el-option label="优惠券" value="优惠券" />
              <el-option label="服务" value="服务" />
              <el-option label="礼品" value="礼品" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="* 权益名称" required>
            <el-input v-model="form.name" placeholder="请输入权益名称" maxlength="50" show-word-limit />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="权益编码">
            <el-input v-model="form.code" placeholder="系统自动生成，可手动修改" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="权益图标">
            <el-select v-model="form.icon" style="width: 100%">
              <el-option label="折扣" value="Discount" />
              <el-option label="积分" value="Star" />
              <el-option label="优惠券" value="Ticket" />
              <el-option label="服务" value="Service" />
              <el-option label="停车" value="Van" />
              <el-option label="礼品" value="Gift" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="* 适用业态" required>
            <el-select v-model="form.business" style="width: 100%">
              <el-option label="全业态" value="全业态" />
              <el-option label="百货" value="百货" />
              <el-option label="超市" value="超市" />
              <el-option label="百货/超市" value="百货/超市" />
              <el-option label="增值服务" value="增值服务" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="权益价值">
            <el-input v-model="form.value" placeholder="请输入权益价值，如：9.5折、100元等" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="生效时间">
            <el-date-picker v-model="form.startTime" type="datetime" placeholder="选择生效时间" style="width: 100%" value-format="YYYY-MM-DD HH:mm:ss" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="失效时间">
            <el-date-picker v-model="form.endTime" type="datetime" placeholder="选择失效时间" style="width: 100%" value-format="YYYY-MM-DD HH:mm:ss" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="* 权益规则" required>
        <el-input v-model="form.rule" type="textarea" placeholder="请输入权益规则" :rows="3" maxlength="200" show-word-limit />
      </el-form-item>
      <el-form-item label="使用说明">
        <el-input v-model="form.description" type="textarea" placeholder="请输入使用说明" :rows="2" maxlength="500" show-word-limit />
      </el-form-item>
      <el-form-item label="* 适用会员等级" required>
        <el-checkbox-group v-model="form.levels">
          <el-checkbox value="普通会员">普通会员</el-checkbox>
          <el-checkbox value="银卡会员">银卡会员</el-checkbox>
          <el-checkbox value="金卡会员">金卡会员</el-checkbox>
          <el-checkbox value="钻石会员">钻石会员</el-checkbox>
          <el-checkbox value="黑卡会员">黑卡会员</el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :value="1">启用</el-radio>
          <el-radio :value="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const LS_BENEFITS = 'lw_benefits'
function loadLS<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback } catch { return fallback }
}
function saveLS<T>(key: string, value: T) { localStorage.setItem(key, JSON.stringify(value)) }

const filters = [
  { prop: 'type', label: '权益类型', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '折扣', value: '折扣' },
    { label: '积分', value: '积分' },
    { label: '优惠券', value: '优惠券' },
    { label: '服务', value: '服务' },
    { label: '礼品', value: '礼品' },
  ] },
  { prop: 'name', label: '权益名称', type: 'input' as const },
  { prop: 'business', label: '适用业态', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '全业态', value: '全业态' },
    { label: '百货', value: '百货' },
    { label: '超市', value: '超市' },
    { label: '增值服务', value: '增值服务' },
  ] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '启用', value: '1' },
    { label: '禁用', value: '0' },
  ] },
  { prop: 'level', label: '配置会员等级', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '普通会员', value: '普通会员' },
    { label: '银卡会员', value: '银卡会员' },
    { label: '金卡会员', value: '金卡会员' },
    { label: '钻石会员', value: '钻石会员' },
    { label: '黑卡会员', value: '黑卡会员' },
  ] },
]

const columns = [
  { prop: 'type', label: '权益类型', width: 100, align: 'center' as const, slot: 'type' },
  { prop: 'name', label: '权益名称', minWidth: 160 },
  { prop: 'icon', label: '图标', width: 80, align: 'center' as const, slot: 'icon' },
  { prop: 'business', label: '适用业态', width: 120 },
  { prop: 'value', label: '权益价值', width: 120 },
  { prop: 'status', label: '状态', width: 80, align: 'center' as const, slot: 'status' },
  { prop: 'levels', label: '适用会员等级', minWidth: 220, slot: 'levels' },
  { prop: 'configuredLevels', label: '已配置等级', minWidth: 220, slot: 'configuredLevels' },
]

const actions = [
  { label: '新建权益', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出权益数据') },
]

interface BenefitItem {
  code: string
  type: string
  name: string
  icon: string
  business: string
  value: string
  rule: string
  description: string
  levels: string[]
  configuredLevels: string[]
  status: number
  startTime: string
  endTime: string
  creator: string
  createTime: string
}

const DEFAULT_BENEFITS: BenefitItem[] = [
  { code: 'BEN001', type: '折扣', name: '会员专享9.5折', icon: 'Discount', business: '百货/超市', value: '9.5折', rule: '银卡及以上会员消费享9.5折', description: '结账时出示会员卡即可享受折扣优惠', levels: ['银卡会员', '金卡会员', '钻石会员', '黑卡会员'], configuredLevels: ['银卡会员', '金卡会员', '钻石会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '张伟', createTime: '2026-01-01 10:00:00' },
  { code: 'BEN002', type: '折扣', name: '金卡8.8折特权', icon: 'Discount', business: '百货', value: '8.8折', rule: '金卡及以上会员百货消费享8.8折', description: '仅限百货业态，特价商品除外', levels: ['金卡会员', '钻石会员', '黑卡会员'], configuredLevels: ['金卡会员', '钻石会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '李娜', createTime: '2026-01-02 11:00:00' },
  { code: 'BEN003', type: '积分', name: '生日双倍积分', icon: 'Star', business: '全业态', value: '2倍积分', rule: '生日当月消费积分翻倍', description: '生日当月所有消费积分双倍，积分可兑换礼品或抵扣现金', levels: ['普通会员', '银卡会员', '金卡会员', '钻石会员', '黑卡会员'], configuredLevels: ['银卡会员', '金卡会员', '钻石会员', '黑卡会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '王芳', createTime: '2026-01-03 09:30:00' },
  { code: 'BEN004', type: '积分', name: '黑卡5倍积分', icon: 'Star', business: '全业态', value: '5倍积分', rule: '黑卡会员全场消费5倍积分', description: '黑卡会员专属特权，全场消费5倍积分累积', levels: ['黑卡会员'], configuredLevels: ['黑卡会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '张伟', createTime: '2026-01-04 14:20:00' },
  { code: 'BEN005', type: '优惠券', name: '新会员注册礼包券', icon: 'Ticket', business: '全业态', value: '20元', rule: '新会员注册赠送20元无门槛券', description: '新注册会员可获得20元无门槛优惠券，有效期30天', levels: ['普通会员'], configuredLevels: ['普通会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '刘强', createTime: '2026-01-05 16:45:00' },
  { code: 'BEN006', type: '优惠券', name: '金卡月度专享券', icon: 'Ticket', business: '百货', value: '50元', rule: '金卡及以上会员每月可领50元百货券', description: '每月1日自动发放至会员卡包，当月有效', levels: ['金卡会员', '钻石会员', '黑卡会员'], configuredLevels: ['金卡会员', '钻石会员'], status: 0, startTime: '2026-01-01 00:00:00', endTime: '2026-06-30 23:59:59', creator: '李娜', createTime: '2026-01-06 10:30:00' },
  { code: 'BEN007', type: '服务', name: '免费停车', icon: 'Van', business: '百货', value: '2-24小时', rule: '银卡2小时/金卡4小时/钻石及黑卡全天', description: '凭当日消费小票可享受免费停车服务', levels: ['银卡会员', '金卡会员', '钻石会员', '黑卡会员'], configuredLevels: ['金卡会员', '钻石会员', '黑卡会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '陈静', createTime: '2026-01-07 11:15:00' },
  { code: 'BEN008', type: '服务', name: '机场贵宾厅', icon: 'Service', business: '增值服务', value: '6次/年', rule: '黑卡会员每年可使用机场贵宾厅6次', description: '黑卡会员专属，全国主要城市机场贵宾厅服务', levels: ['黑卡会员'], configuredLevels: ['黑卡会员'], status: 1, startTime: '2026-01-01 00:00:00', endTime: '2026-12-31 23:59:59', creator: '赵磊', createTime: '2026-01-08 13:40:00' },
  { code: 'BEN009', type: '积分', name: '升级积分奖励', icon: 'Star', business: '全业态', value: '50-2000积分', rule: '升级自动发放', description: '会员等级升级时自动发放对应成长积分奖励', levels: ['普通会员', '银卡会员', '金卡会员', '钻石会员', '黑卡会员'], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN010', type: '优惠券', name: '升级专属优惠券', icon: 'Ticket', business: '全业态', value: '20-500元', rule: '升级自动发放', description: '会员等级升级时自动发放对应面额专属优惠券', levels: ['银卡会员', '金卡会员', '钻石会员', '黑卡会员'], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
  { code: 'BEN011', type: '礼品', name: '升级实物礼品', icon: 'Gift', business: '全业态', value: '定制礼品', rule: '黑卡升级赠送', description: '黑卡会员升级时赠送专属定制实物礼品', levels: ['黑卡会员'], configuredLevels: [], status: 1, startTime: '', endTime: '', creator: '', createTime: '' },
]

/** 从 localStorage 加载权益数据，自动 merge 默认的升级礼包类权益（BEN009-BEN011） */
function loadBenefitsWithDefaults(): BenefitItem[] {
  const loaded = loadLS<BenefitItem[]>(LS_BENEFITS, DEFAULT_BENEFITS)
  const defaultCodes = new Set(DEFAULT_BENEFITS.map(b => b.code))
  const existingCodes = new Set(loaded.map(b => b.code))
  let merged = loaded
  let changed = false
  DEFAULT_BENEFITS.forEach(db => {
    if (!existingCodes.has(db.code)) {
      merged = [...merged, db]
      changed = true
    }
  })
  if (changed) {
    saveLS(LS_BENEFITS, merged)
  }
  return merged
}

const tableData = ref<BenefitItem[]>(loadBenefitsWithDefaults())

const detailVisible = ref(false)
const currentRow = ref<BenefitItem>()

const formVisible = ref(false)
const isEdit = ref(false)

const form = reactive({
  code: '',
  type: '',
  name: '',
  icon: '',
  business: '',
  value: '',
  rule: '',
  description: '',
  levels: [] as string[],
  status: 1,
  startTime: '',
  endTime: '',
})

function benefitTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' | undefined {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = { '折扣': 'danger', '积分': 'warning', '优惠券': 'success', '服务': 'primary', '礼品': 'info' }
  return map[type]
}

function handleView(row: BenefitItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleCreate() {
  isEdit.value = false
  form.code = 'BEN' + String(10 + tableData.value.length + 1).padStart(3, '0')
  form.type = ''
  form.name = ''
  form.icon = ''
  form.business = ''
  form.value = ''
  form.rule = ''
  form.description = ''
  form.levels = []
  form.status = 1
  form.startTime = ''
  form.endTime = ''
  formVisible.value = true
}

function handleEdit(row: BenefitItem) {
  isEdit.value = true
  currentRow.value = row
  form.code = row.code
  form.type = row.type
  form.name = row.name
  form.icon = row.icon
  form.business = row.business
  form.value = row.value
  form.rule = row.rule
  form.description = row.description
  form.levels = [...row.levels]
  form.status = row.status
  form.startTime = row.startTime
  form.endTime = row.endTime
  formVisible.value = true
}

function handleToggleStatus(row: BenefitItem) {
  const action = row.status === 1 ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}权益【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === 1 ? 0 : 1
      saveLS(LS_BENEFITS, tableData.value)
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: BenefitItem) {
  ElMessageBox.confirm(`确认删除权益【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      saveLS(LS_BENEFITS, tableData.value)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.type) { ElMessage.warning('请选择权益类型'); return }
  if (!form.name.trim()) { ElMessage.warning('请输入权益名称'); return }
  if (!form.business) { ElMessage.warning('请选择适用业态'); return }
  if (!form.rule.trim()) { ElMessage.warning('请输入权益规则'); return }
  if (form.levels.length === 0) { ElMessage.warning('请选择适用会员等级'); return }

  if (isEdit.value && currentRow.value) {
    const index = tableData.value.findIndex(item => item.code === currentRow.value?.code)
    if (index !== -1) {
      tableData.value[index] = {
        ...tableData.value[index],
        code: form.code,
        type: form.type,
        name: form.name,
        icon: form.icon,
        business: form.business,
        value: form.value,
        rule: form.rule,
        description: form.description,
        levels: [...form.levels],
        configuredLevels: [...form.levels],
        status: form.status,
        startTime: form.startTime,
        endTime: form.endTime,
      }
    }
    saveLS(LS_BENEFITS, tableData.value)
    ElMessage.success('编辑成功')
  } else {
    const exists = tableData.value.some(item => item.name === form.name)
    if (exists) { ElMessage.warning('该权益名称已存在'); return }
    tableData.value.unshift({
      code: form.code,
      type: form.type,
      name: form.name,
      icon: form.icon || 'Star',
      business: form.business,
      value: form.value,
      rule: form.rule,
      description: form.description,
      levels: [...form.levels],
      configuredLevels: [...form.levels],
      status: form.status,
      startTime: form.startTime,
      endTime: form.endTime,
      creator: '当前用户',
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    })
    saveLS(LS_BENEFITS, tableData.value)
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>
