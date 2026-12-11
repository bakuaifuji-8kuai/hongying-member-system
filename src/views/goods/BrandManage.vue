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
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">新增品牌</span>
      </el-button>
      <el-button @click="handleImport">
        <el-icon><component :is="'Upload'" /></el-icon>
        <span style="margin-left: 4px">导入品牌</span>
      </el-button>
    </template>

    <template #brandLogo="{ row }">
      <div class="img-placeholder">{{ row.logo ? 'Logo' : '暂无' }}</div>
    </template>

    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑品牌' : '新增品牌'" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="品牌名称">
        <el-input v-model="form.brandName" placeholder="请输入品牌名称" />
      </el-form-item>
      <el-form-item label="品牌编码">
        <el-input v-model="form.brandCode" placeholder="请输入品牌编码" />
      </el-form-item>
      <el-form-item label="品牌英文名">
        <el-input v-model="form.brandEnName" placeholder="请输入品牌英文名" />
      </el-form-item>
      <el-form-item label="所属分类">
        <el-select v-model="form.category" placeholder="请选择所属分类" style="width: 100%">
          <el-option label="乳制品" value="乳制品" />
          <el-option label="粮油调味" value="粮油调味" />
          <el-option label="饮料" value="饮料" />
          <el-option label="休闲零食" value="休闲零食" />
          <el-option label="清洁用品" value="清洁用品" />
          <el-option label="纸品" value="纸品" />
          <el-option label="个护美妆" value="个护美妆" />
        </el-select>
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sort" :min="1" style="width: 100%" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
          <el-option label="启用" value="启用" />
          <el-option label="停用" value="停用" />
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
  { prop: 'brandName', label: '品牌名称', type: 'input' as const, placeholder: '请输入品牌名称' },
  { prop: 'brandCode', label: '品牌编码', type: 'input' as const, placeholder: '请输入品牌编码' },
  {
    prop: 'category',
    label: '所属分类',
    type: 'select' as const,
    placeholder: '请选择所属分类',
    options: [
      { label: '乳制品', value: '乳制品' },
      { label: '粮油调味', value: '粮油调味' },
      { label: '饮料', value: '饮料' },
      { label: '休闲零食', value: '休闲零食' },
      { label: '清洁用品', value: '清洁用品' },
      { label: '纸品', value: '纸品' },
      { label: '个护美妆', value: '个护美妆' },
    ],
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select' as const,
    placeholder: '请选择状态',
    options: [
      { label: '启用', value: '启用' },
      { label: '停用', value: '停用' },
    ],
  },
  { prop: 'createTime', label: '创建时间', type: 'daterange' as const, placeholder: '请选择创建时间' },
])

const columns = reactive([
  { prop: 'brandLogo', label: '品牌Logo', width: 100, slot: 'brandLogo' as const, align: 'center' as const },
  { prop: 'brandName', label: '品牌名称', minWidth: 140 },
  { prop: 'brandCode', label: '品牌编码', minWidth: 120 },
  { prop: 'brandEnName', label: '品牌英文名', minWidth: 140 },
  { prop: 'category', label: '所属分类', minWidth: 120 },
  { prop: 'goodsCount', label: '商品数', width: 100, align: 'right' as const },
  { prop: 'sort', label: '排序', width: 80, align: 'center' as const },
  { prop: 'status', label: '状态', width: 90, slot: 'status' as const, align: 'center' as const },
])

const tableData = ref([
  { id: 1, logo: '', brandName: '伊利', brandCode: 'BL001', brandEnName: 'Yili', category: '乳制品', goodsCount: 36, sort: 1, status: '启用' },
  { id: 2, logo: '', brandName: '蒙牛', brandCode: 'BL002', brandEnName: 'Mengniu', category: '乳制品', goodsCount: 42, sort: 2, status: '启用' },
  { id: 3, logo: '', brandName: '金龙鱼', brandCode: 'BL003', brandEnName: 'Arawana', category: '粮油调味', goodsCount: 28, sort: 3, status: '启用' },
  { id: 4, logo: '', brandName: '可口可乐', brandCode: 'BL004', brandEnName: 'Coca-Cola', category: '饮料', goodsCount: 55, sort: 4, status: '启用' },
  { id: 5, logo: '', brandName: '乐事', brandCode: 'BL005', brandEnName: "Lay's", category: '休闲零食', goodsCount: 48, sort: 5, status: '启用' },
  { id: 6, logo: '', brandName: '蓝月亮', brandCode: 'BL006', brandEnName: 'Bluemoon', category: '清洁用品', goodsCount: 22, sort: 6, status: '启用' },
  { id: 7, logo: '', brandName: '维达', brandCode: 'BL007', brandEnName: 'Vinda', category: '纸品', goodsCount: 30, sort: 7, status: '启用' },
  { id: 8, logo: '', brandName: '农夫山泉', brandCode: 'BL008', brandEnName: 'Nongfu Spring', category: '饮料', goodsCount: 38, sort: 8, status: '停用' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  id: null as number | null,
  logo: '',
  brandName: '',
  brandCode: '',
  brandEnName: '',
  category: '',
  goodsCount: 0,
  sort: 1,
  status: '启用',
})

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, logo: '', brandName: '', brandCode: '', brandEnName: '', category: '', goodsCount: 0, sort: 1, status: '启用' })
  dialogVisible.value = true
}
function handleImport() {
  ElMessage.info('导入品牌功能开发中...')
}
function handleEdit(row: any) {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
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
  ElMessageBox.confirm('确定要删除该品牌吗？此操作不可恢复。', '删除确认', {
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