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
      <el-button type="primary" @click="handleBatchShip">
        <el-icon><component :is="'Box'" /></el-icon>
        <span>批量发货</span>
      </el-button>
      <el-button @click="handleInvoiceMark">
        <el-icon><component :is="'Ticket'" /></el-icon>
        <span>开票标记</span>
      </el-button>
      <el-button @click="handleExportByOrder">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>按销售单导出</span>
      </el-button>
      <el-button @click="handleExportByDetail">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>按销售单明细导出</span>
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
    <template #channel="{ row }">
      <el-tag size="small">{{ row.channel }}</el-tag>
    </template>
    <template #payType="{ row }">
      <el-tag size="small">{{ row.payType }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #goodsInfo="{ row }">
      <div class="goods-info-cell">
        <div class="goods-main">{{ row.goodsName }}</div>
        <div class="goods-sub">×{{ row.goodsCount }}件</div>
      </div>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待付款'" type="warning" link size="small" @click="handleRemind(row)">催付</el-button>
      <el-button v-if="row.status === '已付款'" type="success" link size="small" @click="handleShip(row)">发货</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="订单详情" width="720px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="订单号">{{ currentItem?.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="会员">{{ currentItem?.member }}</el-descriptions-item>
      <el-descriptions-item label="渠道">{{ currentItem?.channel }}</el-descriptions-item>
      <el-descriptions-item label="订单状态">{{ currentItem?.status }}</el-descriptions-item>
      <el-descriptions-item label="订单金额">¥{{ Number(currentItem?.orderAmount || 0).toFixed(2) }}</el-descriptions-item>
      <el-descriptions-item label="实付金额">¥{{ Number(currentItem?.payAmount || 0).toFixed(2) }}</el-descriptions-item>
      <el-descriptions-item label="下单时间" :span="2">{{ currentItem?.orderTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import { useQueryFilter } from '@/stores/queryFilter'

const route = useRoute()
const queryFilter = useQueryFilter()

interface SalesOrderItem {
  orderNo: string
  member: string
  phone: string
  channel: string
  store: string
  supplier: string
  shop: string
  merchant: string
  orderAmount: number
  payAmount: number
  payType: string
  status: string
  orderTime: string
  payTime: string
  goodsName: string
  goodsCount: number
  transactionNo: string
  batchNo: string
  memberPhone: string
  memberCardNo: string
  receiverPhone: string
  goodsCode: string
  orderType: string
  orderChannel: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待付款', label: '待付款' },
  { name: '待成团', label: '待成团' },
  { name: '待审核', label: '待审核' },
  { name: '待发货', label: '待发货' },
  { name: '部分发货', label: '部分发货' },
  { name: '待收货', label: '待收货' },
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
  store: '',
  supplier: '',
  shop: '',
  merchant: '',
  orderNo: '',
  transactionNo: '',
  batchNo: '',
  memberPhone: '',
  memberCardNo: '',
  receiverPhone: '',
  goodsCode: '',
  orderType: '',
  orderChannel: '',
})

const filters = [
  { prop: 'orderTime', label: '下单时间', type: 'daterange' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
  ] },
  { prop: 'merchant', label: '商户', type: 'input' as const },
  { prop: 'shop', label: '店铺', type: 'input' as const },
  { prop: 'orderNo', label: '销售单号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员开卡号', type: 'input' as const },
  { prop: 'orderType', label: '订单类型', type: 'select' as const, options: [
    { label: '外部销售订单', value: '外部销售订单' },
    { label: '批量导入订单', value: '批量导入订单' },
  ] },
  { prop: 'orderChannel', label: '订单渠道', type: 'select' as const, options: [
    { label: '小程序', value: '小程序' },
    { label: 'APP', value: 'APP' },
    { label: 'POS', value: 'POS' },
    { label: '官网', value: '官网' },
  ] },
  { prop: 'transactionNo', label: '交易流水号', type: 'input' as const },
  { prop: 'batchNo', label: '订单批次号', type: 'input' as const },
  { prop: 'receiverPhone', label: '收货人手机号', type: 'input' as const },
  { prop: 'goodsCode', label: '商品编码', type: 'input' as const },
  { prop: 'supplier', label: '供应商', type: 'input' as const },
]

const columns = [
  { prop: 'orderNo', label: '销售单号', width: 170 },
  { prop: 'store', label: '门店名称', minWidth: 150 },
  { prop: 'shop', label: '店铺名称', minWidth: 130 },
  { prop: 'member', label: '会员信息', minWidth: 160, slot: 'member' as const },
  { prop: 'goodsInfo', label: '商品明细', minWidth: 220, slot: 'goodsInfo' },
  { prop: 'orderAmount', label: '应付金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payAmount', label: '实付金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payTime', label: '支付时间', width: 170 },
  { prop: 'orderType', label: '订单类型', width: 120, align: 'center' as const },
  { prop: 'channel', label: '订单渠道', width: 100, align: 'center' as const, slot: 'channel' },
  { prop: 'payType', label: '支付方式', width: 110, align: 'center' as const, slot: 'payType' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'orderTime', label: '下单时间', width: 170 },
]

const allTableData = ref<SalesOrderItem[]>([
  { orderNo: 'SO20260724001', member: '林小红', phone: '13900139001', channel: '小程序', store: '洋湖水街-瑞幸咖啡', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 1299.00, payAmount: 1199.00, payType: '微信支付', status: '已完成', orderTime: '2026-07-24 10:25:30', payTime: '2026-07-24 10:26:00', goodsName: '纯棉透气短袖T恤 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072400001', batchNo: 'BATCH20260724A', memberPhone: '13900139001', memberCardNo: 'MC20260001', receiverPhone: '13900139001', goodsCode: 'SP001', orderType: '外部销售订单', orderChannel: '小程序' },
  { orderNo: 'SO20260724002', member: '陈志强', phone: '13900139002', channel: 'APP', store: '洋湖水街-麦当劳', supplier: '品质供应商', shop: '洋湖水街-品质店', merchant: '泓盈商管', orderAmount: 899.00, payAmount: 849.00, payType: '支付宝', status: '待发货', orderTime: '2026-07-24 09:30:18', payTime: '2026-07-24 09:31:00', goodsName: '休闲运动鞋 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072400002', batchNo: 'BATCH20260724A', memberPhone: '13900139002', memberCardNo: 'MC20260002', receiverPhone: '13900139002', goodsCode: 'SP002', orderType: '外部销售订单', orderChannel: 'APP' },
  { orderNo: 'SO20260724003', member: '黄丽萍', phone: '13900139003', channel: 'POS', store: '洋湖水街-罗森', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 2599.00, payAmount: 2399.00, payType: '微信支付', status: '待付款', orderTime: '2026-07-24 08:15:42', payTime: '', goodsName: '高端真皮手提包 等4件商品', goodsCount: 4, transactionNo: 'TXN2026072400003', batchNo: 'BATCH20260724B', memberPhone: '13900139003', memberCardNo: 'MC20260003', receiverPhone: '13900139003', goodsCode: 'SP003', orderType: '批量导入订单', orderChannel: 'POS' },
  { orderNo: 'SO20260724004', member: '王晓明', phone: '13900139004', channel: '官网', store: '洋湖水街-瑞幸咖啡', supplier: '快捷供应商', shop: '洋湖水街-快购店', merchant: '泓盈商管', orderAmount: 399.00, payAmount: 379.00, payType: '银联卡', status: '待成团', orderTime: '2026-07-24 11:20:55', payTime: '2026-07-24 11:21:00', goodsName: '智能蓝牙降噪耳机 等1件商品', goodsCount: 1, transactionNo: 'TXN2026072400004', batchNo: 'BATCH20260724B', memberPhone: '13900139004', memberCardNo: 'MC20260004', receiverPhone: '13900139004', goodsCode: 'SP004', orderType: '外部销售订单', orderChannel: '官网' },
  { orderNo: 'SO20260724005', member: '赵敏', phone: '13900139005', channel: '小程序', store: '洋湖水街-麦当劳', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 1599.00, payAmount: 1449.00, payType: '微信支付', status: '待审核', orderTime: '2026-07-24 12:10:08', payTime: '2026-07-24 12:11:00', goodsName: '天然蚕丝被 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072400005', batchNo: 'BATCH20260724C', memberPhone: '13900139005', memberCardNo: 'MC20260005', receiverPhone: '13900139005', goodsCode: 'SP005', orderType: '外部销售订单', orderChannel: '小程序' },
  { orderNo: 'SO20260723001', member: '周建华', phone: '13900139006', channel: 'APP', store: '洋湖水街-罗森', supplier: '品质供应商', shop: '洋湖水街-品质店', merchant: '泓盈商管', orderAmount: 699.00, payAmount: 669.00, payType: '支付宝', status: '部分发货', orderTime: '2026-07-23 14:30:42', payTime: '2026-07-23 14:31:00', goodsName: '进口红酒 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072300002', batchNo: 'BATCH20260723A', memberPhone: '13900139006', memberCardNo: 'MC20260006', receiverPhone: '13900139006', goodsCode: 'SP006', orderType: '外部销售订单', orderChannel: 'APP' },
  { orderNo: 'SO20260723002', member: '吴美玲', phone: '13900139007', channel: 'POS', store: '洋湖水街-瑞幸咖啡', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 3299.00, payAmount: 2999.00, payType: '微信支付', status: '待收货', orderTime: '2026-07-23 16:20:33', payTime: '2026-07-23 16:21:00', goodsName: '高端真皮手提包 等5件商品', goodsCount: 5, transactionNo: 'TXN2026072300003', batchNo: 'BATCH20260723A', memberPhone: '13900139007', memberCardNo: 'MC20260007', receiverPhone: '13900139007', goodsCode: 'SP007', orderType: '批量导入订单', orderChannel: 'POS' },
  { orderNo: 'SO20260723003', member: '郑文斌', phone: '13900139008', channel: '官网', store: '洋湖水街-麦当劳', supplier: '快捷供应商', shop: '洋湖水街-快购店', merchant: '泓盈商管', orderAmount: 499.00, payAmount: 474.00, payType: '银联卡', status: '待提货', orderTime: '2026-07-23 11:30:55', payTime: '2026-07-23 11:31:00', goodsName: '智能蓝牙降噪耳机 等1件商品', goodsCount: 1, transactionNo: 'TXN2026072300004', batchNo: 'BATCH20260723B', memberPhone: '13900139008', memberCardNo: 'MC20260008', receiverPhone: '13900139008', goodsCode: 'SP008', orderType: '外部销售订单', orderChannel: '官网' },
  { orderNo: 'SO20260722001', member: '孙丽', phone: '13900139009', channel: '小程序', store: '洋湖水街-罗森', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 1899.00, payAmount: 1779.00, payType: '微信支付', status: '已完成', orderTime: '2026-07-22 09:25:18', payTime: '2026-07-22 09:26:00', goodsName: '天然蚕丝被 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072200001', batchNo: 'BATCH20260722A', memberPhone: '13900139009', memberCardNo: 'MC20260009', receiverPhone: '13900139009', goodsCode: 'SP009', orderType: '外部销售订单', orderChannel: '小程序' },
  { orderNo: 'SO20260722002', member: '冯刚', phone: '13900139010', channel: 'APP', store: '洋湖水街-瑞幸咖啡', supplier: '品质供应商', shop: '洋湖水街-品质店', merchant: '泓盈商管', orderAmount: 799.00, payAmount: 759.00, payType: '支付宝', status: '已完成', orderTime: '2026-07-22 15:40:30', payTime: '2026-07-22 15:41:00', goodsName: '休闲运动鞋 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072200002', batchNo: 'BATCH20260722A', memberPhone: '13900139010', memberCardNo: 'MC20260010', receiverPhone: '13900139010', goodsCode: 'SP010', orderType: '外部销售订单', orderChannel: 'APP' },
  { orderNo: 'SO20260722003', member: '杨静', phone: '13900139011', channel: 'POS', store: '洋湖水街-麦当劳', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 2299.00, payAmount: 2119.00, payType: '微信支付', status: '待发货', orderTime: '2026-07-22 13:10:22', payTime: '2026-07-22 13:11:00', goodsName: '高端真皮手提包 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072200003', batchNo: 'BATCH20260722B', memberPhone: '13900139011', memberCardNo: 'MC20260011', receiverPhone: '13900139011', goodsCode: 'SP011', orderType: '批量导入订单', orderChannel: 'POS' },
  { orderNo: 'SO20260721001', member: '朱伟', phone: '13900139012', channel: '官网', store: '洋湖水街-罗森', supplier: '快捷供应商', shop: '洋湖水街-快购店', merchant: '泓盈商管', orderAmount: 599.00, payAmount: 584.00, payType: '银联卡', status: '已取消', orderTime: '2026-07-21 17:55:48', payTime: '', goodsName: '进口红酒 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072100001', batchNo: 'BATCH20260721A', memberPhone: '13900139012', memberCardNo: 'MC20260012', receiverPhone: '13900139012', goodsCode: 'SP012', orderType: '外部销售订单', orderChannel: '官网' },
  { orderNo: 'SO20260721002', member: '刘芳', phone: '13900139013', channel: '小程序', store: '洋湖水街-瑞幸咖啡', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 1199.00, payAmount: 1099.00, payType: '微信支付', status: '待付款', orderTime: '2026-07-21 10:45:20', payTime: '', goodsName: '纯棉透气短袖T恤 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072100002', batchNo: 'BATCH20260721A', memberPhone: '13900139013', memberCardNo: 'MC20260013', receiverPhone: '13900139013', goodsCode: 'SP013', orderType: '外部销售订单', orderChannel: '小程序' },
  { orderNo: 'SO20260720001', member: '陈浩', phone: '13900139014', channel: 'APP', store: '洋湖水街-麦当劳', supplier: '品质供应商', shop: '洋湖水街-品质店', merchant: '泓盈商管', orderAmount: 3499.00, payAmount: 3199.00, payType: '支付宝', status: '已完成', orderTime: '2026-07-20 16:30:10', payTime: '2026-07-20 16:31:00', goodsName: '高端真皮手提包 等6件商品', goodsCount: 6, transactionNo: 'TXN2026072000001', batchNo: 'BATCH20260720A', memberPhone: '13900139014', memberCardNo: 'MC20260014', receiverPhone: '13900139014', goodsCode: 'SP014', orderType: '外部销售订单', orderChannel: 'APP' },
  { orderNo: 'SO20260720002', member: '梁雪', phone: '13900139015', channel: 'POS', store: '洋湖水街-罗森', supplier: '优选供应商', shop: '洋湖水街旗舰店', merchant: '泓盈商管', orderAmount: 899.00, payAmount: 849.00, payType: '微信支付', status: '待成团', orderTime: '2026-07-20 14:20:35', payTime: '2026-07-20 14:21:00', goodsName: '天然蚕丝被 等1件商品', goodsCount: 1, transactionNo: 'TXN2026072000002', batchNo: 'BATCH20260720B', memberPhone: '13900139015', memberCardNo: 'MC20260015', receiverPhone: '13900139015', goodsCode: 'SP015', orderType: '批量导入订单', orderChannel: 'POS' },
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
  if (filterForm.shop) {
    data = data.filter(item => item.shop.includes(filterForm.shop))
  }
  if (filterForm.orderNo) {
    data = data.filter(item => item.orderNo.includes(filterForm.orderNo))
  }
  if (filterForm.transactionNo) {
    data = data.filter(item => item.transactionNo.includes(filterForm.transactionNo))
  }
  if (filterForm.batchNo) {
    data = data.filter(item => item.batchNo.includes(filterForm.batchNo))
  }
  if (filterForm.memberPhone) {
    data = data.filter(item => item.phone.includes(filterForm.memberPhone))
  }
  if (filterForm.receiverPhone) {
    data = data.filter(item => item.receiverPhone.includes(filterForm.receiverPhone))
  }
  if (filterForm.merchant) {
    data = data.filter(item => (item.merchant || '').includes(filterForm.merchant))
  }
  if (filterForm.memberCardNo) {
    data = data.filter(item => (item.memberCardNo || '').includes(filterForm.memberCardNo))
  }
  if (filterForm.orderType) {
    data = data.filter(item => (item.orderType || '') === filterForm.orderType)
  }
  if (filterForm.orderChannel) {
    data = data.filter(item => (item.orderChannel || item.channel) === filterForm.orderChannel)
  }
  if (filterForm.goodsCode) {
    data = data.filter(item => item.goodsCode.includes(filterForm.goodsCode))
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
  if (status === '已完成') return 'success' as const
  if (status === '待发货' || status === '部分发货') return 'warning' as const
  if (status === '待付款') return 'danger' as const
  if (status === '已取消') return 'info' as const
  if (status === '待成团' || status === '待审核') return undefined
  if (status === '待收货' || status === '待提货') return 'success' as const
  return 'info' as const
}

const detailVisible = ref(false)
const currentItem = ref<SalesOrderItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handleShip(row: any) {
  row.status = '已发货'
  ElMessage.success(`订单【${row.orderNo}】发货成功`)
}
function handleRemind(row: any) {
  ElMessage.success(`已向【${row.member}】发送催付短信`)
}
function handleBatchShip() {
  ElMessage.warning('请选择要发货的订单')
}
function handleInvoiceMark() {
  ElMessage.success('正在标记开票订单')
}
function handleExportGoods() {
  ElMessage.success('正在导出商品级订单数据')
}
function handleExportOrder() {
  ElMessage.success('正在导出订单级数据')
}
function handleExportByOrder() {
  ElMessage.success('正在按销售单导出')
}
function handleExportByDetail() {
  ElMessage.success('正在按销售单明细导出')
}

// === 从 Dashboard 跳转过来时，自动应用筛选 ===
onMounted(() => {
  const filters = queryFilter.isFrom('welcome/dashboard') ? queryFilter.state.filters : {}
  const q = { ...route.query, ...filters }

  // 创建时间 = 本月
  if (q.createStart && q.createEnd) {
    filterForm.orderTime = [q.createStart, q.createEnd]
  }

  // 状态 = 已付款（映射到已完成 tab，若 tabs 中没有则 fallback 到已完成）
  if (q.status) {
    const status = q.status as string
    // SalesOrder 的 tabs 中没有"已付款"，最接近的是"已完成"（涵盖已支付且流程结束）
    const tabMap: Record<string, string> = {
      '已付款': '已完成',
      '已支付': '已完成',
    }
    const targetTab = tabMap[status] || status
    const validTabs = tabs.map(t => t.name)
    if (validTabs.includes(targetTab)) {
      activeTab.value = targetTab
    }
  }

  // 读走后清理 store
  if (queryFilter.isFrom('welcome/dashboard')) queryFilter.clear()
})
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
