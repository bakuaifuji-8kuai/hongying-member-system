<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="200"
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
      <el-button @click="handleExportByAfterSales">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>按售后单导出</span>
      </el-button>
      <el-button @click="handleExportByDetail">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>按售后单明细导出</span>
      </el-button>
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
      <el-button v-if="row.status === '退款中'" type="success" link size="small" @click="handleAudit(row)">审核</el-button>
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

interface AfterSalesOrderItem {
  afterNo: string
  orderNo: string
  member: string
  type: string
  refundAmount: number
  status: string
  applyTime: string
  finishTime: string
  saleOrderNo: string
  couponPackageName: string
  couponPackageCode: string
  couponCode: string
  phone: string
  store: string
  shop: string
  memberCardNo: string
  returnMethod: string
  afterSalesReason: string
  orderType: string
  afterSalesChannel: string
  goodsInfo: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '退款中', label: '退款中' },
  { name: '退款完成', label: '退款完成' },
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
  memberCardNo: '',
  couponPackageName: '',
  couponPackageCode: '',
  couponCode: '',
  store: '',
  shop: '',
  afterSalesType: '',
  returnMethod: '',
  afterSalesReason: '',
  orderType: '',
  afterSalesChannel: '',
})

const filters = [
  { prop: 'applyTime', label: '申请时间', type: 'daterange' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
  ] },
  { prop: 'shop', label: '店铺', type: 'input' as const },
  { prop: 'saleOrderNo', label: '销售单号', type: 'input' as const },
  { prop: 'afterNo', label: '售后单号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员开卡号', type: 'input' as const },
  { prop: 'afterSalesType', label: '售后类型', type: 'select' as const, options: [
    { label: '退货退款', value: '退货退款' },
    { label: '仅退款', value: '仅退款' },
    { label: '换货', value: '换货' },
  ] },
  { prop: 'returnMethod', label: '商品退回方式', type: 'select' as const, options: [
    { label: '快递寄回', value: '快递寄回' },
    { label: '到店退货', value: '到店退货' },
  ] },
  { prop: 'afterSalesReason', label: '售后原因', type: 'input' as const },
  { prop: 'orderType', label: '订单类型', type: 'select' as const, options: [
    { label: '外部售后订单', value: '外部售后订单' },
    { label: '批量导入订单', value: '批量导入订单' },
  ] },
  { prop: 'afterSalesChannel', label: '售后渠道', type: 'select' as const, options: [
    { label: '小程序', value: '小程序' },
    { label: 'APP', value: 'APP' },
    { label: 'POS', value: 'POS' },
    { label: '官网', value: '官网' },
  ] },
  { prop: 'couponPackageName', label: '券包名称', type: 'input' as const },
  { prop: 'couponPackageCode', label: '券包编码', type: 'input' as const },
  { prop: 'couponCode', label: '券码', type: 'input' as const },
]

const columns = [
  { prop: 'afterNo', label: '售后单号', width: 170 },
  { prop: 'saleOrderNo', label: '销售单号', width: 170 },
  { prop: 'store', label: '门店名称', minWidth: 150 },
  { prop: 'shop', label: '店铺名称', minWidth: 130 },
  { prop: 'member', label: '会员手机号/卡号', minWidth: 140 },
  { prop: 'goodsInfo', label: '商品明细', minWidth: 180 },
  { prop: 'type', label: '售后类型', width: 110, align: 'center' as const, slot: 'type' },
  { prop: 'refundAmount', label: '应退金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'orderType', label: '订单类型', width: 120, align: 'center' as const },
  { prop: 'afterSalesChannel', label: '订单渠道', width: 100, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'applyTime', label: '申请时间', width: 170 },
  { prop: 'finishTime', label: '退款完成时间', width: 170 },
]

const allTableData = ref<AfterSalesOrderItem[]>([
  { afterNo: 'AS20260724001', orderNo: 'SO20260723001', member: '赵敏', type: '退货退款', refundAmount: 699.00, status: '退款中', applyTime: '2026-07-24 09:10:25', finishTime: '', saleOrderNo: 'SO20260723001', couponPackageName: '夏日特惠券包', couponPackageCode: 'CPKG001', couponCode: 'CPN001', phone: '13900139005', store: '洋湖水街-瑞幸咖啡', shop: '洋湖水街旗舰店', memberCardNo: 'MC20260005', returnMethod: '快递寄回', afterSalesReason: '商品质量问题', orderType: '外部售后订单', afterSalesChannel: '小程序', goodsInfo: '纯棉透气短袖T恤 等3件商品' },
  { afterNo: 'AS20260724002', orderNo: 'SO20260722001', member: '吴美玲', type: '仅退款', refundAmount: 129.00, status: '退款中', applyTime: '2026-07-24 08:45:12', finishTime: '', saleOrderNo: 'SO20260722001', couponPackageName: '满减券包', couponPackageCode: 'CPKG002', couponCode: 'CPN002', phone: '13900139007', store: '洋湖水街-瑞幸咖啡', shop: '洋湖水街旗舰店', memberCardNo: 'MC20260007', returnMethod: '到店退货', afterSalesReason: '不想要了', orderType: '外部售后订单', afterSalesChannel: '小程序', goodsInfo: '家居清洁 等6件商品' },
  { afterNo: 'AS20260723001', orderNo: 'SO20260720001', member: '冯刚', type: '换货', refundAmount: 0.00, status: '退款完成', applyTime: '2026-07-23 16:20:33', finishTime: '2026-07-25 10:30:00', saleOrderNo: 'SO20260720001', couponPackageName: '新人礼包', couponPackageCode: 'CPKG003', couponCode: 'CPN003', phone: '13900139010', store: '洋湖水街-瑞幸咖啡', shop: '洋湖水街-品质店', memberCardNo: 'MC20260010', returnMethod: '快递寄回', afterSalesReason: '商品与描述不符', orderType: '批量导入订单', afterSalesChannel: 'APP', goodsInfo: '休闲运动鞋 等2件商品' },
  { afterNo: 'AS20260723002', orderNo: 'SO20260719001', member: '朱伟', type: '退货退款', refundAmount: 399.00, status: '退款完成', applyTime: '2026-07-23 14:15:08', finishTime: '2026-07-24 15:00:00', saleOrderNo: 'SO20260719001', couponPackageName: '', couponPackageCode: '', couponCode: '', phone: '13900139012', store: '洋湖水街-罗森', shop: '洋湖水街-快购店', memberCardNo: 'MC20260012', returnMethod: '快递寄回', afterSalesReason: '商品破损', orderType: '外部售后订单', afterSalesChannel: '官网', goodsInfo: '进口红酒 等2件商品' },
  { afterNo: 'AS20260722001', orderNo: 'SO20260720002', member: '杨静', type: '仅退款', refundAmount: 89.00, status: '退款中', applyTime: '2026-07-22 11:30:55', finishTime: '', saleOrderNo: 'SO20260720002', couponPackageName: '夏日特惠券包', couponPackageCode: 'CPKG001', couponCode: 'CPN004', phone: '13900139011', store: '洋湖水街-麦当劳', shop: '洋湖水街旗舰店', memberCardNo: 'MC20260011', returnMethod: '到店退货', afterSalesReason: '缺货', orderType: '外部售后订单', afterSalesChannel: 'POS', goodsInfo: '高端真皮手提包 等3件商品' },
  { afterNo: 'AS20260722002', orderNo: 'SO20260724003', member: '黄丽萍', type: '换货', refundAmount: 0.00, status: '退款中', applyTime: '2026-07-22 10:05:42', finishTime: '', saleOrderNo: 'SO20260724003', couponPackageName: '品质券包', couponPackageCode: 'CPKG004', couponCode: 'CPN005', phone: '13900139003', store: '洋湖水街-罗森', shop: '洋湖水街旗舰店', memberCardNo: 'MC20260003', returnMethod: '快递寄回', afterSalesReason: '尺寸不合', orderType: '批量导入订单', afterSalesChannel: 'POS', goodsInfo: '高端真皮手提包 等4件商品' },
  { afterNo: 'AS20260721001', orderNo: 'SO20260721001', member: '孙丽', type: '退货退款', refundAmount: 599.00, status: '退款完成', applyTime: '2026-07-21 15:25:18', finishTime: '2026-07-23 09:00:00', saleOrderNo: 'SO20260721001', couponPackageName: '满减券包', couponPackageCode: 'CPKG002', couponCode: 'CPN006', phone: '13900139009', store: '洋湖水街-罗森', shop: '洋湖水街旗舰店', memberCardNo: 'MC20260009', returnMethod: '快递寄回', afterSalesReason: '商品质量问题', orderType: '外部售后订单', afterSalesChannel: '小程序', goodsInfo: '天然蚕丝被 等3件商品' },
  { afterNo: 'AS20260720001', orderNo: 'SO20260724002', member: '陈志强', type: '仅退款', refundAmount: 49.00, status: '退款中', applyTime: '2026-07-20 17:40:30', finishTime: '', saleOrderNo: 'SO20260724002', couponPackageName: '', couponPackageCode: '', couponCode: '', phone: '13900139002', store: '洋湖水街-麦当劳', shop: '洋湖水街-品质店', memberCardNo: 'MC20260002', returnMethod: '到店退货', afterSalesReason: '拍错/多拍', orderType: '外部售后订单', afterSalesChannel: 'APP', goodsInfo: '休闲运动鞋 等2件商品' },
  { afterNo: 'AS20260720002', orderNo: 'SO20260724001', member: '林小红', type: '换货', refundAmount: 0.00, status: '退款完成', applyTime: '2026-07-20 13:20:22', finishTime: '2026-07-22 14:00:00', saleOrderNo: 'SO20260724001', couponPackageName: '新人礼包', couponPackageCode: 'CPKG003', couponCode: 'CPN007', phone: '13900139001', store: '洋湖水街-瑞幸咖啡', shop: '洋湖水街旗舰店', memberCardNo: 'MC20260001', returnMethod: '快递寄回', afterSalesReason: '商品过期', orderType: '外部售后订单', afterSalesChannel: '小程序', goodsInfo: '纯棉透气短袖T恤 等3件商品' },
  { afterNo: 'AS20260719001', orderNo: 'SO20260722002', member: '郑文斌', type: '退货退款', refundAmount: 499.00, status: '退款完成', applyTime: '2026-07-19 09:55:48', finishTime: '2026-07-21 16:30:00', saleOrderNo: 'SO20260722002', couponPackageName: '品质券包', couponPackageCode: 'CPKG004', couponCode: 'CPN008', phone: '13900139008', store: '洋湖水街-麦当劳', shop: '洋湖水街-快购店', memberCardNo: 'MC20260008', returnMethod: '快递寄回', afterSalesReason: '七天无理由', orderType: '外部售后订单', afterSalesChannel: '官网', goodsInfo: '智能蓝牙降噪耳机 等1件商品' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.afterNo) data = data.filter(i => i.afterNo.includes(filterForm.afterNo))
  if (filterForm.saleOrderNo) data = data.filter(i => i.orderNo.includes(filterForm.saleOrderNo))
  if (filterForm.memberPhone) data = data.filter(i => i.phone.includes(filterForm.memberPhone))
  if (filterForm.couponPackageName) data = data.filter(i => i.couponPackageName.includes(filterForm.couponPackageName))
  if (filterForm.couponPackageCode) data = data.filter(i => i.couponPackageCode.includes(filterForm.couponPackageCode))
  if (filterForm.couponCode) data = data.filter(i => i.couponCode.includes(filterForm.couponCode))
  if (filterForm.store) data = data.filter(i => (i.store || '').includes(filterForm.store))
  if (filterForm.shop) data = data.filter(i => (i.shop || '').includes(filterForm.shop))
  if (filterForm.memberCardNo) data = data.filter(i => (i.memberCardNo || '').includes(filterForm.memberCardNo))
  if (filterForm.afterSalesType) data = data.filter(i => (i.type || '') === filterForm.afterSalesType)
  if (filterForm.returnMethod) data = data.filter(i => (i.returnMethod || '') === filterForm.returnMethod)
  if (filterForm.afterSalesReason) data = data.filter(i => (i.afterSalesReason || '').includes(filterForm.afterSalesReason))
  if (filterForm.orderType) data = data.filter(i => (i.orderType || '') === filterForm.orderType)
  if (filterForm.afterSalesChannel) data = data.filter(i => (i.afterSalesChannel || '') === filterForm.afterSalesChannel)
  if (filterForm.applyTime && filterForm.applyTime.length === 2) {
    const [start, end] = filterForm.applyTime
    data = data.filter(i => { const t = i.applyTime.substring(0, 10); return t >= start && t <= end })
  }
  if (filterForm.finishTime && filterForm.finishTime.length === 2) {
    const [start, end] = filterForm.finishTime
    data = data.filter(i => { const t = (i.finishTime || '').substring(0, 10); return t && t >= start && t <= end })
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
  if (status === '退款中') return 'warning'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<AfterSalesOrderItem>()

function handleView(row: any) {
  currentItem.value = row
  detailVisible.value = true
}
function handleAudit(row: any) {
  row.status = '已通过'
  ElMessage.success(`售后单【${row.afterNo}】审核通过`)
}
function handleExportCoupon() { ElMessage.success('正在导出券码级数据') }
function handleExportOrder() { ElMessage.success('正在导出订单级数据') }
function handleExportByAfterSales() { ElMessage.success('正在按售后单导出') }
function handleExportByDetail() { ElMessage.success('正在按售后单明细导出') }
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
