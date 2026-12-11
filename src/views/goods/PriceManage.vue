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
        <span style="margin-left: 4px">批量调价</span>
      </el-button>
      <el-button @click="handleImport">
        <el-icon><component :is="'Upload'" /></el-icon>
        <span style="margin-left: 4px">导入价格</span>
      </el-button>
      <el-button @click="handleExportHistory">
        <el-icon><component :is="'Clock'" /></el-icon>
        <span style="margin-left: 4px">查看导出历史</span>
      </el-button>
      <el-button @click="handleBatchExport">
        <el-icon><component :is="'Download'" /></el-icon>
        <span style="margin-left: 4px">导出价格</span>
      </el-button>
      <el-button @click="handlePriceHistory">
        <el-icon><component :is="'Clock'" /></el-icon>
        <span style="margin-left: 4px">调价记录</span>
      </el-button>
      <el-button @click="handleViewPromotion">
        <el-icon><component :is="'View'" /></el-icon>
        <span style="margin-left: 4px">查看促销活动</span>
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

    <template #status="{ row }">
      <el-tag :type="row.status === '生效中' ? 'success' : row.status === '待生效' ? 'warning' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleEdit(row)">调价</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" title="调价" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="销售价">
        <el-input-number v-model="form.salePrice" :min="0" :precision="2" style="width: 100%" />
      </el-form-item>
      <el-form-item label="会员价">
        <el-input-number v-model="form.memberPrice" :min="0" :precision="2" style="width: 100%" />
      </el-form-item>
      <el-form-item label="促销价">
        <el-input-number v-model="form.promoPrice" :min="0" :precision="2" style="width: 100%" />
      </el-form-item>
      <el-form-item label="生效时间">
        <el-date-picker v-model="form.effectiveTime" type="datetime" placeholder="请选择生效时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
          <el-option label="生效中" value="生效中" />
          <el-option label="待生效" value="待生效" />
          <el-option label="已过期" value="已过期" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSave">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = reactive([
  { prop: 'name', label: '商品名称', type: 'input' as const, placeholder: '请输入商品名称' },
  { prop: 'code', label: '商品编码', type: 'input' as const, placeholder: '请输入商品编码' },
  { prop: 'barcode', label: '商品条码', type: 'input' as const, placeholder: '请输入商品条码' },
  {
    prop: 'brand',
    label: '品牌',
    type: 'select' as const,
    placeholder: '请选择品牌',
    options: [
      { label: '伊利', value: '伊利' },
      { label: '蒙牛', value: '蒙牛' },
      { label: '金龙鱼', value: '金龙鱼' },
      { label: '五常', value: '五常' },
      { label: '可口可乐', value: '可口可乐' },
      { label: '乐事', value: '乐事' },
    ],
  },
  {
    prop: 'category',
    label: '分类',
    type: 'select' as const,
    placeholder: '请选择分类',
    options: [
      { label: '乳制品', value: '乳制品' },
      { label: '粮油调味', value: '粮油调味' },
      { label: '饮料', value: '饮料' },
      { label: '休闲零食', value: '休闲零食' },
      { label: '清洁用品', value: '清洁用品' },
    ],
  },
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
    prop: 'priceType',
    label: '价格类型',
    type: 'select' as const,
    placeholder: '请选择价格类型',
    options: [
      { label: '销售价', value: '销售价' },
      { label: '会员价', value: '会员价' },
      { label: '促销价', value: '促销价' },
    ],
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select' as const,
    placeholder: '请选择状态',
    options: [
      { label: '生效中', value: '生效中' },
      { label: '待生效', value: '待生效' },
      { label: '已过期', value: '已过期' },
    ],
  },
  { prop: 'createTime', label: '创建时间', type: 'daterange' as const, placeholder: '请选择创建时间' },
])

const columns = reactive([
  { prop: 'goodsInfo', label: '商品信息', minWidth: 220, slot: 'goodsInfo' as const },
  { prop: 'barcode', label: '商品条码', minWidth: 140 },
  { prop: 'brand', label: '品牌', minWidth: 100 },
  { prop: 'category', label: '分类', minWidth: 100 },
  { prop: 'store', label: '门店', minWidth: 120 },
  { prop: 'salePrice', label: '销售价', width: 100, align: 'right' as const },
  { prop: 'memberPrice', label: '会员价', width: 100, align: 'right' as const },
  { prop: 'promoPrice', label: '促销价', width: 100, align: 'right' as const },
  { prop: 'effectiveTime', label: '生效时间', minWidth: 160 },
  { prop: 'status', label: '状态', width: 90, slot: 'status' as const, align: 'center' as const },
])

const sampleImages = [
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1607301406259-dfb11868b8d8?w=400&h=400&fit=crop',
]

const tableData = ref([
  { id: 1, code: 'SP20240001', barcode: '6901234567890', name: '伊利纯牛奶 250ml*12', brand: '伊利', category: '乳制品', store: '洋湖水街旗舰店', salePrice: 52.90, memberPrice: 49.90, promoPrice: 45.00, effectiveTime: '2024-03-01 00:00:00', status: '生效中', image: sampleImages[0] },
  { id: 2, code: 'SP20240002', barcode: '6901234567891', name: '蒙牛特仑苏 250ml*12', brand: '蒙牛', category: '乳制品', store: '洋湖水街-肯德基', salePrice: 62.00, memberPrice: 58.00, promoPrice: 55.00, effectiveTime: '2024-03-05 00:00:00', status: '待生效', image: sampleImages[1] },
  { id: 3, code: 'SP20240003', barcode: '6901234567892', name: '金龙鱼花生油 5L', brand: '金龙鱼', category: '粮油调味', store: '洋湖水街-喜茶', salePrice: 99.00, memberPrice: 95.00, promoPrice: 89.00, effectiveTime: '2024-02-20 00:00:00', status: '已过期', image: sampleImages[2] },
  { id: 4, code: 'SP20240004', barcode: '6901234567893', name: '五常大米 5kg', brand: '五常', category: '粮油调味', store: '洋湖水街旗舰店', salePrice: 69.90, memberPrice: 65.00, promoPrice: 59.90, effectiveTime: '2024-03-10 00:00:00', status: '待生效', image: '' },
  { id: 5, code: 'SP20240005', barcode: '6901234567894', name: '可口可乐 330ml*24', brand: '可口可乐', category: '饮料', store: '洋湖水街-肯德基', salePrice: 45.00, memberPrice: 42.00, promoPrice: 39.90, effectiveTime: '2024-02-28 00:00:00', status: '生效中', image: '' },
  { id: 6, code: 'SP20240006', barcode: '6901234567895', name: '乐事原味薯片 75g', brand: '乐事', category: '休闲零食', store: '洋湖水街-喜茶', salePrice: 6.90, memberPrice: 6.50, promoPrice: 5.90, effectiveTime: '2024-03-01 00:00:00', status: '生效中', image: '' },
  { id: 7, code: 'SP20240007', barcode: '6901234567896', name: '奥利奥夹心饼干 116g', brand: '乐事', category: '休闲零食', store: '洋湖水街旗舰店', salePrice: 9.90, memberPrice: 9.00, promoPrice: 8.50, effectiveTime: '2024-02-15 00:00:00', status: '已过期', image: '' },
  { id: 8, code: 'SP20240008', barcode: '6901234567897', name: '蓝月亮洗衣液 2kg', brand: '伊利', category: '清洁用品', store: '洋湖水街-肯德基', salePrice: 35.80, memberPrice: 32.80, promoPrice: 29.90, effectiveTime: '2024-03-12 00:00:00', status: '待生效', image: '' },
  { id: 9, code: 'SP20240009', barcode: '6901234567898', name: '维达抽纸 3层130抽*6', brand: '金龙鱼', category: '清洁用品', store: '洋湖水街-喜茶', salePrice: 19.90, memberPrice: 18.00, promoPrice: 16.90, effectiveTime: '2024-03-01 00:00:00', status: '生效中', image: '' },
  { id: 10, code: 'SP20240010', barcode: '6901234567899', name: '农夫山泉天然水 550ml*24', brand: '五常', category: '饮料', store: '洋湖水街旗舰店', salePrice: 28.90, memberPrice: 26.90, promoPrice: 25.00, effectiveTime: '2024-03-08 00:00:00', status: '待生效', image: '' },
])

const dialogVisible = ref(false)
const form = reactive({
  id: null as number | null,
  salePrice: 0,
  memberPrice: 0,
  promoPrice: 0,
  effectiveTime: '',
  status: '生效中',
})

function handleBatchAdjust() {
  ElMessage.info('批量调价功能开发中...')
}
function handleImport() {
  ElMessage.info('导入价格功能开发中...')
}
function handleExportHistory() {
  ElMessage.info('查看导出历史功能开发中...')
}
function handleBatchExport() {
  ElMessage.success('已提交批量导出任务，请到「查看导出历史」中下载')
}
function handlePriceHistory() {
  ElMessage.info('调价记录：仅支持查询近3个月的记录')
}
function handleViewPromotion() {
  ElMessage.info('查看促销活动：查看商品关联的已发布活动')
}
function handleEdit(row: any) {
  Object.assign(form, row)
  dialogVisible.value = true
}
function handleSave() {
  if (form.id) {
    const idx = tableData.value.findIndex((item) => item.id === form.id)
    if (idx > -1) {
      tableData.value[idx] = { ...tableData.value[idx], ...form, id: form.id! }
    }
    ElMessage.success('调价成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该价格记录吗？此操作不可恢复。', '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      tableData.value = tableData.value.filter((item) => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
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