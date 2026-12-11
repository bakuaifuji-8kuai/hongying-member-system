<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">租借管理</h2>
      <p class="page-subtitle">管理活动物品租借、押金、计费规则、归还流程</p>
    </div>

    <!-- 统计概览 -->
    <div class="stats-row">
      <div class="stat-card stat-primary"><div class="stat-label">租借订单总数</div><div class="stat-value">{{ stats.total }}</div></div>
      <div class="stat-card stat-warning"><div class="stat-label">租借中</div><div class="stat-value">{{ stats.renting }}</div></div>
      <div class="stat-card stat-success"><div class="stat-label">本月已归还</div><div class="stat-value">{{ stats.returned }}</div></div>
      <div class="stat-card stat-danger"><div class="stat-label">逾期未还</div><div class="stat-value">{{ stats.overdue }}</div></div>
      <div class="stat-card stat-info"><div class="stat-label">本月押金流水</div><div class="stat-value">¥{{ stats.depositFlow.toLocaleString() }}</div></div>
    </div>

    <!-- Tab 切换 -->
    <el-tabs v-model="activeTab" class="main-tabs">
      <el-tab-pane label="租借订单" name="orders">
        <div class="filter-bar">
          <el-form :inline="true" :model="filterForm">
            <el-form-item label="订单号">
              <el-input v-model="filterForm.orderNo" placeholder="订单号" clearable style="width: 180px" />
            </el-form-item>
            <el-form-item label="物品名称">
              <el-input v-model="filterForm.itemName" placeholder="物品名称" clearable style="width: 160px" />
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 130px">
                <el-option label="全部" value="" />
                <el-option label="租借中" value="租借中" />
                <el-option label="已归还" value="已归还" />
                <el-option label="逾期" value="逾期" />
              </el-select>
            </el-form-item>
            <el-form-item label="商业体">
              <el-select v-model="filterForm.commercial" placeholder="全部" clearable style="width: 140px">
                <el-option label="洋湖水街" value="洋湖水街" />
                <el-option label="天心阁古玩城" value="天心阁古玩城" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :icon="Search" @click="handleSearch">筛选</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </div>

        <div class="action-bar">
          <el-button type="primary" :icon="Plus" @click="handleAdd">新建租借单</el-button>
          <el-button :icon="Download">导出</el-button>
        </div>

        <el-table :data="filteredData" border stripe style="width: 100%">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="orderNo" label="订单号" width="180" />
          <el-table-column prop="itemName" label="物品名称" min-width="140" />
          <el-table-column prop="commercial" label="商业体" width="120" align="center" />
          <el-table-column label="租借人" width="150">
            <template #default="{ row }">
              {{ row.renter }}
              <div class="sub-text">{{ row.phone }}</div>
            </template>
          </el-table-column>
          <el-table-column label="押金" width="110" align="center">
            <template #default="{ row }"><span class="money">¥{{ row.deposit }}</span></template>
          </el-table-column>
          <el-table-column label="计费" width="110" align="center">
            <template #default="{ row }">¥{{ row.dailyRate }}/天</template>
          </el-table-column>
          <el-table-column prop="rentalTime" label="租借时间" width="160" align="center" />
          <el-table-column label="预计归还" width="160" align="center">
            <template #default="{ row }">
              {{ row.expectedReturn }}
              <el-tag v-if="isOverdue(row)" type="danger" size="small" style="margin-left:4px">逾期</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="归还码" width="100" align="center">
            <template #default="{ row }">
              <el-button link type="primary" size="small" @click="handleShowReturnCode(row)">查看</el-button>
            </template>
          </el-table-column>
          <el-table-column label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="180" align="center" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
              <el-button v-if="row.status === '租借中'" type="success" link size="small" @click="handleReturn(row)">归还</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="物品管理" name="items">
        <div class="action-bar">
          <el-button type="primary" :icon="Plus" @click="handleAddItem">新增物品</el-button>
        </div>
        <el-table :data="rentalItems" border stripe style="width: 100%">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="name" label="物品名称" min-width="160" />
          <el-table-column prop="category" label="分类" width="120" align="center" />
          <el-table-column prop="commercial" label="所属商业体" width="130" align="center" />
          <el-table-column prop="totalQty" label="库存" width="80" align="center" />
          <el-table-column prop="availableQty" label="可租借" width="100" align="center">
            <template #default="{ row }">
              <span :style="{ color: row.availableQty <= 1 ? '#f56c6c' : '' }">{{ row.availableQty }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="deposit" label="押金" width="110" align="center">
            <template #default="{ row }">¥{{ row.deposit }}</template>
          </el-table-column>
          <el-table-column prop="dailyRate" label="日租金" width="110" align="center">
            <template #default="{ row }">¥{{ row.dailyRate }}/天</template>
          </el-table-column>
          <el-table-column prop="freeHours" label="免费时长" width="110" align="center">
            <template #default="{ row }">{{ row.freeHours }}小时</template>
          </el-table-column>
          <el-table-column label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag :type="row.status === '可用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="计费规则" name="rules">
        <el-alert title="计费规则说明" type="info" :closable="false" show-icon style="margin-bottom: 16px">
          租借计费公式：实际费用 = max(0, 归还时长 - 免费时长) / 24 × 日租金 + 押金（归还后全额退还，如有损坏则扣除赔偿金）
        </el-alert>
        <el-table :data="billingRules" border stripe style="width: 100%">
          <el-table-column prop="category" label="物品分类" width="160" />
          <el-table-column prop="deposit" label="押金" width="110" align="center">
            <template #default="{ row }">¥{{ row.deposit }}</template>
          </el-table-column>
          <el-table-column prop="dailyRate" label="日租金" width="110" align="center">
            <template #default="{ row }">¥{{ row.dailyRate }}</template>
          </el-table-column>
          <el-table-column prop="freeHours" label="免费时长(小时)" width="140" align="center" />
          <el-table-column prop="overtimeRate" label="超时倍率" width="100" align="center">
            <template #default="{ row }">{{ row.overtimeRate }}x</template>
          </el-table-column>
          <el-table-column prop="maxDays" label="最长租借天数" width="130" align="center">
            <template #default="{ row }">{{ row.maxDays }} 天</template>
          </el-table-column>
          <el-table-column prop="description" label="备注" min-width="200" />
          <el-table-column label="操作" width="140" align="center" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click="handleEditRule(row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <!-- 归还码弹窗 -->
    <el-dialog v-model="returnCodeVisible" title="归还码" width="360px" align-center destroy-on-close>
      <div style="text-align:center; padding: 16px 0">
        <div class="return-code-box">{{ currentReturnCode }}</div>
        <p class="return-code-tip">请将此码出示给前台工作人员扫码归还</p>
        <p class="return-code-expire">有效至 {{ currentCodeExpire }}</p>
      </div>
    </el-dialog>

    <!-- 新建/归还弹窗 -->
    <el-dialog v-model="formVisible" :title="formTitle" width="640px" destroy-on-close>
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px">
        <el-form-item label="选择物品" prop="itemId" v-if="formMode === 'add'">
          <el-select v-model="formData.itemId" placeholder="请选择租借物品" style="width: 100%" @change="handleItemChange">
            <el-option v-for="item in rentalItems.filter(i => i.availableQty > 0)" :key="item.id"
              :label="`${item.name} (¥${item.deposit}押金, ¥${item.dailyRate}/天)`" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="formMode === 'add'" label="租借人" prop="renter">
          <el-input v-model="formData.renter" placeholder="请输入租借人姓名" />
        </el-form-item>
        <el-form-item v-if="formMode === 'add'" label="联系电话" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item v-if="formMode === 'add'" label="商业体" prop="commercial">
          <el-select v-model="formData.commercial" style="width: 100%">
            <el-option label="洋湖水街" value="洋湖水街" />
            <el-option label="天心阁古玩城" value="天心阁古玩城" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="formMode === 'add'" label="预计归还时间" prop="expectedReturn">
          <el-date-picker v-model="formData.expectedReturn" type="datetime" placeholder="选择归还时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
        </el-form-item>
        <el-divider content-position="left">费用信息</el-divider>
        <el-row :gutter="16" v-if="formMode === 'add'">
          <el-col :span="12">
            <el-descriptions :column="1" border size="small">
              <el-descriptions-item label="押金">¥{{ formData.deposit || 0 }}</el-descriptions-item>
              <el-descriptions-item label="日租金">¥{{ formData.dailyRate || 0 }}/天</el-descriptions-item>
              <el-descriptions-item label="免费时长">{{ formData.freeHours || 0 }} 小时</el-descriptions-item>
            </el-descriptions>
          </el-col>
          <el-col :span="12">
            <el-alert type="warning" :closable="false" show-icon style="height: 100%">
              <template #title>
                押金 ¥{{ formData.deposit || 0 }} 将在归还确认后全额退还，如有损坏将从押金中扣除赔偿金。
              </template>
            </el-alert>
          </el-col>
        </el-row>

        <!-- 归还表单 -->
        <template v-if="formMode === 'return'">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="订单号">{{ formData.orderNo }}</el-descriptions-item>
            <el-descriptions-item label="物品">{{ formData.itemName }}</el-descriptions-item>
            <el-descriptions-item label="租借人">{{ formData.renter }}</el-descriptions-item>
            <el-descriptions-item label="租借时间">{{ formData.rentalTime }}</el-descriptions-item>
            <el-descriptions-item label="押金">¥{{ formData.deposit }}</el-descriptions-item>
            <el-descriptions-item label="预计归还">{{ formData.expectedReturn }}</el-descriptions-item>
          </el-descriptions>
          <el-divider content-position="left">归还确认</el-divider>
          <el-form-item label="归还状态" prop="returnStatus">
            <el-radio-group v-model="formData.returnStatus">
              <el-radio value="normal">物品完好</el-radio>
              <el-radio value="damaged">有损坏（扣押金）</el-radio>
              <el-radio value="lost">物品丢失（押金不退还）</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="formData.returnStatus === 'damaged'" label="扣除金额">
            <el-input-number v-model="formData.damageFee" :min="0" :max="formData.deposit" :controls="false" style="width: 160px" />
            <span style="margin-left: 8px; color: #909399; font-size: 12px">从押金中扣除</span>
          </el-form-item>
          <el-form-item v-if="formData.returnStatus === 'damaged'" label="损坏说明" prop="damageNote">
            <el-input v-model="formData.damageNote" type="textarea" :rows="2" placeholder="请描述损坏情况" />
          </el-form-item>
          <el-form-item label="押金退还金额">
            <el-tag :type="formData.returnStatus === 'lost' ? 'danger' : 'success'" size="large">
              ¥{{ formData.returnStatus === 'lost' ? 0 : (formData.deposit - (formData.damageFee || 0)) }}
            </el-tag>
          </el-form-item>
        </template>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleFormSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Search, Plus, Download } from '@element-plus/icons-vue'

const now = () => new Date().toLocaleString('zh-CN')

interface RentalItem {
  id: string; name: string; category: string; commercial: string; totalQty: number; availableQty: number
  deposit: number; dailyRate: number; freeHours: number; status: string
}

interface RentalOrder {
  orderNo: string; itemId: string; itemName: string; renter: string; phone: string
  commercial: string; rentalTime: string; expectedReturn: string; returnTime: string; status: string
  deposit: number; dailyRate: number; freeHours: number; returnCode?: string; returnCodeExpire?: string
}

const activeTab = ref('orders')
const filterForm = reactive({ orderNo: '', itemName: '', status: '', commercial: '' })

const rentalItems = ref<RentalItem[]>([
  { id: 'it-001', name: '投影仪（Epson CB-X49）', category: '电子设备', commercial: '洋湖水街', totalQty: 4, availableQty: 2, deposit: 2000, dailyRate: 50, freeHours: 4, status: '可用' },
  { id: 'it-002', name: '活动展板（2m×1.2m）', category: '展示器材', commercial: '洋湖水街', totalQty: 8, availableQty: 6, deposit: 300, dailyRate: 20, freeHours: 2, status: '可用' },
  { id: 'it-003', name: '展示架（A字架）', category: '展示器材', commercial: '天心阁古玩城', totalQty: 12, availableQty: 9, deposit: 150, dailyRate: 10, freeHours: 2, status: '可用' },
  { id: 'it-004', name: '音响套装', category: '电子设备', commercial: '洋湖水街', totalQty: 3, availableQty: 1, deposit: 3000, dailyRate: 80, freeHours: 4, status: '可用' },
  { id: 'it-005', name: '折叠桌椅（10件套）', category: '家具', commercial: '天心阁古玩城', totalQty: 20, availableQty: 15, deposit: 500, dailyRate: 15, freeHours: 4, status: '可用' },
])

const tableData = ref<RentalOrder[]>([
  { orderNo: 'ZD202608310001', itemId: 'it-001', itemName: '投影仪（Epson CB-X49）', renter: '陈志强', phone: '138****1234', commercial: '洋湖水街', rentalTime: '2026-08-31 09:00:00', expectedReturn: '2026-09-01 18:00:00', returnTime: '', status: '租借中', deposit: 2000, dailyRate: 50, freeHours: 4 },
  { orderNo: 'ZD202608290001', itemId: 'it-002', itemName: '活动展板（2m×1.2m）', renter: '林小红', phone: '139****5678', commercial: '洋湖水街', rentalTime: '2026-08-29 14:00:00', expectedReturn: '2026-08-30 18:00:00', returnTime: '2026-08-30 16:20:00', status: '已归还', deposit: 300, dailyRate: 20, freeHours: 2 },
  { orderNo: 'ZD202608250001', itemId: 'it-003', itemName: '展示架（A字架）', renter: '黄丽萍', phone: '137****9012', commercial: '天心阁古玩城', rentalTime: '2026-08-25 10:00:00', expectedReturn: '2026-08-26 18:00:00', returnTime: '2026-08-26 10:30:00', status: '已归还', deposit: 150, dailyRate: 10, freeHours: 2 },
  { orderNo: 'ZD202608150001', itemId: 'it-001', itemName: '投影仪（Epson CB-X49）', renter: '王晓明', phone: '136****3456', commercial: '洋湖水街', rentalTime: '2026-08-15 09:00:00', expectedReturn: '2026-08-16 18:00:00', returnTime: '', status: '逾期', deposit: 2000, dailyRate: 50, freeHours: 4 },
])

const billingRules = ref([
  { category: '电子设备', deposit: 2000, dailyRate: 50, freeHours: 4, overtimeRate: 1.5, maxDays: 7, description: '投影仪、音响等贵重电子设备' },
  { category: '展示器材', deposit: 300, dailyRate: 20, freeHours: 2, overtimeRate: 1.2, maxDays: 14, description: '展板、展架等' },
  { category: '家具', deposit: 500, dailyRate: 15, freeHours: 4, overtimeRate: 1.2, maxDays: 14, description: '桌椅、隔断等' },
])

const stats = computed(() => ({
  total: tableData.value.length,
  renting: tableData.value.filter(o => o.status === '租借中').length,
  returned: tableData.value.filter(o => o.status === '已归还').length,
  overdue: tableData.value.filter(o => o.status === '逾期').length,
  depositFlow: 35500,
}))

const filteredData = computed(() => {
  return tableData.value.filter(o =>
    (!filterForm.orderNo || o.orderNo.includes(filterForm.orderNo)) &&
    (!filterForm.itemName || o.itemName.includes(filterForm.itemName)) &&
    (!filterForm.status || o.status === filterForm.status) &&
    (!filterForm.commercial || o.commercial === filterForm.commercial)
  )
})

function isOverdue(row: RentalOrder) {
  if (row.status !== '租借中') return false
  return new Date(row.expectedReturn) < new Date()
}
function statusType(s: string): 'primary'|'success'|'warning'|'danger'|'info' {
  return s === '租借中' ? 'warning' : s === '已归还' ? 'success' : 'danger'
}
function handleSearch() { ElMessage.success('筛选完成') }
function handleReset() { Object.assign(filterForm, { orderNo: '', itemName: '', status: '', commercial: '' }) }

// ---------- 归还码 ----------
const returnCodeVisible = ref(false)
const currentReturnCode = ref('')
const currentCodeExpire = ref('')
function handleShowReturnCode(row: RentalOrder) {
  if (!row.returnCode) {
    row.returnCode = 'RM' + Math.random().toString(36).slice(2, 10).toUpperCase()
    const expire = new Date(); expire.setHours(expire.getHours() + 4)
    row.returnCodeExpire = expire.toLocaleString('zh-CN')
  }
  currentReturnCode.value = row.returnCode
  currentCodeExpire.value = row.returnCodeExpire || ''
  returnCodeVisible.value = true
}

// ---------- 表单 ----------
const formVisible = ref(false)
const formMode = ref<'add' | 'return' | 'view'>('add')
const formTitle = computed(() => ({ add: '新建租借单', return: '归还确认', view: '租借单详情' }[formMode.value]))
const formRef = ref<FormInstance>()
const defaultFormData = () => ({
  orderNo: '', itemId: '', itemName: '', renter: '', phone: '', commercial: '',
  rentalTime: '', expectedReturn: '', returnTime: '', status: '',
  deposit: 0, dailyRate: 0, freeHours: 0,
  returnStatus: 'normal', damageFee: 0, damageNote: ''
})
const formData = reactive(defaultFormData())

const formRules: FormRules = {
  itemId: [{ required: true, message: '请选择租借物品', trigger: 'change' }],
  renter: [{ required: true, message: '请输入租借人', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  commercial: [{ required: true, message: '请选择商业体', trigger: 'change' }],
  expectedReturn: [{ required: true, message: '请选择预计归还时间', trigger: 'change' }],
  returnStatus: [{ required: true, message: '请确认归还状态', trigger: 'change' }],
}

function handleAdd() {
  formMode.value = 'add'
  Object.assign(formData, defaultFormData())
  formVisible.value = true
}
function handleItemChange(id: string) {
  const item = rentalItems.value.find(i => i.id === id)
  if (item) {
    Object.assign(formData, { itemName: item.name, deposit: item.deposit, dailyRate: item.dailyRate, freeHours: item.freeHours })
  }
}
function handleView(row: RentalOrder) {
  formMode.value = 'view'
  Object.assign(formData, { ...row, returnStatus: 'normal' })
  formVisible.value = true
}
function handleReturn(row: RentalOrder) {
  formMode.value = 'return'
  Object.assign(formData, { ...row, returnStatus: 'normal', damageFee: 0, damageNote: '' })
  formVisible.value = true
}
function handleFormSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) return
    if (formMode.value === 'add') {
      const item = rentalItems.value.find(i => i.id === formData.itemId)
      if (item) { item.availableQty = Math.max(0, item.availableQty - 1) }
      tableData.value.unshift({
        orderNo: 'ZD' + Date.now().toString().slice(-12),
        itemId: formData.itemId, itemName: formData.itemName,
        renter: formData.renter, phone: formData.phone, commercial: formData.commercial,
        rentalTime: now(), expectedReturn: formData.expectedReturn,
        returnTime: '', status: '租借中',
        deposit: formData.deposit, dailyRate: formData.dailyRate, freeHours: formData.freeHours,
        returnCode: '', returnCodeExpire: ''
      })
      ElMessage.success('租借单创建成功，请向租借人收取押金 ¥' + formData.deposit)
    } else if (formMode.value === 'return') {
      const order = tableData.value.find(o => o.orderNo === formData.orderNo)
      if (order) {
        order.status = '已归还'; order.returnTime = now()
        const refund = formData.returnStatus === 'lost' ? 0 : (formData.deposit - (formData.damageFee || 0))
        const item = rentalItems.value.find(i => i.id === order.itemId)
        if (item) { item.availableQty++ }
        ElMessage.success(`归还成功，押金退还 ¥${refund}`)
      }
    }
    formVisible.value = false
  })
}

function handleAddItem() { ElMessage.info('物品管理 - 新增功能（预留）') }
function handleEditRule(row: any) { ElMessage.info(`编辑计费规则：${row.category}`) }
</script>

<style scoped>
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.stats-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 16px; }
.stat-card { background: #fff; border-radius: 8px; padding: 14px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.stat-primary .stat-value { color: #6366f1; }
.stat-warning .stat-value { color: #f59e0b; }
.stat-success .stat-value { color: #10b981; }
.stat-danger .stat-value { color: #ef4444; }
.stat-info .stat-value { color: #3b82f6; }
.stat-label { font-size: 12px; color: #909399; margin-bottom: 4px; }
.stat-value { font-size: 22px; font-weight: 700; }

.main-tabs { background: #fff; padding: 0 16px 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.action-bar { display: flex; gap: 8px; margin: 12px 0; }
.sub-text { font-size: 11px; color: #909399; }
.money { color: #f59e0b; font-weight: 600; }

.return-code-box {
  display: inline-block; font-size: 48px; font-weight: 700; letter-spacing: 8px;
  font-family: 'Courier New', monospace; padding: 20px 40px; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; border-radius: 12px;
}
.return-code-tip { color: #606266; font-size: 13px; margin: 12px 0 4px; }
.return-code-expire { color: #f59e0b; font-size: 12px; }
</style>
