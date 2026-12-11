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
    <template #type="{ row }">
      <el-tag :type="typeTagType(row.type)" size="small">{{ row.type }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="标签详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="标签名称">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="标签类型">
        <el-tag :type="typeTagType(currentItem.type)" size="small">{{ currentItem.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="使用次数">{{ currentItem.useCount }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑标签' : '新增标签'" width="540px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 标签名称" required>
        <el-input v-model="form.name" placeholder="请输入标签名称" />
      </el-form-item>
      <el-form-item label="* 标签类型" required>
        <el-select v-model="form.type" placeholder="请选择标签类型" style="width: 100%">
          <el-option label="消费偏好" value="消费偏好" />
          <el-option label="会员等级" value="会员等级" />
          <el-option label="活跃度" value="活跃度" />
          <el-option label="地域分布" value="地域分布" />
          <el-option label="会员价值" value="会员价值" />
        </el-select>
      </el-form-item>
      <el-form-item label="标签颜色">
        <el-color-picker v-model="form.color" />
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
  { prop: 'name', label: '标签名称', type: 'input' as const },
  { prop: 'type', label: '标签类型', type: 'select' as const, options: [{ label: '消费偏好', value: '消费偏好' }, { label: '会员等级', value: '会员等级' }, { label: '活跃度', value: '活跃度' }, { label: '地域分布', value: '地域分布' }, { label: '会员价值', value: '会员价值' }] },
]

const columns = [
  { prop: 'name', label: '标签名称', width: 140 },
  { prop: 'type', label: '标签类型', width: 120, align: 'center' as const, slot: 'type' },
  { prop: 'useCount', label: '使用次数', width: 120, align: 'center' as const },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新增标签', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出标签数据') },
]

interface VipLabelsItem {
  name: string
  type: string
  useCount: number
  createTime: string
}

const tableData = ref<VipLabelsItem[]>([
  { name: '高消费会员', type: '会员价值', useCount: 1256, createTime: '2026-06-01 09:00:00' },
  { name: '美妆爱好者', type: '消费偏好', useCount: 892, createTime: '2026-06-10 10:30:00' },
  { name: '高频活跃', type: '活跃度', useCount: 1568, createTime: '2026-05-15 14:00:00' },
  { name: '钻石会员', type: '会员等级', useCount: 325, createTime: '2026-06-15 11:20:00' },
  { name: '深圳地区', type: '地域分布', useCount: 2340, createTime: '2026-05-20 09:00:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  type: '',
  color: '#409EFF',
})

function typeTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '消费偏好': 'success',
    '会员等级': 'warning',
    '活跃度': 'danger',
    '地域分布': 'info',
    '会员价值': 'primary',
  }
  return types[type] || 'info'
}

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.type = ''
  form.color = '#409EFF'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<VipLabelsItem | null>(null)
function handleView(row: VipLabelsItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: VipLabelsItem) {
  isEdit.value = true
  form.name = row.name
  form.type = row.type
  formVisible.value = true
}

function handleDelete(row: VipLabelsItem) {
  ElMessageBox.confirm(`确认删除标签【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name || !form.type) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.name === form.name)
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], type: form.type }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      type: form.type,
      useCount: 0,
      createTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>