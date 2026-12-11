<template>
  <div class="page-container">
    <!-- 活动设置 -->
    <div class="section-title">活动设置</div>
    <el-alert type="info" :closable="false" show-icon class="tip-alert">
      <template #title>
        顾客在小程序端选择面额充值，可根据设置参与充值优惠活动。【待生效、生效中】状态活动数量最多5个
      </template>
    </el-alert>

    <div class="action-bar-top">
      <el-button type="primary" @click="handleCreate">新建活动</el-button>
    </div>

    <div class="filter-bar">
      <el-form :inline="true">
        <el-form-item label="活动时间">
          <el-date-picker v-model="filter.dateRange" type="daterange" range-separator="至"
            start-placeholder="开始日期" end-placeholder="结束日期" style="width: 260px" />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-input v-model="filter.name" placeholder="请输入活动名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filter.code" placeholder="请输入活动编码" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="活动类型">
          <el-select v-model="filter.type" placeholder="全部" clearable style="width: 160px">
            <el-option label="满额折扣" value="满额折扣" />
            <el-option label="满额返赠" value="满额返赠" />
            <el-option label="满额赠券" value="满额赠券" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="record-tabs">
      <el-tab-pane v-for="tab in tabs" :key="tab" :label="tab" :name="tab" />
    </el-tabs>

    <el-table :data="pagedData" border stripe>
      <el-table-column prop="code" label="活动编码" width="140" />
      <el-table-column prop="name" label="活动名称" min-width="160" />
      <el-table-column prop="type" label="活动类型" width="120" align="center" />
      <el-table-column prop="timeRange" label="活动时间" width="260" />
      <el-table-column prop="status" label="状态" width="100" align="center">
        <template #default="{ row }">
          <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button v-if="row.status === '待提交'" type="primary" link size="small" @click="handleEdit(row as ActivityItem)">编辑</el-button>
          <el-button type="primary" link size="small" @click="handleView(row as ActivityItem)">查看</el-button>
          <el-button type="warning" link size="small" @click="viewLog(row as ActivityItem)">操作记录</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50]" :total="filteredData.length"
        layout="total, sizes, prev, pager, next, jumper" background />
    </div>

    <!-- 新建/编辑活动 -->
    <el-dialog v-model="createVisible" :title="formMode === 'create' ? '新建活动' : '编辑活动'" width="760px" :close-on-click-modal="false">
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="110px">
        <el-form-item label="活动名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入活动名称" maxlength="20" show-word-limit />
        </el-form-item>
        <el-form-item label="活动时间" prop="dateRange">
          <el-date-picker v-model="form.dateRange" type="datetimerange" range-separator="至"
            start-placeholder="请选择开始时间" end-placeholder="请选择结束时间" style="width: 100%" />
        </el-form-item>
        <el-form-item label="活动类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio value="满额折扣">满额折扣</el-radio>
            <el-radio value="满额返赠">满额返赠</el-radio>
            <el-radio value="满额赠券">满额赠券</el-radio>
            <el-tooltip content="满额折扣：充值满X元，实际支付折扣金额；满额返赠：充值满X元返赠X%余额；满额赠券：充值满X元赠送优惠券" placement="top">
              <el-icon class="help-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </el-radio-group>
        </el-form-item>

        <!-- 满额折扣规则 -->
        <template v-if="form.type === '满额折扣'">
          <el-form-item label="折扣规则" required>
            <div class="rules-list">
              <div v-for="(rule, idx) in form.discountRules" :key="idx" class="rule-row">
                <span>折扣：满</span>
                <el-input-number v-model="rule.threshold" :min="0" :precision="2" controls-position="right" style="width: 140px" />
                <span>元，打</span>
                <el-select v-model="rule.discount" style="width: 100px">
                  <el-option v-for="d in discounts" :key="d" :label="d + '折'" :value="parseFloat(d)" />
                </el-select>
                <span>折</span>
                <el-button type="primary" link @click="removeDiscountRule(idx)">删除</el-button>
              </div>
              <el-button type="primary" link @click="addDiscountRule">+ 添加</el-button>
            </div>
          </el-form-item>
          <div class="form-tip">
            例如：设置满100元以上，9.0折，则前端卡面选择100元，实际支付90元；卡面选择188元，169.2元
          </div>
        </template>

        <!-- 满额返赠规则 -->
        <template v-if="form.type === '满额返赠'">
          <el-form-item label="返赠规则" required>
            <div class="rules-list">
              <div v-for="(rule, idx) in form.giftRules" :key="idx" class="rule-row">
                <span>返赠：满</span>
                <el-input-number v-model="rule.threshold" :min="0" :precision="2" controls-position="right" style="width: 140px" />
                <span>元，返</span>
                <el-select v-model="rule.giftPercent" style="width: 100px">
                  <el-option v-for="p in giftPercents" :key="p" :label="p + '%'" :value="p" />
                </el-select>
                <span>%</span>
                <el-button type="primary" link @click="removeGiftRule(idx)">删除</el-button>
              </div>
              <el-button type="primary" link @click="addGiftRule">+ 添加</el-button>
            </div>
          </el-form-item>
          <div class="form-tip">
            例如：设置满100元，赠10%，则前端卡面选择100元，实际支付100元，购物卡到账100+10元；卡面选择188元，购物卡到账188+18.8元
          </div>
        </template>

        <!-- 满额赠券规则 -->
        <template v-if="form.type === '满额赠券'">
          <el-form-item label="赠券规则" required>
            <div class="rules-list">
              <div v-for="(rule, idx) in form.couponRules" :key="idx" class="rule-row">
                <span>赠券：满</span>
                <el-input-number v-model="rule.threshold" :min="0" :precision="2" controls-position="right" style="width: 140px" />
                <span>元，赠送指定优惠券</span>
                <el-button type="primary" link @click="pickCoupon(idx)">选择优惠券({{ rule.couponIds.length }})</el-button>
                <el-input v-model="rule.giftName" placeholder="送xx元券包，C端显示" style="width: 200px" />
                <el-button type="primary" link @click="removeCouponRule(idx)">删除</el-button>
              </div>
              <el-button type="primary" link @click="addCouponRule">+ 添加</el-button>
            </div>
          </el-form-item>
          <el-form-item label="活动名额" required>
            <el-radio-group v-model="form.limitType">
              <el-radio value="不限">不限</el-radio>
              <el-radio value="限制">前</el-radio>
            </el-radio-group>
            <el-input-number v-if="form.limitType === '限制'" v-model="form.limitCount" :min="1" controls-position="right" style="width: 140px; margin: 0 8px" />
            <span v-if="form.limitType === '限制'">名充值可送券</span>
          </el-form-item>
          <div class="form-tip">任一已选优惠券库存不足，前端将不显示该充值赠送活动</div>
        </template>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false; resetForm()">取消</el-button>
        <el-button @click="handleSave">仅保存</el-button>
        <el-button type="primary" @click="handleSubmit">提交审核</el-button>
      </template>
    </el-dialog>

    <!-- 选择优惠券弹窗 -->
    <el-dialog v-model="couponPickerVisible" title="选择优惠券" width="560px">
      <div class="coupon-picker-list">
        <div v-for="c in couponPool" :key="c.id" class="coupon-picker-item" @click="toggleCoupon(c)">
          <el-checkbox :model-value="selectedCouponIds.includes(c.id)" @click.stop />
          <div class="coupon-info">
            <div class="coupon-name">{{ c.name }}</div>
            <div class="coupon-desc">{{ c.desc }}</div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="couponPickerVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmPickCoupon">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看活动详情 -->
    <el-dialog v-model="viewVisible" title="活动详情" width="680px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="活动编码">{{ currentRow.code }}</el-descriptions-item>
        <el-descriptions-item label="活动名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="活动类型">{{ currentRow.type }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusType(currentRow.status)" size="small">{{ currentRow.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="活动时间" :span="2">{{ currentRow.timeRange }}</el-descriptions-item>
      </el-descriptions>
      <div v-if="currentRow" class="view-rules">
        <div class="view-rules-title">{{ currentRow.type }}规则：</div>
        <div v-if="currentRow.type === '满额折扣'" class="rule-text">
          <div v-for="(r, i) in currentRow.rules as DiscountRule[]" :key="i">满{{ r.threshold }}元，打{{ r.discount }}折</div>
        </div>
        <div v-else-if="currentRow.type === '满额返赠'" class="rule-text">
          <div v-for="(r, i) in currentRow.rules as GiftRule[]" :key="i">满{{ r.threshold }}元，返赠{{ r.giftPercent }}%</div>
        </div>
        <div v-else class="rule-text">
          <div v-for="(r, i) in currentRow.rules as CouponRule[]" :key="i">满{{ r.threshold }}元，赠送{{ r.couponIds?.length || 0 }}张优惠券 - {{ r.giftName }}</div>
        </div>
      </div>
    </el-dialog>

    <!-- 操作记录 -->
    <el-dialog v-model="logVisible" title="操作记录" width="760px">
      <el-table :data="logData" border stripe>
        <el-table-column prop="operateTime" label="操作时间" width="170" />
        <el-table-column prop="operator" label="操作人" width="120" />
        <el-table-column prop="action" label="操作" width="100" />
        <el-table-column prop="content" label="操作内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="ip" label="IP" width="140" />
        <el-table-column prop="channel" label="操作渠道" width="120" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'

const tabs = ['全部', '待提交', '待审核', '待生效', '生效中', '已结束', '已驳回']
const activeTab = ref('全部')

const filter = reactive({ dateRange: [] as string[], name: '', code: '', type: '' })

interface DiscountRule {
  threshold: number
  discount: number
}
interface GiftRule {
  threshold: number
  giftPercent: number
}
interface CouponRule {
  threshold: number
  couponIds: string[]
  giftName: string
}
type AnyRule = DiscountRule | GiftRule | CouponRule

interface ActivityItem {
  code: string
  name: string
  type: string
  timeRange: string
  status: string
  rules: AnyRule[]
  limitType?: string
  limitCount?: number
}

const tableData = ref<ActivityItem[]>([
  { code: 'CK100962', name: 'dmy-', type: '满额折扣', timeRange: '2026-03-26 00:00:00 至 2026-04-30 23:59:00', status: '已结束', rules: [{ threshold: 100, discount: 9.0 } as DiscountRule] },
  { code: 'CK100922', name: '充值活动-停车券', type: '满额赠券', timeRange: '2025-09-16 00:00:00 至 2025-09-16 23:59:00', status: '已结束', rules: [{ threshold: 200, couponIds: ['c1'], giftName: '10元停车券' } as CouponRule], limitType: '不限' },
  { code: 'CK100980', name: '国庆充值特惠', type: '满额返赠', timeRange: '2026-10-01 00:00:00 至 2026-10-07 23:59:00', status: '待生效', rules: [{ threshold: 500, giftPercent: 10 } as GiftRule] },
  { code: 'CK100979', name: '双节同庆折扣', type: '满额折扣', timeRange: '2026-09-15 00:00:00 至 2026-09-25 23:59:00', status: '生效中', rules: [{ threshold: 200, discount: 8.5 } as DiscountRule] },
  { code: 'CK100978', name: '新客首充赠券', type: '满额赠券', timeRange: '2026-08-01 00:00:00 至 2026-08-31 23:59:00', status: '待审核', rules: [{ threshold: 100, couponIds: ['c2'], giftName: '20元优惠券' } as CouponRule], limitType: '限制', limitCount: 100 },
  { code: 'CK100977', name: '暑期充值返赠', type: '满额返赠', timeRange: '2026-07-01 00:00:00 至 2026-07-31 23:59:00', status: '待提交', rules: [{ threshold: 300, giftPercent: 10 } as GiftRule] },
  { code: 'CK100976', name: '会员日折扣', type: '满额折扣', timeRange: '2026-06-01 00:00:00 至 2026-06-30 23:59:00', status: '已驳回', rules: [{ threshold: 150, discount: 8.8 } as DiscountRule] },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== '全部') list = list.filter(i => i.status === activeTab.value)
  if (filter.name) list = list.filter(i => i.name.includes(filter.name))
  if (filter.code) list = list.filter(i => i.code.includes(filter.code))
  if (filter.type) list = list.filter(i => i.type === filter.type)
  return list
})

const currentPage = ref(1)
const pageSize = ref(10)
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function statusType(status: string): 'info' | 'warning' | 'primary' | 'success' | 'danger' {
  if (status === '生效中') return 'success'
  if (status === '待审核') return 'warning'
  if (status === '待提交') return 'info'
  if (status === '待生效') return 'primary'
  if (status === '已结束') return 'info'
  if (status === '已驳回') return 'danger'
  return 'info'
}

function handleSearch() { currentPage.value = 1 }
function handleReset() {
  filter.dateRange = []; filter.name = ''; filter.code = ''; filter.type = ''; currentPage.value = 1
}

const createVisible = ref(false)
const viewVisible = ref(false)
const logVisible = ref(false)
const currentRow = ref<ActivityItem | null>(null)
const formRef = ref<FormInstance>()
const formMode = ref<'create' | 'edit'>('create')
const editingRow = ref<ActivityItem | null>(null)

const discounts = ['9.9', '9.8', '9.5', '9.0', '8.8', '8.5', '8.0', '7.5', '7.0', '6.0']
const giftPercents = [1, 2, 3, 5, 8, 10, 12, 15, 20, 30]

interface FormData {
  name: string
  dateRange: string[]
  type: string
  discountRules: DiscountRule[]
  giftRules: GiftRule[]
  couponRules: CouponRule[]
  limitType: string
  limitCount: number
}

const form = reactive<FormData>({
  name: '',
  dateRange: [],
  type: '满额折扣',
  discountRules: [{ threshold: 100, discount: 9.0 }],
  giftRules: [{ threshold: 100, giftPercent: 10 }],
  couponRules: [{ threshold: 100, couponIds: [], giftName: '' }],
  limitType: '不限',
  limitCount: 100,
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
  dateRange: [{ required: true, message: '请选择活动时间', trigger: 'change' }],
  type: [{ required: true, message: '请选择活动类型', trigger: 'change' }],
}

function resetForm() {
  form.name = ''
  form.dateRange = []
  form.type = '满额折扣'
  form.discountRules = [{ threshold: 100, discount: 9.0 }]
  form.giftRules = [{ threshold: 100, giftPercent: 10 }]
  form.couponRules = [{ threshold: 100, couponIds: [], giftName: '' }]
  form.limitType = '不限'
  form.limitCount = 100
  editingRow.value = null
}

function handleCreate() {
  formMode.value = 'create'
  resetForm()
  createVisible.value = true
}

function handleEdit(row: ActivityItem) {
  formMode.value = 'edit'
  editingRow.value = row
  form.name = row.name
  form.dateRange = row.timeRange.split(' 至 ')
  form.type = row.type
  if (row.type === '满额折扣') {
    form.discountRules = (row.rules as DiscountRule[]).map(r => ({ ...r }))
  } else if (row.type === '满额返赠') {
    form.giftRules = (row.rules as GiftRule[]).map(r => ({ ...r }))
  } else {
    form.couponRules = (row.rules as CouponRule[]).map(r => ({ ...r, couponIds: [...(r.couponIds || [])] }))
    form.limitType = row.limitType || '不限'
    form.limitCount = row.limitCount || 100
  }
  createVisible.value = true
}

function addDiscountRule() { form.discountRules.push({ threshold: 0, discount: 9.0 }) }
function removeDiscountRule(idx: number) { form.discountRules.splice(idx, 1) }
function addGiftRule() { form.giftRules.push({ threshold: 0, giftPercent: 10 }) }
function removeGiftRule(idx: number) { form.giftRules.splice(idx, 1) }
function addCouponRule() { form.couponRules.push({ threshold: 0, couponIds: [], giftName: '' }) }
function removeCouponRule(idx: number) { form.couponRules.splice(idx, 1) }

function getRules(): AnyRule[] {
  if (form.type === '满额折扣') return JSON.parse(JSON.stringify(form.discountRules))
  if (form.type === '满额返赠') return JSON.parse(JSON.stringify(form.giftRules))
  return JSON.parse(JSON.stringify(form.couponRules))
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      const now = new Date().toISOString().replace('T', ' ').slice(0, 19)
      const timeRange = form.dateRange.length === 2 ? `${form.dateRange[0]} 至 ${form.dateRange[1]}` : ''
      if (formMode.value === 'edit' && editingRow.value) {
        const idx = tableData.value.findIndex(i => i.code === editingRow.value!.code)
        if (idx >= 0) {
          tableData.value[idx] = {
            ...editingRow.value,
            name: form.name,
            type: form.type,
            timeRange,
            rules: getRules(),
            limitType: form.type === '满额赠券' ? form.limitType : undefined,
            limitCount: form.type === '满额赠券' ? form.limitCount : undefined,
            status: '待审核',
          }
        }
      } else {
        const newItem: ActivityItem = {
          code: 'CK' + Date.now().toString().slice(-8),
          name: form.name,
          type: form.type,
          timeRange,
          status: '待审核',
          rules: getRules(),
          limitType: form.type === '满额赠券' ? form.limitType : undefined,
          limitCount: form.type === '满额赠券' ? form.limitCount : undefined,
        }
        tableData.value.unshift(newItem)
      }
      ElMessage.success('提交审核成功')
      createVisible.value = false
    }
  })
}

function handleSave() {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success('保存成功，待提交')
      if (formMode.value === 'edit' && editingRow.value) {
        const idx = tableData.value.findIndex(i => i.code === editingRow.value!.code)
        if (idx >= 0) {
          tableData.value[idx] = {
            ...editingRow.value,
            name: form.name,
            type: form.type,
            timeRange: form.dateRange.length === 2 ? `${form.dateRange[0]} 至 ${form.dateRange[1]}` : '',
            rules: getRules(),
            limitType: form.type === '满额赠券' ? form.limitType : undefined,
            limitCount: form.type === '满额赠券' ? form.limitCount : undefined,
          }
        }
      }
      createVisible.value = false
    }
  })
}

function handleView(row: ActivityItem) { currentRow.value = row; viewVisible.value = true }

const logData = ref([
  { operateTime: '2026-07-30 10:00:00', operator: '创建人', action: '创建', content: '创建活动', ip: '192.168.1.100', channel: 'PC后台' },
  { operateTime: '2026-07-30 10:05:00', operator: '审核人', action: '审核', content: '审核通过', ip: '192.168.1.1', channel: 'PC后台' },
  { operateTime: '2026-07-30 10:10:00', operator: '系统', action: '生效', content: '活动生效', ip: '-', channel: '系统' },
])
function viewLog(row: ActivityItem) { logVisible.value = true }

// 优惠券选择
interface Coupon { id: string; name: string; desc: string }
const couponPool: Coupon[] = [
  { id: 'c1', name: '10元停车券', desc: '满50元可用' },
  { id: 'c2', name: '20元优惠券', desc: '满100元可用' },
  { id: 'c3', name: '50元优惠券', desc: '满300元可用' },
  { id: 'c4', name: '100元优惠券', desc: '满500元可用' },
]
const couponPickerVisible = ref(false)
const currentCouponRuleIdx = ref(-1)
const selectedCouponIds = ref<string[]>([])

function pickCoupon(idx: number) {
  currentCouponRuleIdx.value = idx
  selectedCouponIds.value = [...form.couponRules[idx].couponIds]
  couponPickerVisible.value = true
}

function toggleCoupon(c: Coupon) {
  const i = selectedCouponIds.value.indexOf(c.id)
  if (i >= 0) selectedCouponIds.value.splice(i, 1)
  else selectedCouponIds.value.push(c.id)
}

function confirmPickCoupon() {
  const idx = currentCouponRuleIdx.value
  if (idx >= 0) {
    form.couponRules[idx].couponIds = [...selectedCouponIds.value]
  }
  couponPickerVisible.value = false
}
</script>

<style scoped lang="scss">
.page-container { padding: 0; }

.section-title {
  font-size: 16px; font-weight: 600; color: #303133;
  margin: 0 0 12px 0; padding-left: 10px; border-left: 3px solid #1890ff;
}

.tip-alert { margin-bottom: 16px; }
.action-bar-top { margin-bottom: 16px; }

.filter-bar {
  background: #fff; padding: 16px; border-radius: 4px; margin-bottom: 12px;
}

.record-tabs { margin-bottom: 16px; }

.pagination-container {
  margin-top: 16px; display: flex; justify-content: flex-end;
}

.rules-list { display: flex; flex-direction: column; gap: 8px; }
.rule-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.form-tip { color: #909399; font-size: 12px; margin-top: 8px; }
.help-icon { color: #909399; cursor: help; }

.view-rules {
  margin-top: 16px; padding: 12px; background: #f5f7fa; border-radius: 4px;
}
.view-rules-title { font-weight: 600; margin-bottom: 8px; }
.rule-text div { margin: 4px 0; color: #606266; }

.coupon-picker-list {
  max-height: 360px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;
}
.coupon-picker-item {
  display: flex; align-items: center; gap: 12px; padding: 10px 12px;
  border: 1px solid #ebeef5; border-radius: 6px; cursor: pointer; transition: background 0.15s;
  &:hover { background: #f5f7fa; }
}
.coupon-info { flex: 1; }
.coupon-name { font-weight: 500; color: #303133; }
.coupon-desc { font-size: 12px; color: #909399; margin-top: 4px; }
</style>
