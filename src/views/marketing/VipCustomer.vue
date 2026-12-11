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
    <template #level="{ row }">
      <el-tag :type="levelTagType(row.level)" size="small">{{ row.level }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '正常' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="success" link size="small" @click="handleMaintain(row as any)">维护记录</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="大会员详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="会员名称">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="级别">
        <el-tag :type="levelTagType(currentItem.level)" size="small">{{ currentItem.level }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="消费金额(元)">{{ currentItem.consumeAmount }}</el-descriptions-item>
      <el-descriptions-item label="积分">{{ currentItem.points }}</el-descriptions-item>
      <el-descriptions-item label="联系电话">{{ currentItem.phone }}</el-descriptions-item>
      <el-descriptions-item label="维护人">{{ currentItem.maintainer }}</el-descriptions-item>
      <el-descriptions-item label="状态" :span="2">
        <el-tag :type="currentItem.status === '正常' ? 'success' : 'info'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑大会员' : '新增大会员'" width="560px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 会员名称" required>
        <el-input v-model="form.name" placeholder="请输入会员名称" />
      </el-form-item>
      <el-form-item label="* 级别" required>
        <el-select v-model="form.level" placeholder="请选择级别" style="width: 100%">
          <el-option label="钻石会员" value="钻石会员" />
          <el-option label="黄金会员" value="黄金会员" />
          <el-option label="白金会员" value="白金会员" />
          <el-option label="银卡会员" value="银卡会员" />
        </el-select>
      </el-form-item>
      <el-form-item label="消费金额(元)">
        <el-input-number v-model="form.consumeAmount" :min="0" :step="100" />
      </el-form-item>
      <el-form-item label="积分">
        <el-input-number v-model="form.points" :min="0" />
      </el-form-item>
      <el-form-item label="联系电话">
        <el-input v-model="form.phone" placeholder="请输入联系电话" />
      </el-form-item>
      <el-form-item label="维护人">
        <el-select v-model="form.maintainer" placeholder="请选择维护人" style="width: 100%">
          <el-option label="林小红" value="林小红" />
          <el-option label="陈志强" value="陈志强" />
          <el-option label="黄丽萍" value="黄丽萍" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" :active-value="'正常'" :inactive-value="'冻结'" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="maintainVisible" :title="`维护记录 - ${currentMaintainName}`" width="720px">
    <el-table :data="currentMaintainRecords" border style="width: 100%">
      <el-table-column prop="date" label="维护日期" width="120" />
      <el-table-column prop="content" label="维护内容" min-width="220" />
      <el-table-column prop="maintainer" label="维护人" width="100" />
      <el-table-column prop="result" label="结果" width="100" />
    </el-table>
    <template #footer>
      <el-button @click="maintainVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'name', label: '会员名称', type: 'input' as const },
  { prop: 'level', label: '级别', type: 'select' as const, options: [{ label: '钻石会员', value: '钻石会员' }, { label: '黄金会员', value: '黄金会员' }, { label: '白金会员', value: '白金会员' }, { label: '银卡会员', value: '银卡会员' }] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '正常', value: '正常' }, { label: '冻结', value: '冻结' }] },
]

const columns = [
  { prop: 'name', label: '会员名称', width: 140 },
  { prop: 'level', label: '级别', width: 120, align: 'center' as const, slot: 'level' },
  { prop: 'consumeAmount', label: '消费金额(元)', width: 140, align: 'right' as const },
  { prop: 'points', label: '积分', width: 120, align: 'right' as const },
  { prop: 'phone', label: '联系电话', width: 140 },
  { prop: 'maintainer', label: '维护人', width: 120 },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

const actions = [
  { label: '新增大会员', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出大会员数据') },
]

interface VipCustomerItem {
  name: string
  level: string
  consumeAmount: number
  points: number
  phone: string
  maintainer: string
  status: string
}

const tableData = ref<VipCustomerItem[]>([
  { name: '张女士', level: '钻石会员', consumeAmount: 125800, points: 125800, phone: '138****8888', maintainer: '林小红', status: '正常' },
  { name: '李先生', level: '黄金会员', consumeAmount: 68900, points: 68900, phone: '139****9999', maintainer: '陈志强', status: '正常' },
  { name: '王女士', level: '钻石会员', consumeAmount: 235600, points: 235600, phone: '136****6666', maintainer: '林小红', status: '正常' },
  { name: '赵先生', level: '白金会员', consumeAmount: 45200, points: 45200, phone: '137****7777', maintainer: '黄丽萍', status: '冻结' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  level: '',
  consumeAmount: 0,
  points: 0,
  phone: '',
  maintainer: '',
  status: '正常',
})

function levelTagType(level: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (level.includes('钻石')) return 'danger'
  if (level.includes('黄金')) return 'warning'
  if (level.includes('白金')) return 'success'
  return 'info'
}

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.level = ''
  form.consumeAmount = 0
  form.points = 0
  form.phone = ''
  form.maintainer = ''
  form.status = '正常'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<VipCustomerItem | null>(null)
function handleView(row: VipCustomerItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: VipCustomerItem) {
  isEdit.value = true
  form.name = row.name
  form.level = row.level
  form.consumeAmount = row.consumeAmount
  form.points = row.points
  form.phone = row.phone
  form.maintainer = row.maintainer
  form.status = row.status
  formVisible.value = true
}

interface MaintainRecord {
  date: string
  content: string
  maintainer: string
  result: string
}

const maintainVisible = ref(false)
const currentMaintainName = ref('')
const maintainRecords = ref<Record<string, MaintainRecord[]>>({
  '张女士': [
    { date: '2026-07-20', content: '电话回访，确认近期消费体验', maintainer: '林小红', result: '满意' },
    { date: '2026-06-15', content: '生日关怀礼品送达', maintainer: '林小红', result: '已签收' },
  ],
  '李先生': [
    { date: '2026-07-10', content: '微信沟通积分兑换需求', maintainer: '陈志强', result: '已兑换' },
  ],
  '王女士': [
    { date: '2026-07-18', content: '门店拜访，介绍新品活动', maintainer: '林小红', result: '有兴趣' },
    { date: '2026-06-20', content: '电话回访', maintainer: '林小红', result: '满意' },
  ],
  '赵先生': [
    { date: '2026-07-05', content: '账户冻结原因沟通', maintainer: '黄丽萍', result: '待处理' },
  ],
})
const currentMaintainRecords = computed(() => maintainRecords.value[currentMaintainName.value] || [])

function handleMaintain(row: VipCustomerItem) {
  currentMaintainName.value = row.name
  maintainVisible.value = true
}

function handleSubmit() {
  if (!form.name || !form.level) {
    ElMessage.warning('请填写必填项')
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
      level: form.level,
      consumeAmount: form.consumeAmount,
      points: form.points,
      phone: form.phone,
      maintainer: form.maintainer,
      status: form.status,
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>