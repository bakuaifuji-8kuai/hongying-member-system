<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="220"
  >
    <template #status="{ row }">
      <el-tag :type="row.status === '上架' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button v-if="row.status === '上架'" type="danger" link size="small" @click="handleToggle(row as any)">下架</el-button>
      <el-button v-else type="success" link size="small" @click="handleToggle(row as any)">上架</el-button>
      <el-button v-if="row.status === '下架'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑直播商品' : '添加直播商品'" width="560px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 商品名称" required>
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="* 原价" required>
        <el-input-number v-model="form.originalPrice" :min="0" :step="0.01" />
      </el-form-item>
      <el-form-item label="* 直播价" required>
        <el-input-number v-model="form.livePrice" :min="0" :step="0.01" />
      </el-form-item>
      <el-form-item label="* 库存" required>
        <el-input-number v-model="form.stock" :min="0" />
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sort" :min="0" />
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" :active-value="'上架'" :inactive-value="'下架'" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'name', label: '商品名称', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '上架', value: '上架' }, { label: '下架', value: '下架' }] },
]

const columns = [
  { prop: 'name', label: '商品名称', minWidth: 200 },
  { prop: 'originalPrice', label: '原价(元)', width: 120, align: 'right' as const },
  { prop: 'livePrice', label: '直播价(元)', width: 130, align: 'right' as const },
  { prop: 'stock', label: '库存', width: 100, align: 'center' as const },
  { prop: 'sales', label: '销量', width: 100, align: 'center' as const },
  { prop: 'sort', label: '排序', width: 80, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

const actions = [
  { label: '添加直播商品', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出直播商品数据') },
]

interface LiveGoodsItem {
  name: string
  originalPrice: number
  livePrice: number
  stock: number
  sales: number
  sort: number
  status: string
}

const tableData = ref<LiveGoodsItem[]>([
  { name: '雅诗兰黛小棕瓶精华50ml', originalPrice: 890, livePrice: 699, stock: 200, sales: 1568, sort: 1, status: '上架' },
  { name: 'SK-II神仙水230ml', originalPrice: 1590, livePrice: 1299, stock: 150, sales: 892, sort: 2, status: '上架' },
  { name: '兰蔻小黑瓶精华75ml', originalPrice: 1080, livePrice: 799, stock: 300, sales: 2156, sort: 3, status: '上架' },
  { name: '迪奥口红999', originalPrice: 350, livePrice: 288, stock: 500, sales: 3680, sort: 4, status: '下架' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  originalPrice: 0,
  livePrice: 0,
  stock: 0,
  sort: 0,
  status: '上架',
})

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.originalPrice = 0
  form.livePrice = 0
  form.stock = 0
  form.sort = 0
  form.status = '上架'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<LiveGoodsItem | null>(null)
function handleView(row: LiveGoodsItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: LiveGoodsItem) {
  isEdit.value = true
  form.name = row.name
  form.originalPrice = row.originalPrice
  form.livePrice = row.livePrice
  form.stock = row.stock
  form.sort = row.sort
  form.status = row.status
  formVisible.value = true
}

function handleToggle(row: LiveGoodsItem) {
  const action = row.status === '上架' ? '下架' : '上架'
  ElMessageBox.confirm(`确认${action}商品【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = action
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: LiveGoodsItem) {
  ElMessageBox.confirm(`确认删除商品【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name || form.originalPrice <= 0 || form.livePrice <= 0 || form.stock < 0) {
    ElMessage.warning('请填写必填项并确保价格和库存有效')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.name === form.name)
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], ...form }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      originalPrice: form.originalPrice,
      livePrice: form.livePrice,
      stock: form.stock,
      sales: 0,
      sort: form.sort,
      status: form.status,
    })
    ElMessage.success('添加成功')
  }
  formVisible.value = false
}
</script>