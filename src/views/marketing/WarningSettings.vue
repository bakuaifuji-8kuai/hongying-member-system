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
    <template #status="{ row }">
      <el-tag :type="row.status === '已启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑预警设置' : '新增预警设置'" width="550px">
    <el-form :model="form" label-width="110px">
      <el-form-item label="* 预警类型" required>
        <el-select v-model="form.type" placeholder="请选择预警类型" style="width: 100%">
          <el-option label="库存不足预警" value="库存不足预警" />
          <el-option label="积分即将过期预警" value="积分即将过期预警" />
          <el-option label="大额消费预警" value="大额消费预警" />
          <el-option label="会员流失预警" value="会员流失预警" />
          <el-option label="订单异常预警" value="订单异常预警" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 预警阈值" required>
        <el-input-number v-model="form.threshold" :min="0" style="width: 100%" />
        <span style="margin-left: 8px; color: #909399">{{ thresholdUnit(form.type) }}</span>
      </el-form-item>
      <el-form-item label="* 预警方式" required>
        <el-checkbox-group v-model="form.method">
          <el-checkbox label="短信" />
          <el-checkbox label="邮件" />
          <el-checkbox label="微信" />
          <el-checkbox label="系统消息" />
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="适用门店">
        <el-select v-model="form.store" placeholder="请选择适用门店" style="width: 100%">
          <el-option label="全部门店" value="全部门店" />
          <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
          <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" :active-value="'已启用'" :inactive-value="'已禁用'" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="预警设置详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="预警类型" :span="2">{{ currentItem.type }}</el-descriptions-item>
      <el-descriptions-item label="预警阈值">{{ currentItem.threshold }} {{ thresholdUnit(currentItem.type) }}</el-descriptions-item>
      <el-descriptions-item label="预警方式" :span="2">{{ currentItem.method.join(', ') }}</el-descriptions-item>
      <el-descriptions-item label="适用门店">{{ currentItem.store }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '已启用' ? 'success' : 'info'" size="small">{{ currentItem.status }}</el-tag>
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
  { prop: 'type', label: '预警类型', type: 'select' as const, options: [{ label: '积分预警', value: '积分预警' }, { label: '订单预警', value: '订单预警' }, { label: '优惠券预警', value: '优惠券预警' }, { label: '库存不足预警', value: '库存不足预警' }, { label: '积分即将过期预警', value: '积分即将过期预警' }, { label: '大额消费预警', value: '大额消费预警' }, { label: '会员流失预警', value: '会员流失预警' }, { label: '订单异常预警', value: '订单异常预警' }] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '启用', value: '启用' }, { label: '停用', value: '停用' }] },
]

const columns = [
  { prop: 'type', label: '预警类型', minWidth: 140 },
  { prop: 'threshold', label: '预警阈值', width: 120 },
  { prop: 'method', label: '预警方式', minWidth: 160 },
  { prop: 'store', label: '适用门店', minWidth: 160 },
  { prop: 'status', label: '状态', width: 110, align: 'center' as const, slot: 'status' },
]

const actions = [
  { label: '新增预警设置', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出预警设置数据') },
]

interface WarningSettingsItem {
  type: string
  threshold: number
  method: string[]
  store: string
  status: string
}

const tableData = ref<WarningSettingsItem[]>([
  { type: '库存不足预警', threshold: 50, method: ['短信', '系统消息'], store: '全部门店', status: '已启用' },
  { type: '积分即将过期预警', threshold: 30, method: ['微信', '系统消息'], store: '全部门店', status: '已启用' },
  { type: '大额消费预警', threshold: 5000, method: ['短信', '微信', '邮件'], store: '全部门店', status: '已启用' },
  { type: '会员流失预警', threshold: 90, method: ['短信', '微信'], store: '全部门店', status: '已禁用' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  type: '',
  threshold: 0,
  method: [] as string[],
  store: '全部门店',
  status: '已启用',
})

function thresholdUnit(type: string): string {
  if (type.includes('库存')) return '件'
  if (type.includes('积分')) return '天'
  if (type.includes('消费')) return '元'
  if (type.includes('流失')) return '天'
  return ''
}

function handleCreate() {
  isEdit.value = false
  form.type = ''
  form.threshold = 0
  form.method = []
  form.store = '全部门店'
  form.status = '已启用'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<WarningSettingsItem | null>(null)
function handleView(row: WarningSettingsItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: WarningSettingsItem) {
  isEdit.value = true
  form.type = row.type
  form.threshold = row.threshold
  form.method = [...row.method]
  form.store = row.store
  form.status = row.status
  formVisible.value = true
}

function handleDelete(row: WarningSettingsItem) {
  ElMessageBox.confirm(`确认删除预警设置【${row.type}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.type !== row.type)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.type || form.threshold <= 0 || !form.method.length) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.type === form.type)
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], ...form }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      type: form.type,
      threshold: form.threshold,
      method: [...form.method],
      store: form.store,
      status: form.status,
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>