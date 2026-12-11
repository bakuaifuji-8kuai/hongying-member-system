<template>
  <BaseListPage
    ref="baseListRef"
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-action
    :action-width="100"
  >
    <template #extra-filter>
      <div class="extra-filter-bar">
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
        <div class="action-links">
          <el-button type="success" @click="handleExport">导出</el-button>
          <el-button type="info" @click="handleExportHistory">导出历史</el-button>
        </div>
      </div>
    </template>

    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="info" link size="small" @click="handleViewHistory(row)">历史记录</el-button>
    </template>

    <template #status="{ row }">
      <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="销售上报详情" width="720px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="店铺编码">{{ currentRow?.shopCode }}</el-descriptions-item>
      <el-descriptions-item label="店铺名称">{{ currentRow?.shopName }}</el-descriptions-item>
      <el-descriptions-item label="所属门店">{{ currentRow?.storeName }}</el-descriptions-item>
      <el-descriptions-item label="店铺分组">{{ currentRow?.groupName }}</el-descriptions-item>
      <el-descriptions-item label="经营分类">{{ currentRow?.businessType }}</el-descriptions-item>
      <el-descriptions-item label="供应商">{{ currentRow?.supplier }}</el-descriptions-item>
      <el-descriptions-item label="销售日期">{{ currentRow?.saleDate }}</el-descriptions-item>
      <el-descriptions-item label="上报时间">{{ currentRow?.reportTime }}</el-descriptions-item>
      <el-descriptions-item label="销售金额">¥{{ currentRow?.salesAmount.toLocaleString() }}</el-descriptions-item>
      <el-descriptions-item label="订单数量">{{ currentRow?.orderCount }}</el-descriptions-item>
      <el-descriptions-item label="渠道">{{ currentRow?.channel }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="statusType(currentRow?.status)">{{ currentRow?.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="操作人" :span="2">{{ currentRow?.operator }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'

interface ReportItem {
  shopCode: string
  shopName: string
  storeName: string
  groupName: string
  brand: string
  businessType: string
  supplier: string
  saleDate: string
  reportTime: string
  salesAmount: number
  orderCount: number
  channel: string
  status: string
  operator: string
}

const filters: FilterOption[] = [
  { prop: 'dateRange', label: '销售日期', type: 'daterange' },
  { prop: 'shopCode', label: '店铺', type: 'input' },
  { prop: 'supplier', label: '供应商', type: 'select', options: [
    { label: '全部', value: '' },
    { label: '供应商A', value: '供应商A' },
    { label: '供应商B', value: '供应商B' },
    { label: '供应商C', value: '供应商C' },
  ]},
  { prop: 'groupName', label: '店铺分组', type: 'select', options: [
    { label: '全部', value: '' },
    { label: '华南营运组', value: '华南营运组' },
    { label: '华东营运组', value: '华东营运组' },
    { label: '华北营运组', value: '华北营运组' },
    { label: '西南营运组', value: '西南营运组' },
  ]},
  { prop: 'store', label: '门店', type: 'select', options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
    { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
    { label: '洋湖水街(海底捞火锅)', value: '洋湖水街(海底捞火锅)' },
  ]},
  { prop: 'businessType', label: '经营分类', type: 'select', options: [
    { label: '百货', value: '百货' },
    { label: '超市', value: '超市' },
    { label: '购物中心', value: '购物中心' },
    { label: '便利店', value: '便利店' },
  ]},
  { prop: 'brand', label: '品牌', type: 'select', options: [
    { label: '全部', value: '' },
    { label: '品牌A', value: '品牌A' },
    { label: '品牌B', value: '品牌B' },
    { label: '品牌C', value: '品牌C' },
    { label: '品牌D', value: '品牌D' },
  ]},
  { prop: 'status', label: '状态', type: 'select', options: [
    { label: '已上报', value: '已上报' },
    { label: '待上报', value: '待上报' },
    { label: '逾期', value: '逾期' },
    { label: '已补报', value: '已补报' },
  ]},
  { prop: 'channel', label: '渠道', type: 'select', options: [
    { label: '线下', value: '线下' },
    { label: '线上', value: '线上' },
    { label: '全渠道', value: '全渠道' },
  ]},
]

const columns: TableColumn[] = [
  { prop: 'shopCode', label: '店铺编码', width: 120 },
  { prop: 'shopName', label: '店铺名称', minWidth: 160 },
  { prop: 'storeName', label: '所属门店', minWidth: 160 },
  { prop: 'groupName', label: '店铺分组', width: 120 },
  { prop: 'brand', label: '品牌', width: 120 },
  { prop: 'salesAmount', label: '销售额（元）', width: 130, align: 'right', formatter: (row, col, val) => '¥' + Number(val).toLocaleString() },
  { prop: 'orderCount', label: '客单量', width: 100, align: 'center' },
  { prop: 'saleDate', label: '销售日期', width: 120 },
  { prop: 'channel', label: '渠道', width: 100 },
  { prop: 'status', label: '状态', width: 100, slot: 'status' },
  { prop: 'reportTime', label: '最新上报时间', width: 170 },
  { prop: 'operator', label: '上报人', width: 100 },
]

const baseListRef = ref<InstanceType<typeof BaseListPage>>()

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
  if (s.days === 0) {
    // 今天
  } else if (s.days === 1) {
    start.setDate(start.getDate() - 1)
    end.setDate(end.getDate() - 1)
  } else {
    start.setDate(start.getDate() - s.days + 1)
  }
  if (baseListRef.value) {
    baseListRef.value.filterForm.dateRange = [formatDate(start), formatDate(end)]
  }
}

const tableData = ref<ReportItem[]>([
  { shopCode: 'SHOP001', shopName: '洋湖水街-常兴旗舰店', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '百货', supplier: '供应商A', saleDate: '2026-07-29', reportTime: '2026-07-29 23:05:12', salesAmount: 156800, orderCount: 423, channel: '线下', status: '已上报', operator: '张伟' },
  { shopCode: 'SHOP002', shopName: '洋湖水街-麦当劳', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', supplier: '供应商B', saleDate: '2026-07-29', reportTime: '2026-07-29 23:02:33', salesAmount: 234500, orderCount: 567, channel: '全渠道', status: '已上报', operator: '李娜' },
  { shopCode: 'SHOP003', shopName: '洋湖水街-百货', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌C', businessType: '百货', supplier: '供应商A', saleDate: '2026-07-29', reportTime: '2026-07-29 23:08:45', salesAmount: 312000, orderCount: 789, channel: '线下', status: '已上报', operator: '王芳' },
  { shopCode: 'SHOP004', shopName: '天心阁古玩城-龙城超市', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌D', businessType: '超市', supplier: '供应商C', saleDate: '2026-07-29', reportTime: '2026-07-29 22:58:21', salesAmount: 89600, orderCount: 234, channel: '线下', status: '已上报', operator: '刘强' },
  { shopCode: 'SHOP005', shopName: '洋湖水街-海底捞火锅', storeName: '洋湖水街(海底捞火锅)', groupName: '华南营运组', brand: '品牌A', businessType: '百货', supplier: '供应商A', saleDate: '2026-07-29', reportTime: '', salesAmount: 0, orderCount: 0, channel: '线下', status: '待上报', operator: '-' },
  { shopCode: 'SHOP001', shopName: '洋湖水街-常兴旗舰店', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '百货', supplier: '供应商A', saleDate: '2026-07-28', reportTime: '2026-07-28 23:03:11', salesAmount: 142300, orderCount: 398, channel: '线下', status: '已上报', operator: '张伟' },
  { shopCode: 'SHOP002', shopName: '洋湖水街-麦当劳', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', supplier: '供应商B', saleDate: '2026-07-28', reportTime: '2026-07-28 23:06:22', salesAmount: 218900, orderCount: 521, channel: '全渠道', status: '已上报', operator: '李娜' },
  { shopCode: 'SHOP003', shopName: '洋湖水街-百货', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌C', businessType: '百货', supplier: '供应商A', saleDate: '2026-07-28', reportTime: '2026-07-28 23:04:55', salesAmount: 287600, orderCount: 712, channel: '线下', status: '已上报', operator: '王芳' },
  { shopCode: 'SHOP004', shopName: '天心阁古玩城-龙城超市', storeName: '天心阁古玩城-永和大王', groupName: '华南营运组', brand: '品牌D', businessType: '超市', supplier: '供应商C', saleDate: '2026-07-28', reportTime: '', salesAmount: 78500, orderCount: 201, channel: '线下', status: '已补报', operator: '刘强' },
  { shopCode: 'SHOP006', shopName: '天心阁古玩城-龙华便利店', storeName: '洋湖水街-瑞幸咖啡', groupName: '华南营运组', brand: '品牌A', businessType: '便利店', supplier: '供应商B', saleDate: '2026-07-27', reportTime: '', salesAmount: 0, orderCount: 0, channel: '线上', status: '逾期', operator: '-' },
  { shopCode: 'SHOP007', shopName: '洋湖水街购物中心', storeName: '洋湖水街-麦当劳', groupName: '华南营运组', brand: '品牌B', businessType: '购物中心', supplier: '供应商A', saleDate: '2026-07-26', reportTime: '2026-07-26 23:01:08', salesAmount: 165200, orderCount: 445, channel: '全渠道', status: '已上报', operator: '张伟' },
  { shopCode: 'SHOP008', shopName: '天心阁古玩城-百货', storeName: '洋湖水街-罗森', groupName: '华南营运组', brand: '品牌C', businessType: '百货', supplier: '供应商C', saleDate: '2026-07-25', reportTime: '2026-07-25 23:02:33', salesAmount: 198700, orderCount: 534, channel: '线下', status: '已上报', operator: '王芳' },
])

const detailVisible = ref(false)
const currentRow = ref<ReportItem>()

function statusType(status?: string) {
  if (status === '已上报') return 'success'
  if (status === '待上报') return 'warning'
  if (status === '逾期') return 'danger'
  return 'info'
}

function handleView(row: ReportItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出，请稍候...')
}

function handleExportHistory() {
  ElMessage.info('查看导出历史')
}

function handleViewHistory(row: any) {
  ElMessage.info(`查看【${row.shopName}】的历史上报记录`)
}
</script>

<style scoped lang="scss">
.extra-filter-bar {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  flex-wrap: wrap;
  gap: 12px;
}

.date-shortcuts {
  display: flex;
  align-items: center;
  gap: 8px;
}

.shortcut-label {
  color: #606266;
  font-size: 13px;
}

.action-links {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>