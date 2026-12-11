<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="220"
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
      <el-button @click="handleExportCoupon">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出券码级</span>
      </el-button>
      <el-button @click="handleExportOrder">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出订单级</span>
      </el-button>
    </template>
    <template #type="{ row }">
      <el-tag size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待审核'" type="success" link size="small" @click="handleAudit(row)">审核通过</el-button>
      <el-button v-if="row.status === '待审核'" type="danger" link size="small" @click="handleReject(row)">拒绝审核</el-button>
      <el-button v-if="row.status === '待收货'" type="success" link size="small" @click="handleConfirmReceive(row)">确认收货</el-button>
      <el-button v-if="row.status === '待收货'" type="danger" link size="small" @click="handleRejectReceive(row)">拒绝收货</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="售后单详情" width="720px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="售后单号">{{ currentItem?.afterNo }}</el-descriptions-item>
      <el-descriptions-item label="原订单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem?.member }}</el-descriptions-item>
      <el-descriptions-item label="售后类型">{{ currentItem?.type }}</el-descriptions-item>
      <el-descriptions-item label="退款金额">¥{{ Number(currentItem?.refundAmount || 0).toFixed(2) }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem?.status }}</el-descriptions-item>
      <el-descriptions-item label="申请时间" :span="2">{{ currentItem?.applyTime }}</el-descriptions-item>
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

interface MarketAfterSalesItem {
  afterNo: string
  orderNo: string
  member: string
  type: string
  refundAmount: number
  status: string
  applyTime: string
  finishTime: string
  couponPackageName: string
  couponPackageCode: string
  couponCode: string
  store: string
  receiverPhone: string
  returnMethod: string
  afterSalesChannel: string
  afterSalesReason: string
  afterSalesType: string
  isDistribution: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待审核', label: '待审核' },
  { name: '待寄回', label: '待寄回' },
  { name: '待收货', label: '待收货' },
  { name: '退款中', label: '退款中' },
  { name: '退款完成', label: '退款完成' },
  { name: '已取消', label: '已取消' },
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
  finishTime: [],
  saleOrderNo: '',
  afterNo: '',
  memberPhone: '',
  couponPackageName: '',
  couponPackageCode: '',
  couponCode: '',
  store: '',
  receiverPhone: '',
  returnMethod: '',
  afterSalesChannel: '',
  afterSalesReason: '',
  afterSalesType: '',
  isDistribution: '',
})

const filters = [
  { prop: 'applyTime', label: '申请时间', type: 'daterange' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [
    { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
    { label: '天心阁古玩城(CoCo都可茶饮)', value: '天心阁古玩城(CoCo都可茶饮)' },
    { label: '天心阁古玩城(福田店)', value: '天心阁古玩城(福田店)' },
  ] },
  { prop: 'saleOrderNo', label: '销售单号', type: 'input' as const },
  { prop: 'afterNo', label: '售后单号', type: 'input' as const },
  { prop: 'receiverPhone', label: '收货手机号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'returnMethod', label: '退货方式', type: 'select' as const, options: [
    { label: '快递寄回', value: '快递寄回' },
    { label: '到店退货', value: '到店退货' },
  ] },
  { prop: 'afterSalesChannel', label: '售后渠道', type: 'select' as const, options: [
    { label: '小程序', value: '小程序' },
    { label: '导购端', value: '导购端' },
    { label: '后台', value: '后台' },
  ] },
  { prop: 'afterSalesReason', label: '售后原因', type: 'input' as const },
  { prop: 'afterSalesType', label: '售后单类型', type: 'select' as const, options: [
    { label: '退货退款', value: '退货退款' },
    { label: '仅退款', value: '仅退款' },
    { label: '换货', value: '换货' },
  ] },
  { prop: 'isDistribution', label: '分销订单', type: 'select' as const, options: [
    { label: '是', value: '是' },
    { label: '否', value: '否' },
  ] },
  { prop: 'couponPackageName', label: '券包名称', type: 'input' as const },
  { prop: 'couponPackageCode', label: '券包编码', type: 'input' as const },
  { prop: 'couponCode', label: '券码', type: 'input' as const },
]

const columns = [
  { prop: 'afterNo', label: '售后单号', width: 170 },
  { prop: 'orderNo', label: '原订单号', width: 170 },
  { prop: 'member', label: '会员', minWidth: 120 },
  { prop: 'type', label: '售后类型', width: 110, align: 'center' as const, slot: 'type' },
  { prop: 'refundAmount', label: '退款金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'applyTime', label: '申请时间', width: 170 },
]

const allTableData = ref<MarketAfterSalesItem[]>([
  { afterNo: 'MKA20260724001', orderNo: 'MK20260723001', member: '赵敏', type: '退货退款', refundAmount: 98.00, status: '待审核', applyTime: '2026-07-24 09:10:25', finishTime: '', couponPackageName: '生鲜券包', couponPackageCode: 'CPKG-M-001', couponCode: 'CPM001', store: '天心阁古玩城-永和大王', receiverPhone: '13900139005', returnMethod: '快递寄回', afterSalesChannel: '小程序', afterSalesReason: '商品质量问题', afterSalesType: '退货退款', isDistribution: '否' },
  { afterNo: 'MKA20260724002', orderNo: 'MK20260722001', member: '吴美玲', type: '仅退款', refundAmount: 56.50, status: '待寄回', applyTime: '2026-07-24 08:45:12', finishTime: '', couponPackageName: '', couponPackageCode: '', couponCode: '', store: '天心阁古玩城(CoCo都可茶饮)', receiverPhone: '13900139007', returnMethod: '快递寄回', afterSalesChannel: '小程序', afterSalesReason: '七天无理由', afterSalesType: '仅退款', isDistribution: '否' },
  { afterNo: 'MKA20260724003', orderNo: 'MK20260724003', member: '王晓明', type: '退货退款', refundAmount: 45.00, status: '待收货', applyTime: '2026-07-24 10:20:00', finishTime: '', couponPackageName: '', couponPackageCode: '', couponCode: '', store: '天心阁古玩城(福田店)', receiverPhone: '13900139004', returnMethod: '快递寄回', afterSalesChannel: '导购端', afterSalesReason: '商品破损', afterSalesType: '退货退款', isDistribution: '是' },
  { afterNo: 'MKA20260723001', orderNo: 'MK20260720001', member: '冯刚', type: '商品破损', refundAmount: 32.00, status: '退款中', applyTime: '2026-07-23 16:20:33', finishTime: '', couponPackageName: '日用券包', couponPackageCode: 'CPKG-M-002', couponCode: 'CPM002', store: '天心阁古玩城-永和大王', receiverPhone: '13900139010', returnMethod: '到店退货', afterSalesChannel: '后台', afterSalesReason: '商品过期', afterSalesType: '退货退款', isDistribution: '否' },
  { afterNo: 'MKA20260723002', orderNo: 'MK20260719001', member: '朱伟', type: '退货退款', refundAmount: 88.00, status: '退款完成', applyTime: '2026-07-23 14:15:08', finishTime: '2026-07-24 15:30:00', couponPackageName: '', couponPackageCode: '', couponCode: '', store: '天心阁古玩城(CoCo都可茶饮)', receiverPhone: '13900139012', returnMethod: '快递寄回', afterSalesChannel: '小程序', afterSalesReason: '不想要了', afterSalesType: '退货退款', isDistribution: '否' },
  { afterNo: 'MKA20260722001', orderNo: 'MK20260720002', member: '杨静', type: '缺货退款', refundAmount: 23.50, status: '退款中', applyTime: '2026-07-22 11:30:55', finishTime: '', couponPackageName: '生鲜券包', couponPackageCode: 'CPKG-M-001', couponCode: 'CPM003', store: '天心阁古玩城(福田店)', receiverPhone: '13900139011', returnMethod: '快递寄回', afterSalesChannel: '小程序', afterSalesReason: '缺货', afterSalesType: '仅退款', isDistribution: '否' },
  { afterNo: 'MKA20260722002', orderNo: 'MK20260724003', member: '黄丽萍', type: '仅退款', refundAmount: 15.00, status: '已取消', applyTime: '2026-07-22 10:05:42', finishTime: '', couponPackageName: '', couponPackageCode: '', couponCode: '', store: '天心阁古玩城-永和大王', receiverPhone: '13900139003', returnMethod: '到店退货', afterSalesChannel: '导购端', afterSalesReason: '拍错/多拍', afterSalesType: '仅退款', isDistribution: '否' },
  { afterNo: 'MKA20260721001', orderNo: 'MK20260721001', member: '孙丽', type: '退货退款', refundAmount: 67.80, status: '退款完成', applyTime: '2026-07-21 15:25:18', finishTime: '2026-07-23 09:00:00', couponPackageName: '食品券包', couponPackageCode: 'CPKG-M-003', couponCode: 'CPM004', store: '天心阁古玩城(CoCo都可茶饮)', receiverPhone: '13900139009', returnMethod: '快递寄回', afterSalesChannel: '小程序', afterSalesReason: '商品质量问题', afterSalesType: '退货退款', isDistribution: '是' },
  { afterNo: 'MKA20260720001', orderNo: 'MK20260724002', member: '陈志强', type: '商品过期', refundAmount: 45.00, status: '退款中', applyTime: '2026-07-20 17:40:30', finishTime: '', couponPackageName: '', couponPackageCode: '', couponCode: '', store: '天心阁古玩城(福田店)', receiverPhone: '13900139002', returnMethod: '快递寄回', afterSalesChannel: '后台', afterSalesReason: '商品过期', afterSalesType: '退货退款', isDistribution: '否' },
  { afterNo: 'MKA20260720002', orderNo: 'MK20260724001', member: '林小红', type: '仅退款', refundAmount: 18.00, status: '退款完成', applyTime: '2026-07-20 13:20:22', finishTime: '2026-07-22 14:00:00', couponPackageName: '生鲜券包', couponPackageCode: 'CPKG-M-001', couponCode: 'CPM005', store: '天心阁古玩城-永和大王', receiverPhone: '13900139001', returnMethod: '到店退货', afterSalesChannel: '小程序', afterSalesReason: '商品与描述不符', afterSalesType: '仅退款', isDistribution: '否' },
  { afterNo: 'MKA20260719001', orderNo: 'MK20260722002', member: '郑文斌', type: '退货退款', refundAmount: 56.40, status: '退款完成', applyTime: '2026-07-19 09:55:48', finishTime: '2026-07-21 16:30:00', couponPackageName: '', couponPackageCode: '', couponCode: '', store: '天心阁古玩城(CoCo都可茶饮)', receiverPhone: '13900139008', returnMethod: '快递寄回', afterSalesChannel: '小程序', afterSalesReason: '七天无理由', afterSalesType: '退货退款', isDistribution: '否' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.afterNo) data = data.filter(i => i.afterNo.includes(filterForm.afterNo))
  if (filterForm.saleOrderNo) data = data.filter(i => i.orderNo.includes(filterForm.saleOrderNo))
  if (filterForm.memberPhone) data = data.filter(i => i.member.includes(filterForm.memberPhone))
  if (filterForm.couponPackageName) data = data.filter(i => i.couponPackageName.includes(filterForm.couponPackageName))
  if (filterForm.couponPackageCode) data = data.filter(i => i.couponPackageCode.includes(filterForm.couponPackageCode))
  if (filterForm.couponCode) data = data.filter(i => i.couponCode.includes(filterForm.couponCode))
  if (filterForm.store) data = data.filter(i => i.store === filterForm.store)
  if (filterForm.receiverPhone) data = data.filter(i => i.receiverPhone.includes(filterForm.receiverPhone))
  if (filterForm.returnMethod) data = data.filter(i => i.returnMethod === filterForm.returnMethod)
  if (filterForm.afterSalesChannel) data = data.filter(i => i.afterSalesChannel === filterForm.afterSalesChannel)
  if (filterForm.afterSalesReason) data = data.filter(i => i.afterSalesReason.includes(filterForm.afterSalesReason))
  if (filterForm.afterSalesType) data = data.filter(i => i.afterSalesType === filterForm.afterSalesType)
  if (filterForm.isDistribution) data = data.filter(i => i.isDistribution === filterForm.isDistribution)
  if (filterForm.applyTime && filterForm.applyTime.length === 2) {
    const [start, end] = filterForm.applyTime
    data = data.filter(i => { const t = i.applyTime.substring(0, 10); return t >= start && t <= end })
  }
  return data
})

function handleTabChange(name: string) { activeTab.value = name }

function handleQuickDate(type: string) {
  activeQuickDate.value = type
  if (type === '') { filterForm.applyTime = []; return }
  const [start, end] = getDateRange(type)
  filterForm.applyTime = [start, end]
}

function statusType(status: string) {
  if (status === '退款完成') return 'success'
  if (status === '退款中') return 'primary'
  if (status === '待审核') return 'warning'
  if (status === '待寄回') return 'warning'
  if (status === '待收货') return 'primary'
  if (status === '已取消') return 'info'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<MarketAfterSalesItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handleAudit(row: any) {
  row.status = '待寄回'
  ElMessage.success(`售后单【${row.afterNo}】审核通过`)
}
function handleReject(row: any) {
  row.status = '已取消'
  ElMessage.warning(`售后单【${row.afterNo}】审核已拒绝`)
}
function handleConfirmReceive(row: any) {
  row.status = '退款中'
  ElMessage.success(`售后单【${row.afterNo}】已确认收货`)
}
function handleRejectReceive(row: any) {
  row.status = '已取消'
  ElMessage.warning(`售后单【${row.afterNo}】已拒绝收货`)
}
function handleExportCoupon() { ElMessage.success('正在导出券码级数据') }
function handleExportOrder() { ElMessage.success('正在导出订单级数据') }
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
