<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="280"
    @tab-change="handleTabChange"
  >
    <template #extra-filter>
      <div class="quick-date-bar">
        <span class="quick-date-label">快捷日期：</span>
        <el-button
          v-for="btn in quickDateButtons"
          :key="btn.value"
          :type="activeQuickDate === btn.value ? 'primary' : ''"
          size="small"
          @click="handleQuickDate(btn.value)"
        >{{ btn.label }}</el-button>
      </div>
    </template>
    <template #action-bar>
      <el-button type="primary" @click="handleManualInvoice">
        <el-icon><component :is="'DocumentChecked'" /></el-icon>
        <span>人工开票</span>
      </el-button>
      <el-button @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出</span>
      </el-button>
    </template>
    <template #invoiceType="{ row }">
      <el-tag size="small">{{ row.invoiceType }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待审核'" type="success" link size="small" @click="handleApprove(row)">审核通过</el-button>
      <el-button v-if="row.status === '待审核'" type="danger" link size="small" @click="handleReject(row)">驳回</el-button>
      <el-button v-if="row.status === '审核不通过'" type="warning" link size="small" @click="handleReapply(row)">重新申请</el-button>
      <el-button v-if="row.status === '已开票' || row.status === '开票冲红' || row.status === '已开票（冲红失败）'" type="primary" link size="small" @click="handleDownload(row)">下载发票</el-button>
      <el-button v-if="row.status === '已开票' || row.status === '已开票（冲红失败）'" type="danger" link size="small" @click="handleRedInvoice(row)">人工冲红</el-button>
      <el-button v-if="row.status === '开票失败'" type="warning" link size="small" @click="handleReInvoice(row)">重新开票</el-button>
      <el-button v-if="row.status === '待开票'" type="success" link size="small" @click="handleInvoiceRow(row)">开票</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="发票详情" width="640px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="发票编号">{{ currentItem?.invoiceNo }}</el-descriptions-item>
      <el-descriptions-item label="订单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="发票抬头" :span="2">{{ currentItem?.title }}</el-descriptions-item>
      <el-descriptions-item label="税号" :span="2">{{ currentItem?.taxNo }}</el-descriptions-item>
      <el-descriptions-item label="发票金额">¥{{ Number(currentItem?.amount || 0).toFixed(2) }}</el-descriptions-item>
      <el-descriptions-item label="发票类型">{{ currentItem?.invoiceType }}</el-descriptions-item>
      <el-descriptions-item label="申请时间" :span="2">{{ currentItem?.applyTime }}</el-descriptions-item>
      <el-descriptions-item label="状态" :span="2">{{ currentItem?.status }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

interface InvoiceItem {
  invoiceNo: string
  serialNo: string
  title: string
  taxNo: string
  orderNo: string
  amount: number
  invoiceType: string
  applyTime: string
  invoiceTime: string
  status: string
  store: string
  memberPhone: string
  businessType: string
  invoiceSource: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待开票', label: '待开票' },
  { name: '待审核', label: '待审核' },
  { name: '审核不通过', label: '审核不通过' },
  { name: '开票中', label: '开票中' },
  { name: '已开票', label: '已开票' },
  { name: '开票失败', label: '开票失败' },
  { name: '开票取消', label: '开票取消' },
  { name: '冲红中', label: '冲红中' },
  { name: '开票冲红', label: '开票冲红' },
  { name: '已开票（冲红失败）', label: '已开票（冲红失败）' },
]

const activeTab = ref('all')

const quickDateButtons = [
  { label: '今天', value: 'today' },
  { label: '昨天', value: 'yesterday' },
  { label: '近7天', value: '7days' },
  { label: '近30天', value: '30days' },
]

const activeQuickDate = ref('')

function getDateRange(type: string): [string, string] {
  const now = new Date()
  const fmt = (d: Date) => d.toISOString().slice(0, 10)
  const start = new Date(now)
  const end = new Date(now)
  if (type === 'today') return [fmt(start), fmt(end)]
  if (type === 'yesterday') {
    start.setDate(start.getDate() - 1)
    end.setDate(end.getDate() - 1)
    return [fmt(start), fmt(end)]
  }
  if (type === '7days') { start.setDate(start.getDate() - 6); return [fmt(start), fmt(end)] }
  if (type === '30days') { start.setDate(start.getDate() - 29); return [fmt(start), fmt(end)] }
  return ['', '']
}

const filterForm = reactive<Record<string, any>>({
  applyTime: [],
  title: '',
  taxNo: '',
  orderNo: '',
  status: '',
  invoiceType: '',
  store: '',
  memberPhone: '',
  businessType: '',
  invoiceSource: '',
})

const filters = [
  { prop: 'applyTime', label: '申请时间', type: 'daterange' as const },
  { prop: 'store', label: '订单所属门店', type: 'select' as const, options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
  ] },
  { prop: 'title', label: '发票抬头', type: 'input' as const },
  { prop: 'orderNo', label: '订单号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'businessType', label: '业务类型', type: 'select' as const, options: [
    { label: '商城订单', value: '商城订单' },
    { label: '停车订单', value: '停车订单' },
    { label: '钱包充值订单', value: '钱包充值订单' },
  ] },
  { prop: 'invoiceSource', label: '开票来源', type: 'select' as const, options: [
    { label: '用户申请开票', value: '用户申请开票' },
    { label: '后台人工开票', value: '后台人工开票' },
    { label: '自动开票', value: '自动开票' },
  ] },
  { prop: 'invoiceType', label: '发票类型', type: 'select' as const, options: [
    { label: '电子普票', value: '电子普票' },
    { label: '专用发票', value: '专用发票' },
  ] },
]

const columns = [
  { prop: 'serialNo', label: '发票流水号', width: 170 },
  { prop: 'title', label: '发票抬头', minWidth: 180 },
  { prop: 'invoiceNo', label: '发票号码', width: 160 },
  { prop: 'status', label: '开票状态', width: 120, align: 'center' as const, slot: 'status' },
  { prop: 'invoiceTime', label: '开票时间', width: 170 },
  { prop: 'store', label: '订单所属门店', minWidth: 160 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'businessType', label: '业务类型', width: 120, align: 'center' as const },
  { prop: 'invoiceSource', label: '开票来源', width: 130, align: 'center' as const },
  { prop: 'amount', label: '发票金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'invoiceType', label: '发票类型', width: 110, align: 'center' as const, slot: 'invoiceType' },
  { prop: 'applyTime', label: '申请时间', width: 170 },
]

const allTableData = ref<InvoiceItem[]>([
  { invoiceNo: '044001900111', serialNo: 'INV20260724001', title: '深圳市XX科技有限公司', taxNo: '91440300MA5GXXXXXX', orderNo: 'SO20260724001', amount: 1199.00, invoiceType: '电子普票', applyTime: '2026-07-24 10:30:25', invoiceTime: '2026-07-24 10:35:00', status: '已开票', store: '洋湖水街-瑞幸咖啡', memberPhone: '13900139001', businessType: '商城订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '', serialNo: 'INV20260724002', title: '陈志强', taxNo: '-', orderNo: 'SO20260724002', amount: 849.00, invoiceType: '电子普票', applyTime: '2026-07-24 09:35:18', invoiceTime: '', status: '待开票', store: '洋湖水街-麦当劳', memberPhone: '13900139002', businessType: '商城订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '044001900112', serialNo: 'INV20260724003', title: '泓盈供应链管理有限公司', taxNo: '91440300MA5GYYYYYY', orderNo: 'SO20260724003', amount: 2399.00, invoiceType: '专用发票', applyTime: '2026-07-24 08:20:42', invoiceTime: '2026-07-24 08:30:00', status: '已开票', store: '洋湖水街-罗森', memberPhone: '13900139003', businessType: '商城订单', invoiceSource: '后台人工开票' },
  { invoiceNo: '', serialNo: 'INV20260724004', title: '王晓明', taxNo: '-', orderNo: 'SO20260724004', amount: 379.00, invoiceType: '电子普票', applyTime: '2026-07-24 11:25:08', invoiceTime: '', status: '待审核', store: '洋湖水街-瑞幸咖啡', memberPhone: '13900139004', businessType: '商城订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '', serialNo: 'INV20260724005', title: '赵敏', taxNo: '-', orderNo: 'SO20260724005', amount: 1449.00, invoiceType: '电子普票', applyTime: '2026-07-24 12:15:00', invoiceTime: '', status: '审核不通过', store: '洋湖水街-麦当劳', memberPhone: '13900139005', businessType: '商城订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '', serialNo: 'INV20260724006', title: '周建华', taxNo: '-', orderNo: 'SO20260723001', amount: 669.00, invoiceType: '电子普票', applyTime: '2026-07-23 14:40:42', invoiceTime: '', status: '开票中', store: '洋湖水街-罗森', memberPhone: '13900139006', businessType: '商城订单', invoiceSource: '后台人工开票' },
  { invoiceNo: '044001900113', serialNo: 'INV20260723002', title: '深圳YY贸易公司', taxNo: '91440300MA5GZZZZZZ', orderNo: 'SO20260723002', amount: 1449.00, invoiceType: '专用发票', applyTime: '2026-07-23 14:40:42', invoiceTime: '2026-07-23 15:00:00', status: '已开票', store: '洋湖水街-麦当劳', memberPhone: '13900139006', businessType: '商城订单', invoiceSource: '后台人工开票' },
  { invoiceNo: '', serialNo: 'INV20260722001', title: '吴美玲', taxNo: '-', orderNo: 'SO20260722001', amount: 2999.00, invoiceType: '电子普票', applyTime: '2026-07-22 10:15:55', invoiceTime: '', status: '开票失败', store: '洋湖水街-瑞幸咖啡', memberPhone: '13900139007', businessType: '商城订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '044001900114', serialNo: 'INV20260722002', title: '深圳ZZ科技有限公司', taxNo: '91440300MA5GAAAAAA', orderNo: 'SO20260722002', amount: 1779.00, invoiceType: '专用发票', applyTime: '2026-07-22 11:30:18', invoiceTime: '2026-07-22 12:00:00', status: '已开票', store: '洋湖水街-罗森', memberPhone: '13900139010', businessType: '商城订单', invoiceSource: '后台人工开票' },
  { invoiceNo: '', serialNo: 'INV20260722003', title: '冯刚', taxNo: '-', orderNo: 'SO20260720001', amount: 759.00, invoiceType: '电子普票', applyTime: '2026-07-22 13:25:22', invoiceTime: '', status: '开票取消', store: '洋湖水街-瑞幸咖啡', memberPhone: '13900139010', businessType: '商城订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '044001900115', serialNo: 'INV20260721001', title: '东莞ABC有限公司', taxNo: '91441900MA5GBBBBBB', orderNo: 'SO20260721001', amount: 584.00, invoiceType: '专用发票', applyTime: '2026-07-21 15:30:18', invoiceTime: '2026-07-21 16:00:00', status: '冲红中', store: '洋湖水街-罗森', memberPhone: '13900139012', businessType: '商城订单', invoiceSource: '后台人工开票' },
  { invoiceNo: '044001900116', serialNo: 'INV20260721002', title: '杨静', taxNo: '-', orderNo: 'SO20260720002', amount: 2119.00, invoiceType: '电子普票', applyTime: '2026-07-21 10:25:22', invoiceTime: '2026-07-21 11:00:00', status: '开票冲红', store: '洋湖水街-麦当劳', memberPhone: '13900139011', businessType: '商城订单', invoiceSource: '自动开票' },
  { invoiceNo: '044001900117', serialNo: 'INV20260720001', title: '陈浩', taxNo: '-', orderNo: 'SO20260720003', amount: 3199.00, invoiceType: '电子普票', applyTime: '2026-07-20 14:20:35', invoiceTime: '2026-07-20 15:00:00', status: '已开票（冲红失败）', store: '洋湖水街-麦当劳', memberPhone: '13900139014', businessType: '钱包充值订单', invoiceSource: '用户申请开票' },
  { invoiceNo: '044001900118', serialNo: 'INV20260720002', title: '梁雪', taxNo: '-', orderNo: 'SO20260720004', amount: 899.00, invoiceType: '电子普票', applyTime: '2026-07-20 14:30:35', invoiceTime: '2026-07-20 15:00:00', status: '已开票', store: '洋湖水街-罗森', memberPhone: '13900139015', businessType: '停车订单', invoiceSource: '用户申请开票' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.title) {
    data = data.filter(item => item.title.includes(filterForm.title))
  }
  if (filterForm.taxNo) {
    data = data.filter(item => item.taxNo.includes(filterForm.taxNo))
  }
  if (filterForm.orderNo) {
    data = data.filter(item => item.orderNo.includes(filterForm.orderNo))
  }
  if (filterForm.invoiceType) {
    data = data.filter(item => item.invoiceType === filterForm.invoiceType)
  }
  if (filterForm.store) {
    data = data.filter(item => item.store === filterForm.store)
  }
  if (filterForm.memberPhone) {
    data = data.filter(item => (item.memberPhone || '').includes(filterForm.memberPhone))
  }
  if (filterForm.businessType) {
    data = data.filter(item => (item.businessType || '') === filterForm.businessType)
  }
  if (filterForm.invoiceSource) {
    data = data.filter(item => (item.invoiceSource || '') === filterForm.invoiceSource)
  }
  if (filterForm.applyTime && filterForm.applyTime.length === 2) {
    const [start, end] = filterForm.applyTime
    data = data.filter(item => {
      const t = item.applyTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

function handleTabChange(name: string) {
  activeTab.value = name
}

function handleQuickDate(type: string) {
  activeQuickDate.value = type
  if (type === '') {
    filterForm.applyTime = []
    return
  }
  const [start, end] = getDateRange(type)
  filterForm.applyTime = [start, end]
}

function statusType(status: string) {
  if (status === '已开票' || status === '开票冲红') return 'success'
  if (status === '待开票' || status === '待审核' || status === '开票中' || status === '冲红中') return 'warning'
  if (status === '审核不通过' || status === '开票失败' || status === '已开票（冲红失败）') return 'danger'
  if (status === '开票取消') return 'info'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<InvoiceItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handleInvoiceRow(row: any) {
  row.status = '已开票'
  ElMessage.success(`发票【${row.invoiceNo}】开票成功`)
}
function handleInvoice() {
  ElMessage.warning('请选择要开票的发票申请')
}
function handleExport() {
  ElMessage.success('正在导出发票管理数据')
}
function handleManualInvoice() {
  ElMessage.warning('请选择开票订单，可选择企业开票或个人开票')
}
function handleApprove(row: any) {
  row.status = '开票中'
  ElMessage.success(`发票【${row.serialNo}】审核通过`)
}
function handleReject(row: any) {
  row.status = '审核不通过'
  ElMessage.warning(`发票【${row.serialNo}】已驳回`)
}
function handleReapply(row: any) {
  row.status = '待审核'
  ElMessage.success(`发票【${row.serialNo}】已重新申请`)
}
function handleDownload(row: any) {
  ElMessage.success(`正在下载发票【${row.serialNo}】`)
}
function handleRedInvoice(row: any) {
  row.status = '冲红中'
  ElMessage.warning(`发票【${row.serialNo}】正在冲红`)
}
function handleReInvoice(row: any) {
  row.status = '开票中'
  ElMessage.success(`发票【${row.serialNo}】正在重新开票`)
}
</script>

<style scoped lang="scss">
.quick-date-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid #dcdfe6;
  .quick-date-label {
    color: #606266;
    font-size: 14px;
  }
}
</style>