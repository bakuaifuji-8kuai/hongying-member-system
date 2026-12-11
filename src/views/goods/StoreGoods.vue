<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="280"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleBatchAssign">
        <el-icon><component :is="'Share'" /></el-icon>
        <span style="margin-left: 4px">批量分配</span>
      </el-button>
      <el-button @click="handleSelect">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">选择商品</span>
      </el-button>
      <el-button @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>
        <span style="margin-left: 4px">导出</span>
      </el-button>
      <el-button @click="handleExportHistory">
        <el-icon><component :is="'Clock'" /></el-icon>
        <span style="margin-left: 4px">查看导出历史</span>
      </el-button>
    </template>

    <template #image="{ row }">
      <div class="img-placeholder">{{ row.image ? '图片' : '暂无' }}</div>
    </template>

    <template #status="{ row }">
      <el-tag :type="row.status === '在售' ? 'success' : 'info'">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleView(row)">查看</el-button>
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="success" size="small" @click="handlePoster(row)">海报</el-button>
      <el-button link type="warning" size="small" @click="handleToggleStatus(row)">{{ row.status === '在售' ? '下架' : '上架' }}</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" title="编辑门店商品" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="商品名称">
        <el-input v-model="form.name" placeholder="请输入商品名称" disabled />
      </el-form-item>
      <el-form-item label="门店">
        <el-select v-model="form.store" placeholder="请选择门店" style="width: 100%" disabled>
          <el-option label="洋湖水街旗舰店" value="洋湖水街旗舰店" />
          <el-option label="洋湖水街-肯德基" value="洋湖水街-肯德基" />
          <el-option label="洋湖水街-喜茶" value="洋湖水街-喜茶" />
        </el-select>
      </el-form-item>
      <el-form-item label="商品卖点">
        <el-input v-model="form.sellingPoint" type="textarea" :rows="2" placeholder="请输入商品卖点，展示在商品详情页的商品名称下方" />
      </el-form-item>
      <el-form-item label="商城角标">
        <el-select v-model="form.cornerMark" placeholder="请选择商城角标" clearable style="width: 100%">
          <el-option label="爆款" value="爆款" />
          <el-option label="新品" value="新品" />
          <el-option label="会员专享" value="会员专享" />
          <el-option label="限时特惠" value="限时特惠" />
        </el-select>
      </el-form-item>
      <el-form-item label="购买规则">
        <el-input v-model="form.purchaseRule" type="textarea" :rows="3" placeholder="请输入购买规则，如限购数量、购买条件等" />
      </el-form-item>
      <el-form-item label="销售价">
        <el-input-number v-model="form.salePrice" :min="0" :precision="2" style="width: 100%" />
      </el-form-item>
      <el-form-item label="可售库存">
        <el-input-number v-model="form.sellableStock" :min="0" style="width: 100%" />
      </el-form-item>
      <el-form-item label="上架状态">
        <el-select v-model="form.status" placeholder="请选择上架状态" style="width: 100%">
          <el-option label="在售" value="在售" />
          <el-option label="下架" value="下架" />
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
  { prop: 'barcode', label: '商品条码', type: 'input' as const, placeholder: '请输入商品条码' },
  {
    prop: 'store',
    label: '上架门店',
    type: 'select' as const,
    placeholder: '请选择上架门店',
    options: [
      { label: '洋湖水街旗舰店', value: '洋湖水街旗舰店' },
      { label: '洋湖水街-肯德基', value: '洋湖水街-肯德基' },
      { label: '洋湖水街-喜茶', value: '洋湖水街-喜茶' },
    ],
  },
  {
    prop: 'status',
    label: '上架状态',
    type: 'select' as const,
    placeholder: '请选择上架状态',
    options: [
      { label: '在售', value: '在售' },
      { label: '下架', value: '下架' },
    ],
  },
])

const columns = reactive([
  { prop: 'image', label: '商品图片', width: 100, slot: 'image' as const, align: 'center' as const },
  { prop: 'name', label: '商品名称', minWidth: 180 },
  { prop: 'barcode', label: '商品条码', minWidth: 140 },
  { prop: 'store', label: '上架门店', minWidth: 140 },
  { prop: 'salePrice', label: '销售价', width: 100, align: 'right' as const },
  { prop: 'sellableStock', label: '可售库存', width: 100, align: 'right' as const },
  { prop: 'status', label: '上架状态', width: 100, slot: 'status' as const, align: 'center' as const },
])

const tableData = ref([
  { id: 1, image: '', name: '伊利纯牛奶 250ml*12', barcode: '6901234567890', store: '洋湖水街旗舰店', salePrice: 52.90, sellableStock: 320, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 2, image: '', name: '金龙鱼花生油 5L', barcode: '6901234567892', store: '洋湖水街-肯德基', salePrice: 99.00, sellableStock: 85, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 3, image: '', name: '五常大米 5kg', barcode: '6901234567893', store: '洋湖水街-喜茶', salePrice: 69.90, sellableStock: 0, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '下架' },
  { id: 4, image: '', name: '可口可乐 330ml*24', barcode: '6901234567894', store: '洋湖水街旗舰店', salePrice: 45.00, sellableStock: 500, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 5, image: '', name: '乐事原味薯片 75g', barcode: '6901234567895', store: '洋湖水街-肯德基', salePrice: 6.90, sellableStock: 1200, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 6, image: '', name: '奥利奥夹心饼干 116g', barcode: '6901234567896', store: '洋湖水街-喜茶', salePrice: 9.90, sellableStock: 0, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '下架' },
  { id: 7, image: '', name: '蓝月亮洗衣液 2kg', barcode: '6901234567897', store: '洋湖水街旗舰店', salePrice: 35.80, sellableStock: 150, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 8, image: '', name: '维达抽纸 3层130抽*6', barcode: '6901234567898', store: '洋湖水街-肯德基', salePrice: 19.90, sellableStock: 400, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 9, image: '', name: '农夫山泉天然水 550ml*24', barcode: '6901234567899', store: '洋湖水街-喜茶', salePrice: 28.90, sellableStock: 600, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
  { id: 10, image: '', name: '蒙牛特仑苏 250ml*12', barcode: '6901234567891', store: '洋湖水街旗舰店', salePrice: 62.00, sellableStock: 210, sellingPoint: '', cornerMark: '', purchaseRule: '', status: '在售' },
])

const dialogVisible = ref(false)
const form = reactive({
  id: null as number | null,
  image: '',
  name: '',
  barcode: '',
  store: '',
  salePrice: 0,
  sellableStock: 0,
  sellingPoint: '',
  cornerMark: '',
  purchaseRule: '',
  status: '在售',
})

function handleBatchAssign() {
  ElMessage.info('批量分配功能开发中...')
}
function handleSelect() {
  ElMessage.info('选择商品功能开发中...')
}
function handleExport() {
  ElMessage.success('已提交导出任务，支持导出商品海报、导出商品路径、导出商品小程序码')
}
function handleExportHistory() {
  ElMessage.info('查看导出历史：可查看近期导出记录并下载')
}
function handleView(row: any) {
  ElMessage.info(`查看商品：${row.name}（当前页面无法修改，仅查看）`)
}
function handlePoster(row: any) {
  ElMessage.info(`生成商品海报：${row.name}，支持复制小程序路径、小程序链接`)
}
function handleToggleStatus(row: any) {
  const newStatus = row.status === '在售' ? '下架' : '在售'
  ElMessageBox.confirm(`确定要将商品【${row.name}】${newStatus}吗？`, '操作确认', {
    type: 'warning',
  })
    .then(() => {
      row.status = newStatus
      ElMessage.success(`商品【${row.name}】已${newStatus}`)
    })
    .catch(() => {})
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
    ElMessage.success('编辑成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该门店商品吗？此操作不可恢复。', '删除确认', {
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
.img-placeholder {
  width: 50px;
  height: 50px;
  line-height: 50px;
  text-align: center;
  background: #f2f3f5;
  color: #909399;
  font-size: 12px;
  margin: 0 auto;
  border-radius: 4px;
}
</style>
