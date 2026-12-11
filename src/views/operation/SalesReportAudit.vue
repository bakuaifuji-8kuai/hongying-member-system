<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="申请日期">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item label="店铺">
          <el-input v-model="filterForm.shopKeyword" placeholder="店铺编码/名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="申请编号">
          <el-input v-model="filterForm.applyCode" placeholder="请输入申请编号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="供应商">
          <el-select v-model="filterForm.supplier" placeholder="请选择供应商" clearable style="width: 160px">
            <el-option v-for="s in supplierOptions" :key="s" :label="s" :value="s" />
          </el-select>
        </el-form-item>
        <el-form-item label="店铺分组">
          <el-select v-model="filterForm.group" placeholder="请选择店铺分组" clearable style="width: 140px">
            <el-option v-for="g in groupOptions" :key="g" :label="g" :value="g" />
          </el-select>
        </el-form-item>
        <el-form-item label="门店">
          <el-select v-model="filterForm.store" placeholder="请选择门店" clearable style="width: 160px">
            <el-option v-for="s in storeOptions" :key="s" :label="s" :value="s" />
          </el-select>
        </el-form-item>
        <el-form-item label="经营分类">
          <el-select v-model="filterForm.businessType" placeholder="请选择" clearable style="width: 140px">
            <el-option label="百货" value="百货" />
            <el-option label="超市" value="超市" />
            <el-option label="购物中心" value="购物中心" />
            <el-option label="便利店" value="便利店" />
          </el-select>
        </el-form-item>
        <el-form-item label="品牌">
          <el-select v-model="filterForm.brand" placeholder="请选择品牌" clearable style="width: 140px">
            <el-option v-for="b in brandOptions" :key="b" :label="b" :value="b" />
          </el-select>
        </el-form-item>
        <el-form-item label="申请类型">
          <el-select v-model="filterForm.applyType" placeholder="请选择" clearable style="width: 140px">
            <el-option label="销售上报" value="销售上报" />
            <el-option label="销售补报" value="销售补报" />
            <el-option label="销售修改" value="销售修改" />
          </el-select>
        </el-form-item>
        <el-form-item label="渠道">
          <el-select v-model="filterForm.channel" placeholder="请选择" clearable style="width: 120px">
            <el-option label="线下" value="线下" />
            <el-option label="线上" value="线上" />
            <el-option label="全渠道" value="全渠道" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      <div class="date-shortcuts">
        <span class="shortcut-label">快捷日期：</span>
        <el-button
          v-for="s in dateShortcuts"
          :key="s.label"
          size="small"
          :type="activeShortcut === s.label ? 'primary' : ''"
          @click="handleDateShortcut(s)"
        >{{ s.label }}</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-tabs v-model="activeTab" class="audit-tabs" @tab-change="handleTabChange">
        <el-tab-pane
          v-for="tab in tabs"
          :key="tab.name"
          :label="tab.label"
          :name="tab.name"
        >
          <span v-if="tab.count" class="tab-count">({{ tab.count }})</span>
        </el-tab-pane>
      </el-tabs>

      <div class="action-bar">
        <div class="action-left">
          <el-button v-if="activeTab === 'pending'" type="primary" @click="handleBatchAudit">批量审核通过</el-button>
        </div>
        <div class="action-right">
          <el-button type="success" @click="handleExport">导出</el-button>
          <el-button type="info" @click="handleExportHistory">导出历史</el-button>
        </div>
      </div>

      <el-table :data="filteredData" border stripe v-loading="loading" style="width: 100%">
        <el-table-column prop="applyCode" label="申请编码" width="160" fixed="left" />
        <el-table-column prop="shopCode" label="店铺编码" width="120" />
        <el-table-column prop="shopName" label="店铺名称" min-width="160" />
        <el-table-column prop="storeName" label="所属门店" min-width="160" />
        <el-table-column prop="brand" label="品牌" width="120" />
        <el-table-column prop="applyType" label="申请类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="applyTypeTag(row.applyType)" size="small">{{ row.applyType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="salesAmount" label="销售额（元）" width="130" align="right">
          <template #default="{ row }">¥{{ row.salesAmount.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column prop="orderCount" label="客单量" width="100" align="center" />
        <el-table-column prop="originalSalesAmount" label="原销售额（元）" width="140" align="right">
          <template #default="{ row }">¥{{ row.originalSalesAmount.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column prop="originalOrderCount" label="原客单量" width="120" align="center" />
        <el-table-column prop="saleDate" label="销售日期" width="120" />
        <el-table-column prop="channel" label="渠道" width="100" />
        <el-table-column prop="auditStatus" label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="auditStatusType(row.auditStatus)">{{ row.auditStatus }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="applyTime" label="申请时间" width="170" />
        <el-table-column prop="applicant" label="申请人" width="100" />
        <el-table-column label="操作" width="160" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="info" link size="small" @click="handleViewLog(row as any)">操作日志</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="filteredData.length"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </div>

    <el-dialog v-model="detailVisible" title="审核详情" width="720px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="申请编码">{{ currentRow?.applyCode }}</el-descriptions-item>
        <el-descriptions-item label="申请类型">{{ currentRow?.applyType }}</el-descriptions-item>
        <el-descriptions-item label="店铺编码">{{ currentRow?.shopCode }}</el-descriptions-item>
        <el-descriptions-item label="店铺名称">{{ currentRow?.shopName }}</el-descriptions-item>
        <el-descriptions-item label="所属门店">{{ currentRow?.storeName }}</el-descriptions-item>
        <el-descriptions-item label="品牌">{{ currentRow?.brand }}</el-descriptions-item>
        <el-descriptions-item label="销售额（元）">¥{{ currentRow?.salesAmount.toLocaleString() }}</el-descriptions-item>
        <el-descriptions-item label="申请日期">{{ currentRow?.applyDate }}</el-descriptions-item>
        <el-descriptions-item label="供应商">{{ currentRow?.supplier }}</el-descriptions-item>
        <el-descriptions-item label="渠道">{{ currentRow?.channel }}</el-descriptions-item>
        <el-descriptions-item label="提交人">{{ currentRow?.applicant }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag :type="auditStatusType(currentRow?.auditStatus)">{{ currentRow?.auditStatus }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="审核人">{{ currentRow?.auditor || '-' }}</el-descriptions-item>
        <el-descriptions-item label="审核时间">{{ currentRow?.auditTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="审核意见" :span="2">{{ currentRow?.auditRemark || '-' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="logDialogVisible" title="操作日志" width="600px">
      <el-timeline>
        <el-timeline-item
          v-for="(log, idx) in currentLogs"
          :key="idx"
          :timestamp="log.time"
          :color="log.color"
        >
          {{ log.action }}
          <span v-if="log.operator" class="log-operator">- {{ log.operator }}</span>
        </el-timeline-item>
      </el-timeline>
      <template #footer>
        <el-button @click="logDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface FilterForm {
  dateRange: string[]
  shopKeyword: string
  applyCode: string
  supplier: string
  group: string
  store: string
  businessType: string
  brand: string
  applyType: string
  channel: string
}

interface AuditItem {
  id: string
  applyCode: string
  shopCode: string
  shopName: string
  storeName: string
  groupName: string
  brand: string
  businessType: string
  applyType: string
  salesAmount: number
  orderCount: number
  originalSalesAmount: number
  originalOrderCount: number
  applyDate: string
  saleDate: string
  applyTime: string
  supplier: string
  channel: string
  applicant: string
  auditStatus: string
  auditor: string
  auditTime: string
  auditRemark: string
}

interface LogItem {
  time: string
  action: string
  operator: string
  color: string
}

const supplierOptions = ['供应商A', '供应商B', '供应商C']
const groupOptions = ['华南营运组', '华东营运组', '华北营运组', '西南营运组']
const storeOptions = ['洋湖水街-瑞幸咖啡', '洋湖水街-麦当劳', '洋湖水街-罗森', '天心阁古玩城-永和大王', '洋湖水街(海底捞火锅)']
const brandOptions = ['品牌A', '品牌B', '品牌C', '品牌D']

const filterForm = reactive<FilterForm>({
  dateRange: [],
  shopKeyword: '',
  applyCode: '',
  supplier: '',
  group: '',
  store: '',
  businessType: '',
  brand: '',
  applyType: '',
  channel: '',
})

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(20)
const activeTab = ref('all')

const tabs = computed(() => [
  { name: 'all', label: '全部', count: auditData.value.length },
  { name: 'pending', label: '待审核', count: auditData.value.filter(d => d.auditStatus === '待审核').length },
  { name: 'passed', label: '审核通过', count: auditData.value.filter(d => d.auditStatus === '审核通过').length },
  { name: 'rejected', label: '已驳回', count: auditData.value.filter(d => d.auditStatus === '已驳回').length },
  { name: 'cancelled', label: '已取消', count: auditData.value.filter(d => d.auditStatus === '已取消').length },
  { name: 'expired', label: '已失效', count: auditData.value.filter(d => d.auditStatus === '已失效').length },
])

const auditData = ref<AuditItem[]>([
  { id: '1', applyCode: 'SP20260729001', shopCode: 'SHOP001', shopName: '洋湖水街-常兴旗舰店', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '百货', applyType: '销售上报', salesAmount: 156800, orderCount: 326, originalSalesAmount: 156800, originalOrderCount: 326, applyDate: '2026-07-29', saleDate: '2026-07-28', applyTime: '2026-07-29 09:15:22', supplier: '供应商A', channel: '线下', applicant: '张伟', auditStatus: '待审核', auditor: '', auditTime: '', auditRemark: '' },
  { id: '2', applyCode: 'SP20260729002', shopCode: 'SHOP002', shopName: '洋湖水街-麦当劳', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', applyType: '销售上报', salesAmount: 234500, orderCount: 512, originalSalesAmount: 234500, originalOrderCount: 512, applyDate: '2026-07-29', saleDate: '2026-07-28', applyTime: '2026-07-29 09:22:10', supplier: '供应商B', channel: '全渠道', applicant: '李娜', auditStatus: '待审核', auditor: '', auditTime: '', auditRemark: '' },
  { id: '3', applyCode: 'SP20260729003', shopCode: 'SHOP003', shopName: '洋湖水街-百货', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌A', businessType: '百货', applyType: '销售上报', salesAmount: 312000, orderCount: 645, originalSalesAmount: 312000, originalOrderCount: 645, applyDate: '2026-07-29', saleDate: '2026-07-28', applyTime: '2026-07-29 09:35:48', supplier: '供应商A', channel: '线下', applicant: '王芳', auditStatus: '待审核', auditor: '', auditTime: '', auditRemark: '' },
  { id: '4', applyCode: 'SP20260729004', shopCode: 'SHOP004', shopName: '天心阁古玩城-龙城超市', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌C', businessType: '超市', applyType: '销售补报', salesAmount: 89600, orderCount: 198, originalSalesAmount: 85600, originalOrderCount: 188, applyDate: '2026-07-29', saleDate: '2026-07-27', applyTime: '2026-07-29 10:08:33', supplier: '供应商C', channel: '线下', applicant: '刘强', auditStatus: '待审核', auditor: '', auditTime: '', auditRemark: '' },
  { id: '5', applyCode: 'SP20260728001', shopCode: 'SHOP001', shopName: '洋湖水街-常兴旗舰店', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '百货', applyType: '销售上报', salesAmount: 142300, orderCount: 298, originalSalesAmount: 142300, originalOrderCount: 298, applyDate: '2026-07-28', saleDate: '2026-07-27', applyTime: '2026-07-28 09:12:05', supplier: '供应商A', channel: '线下', applicant: '张伟', auditStatus: '审核通过', auditor: '审核员', auditTime: '2026-07-28 23:30:00', auditRemark: '审核通过' },
  { id: '6', applyCode: 'SP20260728002', shopCode: 'SHOP002', shopName: '洋湖水街-麦当劳', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', applyType: '销售上报', salesAmount: 218900, orderCount: 478, originalSalesAmount: 218900, originalOrderCount: 478, applyDate: '2026-07-28', saleDate: '2026-07-27', applyTime: '2026-07-28 09:25:41', supplier: '供应商B', channel: '全渠道', applicant: '李娜', auditStatus: '审核通过', auditor: '审核员', auditTime: '2026-07-28 23:35:00', auditRemark: '数据正常' },
  { id: '7', applyCode: 'SP20260728003', shopCode: 'SHOP003', shopName: '洋湖水街-百货', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌A', businessType: '百货', applyType: '销售修改', salesAmount: 287600, orderCount: 532, originalSalesAmount: 265400, originalOrderCount: 510, applyDate: '2026-07-28', saleDate: '2026-07-27', applyTime: '2026-07-28 14:18:27', supplier: '供应商A', channel: '线下', applicant: '王芳', auditStatus: '已驳回', auditor: '审核员', auditTime: '2026-07-28 23:40:00', auditRemark: '金额异常，请核实后重新提交' },
  { id: '8', applyCode: 'SP20260727001', shopCode: 'SHOP004', shopName: '天心阁古玩城-龙城超市', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌C', businessType: '超市', applyType: '销售上报', salesAmount: 78500, orderCount: 165, originalSalesAmount: 78500, originalOrderCount: 165, applyDate: '2026-07-27', saleDate: '2026-07-26', applyTime: '2026-07-27 09:05:19', supplier: '供应商C', channel: '线下', applicant: '刘强', auditStatus: '已取消', auditor: '-', auditTime: '-', auditRemark: '申请人主动取消' },
  { id: '9', applyCode: 'SP20260726001', shopCode: 'SHOP005', shopName: '洋湖水街-海底捞火锅', storeName: '洋湖水街(海底捞火锅)', groupName: '华南营运组', brand: '品牌D', businessType: '百货', applyType: '销售上报', salesAmount: 165200, orderCount: 345, originalSalesAmount: 165200, originalOrderCount: 345, applyDate: '2026-07-26', saleDate: '2026-07-25', applyTime: '2026-07-26 09:30:52', supplier: '供应商A', channel: '线下', applicant: '陈静', auditStatus: '已失效', auditor: '-', auditTime: '-', auditRemark: '超过审核时效' },
  { id: '10', applyCode: 'SP20260726002', shopCode: 'SHOP006', shopName: '天心阁古玩城-龙华便利店', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌B', businessType: '便利店', applyType: '销售补报', salesAmount: 198700, orderCount: 412, originalSalesAmount: 192400, originalOrderCount: 398, applyDate: '2026-07-26', saleDate: '2026-07-25', applyTime: '2026-07-26 10:15:36', supplier: '供应商B', channel: '线上', applicant: '赵磊', auditStatus: '审核通过', auditor: '审核员', auditTime: '2026-07-26 22:00:00', auditRemark: '审核通过' },
])

const dateShortcuts = [
  { label: '今天', days: 0 },
  { label: '昨天', days: 1 },
  { label: '近7天', days: 7 },
  { label: '近30天', days: 30 },
]

const activeShortcut = ref('')

function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function handleDateShortcut(s: { label: string; days: number }) {
  activeShortcut.value = s.label
  const end = new Date()
  const start = new Date()
  if (s.days === 1) {
    start.setDate(start.getDate() - 1)
    end.setDate(end.getDate() - 1)
  } else if (s.days > 1) {
    start.setDate(start.getDate() - s.days + 1)
  }
  filterForm.dateRange = [formatDate(start), formatDate(end)]
}

function auditStatusType(status: string | undefined): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '审核通过') return 'success'
  if (status === '待审核') return 'warning'
  if (status === '已驳回') return 'danger'
  if (status === '已取消') return 'info'
  return 'info'
}

function applyTypeTag(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (type === '销售上报') return 'primary'
  if (type === '销售补报') return 'warning'
  return 'danger'
}

const filteredData = computed(() => {
  let result = auditData.value
  if (activeTab.value !== 'all') {
    const map: Record<string, string> = {
      pending: '待审核',
      passed: '审核通过',
      rejected: '已驳回',
      cancelled: '已取消',
      expired: '已失效',
    }
    result = result.filter(d => d.auditStatus === map[activeTab.value])
  }
  if (filterForm.shopKeyword) {
    const kw = filterForm.shopKeyword
    result = result.filter(d => d.shopCode.includes(kw) || d.shopName.includes(kw))
  }
  if (filterForm.applyCode) {
    result = result.filter(d => d.applyCode.includes(filterForm.applyCode))
  }
  if (filterForm.supplier) result = result.filter(d => d.supplier === filterForm.supplier)
  if (filterForm.group) result = result.filter(d => d.groupName === filterForm.group)
  if (filterForm.store) result = result.filter(d => d.storeName === filterForm.store)
  if (filterForm.businessType) result = result.filter(d => d.businessType === filterForm.businessType)
  if (filterForm.brand) result = result.filter(d => d.brand === filterForm.brand)
  if (filterForm.applyType) result = result.filter(d => d.applyType === filterForm.applyType)
  if (filterForm.channel) result = result.filter(d => d.channel === filterForm.channel)
  if (filterForm.dateRange && filterForm.dateRange.length === 2) {
    result = result.filter(d => {
      return d.applyDate >= filterForm.dateRange[0] && d.applyDate <= filterForm.dateRange[1]
    })
  }
  return result
})

function handleSearch() {
  currentPage.value = 1
  ElMessage.success('筛选完成')
}

function handleReset() {
  filterForm.dateRange = []
  filterForm.shopKeyword = ''
  filterForm.applyCode = ''
  filterForm.supplier = ''
  filterForm.group = ''
  filterForm.store = ''
  filterForm.businessType = ''
  filterForm.brand = ''
  filterForm.applyType = ''
  filterForm.channel = ''
  activeShortcut.value = ''
  currentPage.value = 1
}

function handleTabChange() {
  currentPage.value = 1
}

function handleSizeChange(val: number) {
  pageSize.value = val
  currentPage.value = 1
}

function handlePageChange(val: number) {
  currentPage.value = val
}

const detailVisible = ref(false)
const currentRow = ref<AuditItem>()

function handleView(row: AuditItem) {
  currentRow.value = row
  detailVisible.value = true
}

const logDialogVisible = ref(false)
const currentLogs = ref<LogItem[]>([])

function handleViewLog(row: AuditItem) {
  currentLogs.value = [
    { time: row.applyTime, action: `提交${row.applyType}申请`, operator: row.applicant, color: 'primary' },
    ...(row.auditStatus !== '待审核' && row.auditStatus !== '已取消' && row.auditStatus !== '已失效' ? [
      { time: row.auditTime || '', action: `审核${row.auditStatus === '审核通过' ? '通过' : '驳回'}`, operator: row.auditor, color: row.auditStatus === '审核通过' ? 'success' : 'danger' },
    ] : []),
    ...(row.auditStatus === '已取消' ? [
      { time: row.applyDate + ' 14:20:00', action: '取消申请', operator: row.applicant, color: 'info' },
    ] : []),
    ...(row.auditStatus === '已失效' ? [
      { time: row.applyDate + ' 23:59:59', action: '超过审核时效，申请自动失效', operator: '系统', color: 'warning' },
    ] : []),
  ]
  logDialogVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出，请稍候...')
}

function handleBatchAudit() {
  ElMessageBox.confirm('确认批量审核通过所有待审核数据吗？', '批量审核', { type: 'warning' })
    .then(() => {
      ElMessage.success('批量审核通过成功')
    })
    .catch(() => {})
}

function handleExportHistory() {
  ElMessage.info('查看导出历史')
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
}

.date-shortcuts {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px dashed #ebeef5;
}

.shortcut-label {
  color: #606266;
  font-size: 13px;
}

.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.audit-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: 12px;
  }
}

.tab-count {
  margin-left: 4px;
  color: #909399;
  font-size: 12px;
}

.action-bar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.log-operator {
  color: #909399;
  font-size: 13px;
}
</style>