<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="180"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleBatchAdjust">
        <el-icon><component :is="'Edit'" /></el-icon>
        <span style="margin-left: 4px">批量调整</span>
      </el-button>
      <el-button @click="handleImport">
        <el-icon><component :is="'Upload'" /></el-icon>
        <span style="margin-left: 4px">导入库存</span>
      </el-button>
      <el-button @click="handleExportHistory">
        <el-icon><component :is="'Clock'" /></el-icon>
        <span style="margin-left: 4px">查看导出历史</span>
      </el-button>
      <el-button @click="handleBatchExport">
        <el-icon><component :is="'Download'" /></el-icon>
        <span style="margin-left: 4px">批量导出</span>
      </el-button>
    </template>

    <template #goodsInfo="{ row }">
      <div class="goods-info-cell">
        <div class="goods-image-wrap">
          <img v-if="row.image" :src="row.image" class="goods-thumb" />
          <div v-else class="img-placeholder">暂无</div>
        </div>
        <div class="goods-info-detail">
          <div class="goods-name" :title="row.name">{{ row.name }}</div>
          <div class="goods-meta">
            <span>编码: {{ row.code }}</span>
          </div>
        </div>
      </div>
    </template>

    <template #stockStatus="{ row }">
      <el-tag :type="row.stockStatus === '正常' ? 'success' : row.stockStatus === '预警' ? 'warning' : 'danger'" size="small">{{ row.stockStatus }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleAdjust(row)">调整</el-button>
      <el-button link type="primary" size="small" @click="handleLog(row)">日志</el-button>
    </template>
  </BaseListPage>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = reactive([
  { prop: 'name', label: '商品名称', type: 'input' as const, placeholder: '请输入商品名称' },
  { prop: 'code', label: '商品编码', type: 'input' as const, placeholder: '请输入商品编码' },
  { prop: 'barcode', label: '商品条码', type: 'input' as const, placeholder: '请输入商品条码' },
  {
    prop: 'store',
    label: '门店',
    type: 'select' as const,
    placeholder: '请选择门店',
    options: [
      { label: '洋湖水街旗舰店', value: '洋湖水街旗舰店' },
      { label: '洋湖水街-肯德基', value: '洋湖水街-肯德基' },
      { label: '洋湖水街-喜茶', value: '洋湖水街-喜茶' },
    ],
  },
  {
    prop: 'warehouse',
    label: '仓库',
    type: 'select' as const,
    placeholder: '请选择仓库',
    options: [
      { label: '中心仓', value: '中心仓' },
      { label: '南山仓', value: '南山仓' },
      { label: '福田仓', value: '福田仓' },
      { label: '罗湖仓', value: '罗湖仓' },
    ],
  },
  {
    prop: 'areaCode',
    label: '库区',
    type: 'select' as const,
    placeholder: '请选择库区',
    options: [
      { label: '常温食品区', value: '常温食品区' },
      { label: '冷藏乳制品区', value: '冷藏乳制品区' },
      { label: '粮油调味区', value: '粮油调味区' },
      { label: '日用百货区', value: '日用百货区' },
    ],
  },
  {
    prop: 'stockStatus',
    label: '库存状态',
    type: 'select' as const,
    placeholder: '请选择库存状态',
    options: [
      { label: '正常', value: '正常' },
      { label: '预警', value: '预警' },
      { label: '缺货', value: '缺货' },
    ],
  },
  {
    prop: 'inStock',
    label: '是否有货',
    type: 'select' as const,
    placeholder: '请选择是否有货',
    options: [
      { label: '有货', value: '有货' },
      { label: '无货', value: '无货' },
    ],
  },
  { prop: 'createTime', label: '更新时间', type: 'daterange' as const, placeholder: '请选择更新时间' },
])

const columns = reactive([
  { prop: 'goodsInfo', label: '商品信息', minWidth: 220, slot: 'goodsInfo' as const },
  { prop: 'barcode', label: '商品条码', minWidth: 140 },
  { prop: 'store', label: '门店', minWidth: 120 },
  { prop: 'warehouse', label: '仓库', minWidth: 100 },
  { prop: 'areaCode', label: '库区', minWidth: 120 },
  { prop: 'totalStock', label: '总库存', width: 90, align: 'right' as const },
  { prop: 'sellableStock', label: '可售库存', width: 90, align: 'right' as const },
  { prop: 'orderLockedStock', label: '订单锁定库存', width: 120, align: 'right' as const },
  { prop: 'safetyStock', label: '安全库存', width: 90, align: 'right' as const },
  { prop: 'virtualStock', label: '虚拟库存', width: 90, align: 'right' as const },
  { prop: 'activityLockedStock', label: '活动锁定库存', width: 120, align: 'right' as const },
  { prop: 'activityRemainingStock', label: '活动剩余库存', width: 120, align: 'right' as const },
  { prop: 'stockStatus', label: '库存状态', width: 100, slot: 'stockStatus' as const, align: 'center' as const },
])

const sampleImages = [
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1607301406259-dfb11868b8d8?w=400&h=400&fit=crop',
]

const tableData = ref([
  { id: 1, code: 'SP20240001', barcode: '6901234567890', name: '伊利纯牛奶 250ml*12', store: '洋湖水街旗舰店', warehouse: '中心仓', areaCode: '常温食品区', totalStock: 350, sellableStock: 320, orderLockedStock: 20, safetyStock: 50, virtualStock: 40, activityLockedStock: 10, activityRemainingStock: 5, stockStatus: '正常', image: sampleImages[0] },
  { id: 2, code: 'SP20240002', barcode: '6901234567891', name: '蒙牛特仑苏 250ml*12', store: '洋湖水街-肯德基', warehouse: '南山仓', areaCode: '冷藏乳制品区', totalStock: 230, sellableStock: 210, orderLockedStock: 10, safetyStock: 30, virtualStock: 10, activityLockedStock: 0, activityRemainingStock: 0, stockStatus: '正常', image: sampleImages[1] },
  { id: 3, code: 'SP20240003', barcode: '6901234567892', name: '金龙鱼花生油 5L', store: '洋湖水街-喜茶', warehouse: '福田仓', areaCode: '粮油调味区', totalStock: 100, sellableStock: 85, orderLockedStock: 5, safetyStock: 100, virtualStock: 0, activityLockedStock: 10, activityRemainingStock: 8, stockStatus: '预警', image: sampleImages[2] },
  { id: 4, code: 'SP20240004', barcode: '6901234567893', name: '五常大米 5kg', store: '洋湖水街旗舰店', warehouse: '中心仓', areaCode: '粮油调味区', totalStock: 0, sellableStock: 0, orderLockedStock: 0, safetyStock: 20, virtualStock: 0, activityLockedStock: 0, activityRemainingStock: 0, stockStatus: '缺货', image: '' },
  { id: 5, code: 'SP20240005', barcode: '6901234567894', name: '可口可乐 330ml*24', store: '洋湖水街-肯德基', warehouse: '南山仓', areaCode: '常温食品区', totalStock: 550, sellableStock: 500, orderLockedStock: 50, safetyStock: 80, virtualStock: 80, activityLockedStock: 20, activityRemainingStock: 15, stockStatus: '正常', image: '' },
  { id: 6, code: 'SP20240006', barcode: '6901234567895', name: '乐事原味薯片 75g', store: '洋湖水街-喜茶', warehouse: '福田仓', areaCode: '常温食品区', totalStock: 1300, sellableStock: 1200, orderLockedStock: 80, safetyStock: 200, virtualStock: 180, activityLockedStock: 20, activityRemainingStock: 10, stockStatus: '正常', image: '' },
  { id: 7, code: 'SP20240007', barcode: '6901234567896', name: '奥利奥夹心饼干 116g', store: '洋湖水街旗舰店', warehouse: '中心仓', areaCode: '常温食品区', totalStock: 25, sellableStock: 15, orderLockedStock: 5, safetyStock: 50, virtualStock: 0, activityLockedStock: 5, activityRemainingStock: 2, stockStatus: '预警', image: '' },
  { id: 8, code: 'SP20240008', barcode: '6901234567897', name: '蓝月亮洗衣液 2kg', store: '洋湖水街-肯德基', warehouse: '南山仓', areaCode: '日用百货区', totalStock: 170, sellableStock: 150, orderLockedStock: 10, safetyStock: 30, virtualStock: 20, activityLockedStock: 0, activityRemainingStock: 0, stockStatus: '正常', image: '' },
  { id: 9, code: 'SP20240009', barcode: '6901234567898', name: '维达抽纸 3层130抽*6', store: '洋湖水街-喜茶', warehouse: '福田仓', areaCode: '日用百货区', totalStock: 440, sellableStock: 400, orderLockedStock: 30, safetyStock: 60, virtualStock: 50, activityLockedStock: 10, activityRemainingStock: 5, stockStatus: '正常', image: '' },
  { id: 10, code: 'SP20240010', barcode: '6901234567899', name: '农夫山泉天然水 550ml*24', store: '洋湖水街旗舰店', warehouse: '中心仓', areaCode: '常温食品区', totalStock: 650, sellableStock: 600, orderLockedStock: 40, safetyStock: 100, virtualStock: 90, activityLockedStock: 20, activityRemainingStock: 10, stockStatus: '正常', image: '' },
])

function handleBatchAdjust() {
  console.log('批量调整')
}
function handleImport() {
  console.log('导入库存')
}
function handleExportHistory() {
  console.log('查看导出历史')
}
function handleBatchExport() {
  console.log('批量导出')
}
function handleAdjust(row: any) {
  console.log('调整', row)
}
function handleLog(row: any) {
  console.log('日志', row)
}
</script>

<style scoped lang="scss">
.goods-info-cell {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.goods-image-wrap {
  flex-shrink: 0;
}

.goods-thumb {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
  display: block;
}

.img-placeholder {
  width: 50px;
  height: 50px;
  line-height: 50px;
  text-align: center;
  background: #f2f3f5;
  color: #909399;
  font-size: 12px;
  border-radius: 4px;
}

.goods-info-detail {
  flex: 1;
  min-width: 0;
}

.goods-name {
  font-size: 14px;
  color: #303133;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.goods-meta {
  font-size: 12px;
  color: #909399;
  margin-top: 2px;
}
</style>