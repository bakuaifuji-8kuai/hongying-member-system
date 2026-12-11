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
      <el-button type="primary" @click="handleBatchPick">
        <el-icon><component :is="'Box'" /></el-icon>
        <span>批量拣货</span>
      </el-button>
      <el-button @click="handleExportGoods">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出商品级</span>
      </el-button>
      <el-button @click="handleExportOrder">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出订单级</span>
      </el-button>
    </template>
    <template #member="{ row }">
      <div class="member-cell">
        <div class="member-name">{{ row.member }}</div>
        <div class="member-phone">{{ row.memberPhone }}</div>
      </div>
    </template>
    <template #goodsInfo="{ row }">
      <div class="goods-info-cell">
        <div class="goods-main">{{ row.goodsName }}</div>
        <div class="goods-sub">×{{ row.goodsCount }}件</div>
      </div>
    </template>
    <template #delivery="{ row }">
      <el-tag size="small">{{ row.delivery }}</el-tag>
    </template>
    <template #payType="{ row }">
      <el-tag size="small">{{ row.payType }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待审核'" type="success" link size="small" @click="handleAudit(row)">审核订单</el-button>
      <el-button v-if="row.status === '待付款'" type="danger" link size="small" @click="handleCancelOrder(row)">取消订单</el-button>
      <el-button v-if="row.status === '待提货'" type="success" link size="small" @click="handleConfirmReceive(row)">确认收货</el-button>
      <el-button v-if="row.status === '待提货'" type="warning" link size="small" @click="handleVerify(row)">核销订单</el-button>
      <el-button v-if="row.status === '待拣货'" type="success" link size="small" @click="handlePick(row)">拣货</el-button>
      <el-button v-if="row.status === '拣货中'" type="warning" link size="small" @click="handleCompletePick(row)">完成拣货</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="订单详情" width="720px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="订单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem?.member }}</el-descriptions-item>
      <el-descriptions-item label="门店" :span="2">{{ currentItem?.store }}</el-descriptions-item>
      <el-descriptions-item label="订单金额">¥{{ Number(currentItem?.orderAmount || 0).toFixed(2) }}</el-descriptions-item>
      <el-descriptions-item label="配送方式">{{ currentItem?.delivery }}</el-descriptions-item>
      <el-descriptions-item label="支付方式">{{ currentItem?.payType }}</el-descriptions-item>
      <el-descriptions-item label="订单状态">{{ currentItem?.status }}</el-descriptions-item>
      <el-descriptions-item label="下单时间" :span="2">{{ currentItem?.orderTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
      <el-button type="primary" @click="handlePrint">打印</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

interface MarketSalesItem {
  orderNo: string
  saleOrderNo: string
  member: string
  memberPhone: string
  store: string
  supplier: string
  orderAmount: number
  discountAmount: number
  payAmount: number
  delivery: string
  payType: string
  status: string
  orderTime: string
  finishTime: string
  goodsName: string
  goodsCount: number
  goodsCode: string
  goodsBarcode: string
  receiverPhone: string
  transactionNo: string
  batchNo: string
  orderType: string
  orderSource: string
  isDistribution: string
  isWarning: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待付款', label: '待付款' },
  { name: '待审核', label: '待审核' },
  { name: '待拣货', label: '待拣货' },
  { name: '拣货中', label: '拣货中' },
  { name: '待发货', label: '待发货' },
  { name: '待配送', label: '待配送' },
  { name: '配送中', label: '配送中' },
  { name: '待提货', label: '待提货' },
  { name: '已完成', label: '已完成' },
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
  orderTime: [],
  finishTime: [],
  store: '',
  supplier: '',
  saleOrderNo: '',
  transactionNo: '',
  batchNo: '',
  memberPhone: '',
  receiverPhone: '',
  goodsBarcode: '',
  delivery: '',
  isDistribution: '',
  orderType: '',
  orderSource: '',
  isWarning: '',
})

const filters = [
  { prop: 'orderTime', label: '下单时间', type: 'daterange' as const },
  { prop: 'finishTime', label: '完成时间', type: 'daterange' as const },
  { prop: 'store', label: '所属门店', type: 'select' as const, options: [
    { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
    { label: '天心阁古玩城(CoCo都可茶饮)', value: '天心阁古玩城(CoCo都可茶饮)' },
    { label: '天心阁古玩城(福田店)', value: '天心阁古玩城(福田店)' },
  ] },
  { prop: 'saleOrderNo', label: '销售单号', type: 'input' as const },
  { prop: 'transactionNo', label: '交易流水号', type: 'input' as const },
  { prop: 'batchNo', label: '订单批次号', type: 'input' as const },
  { prop: 'memberPhone', label: '买家手机号', type: 'input' as const },
  { prop: 'receiverPhone', label: '收货人手机号', type: 'input' as const },
  { prop: 'goodsBarcode', label: '商品条码', type: 'input' as const },
  { prop: 'delivery', label: '配送方式', type: 'select' as const, options: [
    { label: '小时达', value: '小时达' },
    { label: '门店自提', value: '门店自提' },
    { label: '快递配送', value: '快递配送' },
  ] },
  { prop: 'isDistribution', label: '分销订单', type: 'select' as const, options: [
    { label: '是', value: '是' },
    { label: '否', value: '否' },
  ] },
  { prop: 'orderType', label: '订单类型', type: 'select' as const, options: [
    { label: '销售订单', value: '销售订单' },
    { label: '接龙订单', value: '接龙订单' },
  ] },
  { prop: 'orderSource', label: '订单来源', type: 'select' as const, options: [
    { label: '小程序', value: '小程序' },
    { label: '导购端', value: '导购端' },
  ] },
  { prop: 'isWarning', label: '预警订单', type: 'select' as const, options: [
    { label: '是', value: '是' },
    { label: '否', value: '否' },
  ] },
  { prop: 'supplier', label: '供应商', type: 'input' as const },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 170 },
  { prop: 'member', label: '会员信息', minWidth: 160, slot: 'member' as const },
  { prop: 'goodsInfo', label: '商品明细', minWidth: 220, slot: 'goodsInfo' },
  { prop: 'orderAmount', label: '订单金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payAmount', label: '实付金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'delivery', label: '配送方式', width: 110, align: 'center' as const, slot: 'delivery' },
  { prop: 'payType', label: '支付方式', width: 110, align: 'center' as const, slot: 'payType' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'orderTime', label: '下单时间', width: 170 },
]

const allTableData = ref<MarketSalesItem[]>([
  { orderNo: 'MK20260724001', saleOrderNo: 'MK20260724001', member: '林小红', memberPhone: '13900139001', store: '天心阁古玩城-永和大王', supplier: '生鲜供应商', orderAmount: 186.50, discountAmount: 10.00, payAmount: 176.50, delivery: '小时达', payType: '微信支付', status: '已完成', orderTime: '2026-07-24 10:25:30', finishTime: '2026-07-24 11:00:00', goodsName: '新鲜蔬菜 等3件商品', goodsCount: 3, goodsCode: 'SP-S-001', goodsBarcode: '6901234500001', receiverPhone: '13900139001', transactionNo: 'TXN20260724001', batchNo: 'BATCH20260724A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260724002', saleOrderNo: 'MK20260724002', member: '陈志强', memberPhone: '13900139002', store: '天心阁古玩城(CoCo都可茶饮)', supplier: '食品供应商', orderAmount: 98.00, discountAmount: 5.00, payAmount: 93.00, delivery: '门店自提', payType: '支付宝', status: '待审核', orderTime: '2026-07-24 09:30:18', finishTime: '', goodsName: '休闲零食 等2件商品', goodsCount: 2, goodsCode: 'SP-S-002', goodsBarcode: '6901234500002', receiverPhone: '13900139002', transactionNo: 'TXN20260724002', batchNo: 'BATCH20260724A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260724003', saleOrderNo: 'MK20260724003', member: '黄丽萍', memberPhone: '13900139003', store: '天心阁古玩城(福田店)', supplier: '日用品供应商', orderAmount: 256.30, discountAmount: 15.00, payAmount: 241.30, delivery: '快递配送', payType: '微信支付', status: '配送中', orderTime: '2026-07-24 08:15:42', finishTime: '', goodsName: '日用百货 等5件商品', goodsCount: 5, goodsCode: 'SP-S-003', goodsBarcode: '6901234500003', receiverPhone: '13900139003', transactionNo: 'TXN20260724003', batchNo: 'BATCH20260724B', orderType: '销售订单', orderSource: '小程序', isDistribution: '是', isWarning: '否' },
  { orderNo: 'MK20260724004', saleOrderNo: 'MK20260724004', member: '王晓明', memberPhone: '13900139004', store: '天心阁古玩城-永和大王', supplier: '生鲜供应商', orderAmount: 67.80, discountAmount: 0, payAmount: 67.80, delivery: '小时达', payType: '银联卡', status: '待提货', orderTime: '2026-07-24 11:20:55', finishTime: '', goodsName: '时令水果 等2件商品', goodsCount: 2, goodsCode: 'SP-S-004', goodsBarcode: '6901234500004', receiverPhone: '13900139004', transactionNo: 'TXN20260724004', batchNo: 'BATCH20260724B', orderType: '接龙订单', orderSource: '导购端', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260723001', saleOrderNo: 'MK20260723001', member: '赵敏', memberPhone: '13900139005', store: '天心阁古玩城(CoCo都可茶饮)', supplier: '食品供应商', orderAmount: 312.00, discountAmount: 20.00, payAmount: 292.00, delivery: '门店自提', payType: '微信支付', status: '已完成', orderTime: '2026-07-23 18:20:08', finishTime: '2026-07-23 19:00:00', goodsName: '进口食品 等4件商品', goodsCount: 4, goodsCode: 'SP-S-005', goodsBarcode: '6901234500005', receiverPhone: '13900139005', transactionNo: 'TXN20260723001', batchNo: 'BATCH20260723A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260723002', saleOrderNo: 'MK20260723002', member: '周建华', memberPhone: '13900139006', store: '天心阁古玩城(福田店)', supplier: '生鲜供应商', orderAmount: 145.60, discountAmount: 8.00, payAmount: 137.60, delivery: '快递配送', payType: '支付宝', status: '已完成', orderTime: '2026-07-23 14:30:42', finishTime: '2026-07-23 15:30:00', goodsName: '海鲜水产 等2件商品', goodsCount: 2, goodsCode: 'SP-S-006', goodsBarcode: '6901234500006', receiverPhone: '13900139006', transactionNo: 'TXN20260723002', batchNo: 'BATCH20260723A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260722001', saleOrderNo: 'MK20260722001', member: '吴美玲', memberPhone: '13900139007', store: '天心阁古玩城-永和大王', supplier: '日用品供应商', orderAmount: 289.90, discountAmount: 15.00, payAmount: 274.90, delivery: '小时达', payType: '微信支付', status: '已完成', orderTime: '2026-07-22 16:20:33', finishTime: '2026-07-22 17:00:00', goodsName: '家居清洁 等6件商品', goodsCount: 6, goodsCode: 'SP-S-007', goodsBarcode: '6901234500007', receiverPhone: '13900139007', transactionNo: 'TXN20260722001', batchNo: 'BATCH20260722A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260722002', saleOrderNo: 'MK20260722002', member: '郑文斌', memberPhone: '13900139008', store: '天心阁古玩城(CoCo都可茶饮)', supplier: '食品供应商', orderAmount: 56.40, discountAmount: 0, payAmount: 56.40, delivery: '门店自提', payType: '银联卡', status: '已取消', orderTime: '2026-07-22 11:30:55', finishTime: '', goodsName: '糖果零食 等1件商品', goodsCount: 1, goodsCode: 'SP-S-008', goodsBarcode: '6901234500008', receiverPhone: '13900139008', transactionNo: 'TXN20260722002', batchNo: 'BATCH20260722B', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260721001', saleOrderNo: 'MK20260721001', member: '孙丽', memberPhone: '13900139009', store: '天心阁古玩城(福田店)', supplier: '生鲜供应商', orderAmount: 178.20, discountAmount: 10.00, payAmount: 168.20, delivery: '快递配送', payType: '微信支付', status: '已完成', orderTime: '2026-07-21 09:25:18', finishTime: '2026-07-21 10:30:00', goodsName: '肉禽蛋品 等3件商品', goodsCount: 3, goodsCode: 'SP-S-009', goodsBarcode: '6901234500009', receiverPhone: '13900139009', transactionNo: 'TXN20260721001', batchNo: 'BATCH20260721A', orderType: '销售订单', orderSource: '小程序', isDistribution: '是', isWarning: '否' },
  { orderNo: 'MK20260720001', saleOrderNo: 'MK20260720001', member: '冯刚', memberPhone: '13900139010', store: '天心阁古玩城-永和大王', supplier: '日用品供应商', orderAmount: 203.50, discountAmount: 12.00, payAmount: 191.50, delivery: '小时达', payType: '支付宝', status: '已完成', orderTime: '2026-07-20 15:40:30', finishTime: '2026-07-20 16:30:00', goodsName: '个护用品 等4件商品', goodsCount: 4, goodsCode: 'SP-S-010', goodsBarcode: '6901234500010', receiverPhone: '13900139010', transactionNo: 'TXN20260720001', batchNo: 'BATCH20260720A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '是' },
  { orderNo: 'MK20260720002', saleOrderNo: 'MK20260720002', member: '杨静', memberPhone: '13900139011', store: '天心阁古玩城(CoCo都可茶饮)', supplier: '食品供应商', orderAmount: 88.00, discountAmount: 0, payAmount: 88.00, delivery: '门店自提', payType: '微信支付', status: '待付款', orderTime: '2026-07-20 13:10:22', finishTime: '', goodsName: '乳品饮料 等2件商品', goodsCount: 2, goodsCode: 'SP-S-011', goodsBarcode: '6901234500011', receiverPhone: '13900139011', transactionNo: 'TXN20260720002', batchNo: 'BATCH20260720B', orderType: '接龙订单', orderSource: '导购端', isDistribution: '否', isWarning: '否' },
  { orderNo: 'MK20260719001', saleOrderNo: 'MK20260719001', member: '朱伟', memberPhone: '13900139012', store: '天心阁古玩城(福田店)', supplier: '生鲜供应商', orderAmount: 134.70, discountAmount: 5.00, payAmount: 129.70, delivery: '快递配送', payType: '银联卡', status: '已完成', orderTime: '2026-07-19 17:55:48', finishTime: '2026-07-19 18:30:00', goodsName: '冷冻食品 等3件商品', goodsCount: 3, goodsCode: 'SP-S-012', goodsBarcode: '6901234500012', receiverPhone: '13900139012', transactionNo: 'TXN20260719001', batchNo: 'BATCH20260719A', orderType: '销售订单', orderSource: '小程序', isDistribution: '否', isWarning: '否' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.store) {
    data = data.filter(item => item.store === filterForm.store)
  }
  if (filterForm.supplier) {
    data = data.filter(item => item.supplier.includes(filterForm.supplier))
  }
  if (filterForm.saleOrderNo) {
    data = data.filter(item => item.saleOrderNo.includes(filterForm.saleOrderNo))
  }
  if (filterForm.memberPhone) {
    data = data.filter(item => item.memberPhone.includes(filterForm.memberPhone))
  }
  if (filterForm.receiverPhone) {
    data = data.filter(item => item.receiverPhone.includes(filterForm.receiverPhone))
  }
  if (filterForm.saleOrderNo) {
    data = data.filter(item => item.saleOrderNo.includes(filterForm.saleOrderNo))
  }
  if (filterForm.transactionNo) {
    data = data.filter(item => item.transactionNo.includes(filterForm.transactionNo))
  }
  if (filterForm.batchNo) {
    data = data.filter(item => item.batchNo.includes(filterForm.batchNo))
  }
  if (filterForm.goodsBarcode) {
    data = data.filter(item => item.goodsBarcode.includes(filterForm.goodsBarcode))
  }
  if (filterForm.delivery) {
    data = data.filter(item => item.delivery === filterForm.delivery)
  }
  if (filterForm.isDistribution) {
    data = data.filter(item => item.isDistribution === filterForm.isDistribution)
  }
  if (filterForm.orderType) {
    data = data.filter(item => item.orderType === filterForm.orderType)
  }
  if (filterForm.orderSource) {
    data = data.filter(item => item.orderSource === filterForm.orderSource)
  }
  if (filterForm.isWarning) {
    data = data.filter(item => item.isWarning === filterForm.isWarning)
  }
  if (filterForm.finishTime && filterForm.finishTime.length === 2) {
    const [start, end] = filterForm.finishTime
    data = data.filter(item => {
      if (!item.finishTime) return false
      const t = item.finishTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  if (filterForm.orderTime && filterForm.orderTime.length === 2) {
    const [start, end] = filterForm.orderTime
    data = data.filter(item => {
      const t = item.orderTime.substring(0, 10)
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
    filterForm.orderTime = []
    return
  }
  const [start, end] = getDateRange(type)
  filterForm.orderTime = [start, end]
}

function statusType(status: string) {
  if (status === '已完成') return 'success'
  if (status === '待付款') return 'danger'
  if (status === '待审核' || status === '待拣货') return 'warning'
  if (status === '拣货中' || status === '待配送' || status === '配送中' || status === '待发货') return 'primary'
  if (status === '待提货') return 'success'
  if (status === '已取消') return 'info'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<MarketSalesItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handlePick(row: any) {
  row.status = '拣货中'
  ElMessage.success(`订单【${row.orderNo}】开始拣货`)
}
function handleCompletePick(row: any) {
  row.status = '待配送'
  ElMessage.success(`订单【${row.orderNo}】拣货完成，等待配送`)
}
function handleBatchPick() {
  ElMessage.warning('请选择要拣货的订单')
}
function handleExportGoods() {
  ElMessage.success('正在导出商品级订单数据')
}
function handleExportOrder() {
  ElMessage.success('正在导出订单级数据')
}
function handlePrint() {
  ElMessage.success('正在准备打印...')
}
function handleAudit(row: any) {
  row.status = '待拣货'
  ElMessage.success(`订单【${row.orderNo}】审核通过`)
}
function handleCancelOrder(row: any) {
  row.status = '已取消'
  ElMessage.warning(`订单【${row.orderNo}】已取消`)
}
function handleConfirmReceive(row: any) {
  row.status = '已完成'
  row.finishTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  ElMessage.success(`订单【${row.orderNo}】已确认收货`)
}
function handleVerify(row: any) {
  row.status = '已完成'
  row.finishTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  ElMessage.success(`订单【${row.orderNo}】核销成功`)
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

.member-cell {
  .member-name {
    font-size: 14px;
    color: #303133;
    font-weight: 500;
  }
  .member-phone {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
  }
}

.goods-info-cell {
  .goods-main {
    font-size: 13px;
    color: #303133;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .goods-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
  }
}
</style>
