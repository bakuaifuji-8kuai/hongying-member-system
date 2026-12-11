<template>
  <BaseListPage
    ref="baseListRef"
    :filters="filters"
    :columns="columns"
    :tabs="tabs"
    :data="filteredData"
    show-index
    @tab-change="handleTabChange"
  >
    <template #action-bar>
      <el-button type="success" @click="handleExport">
        <el-icon><Download /></el-icon>导出Excel
      </el-button>
    </template>
    <template #couponType="{ row }">
      <el-tag size="small">{{ row.couponType }}</el-tag>
    </template>
    <template #couponStatus="{ row }">
      <el-tag :type="statusTag(row.couponStatus)" size="small">{{ row.couponStatus }}</el-tag>
    </template>
    <template #codeStatus="{ row }">
      <el-tag :type="codeStatusTag(row.codeStatus)" size="small">{{ row.codeStatus }}</el-tag>
    </template>
  </BaseListPage>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'

const tabs = [
  { name: 'activity', label: '优惠券活动数据明细' },
  { name: 'verifyDetail', label: '优惠券核销明细' },
  { name: 'verifyShop', label: '优惠券核销(店铺)' },
  { name: 'meituan', label: '美团点评核销明细' },
]

const activeTab = ref('activity')

const filters: FilterOption[] = [
  { prop: 'getDate', label: '获券日期', type: 'daterange' },
  { prop: 'useDate', label: '用券日期', type: 'daterange' },
  { prop: 'couponType', label: '券类型', type: 'select', options: [
    { label: '满减券', value: '满减券' },
    { label: '折扣券', value: '折扣券' },
    { label: '运费券', value: '运费券' },
    { label: '兑换券', value: '兑换券' },
    { label: '停车券', value: '停车券' },
    { label: '余额券', value: '余额券' },
  ] },
  { prop: 'couponStatus', label: '券状态', type: 'select', options: [
    { label: '进行中', value: '进行中' },
    { label: '已发布', value: '已发布' },
    { label: '已结束', value: '已结束' },
  ] },
  { prop: 'getCondition', label: '领取条件', type: 'select', options: [
    { label: '免费领取', value: '免费领取' },
    { label: '花钱购买', value: '花钱购买' },
    { label: '积分兑换', value: '积分兑换' },
  ] },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' },
  { prop: 'couponCode', label: '券码', type: 'input' },
]

const columnsMap: Record<string, TableColumn[]> = {
  activity: [
    { prop: 'couponName', label: '优惠券名称', minWidth: 160 },
    { prop: 'couponType', label: '券类型', width: 100, align: 'center', slot: 'couponType' },
    { prop: 'couponStatus', label: '券状态', width: 100, align: 'center', slot: 'couponStatus' },
    { prop: 'getCondition', label: '领取条件', width: 110 },
    { prop: 'memberPhone', label: '会员手机号', width: 130 },
    { prop: 'memberCard', label: '会员卡号', width: 130 },
    { prop: 'couponCode', label: '券码', width: 140 },
    { prop: 'codeStatus', label: '券码状态', width: 110, align: 'center', slot: 'codeStatus' },
    { prop: 'verifyName', label: '核销人姓名', width: 120 },
    { prop: 'verifyPhone', label: '核销人手机号', width: 130 },
    { prop: 'useTime', label: '用券时间', width: 170 },
    { prop: 'payAmount', label: '购券支付金额', width: 130, align: 'right', formatter: (_r, _c, v) => `¥${Number(v).toFixed(2)}` },
  ],
  verifyDetail: [
    { prop: 'couponName', label: '优惠券名称', minWidth: 160 },
    { prop: 'couponType', label: '券类型', width: 100, align: 'center', slot: 'couponType' },
    { prop: 'couponCode', label: '券码', width: 140 },
    { prop: 'codeStatus', label: '券码状态', width: 110, align: 'center', slot: 'codeStatus' },
    { prop: 'verifyName', label: '核销人姓名', width: 120 },
    { prop: 'verifyPhone', label: '核销人手机号', width: 130 },
    { prop: 'useTime', label: '用券时间', width: 170 },
    { prop: 'verifyStore', label: '核销门店', minWidth: 160 },
    { prop: 'verifyShop', label: '核销店铺', minWidth: 160 },
    { prop: 'orderAmount', label: '订单金额', width: 120, align: 'right', formatter: (_r, _c, v) => `¥${Number(v).toFixed(2)}` },
    { prop: 'deductAmount', label: '抵扣金额', width: 120, align: 'right', formatter: (_r, _c, v) => `¥${Number(v).toFixed(2)}` },
  ],
  verifyShop: [
    { prop: 'verifyShop', label: '核销店铺', minWidth: 180 },
    { prop: 'verifyCount', label: '核销券数', width: 110, align: 'right' },
    { prop: 'verifyAmount', label: '核销金额', width: 130, align: 'right', formatter: (_r, _c, v) => `¥${Number(v).toLocaleString()}` },
    { prop: 'deductTotal', label: '抵扣总金额', width: 130, align: 'right', formatter: (_r, _c, v) => `¥${Number(v).toLocaleString()}` },
    { prop: 'verifyPersons', label: '核销人数', width: 110, align: 'right' },
  ],
  meituan: [
    { prop: 'couponName', label: '优惠券名称', minWidth: 160 },
    { prop: 'couponCode', label: '券码', width: 140 },
    { prop: 'verifyName', label: '核销人姓名', width: 120 },
    { prop: 'verifyPhone', label: '核销人手机号', width: 130 },
    { prop: 'useTime', label: '用券时间', width: 170 },
    { prop: 'channelType', label: '点评渠道', width: 110 },
    { prop: 'verifyStore', label: '核销门店', minWidth: 160 },
    { prop: 'payAmount', label: '实付金额', width: 120, align: 'right', formatter: (_r, _c, v) => `¥${Number(v).toFixed(2)}` },
  ],
}

const columns = computed<TableColumn[]>(() => columnsMap[activeTab.value] || columnsMap.activity)

const baseListRef = ref<InstanceType<typeof BaseListPage>>()

const allData = ref<Record<string, any[]>>({
  activity: [
    { couponName: '满200减30', couponType: '满减券', couponStatus: '进行中', getCondition: '免费领取', memberPhone: '13900139001', memberCard: 'M20260001', couponCode: 'CP00000001', codeStatus: '已核销', verifyName: '林小红', verifyPhone: '13900139001', useTime: '2026-07-24 10:25:30', payAmount: 0 },
    { couponName: '全场8折券', couponType: '折扣券', couponStatus: '已发布', getCondition: '积分兑换', memberPhone: '13900139002', memberCard: 'M20260002', couponCode: 'CP00000002', codeStatus: '未使用', verifyName: '—', verifyPhone: '—', useTime: '—', payAmount: 0 },
    { couponName: '10元运费券', couponType: '运费券', couponStatus: '进行中', getCondition: '免费领取', memberPhone: '13900139003', memberCard: 'M20260003', couponCode: 'CP00000003', codeStatus: '已核销', verifyName: '陈志强', verifyPhone: '13900139003', useTime: '2026-07-23 14:30:18', payAmount: 0 },
    { couponName: '兑换礼品券', couponType: '兑换券', couponStatus: '已结束', getCondition: '花钱购买', memberPhone: '13900139004', memberCard: 'M20260004', couponCode: 'CP00000004', codeStatus: '已核销', verifyName: '黄丽萍', verifyPhone: '13900139004', useTime: '2026-07-22 16:20:08', payAmount: 9.90 },
    { couponName: '2小时停车券', couponType: '停车券', couponStatus: '进行中', getCondition: '免费领取', memberPhone: '13900139005', memberCard: 'M20260005', couponCode: 'CP00000005', codeStatus: '已过期', verifyName: '—', verifyPhone: '—', useTime: '—', payAmount: 0 },
  ],
  verifyDetail: [
    { couponName: '满200减30', couponType: '满减券', couponCode: 'CP00000001', codeStatus: '已核销', verifyName: '林小红', verifyPhone: '13900139001', useTime: '2026-07-24 10:25:30', verifyStore: '洋湖水街-瑞幸咖啡', verifyShop: '洋湖水街-常兴旗舰店', orderAmount: 268.00, deductAmount: 30.00 },
    { couponName: '10元运费券', couponType: '运费券', couponCode: 'CP00000003', codeStatus: '已核销', verifyName: '陈志强', verifyPhone: '13900139003', useTime: '2026-07-23 14:30:18', verifyStore: '洋湖水街-麦当劳', verifyShop: '洋湖水街-麦当劳', orderAmount: 189.00, deductAmount: 10.00 },
    { couponName: '兑换礼品券', couponType: '兑换券', couponCode: 'CP00000004', codeStatus: '已核销', verifyName: '黄丽萍', verifyPhone: '13900139004', useTime: '2026-07-22 16:20:08', verifyStore: '洋湖水街-罗森', verifyShop: '洋湖水街-百货', orderAmount: 99.00, deductAmount: 99.00 },
    { couponName: '满100减15', couponType: '满减券', couponCode: 'CP00000011', codeStatus: '已核销', verifyName: '王晓明', verifyPhone: '13900139005', useTime: '2026-07-21 11:22:47', verifyStore: '天心阁古玩城-永和大王', verifyShop: '天心阁古玩城-龙城超市', orderAmount: 156.00, deductAmount: 15.00 },
    { couponName: '全场8折券', couponType: '折扣券', couponCode: 'CP00000012', codeStatus: '已核销', verifyName: '赵敏', verifyPhone: '13900139006', useTime: '2026-07-20 15:40:30', verifyStore: '洋湖水街-瑞幸咖啡', verifyShop: '洋湖水街-常兴旗舰店', orderAmount: 320.00, deductAmount: 64.00 },
  ],
  verifyShop: [
    { verifyShop: '洋湖水街-常兴旗舰店', verifyCount: 860, verifyAmount: 62400, deductTotal: 23800, verifyPersons: 580 },
    { verifyShop: '洋湖水街-麦当劳', verifyCount: 1020, verifyAmount: 75600, deductTotal: 30200, verifyPersons: 680 },
    { verifyShop: '洋湖水街-百货', verifyCount: 650, verifyAmount: 58200, deductTotal: 21200, verifyPersons: 430 },
    { verifyShop: '天心阁古玩城-龙城超市', verifyCount: 1340, verifyAmount: 38600, deductTotal: 15600, verifyPersons: 890 },
    { verifyShop: '洋湖水街-海底捞火锅', verifyCount: 380, verifyAmount: 16800, deductTotal: 6200, verifyPersons: 260 },
  ],
  meituan: [
    { couponName: '美团双人套餐券', couponCode: 'MT00000001', verifyName: '林小红', verifyPhone: '13900139001', useTime: '2026-07-24 10:25:30', channelType: '美团团购', verifyStore: '洋湖水街-海底捞火锅', payAmount: 168.00 },
    { couponName: '大众点评美甲体验券', couponCode: 'MT00000002', verifyName: '陈志强', verifyPhone: '13900139002', useTime: '2026-07-24 11:30:18', channelType: '到店综合', verifyStore: '天心阁古玩城-CoCo都可茶饮', payAmount: 98.00 },
    { couponName: '美团电影票通兑券', couponCode: 'MT00000003', verifyName: '黄丽萍', verifyPhone: '13900139003', useTime: '2026-07-23 14:20:08', channelType: '休闲娱乐', verifyStore: '洋湖水街-海底捞火锅', payAmount: 59.90 },
    { couponName: '点评生鲜礼盒团购券', couponCode: 'MT00000004', verifyName: '王晓明', verifyPhone: '13900139004', useTime: '2026-07-23 16:45:22', channelType: '商超便利', verifyStore: '洋湖水街-屈臣氏', payAmount: 238.00 },
    { couponName: '美团亲子游乐套餐券', couponCode: 'MT00000005', verifyName: '赵敏', verifyPhone: '13900139005', useTime: '2026-07-22 10:18:29', channelType: '亲子乐园', verifyStore: '天心阁古玩城-吉野家', payAmount: 136.00 },
  ],
})

const filteredData = computed(() => {
  const ff = baseListRef.value?.filterForm || {}
  let data = [...(allData.value[activeTab.value] || [])]
  if (ff.couponType) data = data.filter(i => i.couponType === ff.couponType)
  if (ff.couponStatus) data = data.filter(i => i.couponStatus === ff.couponStatus)
  if (ff.getCondition) data = data.filter(i => i.getCondition === ff.getCondition)
  if (ff.memberPhone) data = data.filter(i => (i.memberPhone || '').includes(ff.memberPhone))
  if (ff.couponCode) data = data.filter(i => (i.couponCode || '').includes(ff.couponCode))
  if (ff.useDate && ff.useDate.length === 2) {
    const [start, end] = ff.useDate
    data = data.filter(i => {
      const t = (i.useTime || '').substring(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

function handleTabChange(name: string) {
  activeTab.value = name
}

function statusTag(status: string) {
  if (status === '进行中') return 'success'
  if (status === '已发布') return 'primary'
  return 'info'
}

function codeStatusTag(status: string) {
  if (status === '已核销') return 'success'
  if (status === '未使用') return 'primary'
  return 'info'
}

function handleExport() {
  ElMessage.success('正在导出优惠券报表，请稍候...')
}
</script>

<style scoped lang="scss">
</style>
