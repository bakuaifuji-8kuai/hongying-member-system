<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="260"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">新增分类</span>
      </el-button>
    </template>

    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleEditStock(row)">修改安全库存</el-button>
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑分类' : '新增分类'" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="分类名称">
        <el-input v-model="form.name" placeholder="请输入分类名称" />
      </el-form-item>
      <el-form-item label="分类编码">
        <el-input v-model="form.code" placeholder="请输入分类编码" />
      </el-form-item>
      <el-form-item label="上级分类">
        <el-input v-model="form.parentName" placeholder="请输入上级分类（无则填-）" />
      </el-form-item>
      <el-form-item label="分类层级">
        <el-select v-model="form.level" placeholder="请选择分类层级" style="width: 100%">
          <el-option label="一级" value="一级" />
          <el-option label="二级" value="二级" />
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

  <el-dialog v-model="stockDialogVisible" title="修改安全库存" width="450px" destroy-on-close>
    <el-form :model="stockForm" label-width="120px">
      <el-form-item label="分类名称">
        <el-input v-model="stockForm.name" disabled />
      </el-form-item>
      <el-form-item label="安全库存">
        <el-input-number v-model="stockForm.safetyStock" :min="0" style="width: 100%" />
      </el-form-item>
      <el-form-item>
        <span style="color: #909399; font-size: 12px;">安全库存为预留库存，减少因线下原因导致小程序端超卖的情况发生</span>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="stockDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSaveStock">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = reactive([
  { prop: 'name', label: '分类名称', type: 'input' as const, placeholder: '请输入分类名称' },
  { prop: 'code', label: '分类编码', type: 'input' as const, placeholder: '请输入分类编码' },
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
])

const columns = reactive([
  { prop: 'name', label: '分类名称', minWidth: 180 },
  { prop: 'code', label: '分类编码', width: 140 },
  { prop: 'parentName', label: '上级分类', minWidth: 140 },
  { prop: 'level', label: '分类层级', width: 100, align: 'center' as const },
  { prop: 'goodsCount', label: '商品数', width: 100, align: 'right' as const },
  { prop: 'safetyStock', label: '安全库存', width: 100, align: 'right' as const },
  { prop: 'sort', label: '排序', width: 80, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, slot: 'status' as const, align: 'center' as const },
])

const tableData = ref([
  { id: 1, name: '食品饮料', code: 'C001', parentName: '-', level: '一级', goodsCount: 356, safetyStock: 50, sort: 1, status: '启用' },
  { id: 2, name: '乳制品', code: 'C00101', parentName: '食品饮料', level: '二级', goodsCount: 86, safetyStock: 30, sort: 1, status: '启用' },
  { id: 3, name: '饮料', code: 'C00102', parentName: '食品饮料', level: '二级', goodsCount: 120, safetyStock: 80, sort: 2, status: '启用' },
  { id: 4, name: '休闲零食', code: 'C00103', parentName: '食品饮料', level: '二级', goodsCount: 150, safetyStock: 200, sort: 3, status: '启用' },
  { id: 5, name: '粮油调味', code: 'C002', parentName: '-', level: '一级', goodsCount: 128, safetyStock: 100, sort: 2, status: '启用' },
  { id: 6, name: '米面', code: 'C00201', parentName: '粮油调味', level: '二级', goodsCount: 56, safetyStock: 60, sort: 1, status: '启用' },
  { id: 7, name: '食用油', code: 'C00202', parentName: '粮油调味', level: '二级', goodsCount: 42, safetyStock: 40, sort: 2, status: '启用' },
  { id: 8, name: '日用百货', code: 'C003', parentName: '-', level: '一级', goodsCount: 210, safetyStock: 0, sort: 3, status: '停用' },
  { id: 9, name: '洗护清洁', code: 'C00301', parentName: '日用百货', level: '二级', goodsCount: 95, safetyStock: 30, sort: 1, status: '启用' },
  { id: 10, name: '纸品', code: 'C00302', parentName: '日用百货', level: '二级', goodsCount: 68, safetyStock: 50, sort: 2, status: '停用' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const stockDialogVisible = ref(false)
const form = reactive({
  id: null as number | null,
  name: '',
  code: '',
  parentName: '-',
  level: '一级',
  goodsCount: 0,
  safetyStock: 0,
  sort: 1,
  status: '启用',
})
const stockForm = reactive({
  id: null as number | null,
  name: '',
  safetyStock: 0,
})

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, name: '', code: '', parentName: '-', level: '一级', goodsCount: 0, safetyStock: 0, sort: 1, status: '启用' })
  dialogVisible.value = true
}
function handleEditStock(row: any) {
  Object.assign(stockForm, { id: row.id, name: row.name, safetyStock: row.safetyStock })
  stockDialogVisible.value = true
}
function handleSaveStock() {
  if (stockForm.id) {
    const idx = tableData.value.findIndex((item) => item.id === stockForm.id)
    if (idx > -1) {
      tableData.value[idx].safetyStock = stockForm.safetyStock
    }
    ElMessage.success('安全库存修改成功')
  }
  stockDialogVisible.value = false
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
  ElMessageBox.confirm('确定要删除该分类吗？此操作不可恢复。', '删除确认', {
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
