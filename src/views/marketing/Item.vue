<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="180"
  >
    <template #category="{ row }">
      <el-tag type="info" size="small">{{ row.category }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '在用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑物品' : '新增物品'" width="540px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 物品名称" required>
        <el-input v-model="form.name" placeholder="请输入物品名称" />
      </el-form-item>
      <el-form-item label="* 分类" required>
        <el-select v-model="form.category" placeholder="请选择分类" style="width: 100%">
          <el-option label="办公设备" value="办公设备" />
          <el-option label="活动道具" value="活动道具" />
          <el-option label="展示用品" value="展示用品" />
          <el-option label="礼品" value="礼品" />
          <el-option label="其他" value="其他" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 数量" required>
        <el-input-number v-model="form.count" :min="0" />
      </el-form-item>
      <el-form-item label="存放位置">
        <el-input v-model="form.location" placeholder="请输入存放位置" />
      </el-form-item>
      <el-form-item label="负责人">
        <el-select v-model="form.owner" placeholder="请选择负责人" style="width: 100%">
          <el-option label="林小红" value="林小红" />
          <el-option label="陈志强" value="陈志强" />
          <el-option label="黄丽萍" value="黄丽萍" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" :active-value="'在用'" :inactive-value="'闲置'" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="物品详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="物品名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="分类">{{ currentItem.category }}</el-descriptions-item>
      <el-descriptions-item label="数量">{{ currentItem.count }}</el-descriptions-item>
      <el-descriptions-item label="存放位置">{{ currentItem.location }}</el-descriptions-item>
      <el-descriptions-item label="负责人">{{ currentItem.owner }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '在用' ? 'success' : 'info'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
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
  { prop: 'name', label: '物品名称', type: 'input' as const },
  { prop: 'category', label: '分类', type: 'select' as const, options: [{ label: '办公设备', value: '办公设备' }, { label: '活动道具', value: '活动道具' }, { label: '展示用品', value: '展示用品' }, { label: '礼品', value: '礼品' }, { label: '其他', value: '其他' }] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '在用', value: '在用' }, { label: '闲置', value: '闲置' }] },
]

const columns = [
  { prop: 'name', label: '物品名称', minWidth: 160 },
  { prop: 'category', label: '分类', width: 120, align: 'center' as const, slot: 'category' },
  { prop: 'count', label: '数量', width: 100, align: 'center' as const },
  { prop: 'location', label: '存放位置', minWidth: 160 },
  { prop: 'owner', label: '负责人', width: 120 },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

const actions = [
  { label: '新增物品', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出物品数据') },
]

interface ItemItem {
  name: string
  category: string
  count: number
  location: string
  owner: string
  status: string
}

const tableData = ref<ItemItem[]>([
  { name: '投影仪', category: '办公设备', count: 3, location: '会议室A', owner: '陈志强', status: '在用' },
  { name: '活动展板', category: '活动道具', count: 10, location: '仓库A', owner: '林小红', status: '闲置' },
  { name: '展示架', category: '展示用品', count: 5, location: '商场一楼', owner: '黄丽萍', status: '在用' },
  { name: '开业花篮', category: '礼品', count: 20, location: '仓库B', owner: '林小红', status: '闲置' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  category: '',
  count: 0,
  location: '',
  owner: '',
  status: '在用',
})

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.category = ''
  form.count = 0
  form.location = ''
  form.owner = ''
  form.status = '在用'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<ItemItem | null>(null)
function handleView(row: ItemItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: ItemItem) {
  isEdit.value = true
  form.name = row.name
  form.category = row.category
  form.count = row.count
  form.location = row.location
  form.owner = row.owner
  form.status = row.status
  formVisible.value = true
}

function handleDelete(row: ItemItem) {
  ElMessageBox.confirm(`确认删除物品【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name || !form.category || form.count < 0) {
    ElMessage.warning('请填写必填项并确保数量有效')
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
      category: form.category,
      count: form.count,
      location: form.location,
      owner: form.owner,
      status: form.status,
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>