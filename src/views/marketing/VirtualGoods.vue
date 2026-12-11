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
    <template #category="{ row }">
      <el-tag :type="categoryType(row.category)" size="small">{{ row.category }}</el-tag>
    </template>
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

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑虚拟商品' : '新增虚拟商品'" width="600px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 商品名称" required>
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="商品编码">
        <el-input v-model="form.code" placeholder="自动生成" :disabled="isEdit" />
      </el-form-item>
      <el-form-item label="* 分类" required>
        <el-select v-model="form.category" placeholder="请选择分类" style="width: 100%">
          <el-option label="兑换码" value="兑换码" />
          <el-option label="卡密" value="卡密" />
          <el-option label="链接" value="链接" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 价格(元)" required>
        <el-input-number v-model="form.price" :min="0" :precision="2" />
      </el-form-item>
      <el-form-item label="* 库存" required>
        <el-input-number v-model="form.stock" :min="0" />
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

  <el-dialog v-model="detailVisible" title="虚拟商品详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="商品名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="商品编码">{{ currentItem.code }}</el-descriptions-item>
      <el-descriptions-item label="分类">
        <el-tag :type="categoryType(currentItem.category)" size="small">{{ currentItem.category }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="价格(元)">{{ currentItem.price }}</el-descriptions-item>
      <el-descriptions-item label="库存">{{ currentItem.stock }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '上架' ? 'success' : 'info'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'store', label: '适用门店', type: 'input' as const },
  { prop: 'name', label: '商品名称', type: 'input' as const },
  { prop: 'code', label: '商品编码', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '全部', value: '' }, { label: '上架', value: '上架' }, { label: '下架', value: '下架' }] },
  { prop: 'category', label: '分类', type: 'select' as const, options: [{ label: '兑换码', value: '兑换码' }, { label: '卡密', value: '卡密' }, { label: '链接', value: '链接' }] },
]

const columns = [
  { prop: 'name', label: '商品名称', minWidth: 180 },
  { prop: 'code', label: '商品编码', width: 140 },
  { prop: 'category', label: '分类', width: 100, align: 'center' as const, slot: 'category' },
  { prop: 'price', label: '价格(元)', width: 100, align: 'right' as const },
  { prop: 'stock', label: '库存', width: 100, align: 'center' as const },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新增商品', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出售卖商品数据') },
]

interface VirtualGoodsItem {
  code: string
  name: string
  category: string
  price: string
  stock: number
  status: string
  createTime: string
}

const tableData = ref<VirtualGoodsItem[]>([
  { code: 'VG001', name: '星巴克咖啡兑换券', category: '兑换码', price: '30.00', stock: 500, status: '上架', createTime: '2026-07-20 10:30:00' },
  { code: 'VG002', name: '瑞幸咖啡25元代金券', category: '卡密', price: '20.00', stock: 800, status: '上架', createTime: '2026-07-19 14:20:00' },
  { code: 'VG003', name: '腾讯视频VIP月卡', category: '卡密', price: '22.00', stock: 320, status: '上架', createTime: '2026-07-18 09:15:00' },
  { code: 'VG004', name: '爱奇艺黄金会员季卡', category: '卡密', price: '58.00', stock: 45, status: '上架', createTime: '2026-07-15 16:45:00' },
  { code: 'VG005', name: '麦当劳30元早餐券', category: '兑换码', price: '25.00', stock: 600, status: '上架', createTime: '2026-07-12 11:30:00' },
  { code: 'VG006', name: '京东PLUS会员季卡', category: '链接', price: '75.00', stock: 0, status: '下架', createTime: '2026-07-10 15:20:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  code: '',
  name: '',
  category: '',
  price: 0,
  stock: 0,
  status: '上架',
})

function categoryType(category: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (category === '兑换码') return 'success'
  if (category === '卡密') return 'warning'
  return 'info'
}

function handleCreate() {
  isEdit.value = false
  form.code = ''
  form.name = ''
  form.category = ''
  form.price = 0
  form.stock = 0
  form.status = '上架'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<VirtualGoodsItem | null>(null)
function handleView(row: VirtualGoodsItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: VirtualGoodsItem) {
  isEdit.value = true
  form.code = row.code
  form.name = row.name
  form.category = row.category
  form.price = Number(row.price)
  form.stock = row.stock
  form.status = row.status
  formVisible.value = true
}

function handleToggle(row: VirtualGoodsItem) {
  ElMessageBox.confirm(`确认${row.status === '上架' ? '下架' : '上架'}商品【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === '上架' ? '下架' : '上架'
      ElMessage.success('操作成功')
    })
    .catch(() => {})
}

function handleDelete(row: VirtualGoodsItem) {
  ElMessageBox.confirm(`确认删除商品【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.code !== row.code)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name || !form.category || form.price <= 0) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.code === form.code)
    if (index !== -1) {
      tableData.value[index] = {
        ...tableData.value[index],
        name: form.name,
        category: form.category,
        price: String(form.price.toFixed(2)),
        stock: form.stock,
        status: form.status,
      }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      code: 'VG' + String(tableData.value.length + 1).padStart(3, '0'),
      name: form.name,
      category: form.category,
      price: String(form.price.toFixed(2)),
      stock: form.stock,
      status: form.status,
      createTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>