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
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">新增商品</span>
      </el-button>
      <el-button @click="handleBatchPerfect">
        <el-icon><component :is="'Upload'" /></el-icon>
        <span style="margin-left: 4px">批量完善商品信息</span>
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

    <template #goodsImage="{ row }">
      <div class="img-placeholder">{{ row.image ? '图片' : '暂无' }}</div>
    </template>

    <template #saleStatus="{ row }">
      <el-tag :type="row.saleStatus === '在售' ? 'success' : 'info'" size="small">{{ row.saleStatus }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleView(row)">查看</el-button>
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="success" size="small" @click="handlePoster(row)">海报</el-button>
      <el-button link type="warning" size="small" @click="handleToggleStatus(row)">{{ row.saleStatus === '在售' ? '下架' : '上架' }}</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑商品' : '新增商品'" width="560px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="商品编码">
        <el-input v-model="form.code" placeholder="请输入商品编码" />
      </el-form-item>
      <el-form-item label="商品条码">
        <el-input v-model="form.barcode" placeholder="请输入商品条码" />
      </el-form-item>
      <el-form-item label="商品名称">
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="商城分类">
        <el-select v-model="form.category" placeholder="请选择商城分类" style="width: 100%">
          <el-option label="乳制品" value="乳制品" />
          <el-option label="粮油调味" value="粮油调味" />
          <el-option label="饮料" value="饮料" />
          <el-option label="休闲零食" value="休闲零食" />
          <el-option label="清洁用品" value="清洁用品" />
        </el-select>
      </el-form-item>
      <el-form-item label="品牌">
        <el-select v-model="form.brand" placeholder="请选择品牌" style="width: 100%">
          <el-option label="伊利" value="伊利" />
          <el-option label="蒙牛" value="蒙牛" />
          <el-option label="金龙鱼" value="金龙鱼" />
          <el-option label="五常" value="五常" />
          <el-option label="可口可乐" value="可口可乐" />
          <el-option label="乐事" value="乐事" />
        </el-select>
      </el-form-item>
      <el-form-item label="商品重量">
        <el-input-number v-model="form.weight" :min="0" :precision="2" placeholder="请输入商品重量" style="width: 100%" />
        <span style="margin-left: 8px; color: #909399;">kg</span>
      </el-form-item>
      <el-form-item label="存储条件">
        <el-select v-model="form.storageCondition" placeholder="请选择存储条件" style="width: 100%">
          <el-option label="冷藏" value="冷藏" />
          <el-option label="冷冻" value="冷冻" />
          <el-option label="常温" value="常温" />
        </el-select>
      </el-form-item>
      <el-form-item label="单位">
        <el-input v-model="form.unit" placeholder="请输入单位" />
      </el-form-item>
      <el-form-item label="规格">
        <el-input v-model="form.spec" placeholder="请输入规格" />
      </el-form-item>
      <el-form-item label="商品图片">
        <div class="img-upload" @click="handleUploadImage">
          <div class="img-placeholder">{{ form.image ? '图片' : '暂无' }}</div>
        </div>
      </el-form-item>
      <el-form-item label="图文详情">
        <el-input v-model="form.detailImages" type="textarea" :rows="3" placeholder="支持上传多张图，限制为10M" />
      </el-form-item>
      <el-form-item label="销售状态">
        <el-select v-model="form.saleStatus" placeholder="请选择销售状态" style="width: 100%">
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
    prop: 'saleStatus',
    label: '销售状态',
    type: 'select' as const,
    placeholder: '请选择销售状态',
    options: [
      { label: '在售', value: '在售' },
      { label: '下架', value: '下架' },
    ],
  },
  { prop: 'createTime', label: '创建时间', type: 'daterange' as const, placeholder: '请选择创建时间' },
])

const columns = reactive([
  { prop: 'goodsImage', label: '商品图片', width: 100, slot: 'goodsImage' as const, align: 'center' as const },
  { prop: 'name', label: '商品名称', minWidth: 180 },
  { prop: 'barcode', label: '商品条码', minWidth: 140 },
  { prop: 'onShelfCount', label: '上架门店', width: 100, align: 'right' as const },
  { prop: 'offShelfCount', label: '下架门店', width: 100, align: 'right' as const },
  { prop: 'invalidCount', label: '无效门店', width: 100, align: 'right' as const },
  { prop: 'category', label: '分类', minWidth: 120 },
  { prop: 'brand', label: '品牌', minWidth: 120 },
  { prop: 'unit', label: '单位', width: 80, align: 'center' as const },
  { prop: 'spec', label: '规格', minWidth: 140 },
  { prop: 'saleStatus', label: '销售状态', width: 100, slot: 'saleStatus' as const, align: 'center' as const },
])

const tableData = ref([
  { id: 1, code: 'SP20240001', barcode: '6901234567890', name: '伊利纯牛奶', image: '', category: '乳制品', brand: '伊利', unit: '箱', spec: '250ml*12', onShelfCount: 3, offShelfCount: 1, invalidCount: 0, saleStatus: '在售' },
  { id: 2, code: 'SP20240002', barcode: '6901234567891', name: '蒙牛特仑苏', image: '', category: '乳制品', brand: '蒙牛', unit: '箱', spec: '250ml*12', onShelfCount: 2, offShelfCount: 0, invalidCount: 1, saleStatus: '在售' },
  { id: 3, code: 'SP20240003', barcode: '6901234567892', name: '金龙鱼花生油', image: '', category: '粮油调味', brand: '金龙鱼', unit: '桶', spec: '5L', onShelfCount: 4, offShelfCount: 2, invalidCount: 0, saleStatus: '在售' },
  { id: 4, code: 'SP20240004', barcode: '6901234567893', name: '五常大米', image: '', category: '粮油调味', brand: '五常', unit: '袋', spec: '5kg', onShelfCount: 0, offShelfCount: 4, invalidCount: 1, saleStatus: '下架' },
  { id: 5, code: 'SP20240005', barcode: '6901234567894', name: '可口可乐', image: '', category: '饮料', brand: '可口可乐', unit: '箱', spec: '330ml*24', onShelfCount: 3, offShelfCount: 1, invalidCount: 0, saleStatus: '在售' },
  { id: 6, code: 'SP20240006', barcode: '6901234567895', name: '乐事原味薯片', image: '', category: '休闲零食', brand: '乐事', unit: '袋', spec: '75g', onShelfCount: 5, offShelfCount: 0, invalidCount: 0, saleStatus: '在售' },
  { id: 7, code: 'SP20240007', barcode: '6901234567896', name: '奥利奥夹心饼干', image: '', category: '休闲零食', brand: '乐事', unit: '盒', spec: '116g', onShelfCount: 2, offShelfCount: 3, invalidCount: 0, saleStatus: '在售' },
  { id: 8, code: 'SP20240008', barcode: '6901234567897', name: '蓝月亮洗衣液', image: '', category: '清洁用品', brand: '伊利', unit: '瓶', spec: '2kg', onShelfCount: 3, offShelfCount: 0, invalidCount: 1, saleStatus: '在售' },
  { id: 9, code: 'SP20240009', barcode: '6901234567898', name: '维达抽纸', image: '', category: '清洁用品', brand: '金龙鱼', unit: '提', spec: '3层130抽*6', onShelfCount: 4, offShelfCount: 1, invalidCount: 0, saleStatus: '在售' },
  { id: 10, code: 'SP20240010', barcode: '6901234567899', name: '农夫山泉天然水', image: '', category: '饮料', brand: '五常', unit: '箱', spec: '550ml*24', onShelfCount: 3, offShelfCount: 2, invalidCount: 0, saleStatus: '在售' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  id: null as number | null,
  code: '',
  barcode: '',
  name: '',
  category: '',
  brand: '',
  unit: '',
  spec: '',
  weight: 0,
  storageCondition: '',
  image: '',
  detailImages: '',
  saleStatus: '在售',
})

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, code: '', barcode: '', name: '', category: '', brand: '', unit: '', spec: '', weight: 0, storageCondition: '', image: '', detailImages: '', saleStatus: '在售' })
  dialogVisible.value = true
}
function handleImport() {
  ElMessage.info('导入商品功能开发中...')
}
function handleBatchPerfect() {
  ElMessage.info('批量完善商品信息：可下载导入模板，按模板要求填充后上传')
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
  const newStatus = row.saleStatus === '在售' ? '下架' : '在售'
  ElMessageBox.confirm(`确定要将商品【${row.name}】${newStatus}吗？`, '操作确认', {
    type: 'warning',
  })
    .then(() => {
      row.saleStatus = newStatus
      ElMessage.success(`商品【${row.name}】已${newStatus}`)
    })
    .catch(() => {})
}
function handleUploadImage() {
  ElMessage.info('请选择商品图片上传，建议尺寸800*800，大小不超过3M')
}
function handleEdit(row: any) {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}
function handleCopy(row: any) {
  const newId = Math.max(...tableData.value.map((r) => r.id)) + 1
  tableData.value.unshift({
    ...JSON.parse(JSON.stringify(row)),
    id: newId,
    name: row.name + ' - 副本',
  })
  ElMessage.success('复制成功')
}
function handleSave() {
  if (isEdit.value && form.id) {
    const idx = tableData.value.findIndex((item) => item.id === form.id)
    if (idx > -1) {
      tableData.value[idx] = { ...tableData.value[idx], ...form, id: form.id! }
    }
    ElMessage.success('编辑成功')
  } else {
    const newId = Math.max(...tableData.value.map((r) => r.id)) + 1
    tableData.value.unshift({ ...form, id: newId })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该商品吗？此操作不可恢复。', '删除确认', {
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
.img-upload {
  cursor: pointer;
  display: inline-block;
}
</style>